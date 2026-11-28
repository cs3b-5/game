// CODE://BREAK コンパイラ（Worker の中で動く）
// clang / wasm-ld / memfs は binji/wasm-clang（Apache License 2.0 with LLVM exception）のものを gzip して同梱。
// ここの MemFS・Tar・WASI の部分は wasm-clang の shared.js をもとに書きなおしたもの
// （Copyright 2020 WebAssembly Community Group participants, Apache License 2.0）。
// コードはネットに送らない。ここ（ブラウザの中）でコンパイルして、できた wasm を返すだけ。
'use strict';

const BIN = {
  memfs: { file: 'bin/memfs.gz', size: 18558 },
  sysroot: { file: 'bin/sysroot.tar.gz', size: 1812600 },
  lld: { file: 'bin/lld.gz', size: 6705467 },
  clang: { file: 'bin/clang.gz', size: 10519136 },
};
const CACHE = 'codebreak-cc-v3';

class ProcExit extends Error { constructor(code) { super('exit ' + code); this.code = code; } }

let loadedBytes = 0;
const totalBytes = Object.values(BIN).reduce((s, b) => s + b.size, 0);
const progress = (label) => postMessage({ type: 'progress', loaded: loadedBytes, total: totalBytes, label });

// gzip されたファイルを取ってくる（Cache Storage に入れておき、2回目からはそこから）
async function getBytes(key) {
  const b = BIN[key], url = new URL(b.file + '?' + CACHE, self.location.href).href;
  let cache = null, res = null, fromCache = false;
  try { cache = await caches.open(CACHE); res = await cache.match(url); fromCache = !!res; } catch (e) { cache = null; }
  if (!res) {
    res = await fetch(url);
    if (!res.ok) throw new Error(`${b.file} を読み込めなかった (HTTP ${res.status})`);
  }
  let u8;
  if (!fromCache && res.body && res.body.getReader) {
    const rd = res.body.getReader(), parts = []; let got = 0;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      parts.push(value); got += value.length; loadedBytes += value.length; progress(key);
    }
    u8 = new Uint8Array(got); let o = 0; for (const p of parts) { u8.set(p, o); o += p.length; }
    if (cache) { try { await cache.put(url, new Response(u8.slice(), { headers: { 'Content-Type': 'application/octet-stream' } })); } catch (e) {} }
  } else {
    u8 = new Uint8Array(await res.arrayBuffer()); loadedBytes += b.size; progress(key);
  }
  // gzip なら解凍（サーバーが先に解凍していたらそのまま使う）
  if (u8[0] === 0x1f && u8[1] === 0x8b) {
    const ds = new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(ds).arrayBuffer());
  }
  return u8;
}

// ---------------- メモリまわり ----------------
class Mem {
  constructor(memory) { this.memory = memory; this.refresh(); }
  refresh() { this.buffer = this.memory.buffer; this.u8 = new Uint8Array(this.buffer); this.dv = new DataView(this.buffer); }
  check() { if (this.buffer.byteLength === 0 || this.buffer !== this.memory.buffer) this.refresh(); }
  r32(o) { return this.dv.getUint32(o, true); }
  w32(o, v) { this.dv.setUint32(o, v >>> 0, true); }
  w64(o, v) { this.dv.setBigUint64(o, BigInt(v), true); }
  write(o, bytes) { this.u8.set(bytes, o); return bytes.length; }
  writeStr(o, s) { const b = new TextEncoder().encode(s); this.u8.set(b, o); this.u8[o + b.length] = 0; return b.length + 1; }
}
const enc = new TextEncoder();

// ---------------- memfs（clang と lld 用のファイルシステム） ----------------
class MemFS {
  constructor(module) {
    this.host = null; this.out = [];
    const env = {
      abort: () => { throw new Error('memfs abort'); },
      host_write: (fd, iovs, n, nwritten) => {
        const m = this.host; m.check(); let size = 0;
        for (let i = 0; i < n; i++) { const p = m.r32(iovs + i * 8), l = m.r32(iovs + i * 8 + 4); this.out.push(m.u8.slice(p, p + l)); size += l; }
        m.w32(nwritten, size); return 0;
      },
      host_read: (fd, iovs, n, nread) => { this.host.check(); this.host.w32(nread, 0); return 0; },
      memfs_log: (buf, len) => { this.mem.check(); console.log(new TextDecoder().decode(this.mem.u8.slice(buf, buf + len))); },
      copy_out: (dst, src, size) => { this.host.check(); this.mem.check(); this.host.u8.set(this.mem.u8.subarray(src, src + size), dst); },
      copy_in: (dst, src, size) => { this.mem.check(); this.host.check(); this.mem.u8.set(this.host.u8.subarray(src, src + size), dst); },
    };
    this.instance = new WebAssembly.Instance(module, { env });
    this.exports = this.instance.exports;
    this.mem = new Mem(this.exports.memory);
    this.exports.init();
  }
  path(p) { this.mem.check(); const b = enc.encode(p); this.mem.write(this.exports.GetPathBuf(), b); return b.length; }
  addDirectory(p) { this.exports.AddDirectoryNode(this.path(p)); }
  addFile(p, bytes) {
    const inode = this.exports.AddFileNode(this.path(p), bytes.length);
    const addr = this.exports.GetFileNodeAddress(inode);
    this.mem.check(); this.mem.u8.set(bytes, addr);
  }
  getFile(p) {
    const inode = this.exports.FindNode(this.path(p));
    const addr = this.exports.GetFileNodeAddress(inode), size = this.exports.GetFileNodeSize(inode);
    this.mem.check(); return this.mem.u8.slice(addr, addr + size);
  }
  takeOut() { const parts = this.out; this.out = []; let n = 0; for (const p of parts) n += p.length; const u = new Uint8Array(n); let o = 0; for (const p of parts) { u.set(p, o); o += p.length; } return new TextDecoder().decode(u); }
}

function untar(fs, u8) {
  const str = (o, l) => { let s = ''; for (let i = o; i < o + l && u8[i]; i++) s += String.fromCharCode(u8[i]); return s; };
  let off = 0;
  while (off + 512 <= u8.length) {
    const name = str(off, 100); if (!name) break;
    const size = parseInt(str(off + 124, 12), 8) || 0, type = str(off + 156, 1);
    off += 512;
    if (type === '0' || type === '') { fs.addFile(name, u8.subarray(off, off + size)); off += Math.ceil(size / 512) * 512; }
    else if (type === '5') fs.addDirectory(name);
  }
}

// clang や wasm-ld を1回動かす
function runTool(module, fs, args) {
  let mem = null;
  const own = {
    proc_exit: (c) => { throw new ProcExit(c); },
    environ_sizes_get: (c, s) => { mem.check(); mem.w32(c, 0); mem.w32(s, 0); return 0; },
    environ_get: () => 0,
    args_sizes_get: (c, s) => { mem.check(); mem.w32(c, args.length); mem.w32(s, args.reduce((t, a) => t + enc.encode(a).length + 1, 0)); return 0; },
    args_get: (ptrs, buf) => { mem.check(); for (const a of args) { mem.w32(ptrs, buf); ptrs += 4; buf += mem.writeStr(buf, a); } return 0; },
    random_get: (buf, len) => { mem.check(); for (let i = 0; i < len; i++) mem.u8[buf + i] = (Math.random() * 256) | 0; return 0; },
    clock_time_get: (id, prec, out) => { mem.check(); mem.w64(out, BigInt(Math.round(performance.now() * 1e6))); return 0; },
    poll_oneoff: () => 52,
    sched_yield: () => 0,
  };
  const imports = {};
  for (const imp of WebAssembly.Module.imports(module)) {
    if (imp.kind !== 'function') continue;
    const ns = imports[imp.module] || (imports[imp.module] = {});
    ns[imp.name] = own[imp.name] || (imp.module.startsWith('wasi') && fs.exports[imp.name]) || (() => 52);
  }
  const inst = new WebAssembly.Instance(module, imports);
  mem = new Mem(inst.exports.memory); fs.host = mem;
  let code = 0;
  try { inst.exports._start(); } catch (e) { if (e instanceof ProcExit) code = e.code; else { fs.out.push(enc.encode('\n[内部エラー] ' + e.message + '\n')); code = 99; } }
  return code;
}

let fs = null, mods = {};
const ready = (async () => {
  progress('start');
  // 古い版のキャッシュは消す
  try { for (const k of await caches.keys()) if (k.startsWith('codebreak-cc-') && k !== CACHE) await caches.delete(k); } catch (e) {}
  const bytes = {};
  // 小さい順に並べて、同時に2つずつ取ってくる
  await Promise.all([
    (async () => { bytes.memfs = await getBytes('memfs'); bytes.sysroot = await getBytes('sysroot'); bytes.lld = await getBytes('lld'); })(),
    (async () => { bytes.clang = await getBytes('clang'); })(),
  ]);
  loadedBytes = totalBytes; progress('compile');
  const [mm, cl, ld] = await Promise.all([WebAssembly.compile(bytes.memfs), WebAssembly.compile(bytes.clang), WebAssembly.compile(bytes.lld)]);
  mods = { clang: cl, lld: ld };
  fs = new MemFS(mm);
  untar(fs, bytes.sysroot);
})();

function compileJob(code, lang) {
  const isC = lang === 'c', src = isC ? 'main.c' : 'main.cpp';
  fs.addFile(src, enc.encode(code));
  const inc = ['-internal-isystem', '/include', '-internal-isystem', '/lib/clang/8.0.1/include'];
  const args = ['clang', '-cc1', '-emit-obj', '-disable-free', '-isysroot', '/',
    ...(isC ? [] : ['-internal-isystem', '/include/c++/v1']), ...inc,
    '-ferror-limit', '19', '-fmessage-length', '0', '-O1',
    isC ? '-std=gnu11' : '-std=c++17', '-o', 'main.o', '-x', isC ? 'c' : 'c++', src];
  fs.takeOut();
  const c1 = runTool(mods.clang, fs, args);
  const diag = fs.takeOut();
  if (c1 !== 0) return { ok: false, stage: 'compile', log: diag };
  const lib = 'lib/wasm32-wasi';
  const c2 = runTool(mods.lld, fs, ['wasm-ld', '--no-threads', '-z', 'stack-size=1048576', `-L${lib}`, `${lib}/crt1.o`, 'main.o', '-lc', ...(isC ? [] : ['-lc++', '-lc++abi']), 'lib/clang/8.0.1/lib/wasi/libclang_rt.builtins-wasm32.a', '-o', 'main.wasm']);
  const llog = fs.takeOut();
  if (c2 !== 0) return { ok: false, stage: 'link', log: diag + llog };
  return { ok: true, log: diag + llog, wasm: fs.getFile('main.wasm') };
}

onmessage = async (e) => {
  const m = e.data;
  try {
    await ready;
    if (m.type === 'init') { postMessage({ type: 'ready', id: m.id }); return; }
    if (m.type === 'compile') {
      const t0 = performance.now();
      const r = compileJob(m.code, m.lang);
      r.ms = Math.round(performance.now() - t0);
      postMessage({ type: 'compiled', id: m.id, ...r }, r.wasm ? [r.wasm.buffer] : []);
    }
  } catch (err) {
    postMessage({ type: 'fail', id: m.id, message: String(err && err.message || err) });
  }
};

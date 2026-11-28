// CODE://BREAK 実行係（Worker）：コンパイルできた wasm を、テストの入力ごとに動かす
// 無限ループのときは、呼んだ側がこの Worker ごと止める（terminate）
'use strict';
class ProcExit extends Error { constructor(code) { super('exit ' + code); this.code = code; } }
class TooMuch extends Error { constructor() { super('output limit'); } }
const enc = new TextEncoder();
const OUT_LIMIT = 256 * 1024;

function runOnce(module, stdin) {
  let mem = null, u8 = null, dv = null;
  const chk = () => { if (!u8 || u8.buffer !== mem.buffer) { u8 = new Uint8Array(mem.buffer); dv = new DataView(mem.buffer); } };
  const input = enc.encode(stdin || ''); let inPos = 0;
  const out = [], err = []; let outN = 0;
  const args = ['main'];
  const wasi = {
    fd_write(fd, iovs, n, nw) {
      chk(); let size = 0;
      for (let i = 0; i < n; i++) {
        const p = dv.getUint32(iovs + i * 8, true), l = dv.getUint32(iovs + i * 8 + 4, true);
        const b = u8.slice(p, p + l); (fd === 2 ? err : out).push(b); size += l; outN += l;
      }
      dv.setUint32(nw, size, true);
      if (outN > OUT_LIMIT) throw new TooMuch();
      return fd >= 1 && fd <= 2 ? 0 : 8;
    },
    fd_read(fd, iovs, n, nr) {
      chk(); let size = 0;
      if (fd !== 0) return 8;
      for (let i = 0; i < n; i++) {
        const p = dv.getUint32(iovs + i * 8, true), l = dv.getUint32(iovs + i * 8 + 4, true);
        const k = Math.min(l, input.length - inPos); if (k <= 0) break;
        u8.set(input.subarray(inPos, inPos + k), p); inPos += k; size += k; if (k < l) break;
      }
      dv.setUint32(nr, size, true); return 0;
    },
    fd_close: () => 0,
    fd_seek: () => 70,
    fd_sync: () => 0,
    fd_fdstat_get(fd, buf) {
      if (fd > 2) return 8; chk();
      u8.fill(0, buf, buf + 24); u8[buf] = 2; // キャラクタデバイス（端末あつかい）
      dv.setBigUint64(buf + 8, 0xffffffffffffffffn, true); dv.setBigUint64(buf + 16, 0xffffffffffffffffn, true); return 0;
    },
    fd_fdstat_set_flags: () => 0,
    fd_prestat_get: () => 8,
    fd_prestat_dir_name: () => 8,
    environ_sizes_get(c, s) { chk(); dv.setUint32(c, 0, true); dv.setUint32(s, 0, true); return 0; },
    environ_get: () => 0,
    args_sizes_get(c, s) { chk(); dv.setUint32(c, 1, true); dv.setUint32(s, 5, true); return 0; },
    args_get(ptrs, buf) { chk(); dv.setUint32(ptrs, buf, true); u8.set(enc.encode('main\0'), buf); return 0; },
    proc_exit(c) { throw new ProcExit(c); },
    random_get(buf, len) { chk(); for (let i = 0; i < len; i++) u8[buf + i] = (Math.random() * 256) | 0; return 0; },
    clock_time_get(id, prec, outp) { chk(); const ns = id === 0 ? BigInt(Date.now()) * 1000000n : BigInt(Math.round(performance.now() * 1e6)); dv.setBigUint64(outp, ns, true); return 0; },
    clock_res_get(id, outp) { chk(); dv.setBigUint64(outp, 1000n, true); return 0; },
    sched_yield: () => 0,
    poll_oneoff: () => 52,
  };
  void args;
  const imports = {};
  for (const imp of WebAssembly.Module.imports(module)) {
    if (imp.kind !== 'function') continue;
    const ns = imports[imp.module] || (imports[imp.module] = {});
    ns[imp.name] = wasi[imp.name] || (() => 52);
  }
  const inst = new WebAssembly.Instance(module, imports);
  mem = inst.exports.memory;
  let code = 0, trap = null, limit = false;
  const t0 = performance.now();
  try { inst.exports._start(); }
  catch (e) {
    if (e instanceof ProcExit) code = e.code;
    else if (e instanceof TooMuch) limit = true;
    else trap = (e instanceof RangeError ? 'stack: ' : '') + (e && e.message || String(e));
  }
  const join = (parts) => { let n = 0; for (const p of parts) n += p.length; const r = new Uint8Array(n); let o = 0; for (const p of parts) { r.set(p, o); o += p.length; } return new TextDecoder().decode(r); };
  return { out: join(out), err: join(err), code, trap, limit, ms: Math.round(performance.now() - t0) };
}

onmessage = (e) => {
  const { wasm, inputs, id } = e.data;
  let module;
  try { module = new WebAssembly.Module(wasm); }
  catch (err) { postMessage({ type: 'fail', id, message: String(err.message || err) }); return; }
  inputs.forEach((inp, i) => {
    postMessage({ type: 'start', id, i });
    let r;
    try { r = runOnce(module, inp); } catch (err) { r = { out: '', err: '', code: 0, trap: String(err.message || err), limit: false, ms: 0 }; }
    postMessage({ type: 'result', id, i, ...r });
  });
  postMessage({ type: 'done', id });
};

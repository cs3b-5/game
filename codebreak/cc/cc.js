// CODE://BREAK：ブラウザの中の clang を使うための窓口
//   CC.init(onProgress)            … 初回は約19MBを読み込む（2回目からはキャッシュ）
//   CC.compile(code, 'c'|'cpp')    … { ok, log, wasm }
//   CC.run(wasm, [入力...], opt)   … [{ out, err, code, trap, limit, timeout }]
(function () {
  const base = (document.currentScript && document.currentScript.src) ? new URL('.', document.currentScript.src).href : 'cc/';
  let cw = null, readyP = null, seq = 0; const waits = new Map(); let onProg = null;
  const state = { ready: false, loading: false, error: null, loaded: 0, total: 1 };
  function worker() {
    if (cw) return cw;
    cw = new Worker(base + 'compiler-worker.js');
    cw.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'progress') { state.loaded = m.loaded; state.total = m.total; if (onProg) onProg(m); return; }
      const w = waits.get(m.id); if (!w) return; waits.delete(m.id);
      if (m.type === 'fail') w.rej(new Error(m.message)); else w.res(m);
    };
    cw.onerror = (e) => { state.error = e.message || 'worker error'; for (const w of waits.values()) w.rej(new Error(state.error)); waits.clear(); };
    return cw;
  }
  function call(msg) { const id = ++seq; return new Promise((res, rej) => { waits.set(id, { res, rej }); worker().postMessage({ ...msg, id }); }); }
  function init(cb) {
    if (cb) onProg = cb;
    if (readyP) return readyP;
    state.loading = true;
    readyP = call({ type: 'init' }).then(() => { state.ready = true; state.loading = false; if (onProg) onProg({ label: 'ready', loaded: state.total, total: state.total }); })
      .catch(e => { state.loading = false; state.error = e.message; readyP = null; cw && cw.terminate(); cw = null; throw e; });
    return readyP;
  }
  async function compile(code, lang) {
    await init();
    const r = await call({ type: 'compile', code, lang });
    return { ok: r.ok, log: r.log || '', wasm: r.wasm || null, stage: r.stage, ms: r.ms };
  }
  // 実行。1つの入力が timeout ミリ秒を超えたら止める
  function run(wasm, inputs, opt = {}) {
    const timeout = opt.timeout || 4000;
    return new Promise((resolve) => {
      const w = new Worker(base + 'runner-worker.js');
      const results = []; let timer = 0, cur = 0;
      const finish = () => { clearTimeout(timer); w.terminate(); while (results.length < inputs.length) results.push({ out: '', err: '', code: 0, trap: null, skipped: true }); resolve(results); };
      const arm = () => { clearTimeout(timer); timer = setTimeout(() => { results[cur] = { ...(results[cur] || {}), out: (partial[cur] || ''), err: '', code: 0, trap: null, timeout: true }; finish(); }, timeout); };
      const partial = [];
      w.onmessage = (e) => {
        const m = e.data;
        if (m.type === 'start') { cur = m.i; arm(); if (opt.onStart) opt.onStart(m.i); }
        else if (m.type === 'result') { results[m.i] = m; if (opt.onResult) opt.onResult(m.i, m); }
        else if (m.type === 'done' || m.type === 'fail') { if (m.type === 'fail') results[0] = { out: '', err: '', code: 0, trap: m.message }; finish(); }
      };
      w.onerror = (e) => { results[cur] = { out: '', err: '', code: 0, trap: e.message || 'error' }; finish(); };
      const copy = wasm.slice ? wasm.slice() : new Uint8Array(wasm);
      w.postMessage({ wasm: copy, inputs, id: 1 }, [copy.buffer]);
      arm();
    });
  }
  window.CC = { init, compile, run, state };
})();

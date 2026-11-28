// CODE://BREAK 本体（画面・エディタ・判定・セーブ）
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CH = window.CB_CHAPTERS;
  const ALL = CB_JUDGE.build(CH);
  const byId = {}; ALL.forEach(s => { byId[s.id] = s; });
  const TYPE = { teach: 'LEARN', think: 'HACK', boss: 'BOSS' };
  const TYPEJ = { teach: '教えるステージ', think: '考えるステージ', boss: 'ボスステージ' };

  // ================= セーブ =================
  const KEY = 'codebreak-v1';
  const blank = () => ({ v: 1, clear: {}, code: {}, hint: {}, ch: 1, font: 15, mute: false, ended: false });
  let S = blank();
  try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v === 1) S = Object.assign(blank(), r); } catch (e) {}
  let saveT = 0;
  const save = (now) => { clearTimeout(saveT); const f = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }; if (now) f(); else saveT = setTimeout(f, 400); };
  addEventListener('pagehide', () => save(true));
  const nClear = () => ALL.filter(s => S.clear[s.id]).length;
  const chDone = ch => ch.stages.every(s => S.clear[s.id]);
  const chOpen = ch => ch.id === 1 || chDone(CH.find(c => c.id === ch.id - 1));
  const stOpen = s => S.clear[s.id] || (chOpen(s.ch) && (s.no === 1 || S.clear[s.ch.stages[s.no - 2].id]));

  // ランキング：クリアしたステージ数
  const RK = window.GAMES_RANK;
  const report = () => { try { if (RK && nClear() > 0) RK.report('codebreak', nClear()); } catch (e) {} };
  try { if (RK) RK.mount('codebreak', { right: '12px', bottom: '34px' }, () => cur === 'stage' || $('#dlg').classList.contains('on')); } catch (e) {}

  // ================= 音（Web Audio で自作） =================
  let ac = null;
  function beep(seq) {
    if (S.mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      let t = ac.currentTime + 0.02;
      for (const [f, d, type, vol] of seq) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type || 'square'; o.frequency.value = f; g.gain.setValueAtTime((vol || 0.05), t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.02); t += d * 0.8;
      }
    } catch (e) {}
  }
  const SND = {
    ok: () => beep([[660, .08], [880, .08], [1320, .18]]),
    ng: () => beep([[180, .14, 'sawtooth', .06], [140, .2, 'sawtooth', .06]]),
    click: () => beep([[1200, .03, 'square', .025]]),
    boss: () => beep([[110, .25, 'sawtooth', .07], [104, .25, 'sawtooth', .07], [98, .4, 'sawtooth', .07]]),
    clear: () => beep([[523, .1], [659, .1], [784, .1], [1047, .14], [784, .1], [1047, .3]]),
  };
  const muteB = $('#mute');
  const drawMute = () => { muteB.textContent = S.mute ? '♪ OFF' : '♪ ON'; };
  muteB.onclick = () => { S.mute = !S.mute; drawMute(); save(); };
  drawMute();

  // ================= 背景：コードの雨 =================
  (function rain() {
    const cv = $('#rain'), g = cv.getContext('2d'); let cols = [], W = 0, H = 0;
    const chars = '01{}();<>*&#=+-/%[]intcharvoidreturn'.split('');
    const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; cols = Array.from({ length: Math.ceil(W / 16) }, () => Math.random() * H / 16); };
    fit(); addEventListener('resize', fit);
    let last = 0;
    const tick = (t) => {
      requestAnimationFrame(tick);
      if (t - last < 70 || cur === 'stage') return; last = t;
      g.fillStyle = 'rgba(4,6,10,.18)'; g.fillRect(0, 0, W, H);
      g.font = '14px monospace';
      cols.forEach((y, i) => {
        g.fillStyle = Math.random() < .05 ? '#c8ffe0' : '#1f9a55';
        g.fillText(chars[(Math.random() * chars.length) | 0], i * 16, y * 16);
        cols[i] = (y * 16 > H && Math.random() > .975) ? 0 : y + 1;
      });
    };
    requestAnimationFrame(tick);
  })();

  // ================= コンパイラの準備 =================
  const st = $('#status'), stx = $('#stx'), sbar = $('#sbar');
  function startCC() {
    if (CC.state.ready || CC.state.loading) return CC.init();
    return CC.init(p => {
      if (p.label === 'ready') { st.classList.add('ok'); stx.textContent = 'コンパイラ準備OK（clang 8・このブラウザの中で動いています）'; return; }
      const pct = Math.min(100, Math.round(p.loaded / p.total * 100));
      sbar.style.width = pct + '%';
      stx.textContent = p.label === 'compile' ? 'コンパイラを起動中…' : `コンパイラを読み込み中… ${pct}%（${(p.loaded / 1e6).toFixed(1)} / ${(p.total / 1e6).toFixed(1)} MB）`;
    }).catch(e => { stx.textContent = 'コンパイラを読み込めなかった：' + e.message + '（再読み込みしてみてね）'; throw e; });
  }

  // ================= 文字の整形（解説・お題） =================
  const KW = 'auto|break|case|const|continue|default|do|else|enum|for|goto|if|return|sizeof|static|struct|switch|typedef|union|while|class|public|private|protected|virtual|override|template|typename|new|delete|this|namespace|using|operator|true|false|nullptr|noexcept|friend|inline|explicit|try|catch|throw';
  const TY = 'int|char|double|float|long|short|unsigned|signed|void|bool|size_t|string|vector|map|set|pair|queue|stack|priority_queue|unique_ptr|shared_ptr|ostream|istream|FILE';
  const TOK = new RegExp(`(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?(?:\\*\\/|$))|("(?:\\\\.|[^"\\\\\\n])*"?|'(?:\\\\.|[^'\\\\\\n])*'?)|(^[ \\t]*#[^\\n]*)|\\b(${KW})\\b|\\b(${TY})\\b|\\b(\\d+(?:\\.\\d+)?(?:[eE][-+]?\\d+)?[uUlLfF]*|0x[0-9a-fA-F]+)\\b|\\b([A-Za-z_]\\w*)(?=\\s*\\()`, 'gm');
  function hl(code) {
    let out = '', last = 0; TOK.lastIndex = 0; let m;
    while ((m = TOK.exec(code))) {
      if (m[0] === '') { TOK.lastIndex++; continue; }
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? 'hc' : m[2] ? 'hs' : m[3] ? 'hp' : m[4] ? 'hk' : m[5] ? 'ht' : m[6] ? 'hnum' : 'hf';
      out += `<span class="${cls}">${esc(m[0])}</span>`; last = TOK.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  function inline(s) {
    const codes = [];
    s = esc(s).replace(/\[\[(.+?)\]\]/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
    s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[+i]}</code>`);
  }
  function md(src) {
    const lines = String(src).split('\n'); let html = '', para = [], code = null;
    const flush = () => { if (para.length) { html += `<p>${para.map(inline).join('<br>')}</p>`; para = []; } };
    for (const ln of lines) {
      if (code !== null) { if (ln.trim() === '<<<') { html += `<pre>${hl(code.join('\n'))}</pre>`; code = null; } else code.push(ln); continue; }
      if (ln.trim() === '>>>') { flush(); code = []; continue; }
      if (!ln.trim()) { flush(); continue; }
      para.push(ln);
    }
    if (code) html += `<pre>${hl(code.join('\n'))}</pre>`;
    flush(); return html;
  }

  // ================= 画面きりかえ =================
  let cur = 'title';
  function show(id) { cur = id; document.querySelectorAll('.scr').forEach(e => e.classList.toggle('on', e.id === id)); }

  // ---------- タイトル ----------
  function drawTitle() {
    const n = nClear();
    $('#tinfo').innerHTML = n ? `侵入記録：<b style="color:var(--g)">${n}</b> / ${ALL.length} ステージ突破` : `全${CH.length}セクター・${ALL.length}ステージ。超初心者からプロ級まで。`;
    $('#bStart').textContent = n ? 'つづきから' : '侵入開始';
  }
  $('#bStart').onclick = () => { SND.click(); startCC().catch(() => {}); openMap(S.ch); };

  // ================= マップ =================
  let mapCh = 1, sel = 0, talkT = 0;
  function openMap(chId) {
    const ch = CH.find(c => c.id === chId) || CH[0];
    mapCh = chOpen(ch) ? ch.id : 1;
    S.ch = mapCh; save();
    const c = CH.find(x => x.id === mapCh);
    sel = Math.max(0, c.stages.findIndex(s => !S.clear[s.id])); if (chDone(c)) sel = c.stages.length - 1;
    show('map'); drawMap(true);
  }
  function drawMap(withTalk) {
    const ch = CH.find(c => c.id === mapCh);
    $('#total').innerHTML = `突破 <b>${nClear()}</b> / ${ALL.length}`;
    $('#chlist').innerHTML = CH.map(c => {
      const open = chOpen(c), cnt = c.stages.filter(s => S.clear[s.id]).length;
      return `<button class="ch ${open ? '' : 'lock'} ${chDone(c) ? 'done' : ''} ${c.id === mapCh ? 'sel' : ''}" data-c="${c.id}" ${open ? '' : 'disabled'}><span class="no">${String(c.id).padStart(2, '0')}</span><span class="nm">${open ? esc(c.name) : '🔒 ？？？？'}</span><span class="ct">${open ? (chDone(c) ? '✓ ' : '') + cnt + '/' + c.stages.length : ''}</span></button>`;
    }).join('');
    $('#chlist').querySelectorAll('.ch:not(.lock)').forEach(b => b.onclick = () => { SND.click(); openMap(+b.dataset.c); });
    $('#mSec').textContent = `SECTOR ${String(ch.id).padStart(2, '0')}`;
    $('#mSub').textContent = `${ch.name} ── ${ch.sub}（${ch.lang === 'c' ? 'C' : 'C++'}）`;
    if (withTalk) talk(chDone(ch) ? [`このセクターは制圧ずみ。好きなステージで復習できるぞ。`] : ch.intro);
    // ノード：上の段は左→右、下の段は右→左
    const P = [[90, 85], [310, 85], [530, 85], [750, 85], [750, 245], [530, 245], [310, 245], [90, 245]];
    let svg = '';
    for (let i = 0; i < ch.stages.length - 1; i++) {
      const [x1, y1] = P[i], [x2, y2] = P[i + 1];
      svg += `<path class="edge ${S.clear[ch.stages[i].id] ? 'on' : ''}" d="M${x1} ${y1} L${x2} ${y2}"/>`;
    }
    ch.stages.forEach((s, i) => {
      const [x, y] = P[i], r = s.t === 'boss' ? 52 : 40, open = stOpen(s), cl = S.clear[s.id];
      const hex = Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k + Math.PI / 6; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
      svg += `<g class="node ${s.t} ${cl ? 'clear' : ''} ${open ? (cl ? '' : 'open') : 'lock'} ${i === sel ? 'sel' : ''}" data-i="${i}">
        <polygon class="hex" points="${hex}"/>
        <text class="lb" x="${x}" y="${y - 6}">${TYPE[s.t]}</text>
        <text class="nt" x="${x}" y="${y + 14}">${ch.id}-${s.no}</text>
        ${cl ? `<text class="ok" x="${x + r - 8}" y="${y - r + 16}">✓</text>` : ''}
        ${i === sel ? `<text x="${x}" y="${y + r + 22}" fill="#fff" font-size="13">▲ YOU</text>` : ''}
      </g>`;
    });
    const m = $('#mapsvg'); m.innerHTML = svg;
    m.querySelectorAll('.node').forEach(g => {
      g.onclick = () => { const i = +g.dataset.i; if (!stOpen(ch.stages[i])) return; if (i === sel) { enterStage(ch.stages[i]); return; } sel = i; SND.click(); drawMap(false); };
      g.ondblclick = () => { const i = +g.dataset.i; if (stOpen(ch.stages[i])) enterStage(ch.stages[i]); };
    });
    const s = ch.stages[sel];
    $('#nodeinfo').innerHTML = `<div class="ti"><span class="tag ${s.t}">${TYPEJ[s.t]}</span>${S.clear[s.id] ? '<span class="tag clear">CLEAR</span>' : ''}<span class="tag lang">${s.lang === 'c' ? 'C' : 'C++'}</span><b>${s.id}　${esc(s.title)}</b></div>
      <span style="font-size:12px;color:var(--dim)"><kbd>←</kbd><kbd>→</kbd> えらぶ　<kbd>↑</kbd><kbd>↓</kbd> セクター　<kbd>Enter</kbd> 突入</span>
      <button class="btn ${s.t === 'boss' ? 'r' : ''}" id="bGo" ${stOpen(s) ? '' : 'disabled'}>突入 ▶</button>`;
    $('#bGo').onclick = () => enterStage(s);
    // ドリル風の一覧（クリアしたステージはいつでも）
    $('#drill').innerHTML = `<h3>ステージ一覧（クリアしたステージはいつでも復習できる）</h3>` + ch.stages.map((x, i) => `<button class="drow" data-i="${i}" ${stOpen(x) ? '' : 'disabled'}><span class="s">${S.clear[x.id] ? '✓' : ''}</span><span class="n">${x.id}</span><span class="tag ${x.t}">${TYPE[x.t]}</span><span>${stOpen(x) ? esc(x.title) : '？？？'}</span></button>`).join('');
    $('#drill').querySelectorAll('.drow').forEach(b => b.onclick = () => enterStage(ch.stages[+b.dataset.i]));
  }
  function talk(lines) {
    clearTimeout(talkT);
    const el = $('#talk'), text = lines.join('\n'); let i = 0;
    const step = () => { i += 2; el.innerHTML = esc(text.slice(0, i)).replace(/\n/g, '<br>') + '<span class="cur"></span>'; if (i < text.length) talkT = setTimeout(step, 22); };
    step();
  }
  function mapKey(e) {
    const ch = CH.find(c => c.id === mapCh);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const d = e.key === 'ArrowRight' ? 1 : -1, n = sel + d;
      if (n >= 0 && n < ch.stages.length && stOpen(ch.stages[n])) { sel = n; SND.click(); drawMap(false); }
      e.preventDefault();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const n = CH.find(c => c.id === mapCh + (e.key === 'ArrowDown' ? 1 : -1));
      if (n && chOpen(n)) { SND.click(); openMap(n.id); }
      e.preventDefault();
    } else if (e.key === 'Enter') { const s = ch.stages[sel]; if (stOpen(s)) enterStage(s); e.preventDefault(); }
  }

  // ================= エディタ =================
  const ta = $('#src'), pre = $('#hl'), gut = $('#gut'), edEl = $('#ed');
  let marks = {};
  function paint() {
    const v = ta.value;
    pre.innerHTML = hl(v) + '\n';
    const n = v.split('\n').length;
    let g = '';
    for (let i = 1; i <= n; i++) g += `<div class="${marks[i] || ''}">${i}</div>`;
    gut.innerHTML = g;
    ta.style.height = '0px'; ta.style.width = '0px';
    ta.style.height = Math.max(pre.offsetHeight, ta.scrollHeight, edEl.clientHeight) + 'px';
    ta.style.width = Math.max(pre.scrollWidth, ta.scrollWidth, edEl.clientWidth - gut.offsetWidth) + 'px';
  }
  function setFont() {
    let st2 = document.getElementById('edfs');
    if (!st2) { st2 = document.createElement('style'); st2.id = 'edfs'; document.head.appendChild(st2); }
    st2.textContent = `.ed pre,.ed textarea,.ed .gut div{font-size:${S.font}px}`;
  }
  $('#bFont').onclick = () => { S.font = S.font >= 19 ? 13 : S.font + 2; setFont(); paint(); save(); };
  setFont();
  // 入力（元にもどせるように execCommand を使う）
  function ins(text, selStart, selEnd) {
    ta.focus();
    if (selStart !== undefined) ta.setSelectionRange(selStart, selEnd);
    if (!document.execCommand('insertText', false, text)) ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
  }
  edEl.addEventListener('mousedown', e => { if (e.target !== ta) { e.preventDefault(); ta.focus(); } });
  ta.addEventListener('input', () => { marks = {}; paint(); if (curStage) { S.code[curStage.id] = ta.value; save(); } });
  ta.addEventListener('keydown', e => {
    const v = ta.value, a = ta.selectionStart, b = ta.selectionEnd;
    const ls = v.lastIndexOf('\n', a - 1) + 1;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (e.shiftKey) tryRun(); else judge(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
      e.preventDefault();
      const le = v.indexOf('\n', b - (b > a && v[b - 1] === '\n' ? 1 : 0)); const end = le < 0 ? v.length : le;
      const block = v.slice(ls, end).split('\n');
      const all = block.every(l => /^\s*\/\//.test(l) || !l.trim());
      const nb = block.map(l => all ? l.replace(/^(\s*)\/\/ ?/, '$1') : (l.trim() ? l.replace(/^(\s*)/, '$1// ') : l)).join('\n');
      ins(nb, ls, end); ta.setSelectionRange(ls, ls + nb.length); return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (a !== b && v.slice(a, b).includes('\n') || e.shiftKey) {
        const le = v.indexOf('\n', b - (b > a && v[b - 1] === '\n' ? 1 : 0)); const end = le < 0 ? v.length : le;
        const block = v.slice(ls, end).split('\n');
        const nb = block.map(l => e.shiftKey ? l.replace(/^ {1,4}/, '') : '    ' + l).join('\n');
        ins(nb, ls, end); ta.setSelectionRange(ls, ls + nb.length);
      } else ins('    ');
      return;
    }
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      const line = v.slice(ls, a), ind = line.match(/^\s*/)[0];
      const before = v.slice(0, a).replace(/\s+$/, '').slice(-1), after = v.slice(b).match(/^[ \t]*(.)/);
      if (before === '{') {
        if (after && after[1] === '}') { ins('\n' + ind + '    ' + '\n' + ind); const p = a + 1 + ind.length + 4; ta.setSelectionRange(p, p); }
        else ins('\n' + ind + '    ');
      } else ins('\n' + ind);
      return;
    }
    if (e.key === '}' && a === b) {
      const line = v.slice(ls, a);
      if (/^\s+$/.test(line)) { e.preventDefault(); ins(line.replace(/ {1,4}$/, '') + '}', ls, a); }
    }
  });

  // ================= ステージ =================
  let curStage = null, leftTab = 'mis', conTab = 'res', lastErr = [], hintsOpen = 0, running = false;
  function enterStage(s) {
    if (!stOpen(s)) return;
    SND.click();
    curStage = s; marks = {}; lastErr = [];
    hintsOpen = S.hint[s.id] || 0;
    ta.value = S.code[s.id] != null ? S.code[s.id] : s.code;
    $('#fname').textContent = s.lang === 'c' ? 'main.c' : 'main.cpp';
    $('#sTags').innerHTML = `<span class="tag ${s.t}">${TYPE[s.t]}</span><span class="tag lang">${s.lang === 'c' ? 'C' : 'C++'}</span>`;
    $('#sTitle').textContent = `${s.id}　${s.title}`;
    leftTab = s.t === 'teach' && !S.clear[s.id] ? 'les' : 'mis';
    show('stage'); drawLeft(); setCon('res'); $('#conbody').innerHTML = `<p class="lock-note">コードを書いたら「▶ 実行して判定」（Ctrl+Enter）。テストケース ${s.tests.length} 個すべてに正解すれば突破。</p>`;
    $('#stdin').value = s.tests[0][0].replace(/\n$/, '');
    $('#rmsg').textContent = CC.state.ready ? '' : 'コンパイラ読み込み中…（下のバーを見てね）';
    paint(); edEl.scrollTop = 0; edEl.scrollLeft = 0;
    setTimeout(() => { ta.focus(); ta.setSelectionRange(0, 0); }, 30);
    startCC().catch(() => {});
    if (s.t === 'boss' && !S.clear[s.id]) {
      SND.boss();
      const w = $('#warn'); $('#wtx').innerHTML = `⚠ WARNING ⚠<br>${esc(s.ch.bossName)}<small>ボス出現：ヒントは1つだけ。自力で突破せよ</small>`;
      w.classList.add('on'); setTimeout(() => w.classList.remove('on'), 1600);
    }
  }
  function drawLeft() {
    const s = curStage;
    const tabs = [];
    if (s.t === 'teach') tabs.push(['les', '解説']);
    tabs.push(['mis', 'ミッション']);
    tabs.push(['hint', `ヒント（${hintsOpen}/${s.hints.length}）`]);
    if (S.clear[s.id]) tabs.push(['ans', '模範解答']);
    $('#ltabs').innerHTML = tabs.map(([k, n]) => `<button data-k="${k}" class="${k === leftTab ? 'on' : ''}">${n}</button>`).join('');
    $('#ltabs').querySelectorAll('button').forEach(b => b.onclick = () => { leftTab = b.dataset.k; drawLeft(); });
    const d = $('#doc'); let h = '';
    if (leftTab === 'les') {
      h = `<h4>解説</h4>${md(s.lesson)}<p style="margin-top:20px"><button class="btn" id="toMis">ミッションへ ▶</button></p>`;
    } else if (leftTab === 'mis') {
      const [i0, o0] = s.tests[0];
      h = `<h4>MISSION ${s.id}</h4>${md(s.task)}
        <h4>入力と出力の例（テスト1）</h4>
        <div class="sample"><div><span>入力</span><pre class="pre">${esc(i0.replace(/\n$/, '')) || '<span style="color:var(--dim)">（なし）</span>'}</pre></div><div><span>正しい出力</span><pre class="pre">${esc(o0) || '<span style="color:var(--dim)">（何も出さない）</span>'}</pre></div></div>
        <p class="lock-note">${s.tests.length > 1 ? `テストケースは全部で ${s.tests.length} 個。入力は毎回ちがうので、答えを直接書くのではなく計算しよう。` : ''}行末の空白と最後の改行のちがいは気にしなくてOK。</p>
        ${s.t === 'teach' ? '<p class="lock-note">わからなくなったら「解説」タブにもどったり、「ヒント」タブを開いたりしよう。</p>' : s.t === 'boss' ? '<p class="lock-note">ボスステージ：解説なし・ヒント1つ。これまでの知識を総動員しよう。</p>' : '<p class="lock-note">考えるステージ：解説なし・ヒント1つ。自力で突破してみよう。</p>'}`;
    } else if (leftTab === 'hint') {
      h = `<h4>ヒント</h4>`;
      s.hints.forEach((x, i) => {
        if (i < hintsOpen) {
          const isCode = /\n/.test(x) || /;\s*$/.test(x) && /[(){}=]/.test(x);
          h += `<div class="hint"><span class="hn">HINT ${i + 1}</span>${isCode ? `<pre>${hl(x)}</pre>` : `<div>${inline(x)}</div>`}</div>`;
        }
      });
      if (hintsOpen < s.hints.length) h += `<p><button class="btn m" id="bHint">ヒント ${hintsOpen + 1} を見る</button></p>${s.t === 'teach' && hintsOpen === s.hints.length - 1 ? '<p class="lock-note">最後のヒントは、ほとんど答えだよ。</p>' : ''}`;
      else h += `<p class="lock-note">ヒントはこれで全部。</p>`;
    } else if (leftTab === 'ans') {
      h = `<h4>模範解答（ひとつの例）</h4><pre>${hl(s.ans)}</pre><p class="lock-note">書き方はひとつじゃない。テストに通れば、きみの書き方も正解だ。</p>`;
    }
    d.innerHTML = h; d.scrollTop = 0;
    const tm = $('#toMis'); if (tm) tm.onclick = () => { leftTab = 'mis'; drawLeft(); };
    const bh = $('#bHint'); if (bh) bh.onclick = () => { hintsOpen++; S.hint[s.id] = Math.max(S.hint[s.id] || 0, hintsOpen); save(); SND.click(); drawLeft(); };
  }
  $('#bBack').onclick = () => { SND.click(); curStage = null; openMap(mapCh); };
  $('#bReset').onclick = () => {
    if (!curStage) return;
    const s = curStage;
    dialog(`<h2 style="font-size:22px">最初のコードにもどす？</h2><p>いま書いているコードは消えるよ。</p><div class="row"><button class="btn r" id="dy">もどす</button><button class="btn" id="dn">やめる</button></div>`);
    $('#dy').onclick = () => { closeDlg(); ins(s.code, 0, ta.value.length); ta.setSelectionRange(0, 0); };
    $('#dn').onclick = closeDlg;
  };
  function setCon(k) { conTab = k; $('#ctabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); }
  $('#ctabs').querySelectorAll('button').forEach(b => b.onclick = () => { setCon(b.dataset.k); if (b.dataset.k === 'err') drawErr(); else if (lastRes) lastRes(); });
  let lastRes = null;
  $('#bTry').onclick = () => { const f = $('#free'); if (!f.classList.contains('on')) { f.classList.add('on'); $('#stdin').focus(); return; } tryRun(); };
  $('#bRun').onclick = () => judge();

  function drawErr() {
    const c = $('#conbody');
    if (!lastErr.length) { c.innerHTML = '<p class="lock-note">いまはエラーも警告もないよ。</p>'; return; }
    c.innerHTML = errHtml(lastErr.rawLog, lastErr);
  }
  function errHtml(raw, list) {
    const rawH = esc(raw.trim()).replace(/^(.*warning:.*)$/gm, '<span class="wl">$1</span>');
    const items = list.slice(0, 6).map(x => `<div class="it">${x.line ? `<span class="ln">${x.line}行目${x.kind === 'warning' ? '（警告）' : ''}</span><br>` : ''}<b>▶ ${esc(x.title)}</b><br>${esc(x.text)}</div>`).join('');
    return `<div class="cbox"><div><span style="font-size:11px;color:var(--dim)">コンパイラのメッセージ（英語そのまま）</span><pre class="raw">${rawH}</pre></div><div class="jp"><h5>▼ 日本語でいうと</h5>${items || '<div class="it">うまく説明できないエラー。行番号のあたりを見てみよう。</div>'}</div></div>`;
  }
  function markLines(list) {
    marks = {};
    for (const x of list) if (x.line) marks[x.line] = x.kind === 'warning' ? (marks[x.line] || 'w') : 'e';
    paint();
  }
  // コンパイル（エラーなら表示して null）
  async function build() {
    const s = curStage;
    if (!CC.state.ready) { $('#rmsg').textContent = 'コンパイラ読み込み中… 終わったら自動で実行するよ'; }
    try { await startCC(); } catch (e) { $('#rmsg').textContent = 'コンパイラが使えない：' + e.message; return null; }
    $('#rmsg').textContent = 'コンパイル中…';
    const r = await CC.compile(ta.value, s.lang);
    const list = CB_ERR.explain(r.log); list.rawLog = r.log; lastErr = list;
    markLines(list);
    const tabsErr = $('#ctabs').querySelector('[data-k="err"]');
    tabsErr.innerHTML = 'エラー解説' + (list.length ? '<span class="dot"></span>' : '');
    if (!r.ok) {
      $('#rmsg').textContent = 'コンパイルエラー：赤い行番号のあたりを見てみよう';
      setCon('res');
      lastRes = () => { $('#conbody').innerHTML = `<p style="color:var(--r);margin:0 0 8px">✗ COMPILE ERROR ── コンパイルできなかった</p>` + errHtml(r.log, list); };
      lastRes(); SND.ng();
      return null;
    }
    return r;
  }
  async function tryRun() {
    if (running || !curStage) return; running = true;
    try {
      const r = await build(); if (!r) return;
      $('#rmsg').textContent = '実行中…';
      const inp = $('#stdin').value; const [x] = await CC.run(r.wasm, [inp.endsWith('\n') || !inp ? inp : inp + '\n'], { timeout: 4000 });
      setCon('res');
      lastRes = () => {
        let h = `<p style="color:var(--c);margin:0 0 6px">▷ 試しに実行（判定はしない）</p><pre class="out">${esc(x.out)}</pre>`;
        if (x.err) h += `<pre class="out" style="color:#ffb0bd">${esc(x.err)}</pre>`;
        h += runNote(x);
        if (lastErr.length) h += `<p class="lock-note">警告が ${lastErr.length} 個あるよ（エラー解説タブ）</p>`;
        $('#conbody').innerHTML = h;
      };
      lastRes();
      $('#rmsg').textContent = x.timeout ? '時間切れ' : '実行おわり';
    } finally { running = false; }
  }
  function runNote(x) {
    if (x.timeout) return `<div class="tc ng"><div class="note">⏱ 時間切れ（4秒）── 無限ループになっていない？ ループの条件が変わっているか、入力を読みすぎていないか見てみよう。</div></div>`;
    if (x.limit) return `<div class="tc ng"><div class="note">出力が多すぎるので止めたよ（無限ループで printf していない？）</div></div>`;
    if (x.trap) { const j = CB_ERR.runtime(x.trap); return `<div class="tc ng"><div class="note">💥 実行時エラー：${esc(x.trap)}<br>▶ ${esc(j.title)}：${esc(j.text)}</div></div>`; }
    return '';
  }
  // 1文字目のちがいに印をつける
  function diffMark(got, exp) {
    const g = CB_JUDGE.norm(got), e = CB_JUDGE.norm(exp); let i = 0;
    while (i < g.length && i < e.length && g[i] === e[i]) i++;
    if (i >= g.length) return esc(g) + (e.length > g.length ? '<span class="df"> </span>' : '');
    return esc(g.slice(0, i)) + `<span class="df">${esc(g.slice(i, i + 1) === '\n' ? '↵\n' : g.slice(i, i + 1))}</span>` + esc(g.slice(i + 1));
  }
  async function judge() {
    if (running || !curStage) return; running = true;
    const s = curStage;
    try {
      const r = await build(); if (!r) return;
      $('#rmsg').textContent = `判定中… 0 / ${s.tests.length}`;
      const cards = s.tests.map(() => null);
      const draw = () => {
        $('#conbody').innerHTML = `<div class="tcs">${s.tests.map((t, i) => {
          const x = cards[i];
          if (!x) return `<div class="tc wait"><div class="h"><b>… テスト${i + 1}</b><span style="color:var(--dim)">待機中</span></div></div>`;
          if (x.skipped) return `<div class="tc wait"><div class="h"><b>－ テスト${i + 1}</b><span style="color:var(--dim)">（前のテストで止まったので未実行）</span></div></div>`;
          const ok = x.pass;
          return `<div class="tc ${ok ? 'ok' : 'ng'}"><div class="h"><b>${ok ? '✓' : '✗'} テスト${i + 1}</b><span style="color:var(--dim)">${ok ? 'ACCESS OK' : x.timeout ? 'TIMEOUT' : x.trap ? 'RUNTIME ERROR' : 'WRONG OUTPUT'}</span></div>
            ${ok ? '' : `<div class="io"><div><span>入力</span><pre>${esc(t[0].replace(/\n$/, '')) || '（なし）'}</pre></div><div><span>正しい出力</span><pre>${esc(CB_JUDGE.norm(t[1])) || '（なし）'}</pre></div><div><span>きみの出力</span><pre>${diffMark(x.out, t[1]) || '<span style="color:var(--dim)">（何も出ていない）</span>'}</pre></div></div>${runNote(x)}`}</div>`;
        }).join('')}</div>${lastErr.length ? `<p class="lock-note">警告が ${lastErr.length} 個あるよ（エラー解説タブ）</p>` : ''}`;
      };
      setCon('res'); lastRes = draw; draw();
      const res = await CC.run(r.wasm, s.tests.map(t => t[0]), {
        timeout: 4000,
        onResult: (i, x) => { x.pass = !x.trap && !x.limit && CB_JUDGE.same(x.out, s.tests[i][1]); cards[i] = x; $('#rmsg').textContent = `判定中… ${i + 1} / ${s.tests.length}`; draw(); },
      });
      res.forEach((x, i) => { if (!cards[i]) { x.pass = false; cards[i] = x; } });
      draw();
      const passN = cards.filter(x => x && x.pass).length;
      if (passN === s.tests.length) { $('#rmsg').textContent = `全テスト正解！`; win(s); }
      else { $('#rmsg').textContent = `${passN} / ${s.tests.length} 正解。赤いところを見てみよう`; SND.ng(); }
    } catch (e) {
      $('#rmsg').textContent = 'うまく動かなかった：' + e.message;
    } finally { running = false; }
  }

  // ================= クリア =================
  function win(s) {
    const first = !S.clear[s.id];
    S.clear[s.id] = 1; save(true); report();
    const ch = s.ch, chClear = chDone(ch), last = ch.id === CH[CH.length - 1].id;
    const next = ALL[s.idx + 1];
    drawLeft();
    if (s.t === 'boss' && first) {
      SND.clear();
      const end = last && chClear;
      dialog(`<h2 class="glow">${end ? 'SYSTEM BREACHED' : 'SECTOR CLEAR'}</h2>
        <p style="text-align:center;color:var(--r)">${esc(ch.bossName)} ── 撃破</p>
        <p style="text-align:center">${end ? 'ZERO：…やったな。コアは落ちた。<br>きみはもう、自分の手でコードを書いて、どんなシステムでも組み立てられる。<br>おつかれさま、ハッカー。' : `ZERO：セクター${ch.id}「${esc(ch.name)}」を制圧した。<br>次のセクターへの回線が開いたぞ。`}</p>
        <p style="text-align:center;color:var(--dim);font-size:13px">突破 ${nClear()} / ${ALL.length} ステージ</p>
        <div class="row"><button class="btn c" id="dAns">模範解答を見る</button>${next ? `<button class="btn big" id="dNext">次のセクターへ ▶</button>` : ''}<button class="btn" id="dMap">マップへ</button></div>`, true);
    } else {
      SND.ok();
      dialog(`<h2 class="glow">ACCESS GRANTED</h2>
        <p style="text-align:center">${esc(s.id)}「${esc(s.title)}」突破！${first ? '' : '（復習クリア）'}</p>
        <p style="text-align:center;color:var(--dim);font-size:13px">テスト ${s.tests.length} / ${s.tests.length} 正解　ヒント ${S.hint[s.id] || 0} 回　突破 ${nClear()} / ${ALL.length}</p>
        <div class="row"><button class="btn c" id="dAns">模範解答を見る</button>${next && stOpen(next) ? `<button class="btn big" id="dNext">次へ ▶ <kbd>Enter</kbd></button>` : ''}<button class="btn" id="dMap">マップへ</button></div>`);
    }
    const dn = $('#dNext'); if (dn) { dn.onclick = () => { closeDlg(); if (next.ch !== s.ch) openMap(next.ch.id); else enterStage(next); }; setTimeout(() => dn.focus(), 50); }
    $('#dAns').onclick = () => { closeDlg(); leftTab = 'ans'; drawLeft(); };
    $('#dMap').onclick = () => { closeDlg(); curStage = null; openMap(next && next.ch !== s.ch && chOpen(next.ch) ? next.ch.id : s.ch.id); };
  }
  function dialog(html, boss) { const d = $('#dlg'), b = $('#dbox'); b.className = 'box' + (boss ? ' r' : ''); b.innerHTML = html; d.classList.add('on'); }
  function closeDlg() { $('#dlg').classList.remove('on'); if (cur === 'stage') ta.focus(); }
  $('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') closeDlg(); });

  // ================= キー操作 =================
  addEventListener('keydown', e => {
    if ($('#dlg').classList.contains('on')) { if (e.key === 'Escape') closeDlg(); return; }
    if (document.querySelector('.grk-dlg')) return;
    if (cur === 'map') mapKey(e);
    else if (cur === 'title' && e.key === 'Enter') $('#bStart').click();
    else if (cur === 'stage' && (e.ctrlKey || e.metaKey) && e.key === 'Enter' && document.activeElement !== ta) { e.preventDefault(); if (e.shiftKey) tryRun(); else judge(); }
  });
  addEventListener('resize', () => { if (cur === 'stage') paint(); });

  drawTitle();
  report();
  // 2回目からはタイトルの時点で裏で読み込みはじめる（キャッシュから速い）
  if (nClear() > 0) setTimeout(() => startCC().catch(() => {}), 300);
})();

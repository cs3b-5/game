// CODE://BREAK 判定まわり（ゲーム本体とチェック用ページで共通）
(function () {
  // 文字列の先頭の改行1つだけ取る（ステージデータを書きやすくするため）
  const strip1 = s => String(s || '').replace(/^\r?\n/, '');
  // くらべるときの整え方：改行コードをそろえ、行末の空白と最後の空行を消す
  const norm = s => String(s || '').replace(/\r\n?/g, '\n').split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n+$/, '');
  const same = (out, exp) => norm(out) === norm(exp);
  // ステージ一覧をならべて番号をつける
  function build(chapters) {
    const list = [];
    chapters.sort((a, b) => a.id - b.id);
    for (const ch of chapters) {
      ch.stages.forEach((s, i) => {
        s.id = ch.id + '-' + (i + 1);
        s.ch = ch; s.no = i + 1; s.lang = s.lang || ch.lang;
        s.code = strip1(s.code); s.ans = strip1(s.ans);
        s.tests = s.tests.map(([i, o]) => [strip1(i) + (i && !/\n$/.test(i) ? '\n' : ''), o]);
        s.idx = list.length; list.push(s);
      });
    }
    return list;
  }
  window.CB_JUDGE = { norm, same, build };
})();

// CODE://BREAK よく出るエラーのかみくだいた説明
// コンパイラの英語メッセージ（clang / wasm-ld）に合わせて、日本語の説明を出す
(function () {
  const E = [
    [/expected ';'/, 'セミコロン [;] がない', '命令の終わりに ; をつけわすれていない？ エラーの行か、その1つ前の行の最後を見てみよう。'],
    [/use of undeclared identifier '(cout|cin|endl|string|vector|map|set)'/, '$1 が見つからない', 'C++ の道具を使うには #include と「using namespace std;」が必要。または std::$1 と書こう。'],
    [/use of undeclared identifier '(\w+)'/, '「$1」なんて知らない、と言われた', '変数や関数の名前のスペルミス、大文字小文字のちがい、または使う前に宣言（int $1; など）していない可能性がある。{ } の外で作った変数は使えないことにも注意。'],
    [/implicit declaration of function '(printf|scanf|puts|getchar|fgets)'/, '$1 の準備がない', 'いちばん上に #include <stdio.h> を書こう。'],
    [/implicit declaration of function '(strlen|strcpy|strcat|strcmp|strcspn|strncpy)'/, '$1 の準備がない', 'いちばん上に #include <string.h> を書こう。'],
    [/implicit declaration of function '(malloc|free|calloc|realloc|abs|exit|atoi)'/, '$1 の準備がない', 'いちばん上に #include <stdlib.h> を書こう。'],
    [/implicit declaration of function '(toupper|tolower|isdigit|isalpha|isupper|islower|isspace)'/, '$1 の準備がない', 'いちばん上に #include <ctype.h> を書こう。'],
    [/implicit declaration of function '(\w+)'/, '関数 $1 が先に書かれていない', '関数は、使う場所（main など）より上に書こう。名前のスペルミスもたしかめて。'],
    [/use of undeclared identifier|undeclared identifier/, '知らない名前がある', '名前のスペルミスか、宣言わすれ。'],
    [/unknown type name '(\w+)'/, '「$1」という型を知らない', '型の名前のまちがい（Int → int など）か、struct / typedef / #include がたりない。'],
    [/expected '\}'|expected '\)'|expected '\]'/, 'かっこが閉じていない', '{ ( [ の数と、} ) ] の数が合っているか数えてみよう。'],
    [/extraneous closing brace/, '} が多すぎる', 'どこかで } を1つ多く書いている。'],
    [/expected expression/, 'ここに値か式が来るはず', '書きかけの式や、余計な記号（,, や ;; など）がないか見てみよう。'],
    [/expected identifier or '\('/, '書く場所がおかしい', '関数の外に命令を書いていない？ ふつうの命令は main などの { } の中に書く。'],
    [/expected unqualified-id/, '書く場所がおかしい', '関数の外に命令を書いていないか、かっこの数がずれていないか見てみよう。'],
    [/redefinition of '(\w+)'/, '「$1」を2回作っている', '同じ名前の変数や関数を2回宣言している。2回目は int をつけずに、代入だけにしよう。'],
    [/too few arguments to function call/, '関数にわたす値が少ない', '関数が受けとる数（引数の数）と、呼ぶときにわたしている数が合っているか見よう。'],
    [/too many arguments to function call/, '関数にわたす値が多い', '関数が受けとる数より多くわたしている。'],
    [/no matching function for call to '(\w+)'/, '合う $1 がない', 'わたしている値の数や型が、関数の作りと合っていない。'],
    [/no member named '(\w+)'/, '「$1」というメンバはない', '構造体やクラスの中のメンバ名のスペルミス、または作りわすれ。'],
    [/is a private member|is private within this context|'\w+' is a private/, 'private なメンバにさわっている', 'private: のメンバはクラスの外から使えない。public: なメンバ関数を通して使おう。'],
    [/member reference type .* is a pointer; (did you mean|maybe you meant) to use '->'/, '. じゃなくて -> を使う', 'ポインタから構造体のメンバを使うときは p->x と書く。'],
    [/member reference type .* is not a pointer/, '-> じゃなくて . を使う', 'ポインタではないので p.x と書こう。'],
    [/call to (implicitly-)?deleted (copy )?constructor/, 'コピーできないものをコピーしている', 'unique_ptr などはコピーできない。std::move で移すか、参照（&）でわたそう。'],
    [/missing terminating '"' character|missing terminating ' character/, '文字列のクォートが閉じていない', '" や \' を閉じわすれている。'],
    [/invalid operands to binary expression/, 'その組み合わせでは計算できない', '型がちがうもの同士を計算している（文字列と数を + など）。演算子を作っていない型かもしれない。'],
    [/incompatible (integer to pointer|pointer to integer)/, '数とポインタがまざっている', '& や * のつけわすれ、つけすぎがないか見てみよう。scanf の & は文字列（char 配列）にはいらない。'],
    [/incompatible pointer types/, 'ポインタの型が合っていない', 'わたしているものの型と、受けとる側の型を見くらべよう。'],
    [/format specifies type '(\w+ ?\*?)' but the argument has type '([^']+)'/, '% の書式と値の型が合っていない', '書式は「$1」用なのに、わたしているのは「$2」。int は %d、double は printf では %f（scanf では %lf）、文字列は %s、long long は %lld。'],
    [/more '%' conversions than data arguments/, '% の数より値が少ない', 'printf の %d などの数だけ、うしろに値を書こう。'],
    [/data argument not used by format string/, '値が多すぎる', 'printf の % の数より、うしろの値のほうが多い。'],
    [/using the result of an assignment as a condition/, 'if の中で = を使っている', 'くらべるときは == （= が2つ）。= 1つは代入になる。'],
    [/control (reaches|may reach) end of non-void function/, 'return をわすれているかも', '値を返す関数なのに、最後まで来ても return がない道がある。'],
    [/non-void function '(\w+)' should return a value/, 'return に値がない', '$1 は値を返す関数なので、return のうしろに値を書こう。'],
    [/void function '(\w+)' should not return a value/, 'void なのに値を返している', 'void 関数では return; だけにするか、返す型を int などに変えよう。'],
    [/variable '(\w+)' is uninitialized when used/, '「$1」に値を入れる前に使っている', '中身がでたらめな状態。最初に = 0 などで値を入れよう。'],
    [/unused variable '(\w+)'/, '「$1」を作ったけど使っていない', 'これは警告（実行はできる）。いらなければ消してOK。'],
    [/expression result unused/, '計算した結果を使っていない', 'これは警告。代入（=）や printf をわすれていない？'],
    [/array index \d+ is past the end of the array/, '配列のはみ出し', '配列の番号は 0 から「大きさ - 1」まで。a[5] の配列で a[5] は使えない。'],
    [/cannot initialize|cannot convert|no viable conversion/, '型を変換できない', '入れようとしている値の型と、箱の型が合っていない。'],
    [/assigning to '([^']+)' from incompatible type '([^']+)'/, '型が合わない代入', '「$2」を「$1」の箱に入れようとしている。'],
    [/array type '[^']+' is not assignable/, '配列にまるごと代入はできない', '文字列のコピーは strcpy(a, b) を使おう。'],
    [/allocating an object of abstract class type/, '抽象クラスは作れない', '= 0 の関数（純粋仮想関数）を、子クラスで全部 override しているか見よう。'],
    [/'(\w+)' marked 'override' but does not override/, 'override したつもりが、できていない', '親クラスの関数と、名前・引数・const が全部同じか見くらべよう。'],
    [/cannot jump from switch statement to this case label/, 'case の中で変数を作っている', 'case の中で変数を作るときは { } でかこもう。'],
    [/main' must return 'int'/, 'main は int を返す', 'void main ではなく int main と書こう。'],
    [/undefined symbol: main/, 'main 関数がない', 'プログラムは int main() から始まる。main を消したり名前をまちがえたりしていない？'],
    [/undefined symbol: (\S+)/, '「$1」の中身が見つからない', '宣言だけして中身（{ } の部分）を書いていない関数があるか、名前のスペルがちがう。'],
    [/cannot use 'throw' with exceptions disabled|cannot use 'try' with exceptions disabled/, '例外（try / throw）は使えない', 'このゲームのコンパイラは例外に対応していない。if で調べて返す書き方にしよう。'],
    [/'(\w+(\.h)?)' file not found/, '「$1」というファイルがない', '#include の名前のまちがい。C なら stdio.h、C++ なら iostream など。'],
  ];
  // 実行時のエラー
  const RT = [
    [/memory access out of bounds/, 'メモリのはみ出し（セグメンテーション違反）', '配列の外、NULL ポインタ、free したあとのメモリなど、使ってはいけない場所にさわった。配列の番号や、scanf の & を見なおそう。'],
    [/divide by zero|division by zero/, '0 で割った', '整数を 0 で割ることはできない。割る前に 0 かどうか調べよう。'],
    [/integer overflow/, '数があふれた', '計算の途中で、型に入りきらない大きさになった。'],
    [/unreachable|abort/, 'プログラムが強制終了した', 'assert に引っかかったか、ライブラリが異常を見つけて止めた（vector のはみ出しなど）。'],
    [/^stack:|call stack|Maximum call stack/, '再帰が深すぎる（スタックオーバーフロー）', '再帰の「終わりの条件」が正しいか見よう。終わらない再帰になっていない？'],
  ];
  const fill = (s, m) => s.replace(/\$(\d)/g, (_, i) => m[+i] || '');
  // コンパイラの出力 → [{line, col, kind, msg, title, text}]
  function explain(log) {
    const out = [];
    for (const raw of String(log || '').split('\n')) {
      let m = raw.match(/^main\.(?:c|cpp):(\d+):(\d+):\s*(error|warning|fatal error):\s*(.*)$/);
      let line = 0, col = 0, kind = 'error', msg = raw.trim();
      if (m) { line = +m[1]; col = +m[2]; kind = m[3].startsWith('fatal') ? 'error' : m[3]; msg = m[4]; }
      else if (/wasm-ld: error:/.test(raw)) msg = raw.replace(/^.*wasm-ld: error:\s*(main\.o: )?/, '');
      else continue;
      let hit = null;
      for (const [re, t, x] of E) { const mm = msg.match(re); if (mm) { hit = { title: fill(t, mm), text: fill(x, mm) }; break; } }
      out.push({ line, col, kind, msg, title: hit ? hit.title : (kind === 'warning' ? '警告（実行はできる）' : 'エラー'), text: hit ? hit.text : '英語のメッセージの行番号のあたりを見てみよう。わからなければヒントも見てね。', known: !!hit });
    }
    return out;
  }
  function runtime(trap) {
    for (const [re, t, x] of RT) if (re.test(trap)) return { title: t, text: x };
    return { title: '実行中のエラー', text: 'プログラムが途中で止まった。' };
  }
  window.CB_ERR = { explain, runtime };
})();

// CODE://BREAK ステージ（第1〜5章：C言語の入門）
// t: teach（教える：解説＋ヒント3つ）/ think（考える：ヒント1つ）/ boss
// tests: [入力, 期待する出力]。出力は行末の空白と最後の空行を無視してくらべる
// lesson の書き方：空行で段落、>>> と <<< の間はコード、[[ ]] は短いコード、** ** は強調
(function () {
  const R = String.raw;
  const C = window.CB_CHAPTERS = window.CB_CHAPTERS || [];

  C.push({
    id: 1, name: '起動シーケンス', sub: 'printf・計算・変数', lang: 'c', bossName: 'GATEKEEPER',
    intro: ['ZERO：聞こえる？ 回線はつながった。', 'まずは端末に文字を出すところからだ。printf で起動しよう。'],
    stages: [
      {
        t: 'teach', title: 'ハロー、システム',
        lesson: R`C言語のプログラムは、[[main]] という場所から動きはじめる。まずはこの形をまるごと覚えよう。
>>>
#include <stdio.h>

int main(void) {
    printf("Hello\n");
    return 0;
}
<<<
**#include <stdio.h>** … 画面に出す道具（printf）を使うための準備。

**printf("…");** … " " の中の文字を画面に出す。最後の [[;]]（セミコロン）は「命令おわり」の印。わすれるとエラーになる。

**\n** … 改行（次の行へ）。バックスラッシュ（\）と n の2文字で1つの意味になる。日本語キーボードでは ¥ キーで \ が出るよ。

**return 0;** … 「問題なく終わった」という合図。`,
        task: R`「Hello, World!」と1行出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    // ↓ この行の " " の中を書きかえよう
    printf("\n");
    return 0;
}
`,
        tests: [['', 'Hello, World!']],
        hints: ['printf の " " の中に Hello, World! と書くよ。', '大文字・小文字、カンマ「,」と空白、「!」まで、ぴったり同じにしよう。', R`printf("Hello, World!\n");`],
        ans: R`#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
`,
      },
      {
        t: 'think', title: '起動ログ',
        task: R`次の3行をそのまま出力しよう。
>>>
SYSTEM
BOOT
OK
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['', 'SYSTEM\nBOOT\nOK']],
        hints: [R`printf を3回使ってもいいし、1つの printf に \n を3つ入れてもいい。`],
        ans: R`#include <stdio.h>

int main(void) {
    printf("SYSTEM\n");
    printf("BOOT\n");
    printf("OK\n");
    return 0;
}
`,
      },
      {
        t: 'teach', title: '数字と計算',
        lesson: R`printf で数字を出すときは **%d** を使う。%d のところに、うしろに書いた数が入る。
>>>
printf("%d\n", 42);      // 42
printf("%d\n", 3 + 4);   // 7
<<<
計算に使う記号はこれ。
>>>
+  たし算      3 + 4  → 7
-  ひき算      3 - 4  → -1
*  かけ算      3 * 4  → 12
/  わり算      7 / 2  → 3   （整数どうしは小数を切り捨て）
%  あまり      7 % 2  → 1
<<<
かけ算は × ではなく [[*]]（アスタリスク）。わり算は ÷ ではなく [[/]]。`,
        task: R`7 と 5 の「たし算」「ひき算」「かけ算」の答えを、1行に1つずつ出力しよう。
>>>
12
2
35
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    printf("%d\n", 7 + 5);
    // ひき算とかけ算も出そう

    return 0;
}
`,
        tests: [['', '12\n2\n35']],
        hints: ['たし算の行をまねして、+ を - にした行を作ろう。', 'かけ算は * だよ。', R`printf("%d\n", 7 - 5);
printf("%d\n", 7 * 5);`],
        ans: R`#include <stdio.h>

int main(void) {
    printf("%d\n", 7 + 5);
    printf("%d\n", 7 - 5);
    printf("%d\n", 7 * 5);
    return 0;
}
`,
      },
      {
        t: 'think', title: '割り算の残りカス',
        task: R`17 を 5 で割った「商（整数の答え）」と「あまり」を、1行ずつ出力しよう。
>>>
3
2
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['', '3\n2']],
        hints: ['整数どうしの / は切り捨て、% はあまり。'],
        ans: R`#include <stdio.h>

int main(void) {
    printf("%d\n", 17 / 5);
    printf("%d\n", 17 % 5);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '変数という箱',
        lesson: R`数をしまっておく「箱」が **変数**。整数を入れる箱は [[int]] で作る。
>>>
int a = 10;   // a という箱を作って 10 を入れる
int b = 3;
printf("%d\n", a + b);   // 13
<<<
1つの printf に %d をいくつも書ける。うしろの値が順番に入る。
>>>
printf("%d と %d\n", a, b);   // 10 と 3
<<<
**注意**：printf の中で % の記号そのものを出したいときは **%%** と書く。
>>>
printf("100%%\n");   // 100%
<<<`,
        task: R`変数 x と y を使って、「8 + 5 = 13」と出力しよう。（数字を直接書かずに、x と y と x + y を使うこと）`,
        code: R`#include <stdio.h>

int main(void) {
    int x = 8;
    int y = 5;
    printf("%d + %d = %d\n", /* ここに3つ */);
    return 0;
}
`,
        tests: [['', '8 + 5 = 13']],
        hints: ['%d が3つあるので、うしろにも値を3つ、カンマで区切って書く。', '1つ目は x、2つ目は y、3つ目は x + y。', R`printf("%d + %d = %d\n", x, y, x + y);`],
        ans: R`#include <stdio.h>

int main(void) {
    int x = 8;
    int y = 5;
    printf("%d + %d = %d\n", x, y, x + y);
    return 0;
}
`,
      },
      {
        t: 'think', title: 'タイマー解析',
        task: R`変数 sec に 3725 秒が入っている。これを「時間・分・秒」に分けて、次の形で出力しよう。
>>>
1h 2m 5s
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int sec = 3725;

    return 0;
}
`,
        tests: [['', '1h 2m 5s']],
        hints: ['1時間は3600秒、1分は60秒。sec / 3600 で時間、(sec % 3600) / 60 で分、sec % 60 で秒。'],
        ans: R`#include <stdio.h>

int main(void) {
    int sec = 3725;
    int h = sec / 3600;
    int m = (sec % 3600) / 60;
    int s = sec % 60;
    printf("%dh %dm %ds\n", h, m, s);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '値の書きかえ',
        lesson: R`変数の中身は、あとから書きかえられる。[[=]] は「右の値を左の箱に入れる」という意味（等しいではない）。
>>>
int hp = 100;
hp = hp - 30;   // hp は 70 になる
<<<
よく使う短い書き方がある。
>>>
hp += 15;   // hp = hp + 15 と同じ
hp -= 10;   // hp = hp - 10
hp *= 2;    // hp = hp * 2
hp /= 4;    // hp = hp / 4
hp++;       // hp = hp + 1
hp--;       // hp = hp - 1
<<<`,
        task: R`hp は最初 100。次の順に変えて、変えるたびに hp を1行ずつ出力しよう。

1. 30 ダメージを受ける（-30）
2. 15 回復する（+15）
3. 2倍になる
>>>
70
85
170
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int hp = 100;
    hp -= 30;
    printf("%d\n", hp);
    // つづきを書こう

    return 0;
}
`,
        tests: [['', '70\n85\n170']],
        hints: ['回復は hp += 15;', '2倍は hp *= 2;', R`hp += 15;
printf("%d\n", hp);
hp *= 2;
printf("%d\n", hp);`],
        ans: R`#include <stdio.h>

int main(void) {
    int hp = 100;
    hp -= 30;
    printf("%d\n", hp);
    hp += 15;
    printf("%d\n", hp);
    hp *= 2;
    printf("%d\n", hp);
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：ゲートキーパー',
        task: R`門番が演算テストを出してきた。a = 7、b = 3 のとき、次の5行をぴったり出力しよう（数字は a と b から計算すること）。
>>>
a + b = 10
a - b = 4
a * b = 21
a / b = 2
a % b = 1
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int a = 7;
    int b = 3;

    return 0;
}
`,
        tests: [['', 'a + b = 10\na - b = 4\na * b = 21\na / b = 2\na % b = 1']],
        hints: ['最後の行の % は、printf の中では %% と書かないと出ない。'],
        ans: R`#include <stdio.h>

int main(void) {
    int a = 7;
    int b = 3;
    printf("a + b = %d\n", a + b);
    printf("a - b = %d\n", a - b);
    printf("a * b = %d\n", a * b);
    printf("a / b = %d\n", a / b);
    printf("a %% b = %d\n", a % b);
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 2, name: '入力ポート', sub: 'scanf・小数・文字', lang: 'c', bossName: 'CHANGE MACHINE',
    intro: ['ZERO：ここからは外からデータが流れてくる。', 'scanf で受けとって、正しく返せ。入力は毎回ちがうぞ。'],
    stages: [
      {
        t: 'teach', title: '入力を受けとる',
        lesson: R`キーボード（入力）から数を読みこむには **scanf** を使う。
>>>
int n;
scanf("%d", &n);   // 整数を1つ読んで n に入れる
<<<
**&n** の [[&]] をわすれないこと！「n の場所に書きこんで」という意味。（くわしくはポインタの章で）

このゲームの判定では、毎回ちがう入力が流れてくる。答えの数字を直接 printf してもダメ。読んだ値から計算しよう。`,
        task: R`整数 n を1つ読みこんで、その2倍を出力しよう。
>>>
入力：5
出力：10
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // n の2倍を出力

    return 0;
}
`,
        tests: [['5', '10'], ['21', '42'], ['0', '0'], ['-7', '-14']],
        hints: ['n * 2 を printf で出す。', '%d と \\n をわすれずに。', R`printf("%d\n", n * 2);`],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", n * 2);
    return 0;
}
`,
      },
      {
        t: 'think', title: '2つの信号',
        task: R`整数 a と b を読みこんで、1行目に a + b、2行目に a × b を出力しよう。
>>>
入力：3 4
出力：
7
12
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['3 4', '7\n12'], ['10 -2', '8\n-20'], ['0 9', '9\n0'], ['100 100', '200\n10000']],
        hints: [R`scanf("%d %d", &a, &b); で2つまとめて読める。`],
        ans: R`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\n", a + b);
    printf("%d\n", a * b);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '小数 double',
        lesson: R`小数を入れる箱は **double**。読みこみと表示で書き方がちがうので注意。
>>>
double r;
scanf("%lf", &r);        // 読むときは %lf（エル・エフ）
printf("%f\n", r);       // 出すときは %f → 2.500000
printf("%.2f\n", r);     // 小数第2位まで → 2.50
<<<
[[%.1f]] なら小数第1位まで、[[%.3f]] なら第3位まで（四捨五入される）。

**ポイント**：整数どうしの割り算は切り捨てになる（7 / 2 → 3）。小数で答えがほしいときは [[7 / 2.0]] のように、どちらかを小数にする。`,
        task: R`円の半径 r（小数のこともある）を読みこんで、面積 r × r × 3.14 を小数第2位まで出力しよう。
>>>
入力：2
出力：12.56
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    double r;
    // r を読みこんで、面積を出す

    return 0;
}
`,
        tests: [['2', '12.56'], ['7', '153.86'], ['1.2', '4.52'], ['10', '314.00']],
        hints: [R`読みこみは scanf("%lf", &r);`, R`表示は printf("%.2f\n", ...);`, R`scanf("%lf", &r);
printf("%.2f\n", r * r * 3.14);`],
        ans: R`#include <stdio.h>

int main(void) {
    double r;
    scanf("%lf", &r);
    printf("%.2f\n", r * r * 3.14);
    return 0;
}
`,
      },
      {
        t: 'think', title: '平均値フィルタ',
        task: R`整数を3つ読みこんで、その平均を小数第1位まで出力しよう。
>>>
入力：80 90 75
出力：81.7
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['80 90 75', '81.7'], ['100 100 100', '100.0'], ['1 2 2', '1.7'], ['0 0 1', '0.3']],
        hints: ['合計を 3 ではなく 3.0 で割ると、小数の答えになる。表示は %.1f。'],
        ans: R`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%.1f\n", (a + b + c) / 3.0);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '型を変える（キャスト）',
        lesson: R`int の変数どうしを割ると、答えは切り捨てられる。
>>>
int a = 7, b = 2;
printf("%d\n", a / b);   // 3
<<<
小数の答えがほしいときは、**(double)** をつけて「小数としてあつかって」と伝える。これを **キャスト** という。
>>>
printf("%f\n", (double)a / b);   // 3.500000
<<<
[[(double)(a / b)]] と書くと、先に切り捨ててから小数になるので 3.000000 になってしまう。かっこの位置に注意！`,
        task: R`整数 a と b を読みこんで、a ÷ b を小数第3位まで出力しよう。
>>>
入力：7 2
出力：3.500
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    // (double) を使って割り算

    return 0;
}
`,
        tests: [['7 2', '3.500'], ['1 3', '0.333'], ['10 4', '2.500'], ['-9 4', '-2.250']],
        hints: ['(double)a / b で小数の割り算になる。', '表示は %.3f。', R`printf("%.3f\n", (double)a / b);`],
        ans: R`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%.3f\n", (double)a / b);
    return 0;
}
`,
      },
      {
        t: 'think', title: '温度センサー',
        task: R`摂氏の温度 C（整数）を読みこんで、華氏 F = C × 9 ÷ 5 + 32 を小数第1位まで出力しよう。
>>>
入力：37
出力：98.6
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['37', '98.6'], ['0', '32.0'], ['100', '212.0'], ['-40', '-40.0'], ['1', '33.8']],
        hints: ['C * 9 / 5 は整数の割り算で切り捨てられる。9.0 や 5.0 を使おう。'],
        ans: R`#include <stdio.h>

int main(void) {
    int c;
    scanf("%d", &c);
    printf("%.1f\n", c * 9.0 / 5.0 + 32);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '文字 char',
        lesson: R`1文字を入れる箱は **char**。文字は [['A']] のようにシングルクォートでかこむ。
>>>
char c = 'A';
printf("%c\n", c);    // A
printf("%d\n", c);    // 65（文字の番号）
printf("%c\n", c + 1); // B
<<<
コンピュータの中では、文字は番号（文字コード）で覚えられている。'A' は 65、'B' は 66 …と並んでいるので、+1 すると次の文字になる。

文字を読むときは [[scanf(" %c", &c);]]。%c の前の空白は「前の改行や空白を読みとばす」ための工夫。`,
        task: R`1文字読みこんで、その文字・文字コード・次の文字を1行ずつ出力しよう。
>>>
入力：A
出力：
A
65
B
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    char c;
    scanf(" %c", &c);
    // 3行出力

    return 0;
}
`,
        tests: [['A', 'A\n65\nB'], ['a', 'a\n97\nb'], ['0', '0\n48\n1'], ['x', 'x\n120\ny']],
        hints: ['文字として出すのは %c、番号として出すのは %d。', '次の文字は c + 1 を %c で出す。', R`printf("%c\n", c);
printf("%d\n", c);
printf("%c\n", c + 1);`],
        ans: R`#include <stdio.h>

int main(void) {
    char c;
    scanf(" %c", &c);
    printf("%c\n", c);
    printf("%d\n", c);
    printf("%c\n", c + 1);
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：おつりマシン',
        task: R`値段 price と、はらったお金 paid を読みこむ。1行目におつり、そのあと 1000円札・500円玉・100円玉・50円玉・10円玉・1円玉が何枚になるか（できるだけ枚数が少なくなるように）を出力しよう。
>>>
入力：1234 5000
出力：
3766
1000:3
500:1
100:2
50:1
10:1
1:6
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['1234 5000', '3766\n1000:3\n500:1\n100:2\n50:1\n10:1\n1:6'], ['100 100', '0\n1000:0\n500:0\n100:0\n50:0\n10:0\n1:0'], ['999 1000', '1\n1000:0\n500:0\n100:0\n50:0\n10:0\n1:1'], ['1 10000', '9999\n1000:9\n500:1\n100:4\n50:1\n10:4\n1:9']],
        hints: ['おつりを 1000 で割った商が1000円札の枚数。あまり（% 1000）を次の 500 で割って…とくり返す。'],
        ans: R`#include <stdio.h>

int main(void) {
    int price, paid;
    scanf("%d %d", &price, &paid);
    int r = paid - price;
    printf("%d\n", r);
    printf("1000:%d\n", r / 1000); r %= 1000;
    printf("500:%d\n", r / 500); r %= 500;
    printf("100:%d\n", r / 100); r %= 100;
    printf("50:%d\n", r / 50); r %= 50;
    printf("10:%d\n", r / 10); r %= 10;
    printf("1:%d\n", r);
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 3, name: 'ファイアウォール', sub: 'if・else・switch', lang: 'c', bossName: 'FIREWALL',
    intro: ['ZERO：防壁だ。条件によって通すか止めるか、判断が必要になる。', 'if 文で分岐を組み立てろ。'],
    stages: [
      {
        t: 'teach', title: 'もしも if',
        lesson: R`「もし〜なら」をするのが **if** 文。
>>>
if (n >= 100) {
    printf("big\n");
} else {
    printf("small\n");
}
<<<
( ) の中の条件が正しいと { } の中を、ちがうと else のほうを実行する。

くらべる記号：
>>>
a == b   a と b が等しい（= を2つ！）
a != b   等しくない
a <  b   a が b より小さい
a <= b   a が b 以下
a >  b   a が b より大きい
a >= b   a が b 以上
<<<
**注意**：[[if (a = 5)]] のように = を1つにすると「代入」になってしまう。くらべるときは [[==]]。`,
        task: R`整数 n を読みこんで、100 以上なら ACCESS、そうでなければ DENIED と出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (/* 条件 */) {
        printf("ACCESS\n");
    } else {

    }
    return 0;
}
`,
        tests: [['100', 'ACCESS'], ['99', 'DENIED'], ['250', 'ACCESS'], ['-5', 'DENIED']],
        hints: ['100 以上は n >= 100。', 'else の中に DENIED を出す printf を書く。', R`if (n >= 100) {
    printf("ACCESS\n");
} else {
    printf("DENIED\n");
}`],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n >= 100) {
        printf("ACCESS\n");
    } else {
        printf("DENIED\n");
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: '偶数キー',
        task: R`整数 n を読みこんで、偶数なら EVEN、奇数なら ODD と出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['4', 'EVEN'], ['7', 'ODD'], ['0', 'EVEN'], ['-3', 'ODD'], ['1000001', 'ODD']],
        hints: ['2 で割ったあまり（n % 2）が 0 なら偶数。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("EVEN\n");
    } else {
        printf("ODD\n");
    }
    return 0;
}
`,
      },
      {
        t: 'teach', title: '多段の分岐 else if',
        lesson: R`条件が3つ以上あるときは **else if** をつなげる。上から順番に調べて、最初に当てはまったところだけが実行される。
>>>
if (t >= 30) {
    printf("hot\n");
} else if (t >= 15) {
    printf("warm\n");
} else {
    printf("cold\n");
}
<<<
t が 35 なら、最初の条件で hot になって、残りは調べない。だから2つ目の条件に「30未満」を書かなくてもいい。`,
        task: R`点数 score を読みこんで、ランクを出力しよう。

・90 以上 → S
・70 以上 → A
・50 以上 → B
・それ以外 → C`,
        code: R`#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    if (score >= 90) {
        printf("S\n");
    }
    // else if をつなげよう

    return 0;
}
`,
        tests: [['95', 'S'], ['90', 'S'], ['70', 'A'], ['69', 'B'], ['50', 'B'], ['10', 'C']],
        hints: ['} のうしろに else if (score >= 70) { … } とつなぐ。', '最後は else { printf("C\\n"); }', R`if (score >= 90) {
    printf("S\n");
} else if (score >= 70) {
    printf("A\n");
} else if (score >= 50) {
    printf("B\n");
} else {
    printf("C\n");
}`],
        ans: R`#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    if (score >= 90) {
        printf("S\n");
    } else if (score >= 70) {
        printf("A\n");
    } else if (score >= 50) {
        printf("B\n");
    } else {
        printf("C\n");
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: '最大の信号',
        task: R`整数を3つ読みこんで、いちばん大きい数を出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['3 9 5', '9'], ['-1 -7 -3', '-1'], ['4 4 2', '4'], ['1 2 3', '3'], ['8 1 8', '8']],
        hints: ['max = a として、b のほうが大きければ max = b、c のほうが大きければ max = c、と順番に更新しよう。'],
        ans: R`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    printf("%d\n", max);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '条件をつなぐ && ||',
        lesson: R`条件を組み合わせる記号がある。
>>>
A && B   A かつ B（両方正しい）
A || B   A または B（どちらか正しい）
!A       A ではない
<<<
>>>
if (x >= 1 && x <= 9) { … }   // x が 1〜9 のとき
if (c == 'y' || c == 'Y') { … } // y か Y のとき
<<<
**うるう年** のルール：
・4 で割り切れる年はうるう年
・ただし 100 で割り切れる年はうるう年ではない
・ただし 400 で割り切れる年はうるう年`,
        task: R`西暦 y を読みこんで、うるう年なら YES、そうでなければ NO と出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    int y;
    scanf("%d", &y);
    if (/* うるう年の条件 */) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
`,
        tests: [['2024', 'YES'], ['1900', 'NO'], ['2000', 'YES'], ['2023', 'NO'], ['2100', 'NO'], ['2400', 'YES']],
        hints: ['「4で割り切れて、100で割り切れない」は (y % 4 == 0 && y % 100 != 0)。', 'それか「400で割り切れる」を || でつなぐ。', R`if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {`],
        ans: R`#include <stdio.h>

int main(void) {
    int y;
    scanf("%d", &y);
    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: '三角形の鍵',
        task: R`3本の棒の長さ a, b, c を読みこむ。三角形が作れるなら YES、作れないなら NO と出力しよう。
（どの2本をたしても、残りの1本より長いときだけ三角形になる）`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['3 4 5', 'YES'], ['1 2 3', 'NO'], ['5 1 1', 'NO'], ['7 7 7', 'YES'], ['2 10 9', 'YES'], ['1 1 10', 'NO']],
        hints: ['a + b > c && b + c > a && c + a > b'],
        ans: R`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    if (a + b > c && b + c > a && c + a > b) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'switch で分ける',
        lesson: R`1つの値によって行き先を分けるときは **switch** が便利。
>>>
switch (n) {
case 1:
    printf("one\n");
    break;
case 2:
    printf("two\n");
    break;
default:
    printf("other\n");
    break;
}
<<<
**case 値:** … n がその値のときにここから実行。
**break;** … switch から出る。わすれると、下の case まで続けて実行されてしまう！
**default:** … どの case にも当てはまらないとき。`,
        task: R`整数 n（1〜7）を読みこんで、曜日を出力しよう。1→MON 2→TUE 3→WED 4→THU 5→FRI 6→SAT 7→SUN。それ以外は ERROR。`,
        code: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    switch (n) {
    case 1:
        printf("MON\n");
        break;
    // つづきを書こう

    }
    return 0;
}
`,
        tests: [['1', 'MON'], ['3', 'WED'], ['7', 'SUN'], ['9', 'ERROR'], ['0', 'ERROR'], ['5', 'FRI']],
        hints: ['case 2: printf("TUE\\n"); break; のように7つ書く。', '最後に default: printf("ERROR\\n"); break;', R`case 2: printf("TUE\n"); break;
case 3: printf("WED\n"); break;
...
default: printf("ERROR\n"); break;`],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    switch (n) {
    case 1: printf("MON\n"); break;
    case 2: printf("TUE\n"); break;
    case 3: printf("WED\n"); break;
    case 4: printf("THU\n"); break;
    case 5: printf("FRI\n"); break;
    case 6: printf("SAT\n"); break;
    case 7: printf("SUN\n"); break;
    default: printf("ERROR\n"); break;
    }
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：ファイアウォール',
        task: R`「数 記号 数」の形の式を読みこんで、答えを出力する電卓を作ろう。記号は + - * / の4つ。

・/ は整数の割り算（切り捨て）
・0 で割ろうとしたら ERROR
・それ以外の記号なら ERROR
>>>
入力：3 + 4
出力：7
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);

    return 0;
}
`,
        tests: [['3 + 4', '7'], ['10 - 15', '-5'], ['6 * 7', '42'], ['17 / 5', '3'], ['5 / 0', 'ERROR'], ['2 ^ 3', 'ERROR']],
        hints: ['switch (op) で case \'+\': … と分けて、/ の中で b == 0 かどうかを if で調べる。'],
        ans: R`#include <stdio.h>

int main(void) {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);
    switch (op) {
    case '+': printf("%d\n", a + b); break;
    case '-': printf("%d\n", a - b); break;
    case '*': printf("%d\n", a * b); break;
    case '/':
        if (b == 0) printf("ERROR\n");
        else printf("%d\n", a / b);
        break;
    default: printf("ERROR\n"); break;
    }
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 4, name: 'ループ回路', sub: 'for・while・break', lang: 'c', bossName: 'PRIME LOOP',
    intro: ['ZERO：同じ処理を何百回もくり返す回路だ。', '手で書いてたら日が暮れる。ループを使え。'],
    stages: [
      {
        t: 'teach', title: 'for ループ',
        lesson: R`同じことを何回もくり返すときは **for** 文を使う。
>>>
for (int i = 1; i <= 5; i++) {
    printf("%d\n", i);
}
<<<
これで 1, 2, 3, 4, 5 が1行ずつ出る。( ) の中は3つの部分に分かれている。
>>>
int i = 1   … 最初に1回だけ：i を 1 にする
i <= 5      … これが正しいあいだくり返す
i++         … 1回終わるたびに i を1ふやす
<<<`,
        task: R`整数 n を読みこんで、1 から n までを1行ずつ出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (/* ここ */) {

    }
    return 0;
}
`,
        tests: [['3', '1\n2\n3'], ['5', '1\n2\n3\n4\n5'], ['1', '1']],
        hints: ['for (int i = 1; i <= n; i++)', 'ループの中で i を printf する。', R`for (int i = 1; i <= n; i++) {
    printf("%d\n", i);
}`],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        printf("%d\n", i);
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: '合計カウンター',
        task: R`整数 n を読みこんで、1 + 2 + … + n の合計を出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['10', '55'], ['1', '1'], ['100', '5050'], ['3', '6']],
        hints: ['sum = 0 を用意して、ループの中で sum += i; をくり返す。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) sum += i;
    printf("%d\n", sum);
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'while ループ',
        lesson: R`**while** は「条件が正しいあいだ、ずっとくり返す」。何回くり返すか先にわからないときに使う。
>>>
int n = 100;
while (n > 1) {
    n = n / 2;
    printf("%d\n", n);
}
<<<
中で n を変えないと、条件がずっと正しいままで **無限ループ** になる。（このゲームでは数秒で自動で止まるので安心して）

**コラッツの問題**：「偶数なら2で割る、奇数なら3倍して1たす」をくり返すと、どんな数もいつか 1 になる…と言われている。`,
        task: R`整数 n を読みこむ。n が 1 になるまで「偶数なら2で割る、奇数なら3倍して1たす」をくり返し、最初の n もふくめて、出てきた数を1行ずつ全部出力しよう。
>>>
入力：6
出力：
6
3
10
5
16
8
4
2
1
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", n);
    while (n != 1) {
        // 偶数なら2で割る、奇数なら3倍して1たす

        printf("%d\n", n);
    }
    return 0;
}
`,
        tests: [['6', '6\n3\n10\n5\n16\n8\n4\n2\n1'], ['1', '1'], ['7', '7\n22\n11\n34\n17\n52\n26\n13\n40\n20\n10\n5\n16\n8\n4\n2\n1'], ['16', '16\n8\n4\n2\n1']],
        hints: ['偶数かどうかは n % 2 == 0。', 'if (n % 2 == 0) n = n / 2; else n = n * 3 + 1;', R`if (n % 2 == 0) {
    n = n / 2;
} else {
    n = n * 3 + 1;
}`],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", n);
    while (n != 1) {
        if (n % 2 == 0) {
            n = n / 2;
        } else {
            n = n * 3 + 1;
        }
        printf("%d\n", n);
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: '桁のチェックサム',
        task: R`正の整数 n を読みこんで、各けたの数字の合計を出力しよう。
>>>
入力：1234
出力：10
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['1234', '10'], ['9', '9'], ['99999', '45'], ['1000', '1'], ['808', '16']],
        hints: ['n % 10 で一の位がとれる。n /= 10 で一の位を消せる。n が 0 になるまで while でくり返そう。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n, s = 0;
    scanf("%d", &n);
    while (n > 0) {
        s += n % 10;
        n /= 10;
    }
    printf("%d\n", s);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '二重ループ',
        lesson: R`ループの中にループを入れることができる。表や図形を作るときに使う。
>>>
for (int i = 1; i <= 3; i++) {       // 行
    for (int j = 1; j <= 4; j++) {   // 列
        printf("#");
    }
    printf("\n");
}
<<<
これで「####」が3行出る。外側の1回ごとに、内側がまるごと（4回）動く。

内側の回数を i によって変えると、形が変わる。たとえば [[j <= i]] にすると…？`,
        task: R`整数 n を読みこんで、* で直角三角形を出力しよう。
>>>
入力：3
出力：
*
**
***
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        // i 個の * を出して改行

    }
    return 0;
}
`,
        tests: [['3', '*\n**\n***'], ['1', '*'], ['5', '*\n**\n***\n****\n*****']],
        hints: ['内側のループは for (int j = 1; j <= i; j++)。', '内側で printf("*")、内側が終わったら printf("\\n")。', R`for (int j = 1; j <= i; j++) {
    printf("*");
}
printf("\n");`],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\n");
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: 'かけ算マトリクス',
        task: R`整数 n を読みこんで、n × n のかけ算の表を出力しよう。数と数のあいだは空白1つ。
>>>
入力：3
出力：
1 2 3
2 4 6
3 6 9
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['3', '1 2 3\n2 4 6\n3 6 9'], ['1', '1'], ['5', '1 2 3 4 5\n2 4 6 8 10\n3 6 9 12 15\n4 8 12 16 20\n5 10 15 20 25']],
        hints: ['i 行 j 列は i * j。printf("%d ", i * j) のように後ろに空白をつけてもOK（行の最後の空白は判定で無視される）。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            printf("%d ", i * j);
        }
        printf("\n");
    }
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'break と continue',
        lesson: R`ループを途中で操作する命令がある。
>>>
break;      … ループをすぐに終わらせる
continue;   … 今回の残りをとばして、次の回へ
<<<
「0 が来るまで読み続ける」ような処理は、わざと終わらないループにして break で抜けるとわかりやすい。
>>>
while (1) {          // 1 はずっと「正しい」
    scanf("%d", &x);
    if (x == 0) break;
    if (x < 0) continue;
    // x が正のときだけここに来る
}
<<<`,
        task: R`整数を次々に読みこむ。0 が来たら終わり。負の数は無視して、正の数だけの合計を出力しよう。
>>>
入力：5 -3 2 0
出力：7
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int x, sum = 0;
    while (1) {
        scanf("%d", &x);
        // 0 なら break、負なら continue

        sum += x;
    }
    printf("%d\n", sum);
    return 0;
}
`,
        tests: [['5 -3 2 0', '7'], ['0', '0'], ['1 2 3 -10 4 0 99', '10'], ['-1 -2 -3 0', '0']],
        hints: ['if (x == 0) break;', 'if (x < 0) continue;', R`if (x == 0) break;
if (x < 0) continue;`],
        ans: R`#include <stdio.h>

int main(void) {
    int x, sum = 0;
    while (1) {
        scanf("%d", &x);
        if (x == 0) break;
        if (x < 0) continue;
        sum += x;
    }
    printf("%d\n", sum);
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：プライムループ',
        task: R`整数 n を読みこんで、2 以上 n 以下の **素数**（1 と自分自身でしか割り切れない数）を、小さい順に空白区切りで1行に出力しよう。素数が1つもなければ何も出さない。
>>>
入力：10
出力：2 3 5 7
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['10', '2 3 5 7'], ['2', '2'], ['30', '2 3 5 7 11 13 17 19 23 29'], ['1', ''], ['50', '2 3 5 7 11 13 17 19 23 29 31 37 41 43 47']],
        hints: ['各 i について、2 から i-1 までに割り切れる数があるか二重ループで調べる。見つかったら「素数じゃない」印をつけて break。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 2; i <= n; i++) {
        int prime = 1;
        for (int j = 2; j * j <= i; j++) {
            if (i % j == 0) { prime = 0; break; }
        }
        if (prime) printf("%d ", i);
    }
    printf("\n");
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 5, name: 'メモリ配列', sub: '配列・並べかえ・2次元', lang: 'c', bossName: 'DUMP ANALYZER',
    intro: ['ZERO：メモリの中に、データが一列に並んでいる。', '配列を使えば、たくさんの値をまとめてあつかえる。'],
    stages: [
      {
        t: 'teach', title: '配列',
        lesson: R`同じ種類の箱をずらっと並べたものが **配列**。
>>>
int a[5];          // int の箱を5個（a[0]〜a[4]）
a[0] = 10;
a[4] = 50;
int b[3] = {1, 2, 3};   // 最初から値を入れる
<<<
**番号（添字）は 0 から始まる**。a[5] と書くと、5個目ではなく「6個目」になって、はみだしてしまう！

for ループと組み合わせるのが基本。
>>>
for (int i = 0; i < 5; i++) {
    scanf("%d", &a[i]);
}
<<<`,
        task: R`整数を5個読みこんで、逆の順番で1行ずつ出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    int a[5];
    for (int i = 0; i < 5; i++) {
        scanf("%d", &a[i]);
    }
    // 逆順に出力

    return 0;
}
`,
        tests: [['1 2 3 4 5', '5\n4\n3\n2\n1'], ['10 -20 30 0 7', '7\n0\n30\n-20\n10'], ['9 9 9 1 9', '9\n1\n9\n9\n9']],
        hints: ['i を 4 から 0 まで減らしていくループを書く。', 'for (int i = 4; i >= 0; i--)', R`for (int i = 4; i >= 0; i--) {
    printf("%d\n", a[i]);
}`],
        ans: R`#include <stdio.h>

int main(void) {
    int a[5];
    for (int i = 0; i < 5; i++) {
        scanf("%d", &a[i]);
    }
    for (int i = 4; i >= 0; i--) {
        printf("%d\n", a[i]);
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: '合計と最大',
        task: R`1行目に個数 n（1〜100）、2行目に n 個の整数がくる。合計と最大値を1行ずつ出力しよう。
>>>
入力：
4
3 8 -2 5
出力：
14
8
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int n;
    int a[100];

    return 0;
}
`,
        tests: [['4\n3 8 -2 5', '14\n8'], ['1\n-5', '-5\n-5'], ['5\n-1 -2 -3 -4 -5', '-15\n-1'], ['6\n1 100 2 99 3 98', '303\n100']],
        hints: ['最大値の最初の候補は 0 ではなく a[0] にしよう（全部マイナスのこともある）。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n;
    int a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int sum = 0, max = a[0];
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > max) max = a[i];
    }
    printf("%d\n%d\n", sum, max);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '配列の探索',
        lesson: R`配列の中から目的の値をさがすときは、前から順番に1つずつくらべる（**線形探索**）。
>>>
int pos = -1;           // 見つからなかったら -1 のまま
for (int i = 0; i < n; i++) {
    if (a[i] == x) {
        pos = i;
        break;          // 最初の1つが見つかったら終わり
    }
}
<<<
「見つからなかった」をあらわすために、ありえない値（-1）を先に入れておくのがコツ。`,
        task: R`1行目に n、2行目に n 個の整数、3行目にさがす数 x がくる。x が最初に出てくる位置（0 から数える）を出力しよう。なければ -1。`,
        code: R`#include <stdio.h>

int main(void) {
    int n, x;
    int a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);
    // x をさがす

    return 0;
}
`,
        tests: [['5\n4 8 15 16 23\n15', '2'], ['5\n4 8 15 16 23\n42', '-1'], ['4\n7 7 7 7\n7', '0'], ['3\n1 2 3\n3', '2']],
        hints: ['int pos = -1; を用意してループで探す。', '見つかったら pos = i; break;', R`int pos = -1;
for (int i = 0; i < n; i++) {
    if (a[i] == x) { pos = i; break; }
}
printf("%d\n", pos);`],
        ans: R`#include <stdio.h>

int main(void) {
    int n, x;
    int a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);
    int pos = -1;
    for (int i = 0; i < n; i++) {
        if (a[i] == x) { pos = i; break; }
    }
    printf("%d\n", pos);
    return 0;
}
`,
      },
      {
        t: 'think', title: '平均より上',
        task: R`1行目に n、2行目に n 個の整数がくる。平均より大きい数がいくつあるか出力しよう。
>>>
入力：
5
1 2 3 4 5
出力：2
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['5\n1 2 3 4 5', '2'], ['3\n10 10 10', '0'], ['4\n1 1 1 9', '1'], ['3\n1 2 4', '1']],
        hints: ['まず合計を出して、平均は (double)sum / n。2回目のループで平均とくらべて数える。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n, a[100], sum = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%d", &a[i]); sum += a[i]; }
    double avg = (double)sum / n;
    int cnt = 0;
    for (int i = 0; i < n; i++) if (a[i] > avg) cnt++;
    printf("%d\n", cnt);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '並べかえ（バブルソート）',
        lesson: R`配列を小さい順に並べかえる方法の1つが **バブルソート**。となりどうしをくらべて、逆なら入れかえる。これを何周もくり返す。
>>>
for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j + 1]) {
            int tmp = a[j];      // 入れかえ
            a[j] = a[j + 1];
            a[j + 1] = tmp;
        }
    }
}
<<<
入れかえには **tmp（一時置き場）** が必要。[[a[j] = a[j+1]; a[j+1] = a[j];]] だと、両方同じ値になってしまう。`,
        task: R`1行目に n、2行目に n 個の整数がくる。小さい順に並べて、空白区切りで1行に出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // バブルソート

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`,
        tests: [['5\n5 2 9 1 3', '1 2 3 5 9'], ['1\n42', '42'], ['6\n3 -1 3 0 -7 2', '-7 -1 0 2 3 3'], ['4\n4 3 2 1', '1 2 3 4']],
        hints: ['解説の二重ループをそのまま使える。', '入れかえは tmp を使って3行。', R`for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }`],
        ans: R`#include <stdio.h>

int main(void) {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
        }
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`,
      },
      {
        t: 'think', title: 'トップ3',
        task: R`1行目に n（3 以上）、2行目に n 個の整数がくる。大きいほうから3つを、空白区切りで1行に出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['5\n5 2 9 1 3', '9 5 3'], ['3\n1 1 1', '1 1 1'], ['6\n10 60 20 50 30 40', '60 50 40'], ['4\n-5 -1 -3 -2', '-1 -2 -3']],
        hints: ['大きい順（> を < にする）にバブルソートして、前から3つ出す。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] < a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    printf("%d %d %d\n", a[0], a[1], a[2]);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '2次元配列',
        lesson: R`表のように、たて・よこに並んだ配列も作れる。
>>>
int m[3][4];        // 3行 × 4列
m[0][0] = 1;        // 0行目の0列目
m[2][3] = 9;        // 2行目の3列目（いちばん右下）
<<<
読みこみや表示は二重ループで。
>>>
for (int i = 0; i < r; i++)
    for (int j = 0; j < c; j++)
        scanf("%d", &m[i][j]);
<<<
**転置**：行と列を入れかえること。r 行 c 列の表が、c 行 r 列になる。新しい表の i 行 j 列は、元の表の j 行 i 列。`,
        task: R`1行目に r と c（どちらも 10 以下）、つづいて r 行 c 列の表がくる。転置した表（c 行 r 列）を出力しよう。数のあいだは空白1つ。
>>>
入力：
2 3
1 2 3
4 5 6
出力：
1 4
2 5
3 6
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    int r, c, m[10][10];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &m[i][j]);
    // 転置して出力

    return 0;
}
`,
        tests: [['2 3\n1 2 3\n4 5 6', '1 4\n2 5\n3 6'], ['1 1\n7', '7'], ['3 2\n1 2\n3 4\n5 6', '1 3 5\n2 4 6'], ['1 4\n9 8 7 6', '9\n8\n7\n6']],
        hints: ['外側のループは列（j を 0〜c-1）、内側は行（i を 0〜r-1）にする。', 'printf("%d ", m[i][j]) を内側で、改行を外側で。', R`for (int j = 0; j < c; j++) {
    for (int i = 0; i < r; i++) printf("%d ", m[i][j]);
    printf("\n");
}`],
        ans: R`#include <stdio.h>

int main(void) {
    int r, c, m[10][10];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &m[i][j]);
    for (int j = 0; j < c; j++) {
        for (int i = 0; i < r; i++) printf("%d ", m[i][j]);
        printf("\n");
    }
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：ダンプアナライザー',
        task: R`1行目に n（奇数・99 以下）、2行目に n 個の整数がくる。最小値・最大値・**中央値**（小さい順に並べたときのまん中）を、空白区切りで1行に出力しよう。
>>>
入力：
5
7 1 9 3 5
出力：1 9 5
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['5\n7 1 9 3 5', '1 9 5'], ['1\n4', '4 4 4'], ['7\n10 -3 8 8 2 100 0', '-3 100 8'], ['3\n5 5 1', '1 5 5']],
        hints: ['並べかえれば、最小は a[0]、最大は a[n-1]、中央は a[n/2]。'],
        ans: R`#include <stdio.h>

int main(void) {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    printf("%d %d %d\n", a[0], a[n - 1], a[n / 2]);
    return 0;
}
`,
      },
    ],
  });
})();

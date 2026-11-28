// CODE://BREAK ステージ（第6〜10章：C言語 関数・文字列・ポインタ・構造体・メモリ）
(function () {
  const R = String.raw;
  const C = window.CB_CHAPTERS = window.CB_CHAPTERS || [];

  C.push({
    id: 6, name: '関数モジュール', sub: '関数・引数・再帰', lang: 'c', bossName: 'MODULE CORE',
    intro: ['ZERO：システムは部品（モジュール）の集まりでできている。', '処理に名前をつけて、関数として切り出せ。'],
    stages: [
      {
        t: 'teach', title: '関数を作る',
        lesson: R`よく使う処理に名前をつけたものが **関数**。
>>>
int twice(int x) {    // int を1つ受けとって、int を返す
    return x * 2;
}

int main(void) {
    printf("%d\n", twice(5));   // 10
    return 0;
}
<<<
**int twice(int x)** … 最初の int が「返す値の型」、( ) の中が「受けとる値（引数）」。
**return** … 値を返して、関数を終わる。

関数は、使う場所（main）より **上** に書いておこう。`,
        task: R`整数を受けとって、その2乗を返す関数 [[square]] を作ろう。main はもう書いてある（n の2乗と n+1 の2乗の合計を出す）。`,
        code: R`#include <stdio.h>

// ここに square 関数を作る


int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", square(n) + square(n + 1));
    return 0;
}
`,
        tests: [['3', '25'], ['0', '1'], ['10', '221'], ['-1', '1']],
        hints: ['形は int square(int x) { … }', '中身は return x * x;', R`int square(int x) {
    return x * x;
}`],
        ans: R`#include <stdio.h>

int square(int x) {
    return x * x;
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", square(n) + square(n + 1));
    return 0;
}
`,
      },
      {
        t: 'think', title: '最大値モジュール',
        task: R`2つの整数のうち大きいほうを返す関数 [[max2]] を作り、それを使って3つの整数の最大値を出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);

    return 0;
}
`,
        tests: [['1 5 3', '5'], ['-4 -9 -2', '-2'], ['7 7 7', '7'], ['10 2 30', '30']],
        hints: ['max2(max2(a, b), c) のように、関数の結果をもう一度関数にわたせる。'],
        ans: R`#include <stdio.h>

int max2(int a, int b) {
    if (a > b) return a;
    return b;
}

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%d\n", max2(max2(a, b), c));
    return 0;
}
`,
      },
      {
        t: 'teach', title: '値を返さない関数 void',
        lesson: R`何も返さない関数は、返す型を **void** にする。画面に出すだけの関数などに使う。
>>>
void hello(int n) {
    for (int i = 0; i < n; i++) {
        printf("hello\n");
    }
}
<<<
引数は2つ以上でもいい。カンマで区切る。
>>>
void line(int n, char c) {
    for (int i = 0; i < n; i++) printf("%c", c);
    printf("\n");
}
// line(5, '-');  → -----
<<<`,
        task: R`横 w、たて h の長方形を # で出力する関数 [[box(int w, int h)]] を作ろう。main は w と h を読んで box を呼ぶだけ。`,
        code: R`#include <stdio.h>

void box(int w, int h) {
    // h 行、それぞれ # を w 個

}

int main(void) {
    int w, h;
    scanf("%d %d", &w, &h);
    box(w, h);
    return 0;
}
`,
        tests: [['3 2', '###\n###'], ['1 1', '#'], ['5 3', '#####\n#####\n#####'], ['2 4', '##\n##\n##\n##']],
        hints: ['二重ループ：外側が h 回、内側が w 回。', '内側で printf("#")、内側が終わったら改行。', R`for (int i = 0; i < h; i++) {
    for (int j = 0; j < w; j++) printf("#");
    printf("\n");
}`],
        ans: R`#include <stdio.h>

void box(int w, int h) {
    for (int i = 0; i < h; i++) {
        for (int j = 0; j < w; j++) printf("#");
        printf("\n");
    }
}

int main(void) {
    int w, h;
    scanf("%d %d", &w, &h);
    box(w, h);
    return 0;
}
`,
      },
      {
        t: 'think', title: '素数判定モジュール',
        task: R`素数なら 1、そうでなければ 0 を返す関数 [[is_prime]] を作ろう。1行目に個数 q、2行目に q 個の整数がくる。それぞれ素数なら YES、ちがえば NO を1行ずつ出力。`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['5\n1 2 9 97 100', 'NO\nYES\nNO\nYES\nNO'], ['1\n2', 'YES'], ['3\n0 3 25', 'NO\nYES\nNO']],
        hints: ['2 未満は素数じゃない。2 から順に割って、割り切れたら return 0。最後まで割り切れなければ return 1。'],
        ans: R`#include <stdio.h>

int is_prime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    int q, x;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        scanf("%d", &x);
        if (is_prime(x)) printf("YES\n");
        else printf("NO\n");
    }
    return 0;
}
`,
      },
      {
        t: 'teach', title: '再帰：自分を呼ぶ関数',
        lesson: R`関数の中から **自分自身** を呼ぶことを **再帰** という。
>>>
long long fact(int n) {
    if (n == 0) return 1;          // 終わりの条件（これがないと止まらない）
    return n * fact(n - 1);        // n! = n × (n-1)!
}
<<<
fact(3) → 3 × fact(2) → 3 × 2 × fact(1) → 3 × 2 × 1 × fact(0) → 6

**long long** は int よりずっと大きな整数を入れられる型（約 9×10^18 まで）。表示は **%lld**。int は約21億までなので、20! は入りきらない。`,
        task: R`整数 n（0〜20）を読みこんで、n!（n の階乗）を出力しよう。再帰関数 fact を完成させること。`,
        code: R`#include <stdio.h>

long long fact(int n) {
    // 終わりの条件と、自分を呼ぶ部分

}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%lld\n", fact(n));
    return 0;
}
`,
        tests: [['0', '1'], ['5', '120'], ['20', '2432902008176640000'], ['13', '6227020800']],
        hints: ['n == 0 のときは 1 を返す。', 'それ以外は n * fact(n - 1) を返す。', R`if (n == 0) return 1;
return n * fact(n - 1);`],
        ans: R`#include <stdio.h>

long long fact(int n) {
    if (n == 0) return 1;
    return n * fact(n - 1);
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%lld\n", fact(n));
    return 0;
}
`,
      },
      {
        t: 'think', title: 'フィボナッチ信号',
        task: R`フィボナッチ数は fib(0)=0、fib(1)=1、fib(n)=fib(n-1)+fib(n-2)。整数 n（0〜30）を読みこんで fib(n) を出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['0', '0'], ['1', '1'], ['10', '55'], ['30', '832040'], ['2', '1']],
        hints: ['n が 0 か 1 のときは n を返す。それ以外は fib(n-1) + fib(n-2)。'],
        ans: R`#include <stdio.h>

int fib(int n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", fib(n));
    return 0;
}
`,
      },
      {
        t: 'teach', title: '配列を関数にわたす',
        lesson: R`配列も関数にわたせる。ただし配列は「何個あるか」を知らないので、個数もいっしょにわたす。
>>>
int sum(int a[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return s;
}
// sum(a, 5) のように呼ぶ
<<<
**ふつうの変数とちがうところ**：関数の中で a[i] を書きかえると、呼んだ側の配列も変わる。（配列は「場所」がわたされるから。ポインタの章でくわしく）`,
        task: R`配列の中身を逆順にする関数 [[reverse(int a[], int n)]] を作ろう。main は読みこみと表示をする。`,
        code: R`#include <stdio.h>

void reverse(int a[], int n) {
    // 前と後ろを入れかえていく

}

int main(void) {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    reverse(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`,
        tests: [['5\n1 2 3 4 5', '5 4 3 2 1'], ['1\n9', '9'], ['4\n10 20 30 40', '40 30 20 10'], ['2\n-1 1', '1 -1']],
        hints: ['a[i] と a[n - 1 - i] を入れかえる。', 'i は 0 から n / 2 の手前まで（全部やると元にもどってしまう）。', R`for (int i = 0; i < n / 2; i++) {
    int t = a[i];
    a[i] = a[n - 1 - i];
    a[n - 1 - i] = t;
}`],
        ans: R`#include <stdio.h>

void reverse(int a[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int t = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = t;
    }
}

int main(void) {
    int n, a[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    reverse(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：モジュールコア',
        task: R`2つの正の整数 a, b を読みこんで、**最大公約数** と **最小公倍数** を空白区切りで出力しよう。数は最大 1000000 まで。
>>>
入力：12 18
出力：6 36
<<<`,
        code: R`#include <stdio.h>

int main(void) {

    return 0;
}
`,
        tests: [['12 18', '6 36'], ['7 13', '1 91'], ['100 75', '25 300'], ['100000 99999', '1 9999900000'], ['5 5', '5 5']],
        hints: ['ユークリッドの互除法：gcd(a, b) = gcd(b, a % b)、b が 0 なら a。最小公倍数は a / gcd * b。大きくなるので long long を使おう。'],
        ans: R`#include <stdio.h>

long long gcd(long long a, long long b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    long long g = gcd(a, b);
    printf("%lld %lld\n", g, a / g * b);
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 7, name: '文字列解析', sub: 'char配列・string.h・fgets', lang: 'c', bossName: 'CIPHER',
    intro: ['ZERO：通信ログは文字の列だ。', '1文字ずつ読みとけば、かくされた意味が見えてくる。'],
    stages: [
      {
        t: 'teach', title: '文字列は char の配列',
        lesson: R`C言語の **文字列** は、char の配列。最後に **'\0'（ヌル文字）** が入っていて、そこで終わりだとわかる。
>>>
char s[100];          // 99文字まで入る（1つは '\0' 用）
scanf("%s", s);       // 空白までの1単語を読む（& はいらない！）
printf("%s\n", s);
<<<
"Neo" は、メモリの中では [[N]] [[e]] [[o]] [['\0']] の4つ。

文字列を読むときの scanf には **& をつけない**。配列の名前そのものが「場所」をあらわしているから。`,
        task: R`名前を1単語読みこんで、「Hello, 名前!」と出力しよう。
>>>
入力：Neo
出力：Hello, Neo!
<<<`,
        code: R`#include <stdio.h>

int main(void) {
    char name[100];
    // 読みこんで出力

    return 0;
}
`,
        tests: [['Neo', 'Hello, Neo!'], ['Trinity', 'Hello, Trinity!'], ['x', 'Hello, x!']],
        hints: ['scanf("%s", name);', 'printf の中で %s を使う。', R`scanf("%s", name);
printf("Hello, %s!\n", name);`],
        ans: R`#include <stdio.h>

int main(void) {
    char name[100];
    scanf("%s", name);
    printf("Hello, %s!\n", name);
    return 0;
}
`,
      },
      {
        t: 'think', title: '長さを測れ',
        task: R`1単語読みこんで、その文字数を出力しよう。ただし strlen は使わずに、'\0' まで数えること。`,
        code: R`#include <stdio.h>

int main(void) {
    char s[100];
    scanf("%s", s);

    return 0;
}
`,
        tests: [['abc', '3'], ['a', '1'], ['cyberpunk', '9'], ['0123456789abcdef', '16']],
        hints: [R`int n = 0; while (s[n] != '\0') n++;`],
        ans: R`#include <stdio.h>

int main(void) {
    char s[100];
    scanf("%s", s);
    int n = 0;
    while (s[n] != '\0') n++;
    printf("%d\n", n);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '文字列の道具箱 string.h',
        lesson: R`**#include <string.h>** を書くと、文字列の便利な関数が使える。
>>>
strlen(s)        文字数（'\0' はふくまない）
strcpy(d, s)     s を d にコピー
strcat(d, s)     d のうしろに s をつなげる
strcmp(a, b)     くらべる：同じなら 0、a が辞書で先なら マイナス、後なら プラス
<<<
**注意**：文字列は [[==]] ではくらべられない！ [[if (a == b)]] は「同じ場所か」を見てしまう。中身をくらべるときは [[strcmp(a, b) == 0]]。`,
        task: R`2つの単語 a, b を読みこむ。1行目に a と b をつなげた文字列、2行目に「同じなら SAME、ちがうなら辞書で先にくるほうの単語」を出力しよう。`,
        code: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char a[100], b[100], c[200];
    scanf("%s %s", a, b);
    // c に a をコピーして、b をつなげる

    // strcmp でくらべる

    return 0;
}
`,
        tests: [['cyber punk', 'cyberpunk\ncyber'], ['zero one', 'zeroone\none'], ['abc abc', 'abcabc\nSAME'], ['ab abc', 'ababc\nab']],
        hints: ['strcpy(c, a); strcat(c, b); で c にできる。', 'int r = strcmp(a, b); r == 0 なら SAME、r < 0 なら a、それ以外は b。', R`strcpy(c, a);
strcat(c, b);
printf("%s\n", c);
int r = strcmp(a, b);
if (r == 0) printf("SAME\n");
else if (r < 0) printf("%s\n", a);
else printf("%s\n", b);`],
        ans: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char a[100], b[100], c[200];
    scanf("%s %s", a, b);
    strcpy(c, a);
    strcat(c, b);
    printf("%s\n", c);
    int r = strcmp(a, b);
    if (r == 0) printf("SAME\n");
    else if (r < 0) printf("%s\n", a);
    else printf("%s\n", b);
    return 0;
}
`,
      },
      {
        t: 'think', title: '回文チェッカー',
        task: R`1単語読みこんで、前から読んでも後ろから読んでも同じ（回文）なら YES、ちがえば NO と出力しよう。`,
        code: R`#include <stdio.h>
#include <string.h>

int main(void) {

    return 0;
}
`,
        tests: [['level', 'YES'], ['abc', 'NO'], ['a', 'YES'], ['abba', 'YES'], ['abca', 'NO'], ['racecar', 'YES']],
        hints: ['s[i] と s[n - 1 - i] をくらべていき、1つでもちがったら NO。'],
        ans: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[100];
    scanf("%s", s);
    int n = strlen(s), ok = 1;
    for (int i = 0; i < n / 2; i++) {
        if (s[i] != s[n - 1 - i]) { ok = 0; break; }
    }
    printf(ok ? "YES\n" : "NO\n");
    return 0;
}
`,
      },
      {
        t: 'teach', title: '文字をしらべる ctype.h',
        lesson: R`**#include <ctype.h>** で、1文字をしらべたり変えたりする関数が使える。
>>>
isdigit(c)   数字（'0'〜'9'）なら 0 以外
isalpha(c)   英字なら 0 以外
isupper(c)   大文字なら 0 以外
islower(c)   小文字なら 0 以外
toupper(c)   大文字にした文字を返す
tolower(c)   小文字にした文字を返す
<<<
文字列を1文字ずつ処理するときは、'\0' が来るまでループする。
>>>
for (int i = 0; s[i] != '\0'; i++) {
    s[i] = toupper(s[i]);
}
<<<
数字の文字 '7' を数の 7 にするには [[c - '0']]。`,
        task: R`1単語読みこんで、英字をすべて大文字にして出力しよう（数字や記号はそのまま）。`,
        code: R`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[100];
    scanf("%s", s);
    // 1文字ずつ大文字に

    printf("%s\n", s);
    return 0;
}
`,
        tests: [['hello', 'HELLO'], ['Abc123', 'ABC123'], ['x', 'X'], ['cOdE_bReAk!', 'CODE_BREAK!']],
        hints: [R`for (int i = 0; s[i] != '\0'; i++) で1文字ずつ。`, 's[i] = toupper(s[i]);', R`for (int i = 0; s[i] != '\0'; i++) {
    s[i] = toupper(s[i]);
}`],
        ans: R`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[100];
    scanf("%s", s);
    for (int i = 0; s[i] != '\0'; i++) {
        s[i] = toupper(s[i]);
    }
    printf("%s\n", s);
    return 0;
}
`,
      },
      {
        t: 'think', title: '数字だけ抜きとれ',
        task: R`英字と数字がまざった1単語を読みこんで、ふくまれる数字（1けたずつ）の合計を出力しよう。
>>>
入力：a1b2c3
出力：6
<<<`,
        code: R`#include <stdio.h>
#include <ctype.h>

int main(void) {

    return 0;
}
`,
        tests: [['a1b2c3', '6'], ['abc', '0'], ['9z9', '18'], ['2026nov29', '21']],
        hints: [R`isdigit(s[i]) なら sum += s[i] - '0';`],
        ans: R`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[100];
    scanf("%s", s);
    int sum = 0;
    for (int i = 0; s[i]; i++) {
        if (isdigit(s[i])) sum += s[i] - '0';
    }
    printf("%d\n", sum);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '1行まるごと読む fgets',
        lesson: R`scanf("%s") は空白で止まってしまう。空白ごと1行読むには **fgets** を使う。
>>>
char line[256];
fgets(line, sizeof(line), stdin);
<<<
fgets は最後の改行 '\n' もいっしょに読む。じゃまなら消す。
>>>
line[strcspn(line, "\n")] = '\0';   // 改行を '\0' にする
<<<
**よくあるワナ**：scanf("%d") のあとに fgets すると、数のうしろに残った改行だけを読んで終わってしまう。そのときは間に [[getchar();]] を入れて改行を読みすてる。`,
        task: R`英単語が空白で区切られた1行を読みこんで、単語の数を出力しよう。空白が2つ以上続くこともある。
>>>
入力：the quick brown fox
出力：4
<<<`,
        code: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char line[256];
    fgets(line, sizeof(line), stdin);
    line[strcspn(line, "\n")] = '\0';
    int count = 0;
    // 「空白じゃない文字」で、その前が空白（か先頭）なら、単語の始まり

    printf("%d\n", count);
    return 0;
}
`,
        tests: [['the quick brown fox', '4'], ['hello', '1'], ['a b  c', '3'], ['  lead and trail  ', '3']],
        hints: ['ループで s[i] を見ていく。', R`line[i] != ' ' で、i == 0 か line[i-1] == ' ' のとき count++。`, R`for (int i = 0; line[i] != '\0'; i++) {
    if (line[i] != ' ' && (i == 0 || line[i - 1] == ' ')) count++;
}`],
        ans: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char line[256];
    fgets(line, sizeof(line), stdin);
    line[strcspn(line, "\n")] = '\0';
    int count = 0;
    for (int i = 0; line[i] != '\0'; i++) {
        if (line[i] != ' ' && (i == 0 || line[i - 1] == ' ')) count++;
    }
    printf("%d\n", count);
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：暗号解読',
        task: R`シーザー暗号を解読しよう。1行目にずらした数 k（1〜25）、2行目に小文字と空白だけの暗号文がくる。各英字を k 文字 **前** にもどして出力する（a より前は z にもどる）。空白はそのまま。
>>>
入力：
3
khoor zruog
出力：hello world
<<<`,
        code: R`#include <stdio.h>
#include <string.h>

int main(void) {

    return 0;
}
`,
        tests: [['3\nkhoor zruog', 'hello world'], ['1\nbcd', 'abc'], ['1\nabc', 'zab'], ['25\nzab', 'abc'], ['13\npbqr oernx', 'code break']],
        hints: ['scanf("%d", &k); のあとに getchar(); で改行を読みすててから fgets。英字は (c - \'a\' - k + 26) % 26 + \'a\'。'],
        ans: R`#include <stdio.h>
#include <string.h>

int main(void) {
    int k;
    char s[256];
    scanf("%d", &k);
    getchar();
    fgets(s, sizeof(s), stdin);
    s[strcspn(s, "\n")] = '\0';
    for (int i = 0; s[i]; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            s[i] = (s[i] - 'a' - k + 26) % 26 + 'a';
        }
    }
    printf("%s\n", s);
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 8, name: 'ポインタ迷宮', sub: 'アドレス・*・&', lang: 'c', bossName: 'LABYRINTH',
    intro: ['ZERO：ここはメモリの番地が入りくんだ迷宮だ。', '「値」ではなく「場所」をあやつれ。それがポインタだ。'],
    stages: [
      {
        t: 'teach', title: 'アドレスとポインタ',
        lesson: R`変数はメモリのどこかに置かれていて、その場所には番号（**アドレス**）がある。

**&x** … 変数 x のアドレス
**int *p** … 「int の場所」を入れる変数（**ポインタ**）
**[[*p]]** … p が指している場所の中身
>>>
int x = 5;
int *p = &x;     // p は x を指す
*p = 99;         // p の指す場所（= x）に 99 を入れる
printf("%d\n", x);   // 99
<<<
scanf で [[&n]] と書いていたのは、「n の場所」を教えて、そこに書きこんでもらうためだったんだ。`,
        task: R`n を読みこみ、ポインタ p を使って x に n × 10 を入れよう（x に直接代入しないこと）。最後に x を出力する。`,
        code: R`#include <stdio.h>

int main(void) {
    int n, x = 0;
    int *p = &x;
    scanf("%d", &n);
    // p を使って x を書きかえる

    printf("%d\n", x);
    return 0;
}
`,
        tests: [['5', '50'], ['0', '0'], ['-3', '-30'], ['123', '1230']],
        hints: ['p の指す場所は *p。', '*p = n * 10;', R`*p = n * 10;`],
        ans: R`#include <stdio.h>

int main(void) {
    int n, x = 0;
    int *p = &x;
    scanf("%d", &n);
    *p = n * 10;
    printf("%d\n", x);
    return 0;
}
`,
      },
      {
        t: 'think', title: 'スワップ回路',
        task: R`2つの int の中身を入れかえる関数 [[void swap(int *a, int *b)]] を作ろう。main で a, b を読みこみ、swap(&a, &b) してから「a b」の順に出力する。`,
        code: R`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    swap(&a, &b);
    printf("%d %d\n", a, b);
    return 0;
}
`,
        tests: [['1 2', '2 1'], ['5 5', '5 5'], ['-7 100', '100 -7']],
        hints: ['tmp = *a; *a = *b; *b = tmp; 関数は main より上に書く。'],
        ans: R`#include <stdio.h>

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    swap(&a, &b);
    printf("%d %d\n", a, b);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '答えを2つ返す',
        lesson: R`return で返せる値は1つだけ。でもポインタを使えば、いくつでも結果を返せる。
>>>
void calc(int a, int b, int *sum, int *diff) {
    *sum = a + b;
    *diff = a - b;
}

int s, d;
calc(10, 3, &s, &d);   // s = 13, d = 7
<<<
「結果を入れてほしい場所」をわたしておいて、関数の中で *sum のように書きこむ。`,
        task: R`a を b で割った商とあまりを、ポインタで返す関数 [[divmod]] を完成させよう。`,
        code: R`#include <stdio.h>

void divmod(int a, int b, int *q, int *r) {
    // 商を *q に、あまりを *r に

}

int main(void) {
    int a, b, q, r;
    scanf("%d %d", &a, &b);
    divmod(a, b, &q, &r);
    printf("%d %d\n", q, r);
    return 0;
}
`,
        tests: [['17 5', '3 2'], ['10 2', '5 0'], ['3 7', '0 3'], ['100 9', '11 1']],
        hints: ['*q = a / b;', '*r = a % b;', R`*q = a / b;
*r = a % b;`],
        ans: R`#include <stdio.h>

void divmod(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}

int main(void) {
    int a, b, q, r;
    scanf("%d %d", &a, &b);
    divmod(a, b, &q, &r);
    printf("%d %d\n", q, r);
    return 0;
}
`,
      },
      {
        t: 'think', title: '最小と最大を同時に',
        task: R`配列の最小値と最大値をポインタで返す関数 [[void minmax(int a[], int n, int *mn, int *mx)]] を作ろう。`,
        code: R`#include <stdio.h>

int main(void) {
    int n, a[100], mn, mx;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    minmax(a, n, &mn, &mx);
    printf("%d %d\n", mn, mx);
    return 0;
}
`,
        tests: [['5\n3 1 4 1 5', '1 5'], ['1\n-8', '-8 -8'], ['4\n-1 -9 7 0', '-9 7']],
        hints: ['*mn = *mx = a[0]; から始めて、ループで更新。'],
        ans: R`#include <stdio.h>

void minmax(int a[], int n, int *mn, int *mx) {
    *mn = *mx = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < *mn) *mn = a[i];
        if (a[i] > *mx) *mx = a[i];
    }
}

int main(void) {
    int n, a[100], mn, mx;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    minmax(a, n, &mn, &mx);
    printf("%d %d\n", mn, mx);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '配列とポインタ',
        lesson: R`配列の名前は「先頭の要素のアドレス」として使える。だからポインタで配列をたどれる。
>>>
int a[3] = {10, 20, 30};
int *p = a;          // &a[0] と同じ
printf("%d\n", *(p + 1));   // 20（a[1] と同じ）
p++;                 // 次の要素へ進む
printf("%d\n", *p);  // 20
<<<
文字列もポインタでたどれる。'\0' に着いたら終わり。
>>>
const char *s = "abc";
while (*s != '\0') {
    printf("%c\n", *s);
    s++;
}
<<<
**const** は「この中身は書きかえません」という約束。`,
        task: R`文字列 s の中に文字 c が何回出てくるか数える関数 [[int count_char(const char *s, char c)]] を、ポインタを進める書き方で作ろう。`,
        code: R`#include <stdio.h>

int count_char(const char *s, char c) {
    int n = 0;
    // *s が '\0' になるまで s を進める

    return n;
}

int main(void) {
    char s[100], c;
    scanf("%s %c", s, &c);
    printf("%d\n", count_char(s, c));
    return 0;
}
`,
        tests: [['banana a', '3'], ['hello z', '0'], ['aaaa a', '4'], ['mississippi s', '4']],
        hints: [R`while (*s != '\0') { … s++; }`, 'ループの中で if (*s == c) n++;', R`while (*s != '\0') {
    if (*s == c) n++;
    s++;
}`],
        ans: R`#include <stdio.h>

int count_char(const char *s, char c) {
    int n = 0;
    while (*s != '\0') {
        if (*s == c) n++;
        s++;
    }
    return n;
}

int main(void) {
    char s[100], c;
    scanf("%s %c", s, &c);
    printf("%d\n", count_char(s, c));
    return 0;
}
`,
      },
      {
        t: 'think', title: '反転ポインタ',
        task: R`文字列をその場で逆順にする関数 [[void reverse_str(char *s)]] を、先頭と末尾を指す2つのポインタを使って作ろう。`,
        code: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[100];
    scanf("%s", s);
    reverse_str(s);
    printf("%s\n", s);
    return 0;
}
`,
        tests: [['hello', 'olleh'], ['a', 'a'], ['ab', 'ba'], ['codebreak', 'kaerbedoc']],
        hints: ['char *l = s, *r = s + strlen(s) - 1; l < r のあいだ *l と *r を入れかえて、l++ と r--。'],
        ans: R`#include <stdio.h>
#include <string.h>

void reverse_str(char *s) {
    char *l = s, *r = s + strlen(s) - 1;
    while (l < r) {
        char t = *l;
        *l = *r;
        *r = t;
        l++;
        r--;
    }
}

int main(void) {
    char s[100];
    scanf("%s", s);
    reverse_str(s);
    printf("%s\n", s);
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'ポインタの配列',
        lesson: R`ポインタも配列にできる。文字列をたくさん並べるときによく使う。
>>>
const char *names[] = {"zero", "one", "two"};
printf("%s\n", names[1]);   // one
<<<
names[1] は "one" という文字列の先頭を指すポインタ。「文字列の一覧表」として使える。

数字を英語の単語にしたり、番号からメッセージを選んだりするのに便利。`,
        task: R`1行目に個数 n、2行目に n 個の数字（0〜9）がくる。それぞれを英単語（zero, one, …, nine）にして、空白区切りで1行に出力しよう。`,
        code: R`#include <stdio.h>

int main(void) {
    const char *words[] = {"zero", "one", "two", "three", "four",
                           "five", "six", "seven", "eight", "nine"};
    int n, d;
    scanf("%d", &n);
    // n 個読んで、words[d] を出す

    printf("\n");
    return 0;
}
`,
        tests: [['3\n1 2 3', 'one two three'], ['1\n0', 'zero'], ['5\n9 0 4 7 7', 'nine zero four seven seven']],
        hints: ['for で n 回、scanf("%d", &d);', 'printf("%s ", words[d]);', R`for (int i = 0; i < n; i++) {
    scanf("%d", &d);
    printf("%s ", words[d]);
}`],
        ans: R`#include <stdio.h>

int main(void) {
    const char *words[] = {"zero", "one", "two", "three", "four",
                           "five", "six", "seven", "eight", "nine"};
    int n, d;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &d);
        printf("%s ", words[d]);
    }
    printf("\n");
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：ポインタ迷宮',
        task: R`英単語が空白1つで区切られた1行を読みこんで、単語の **順番** を逆にして出力しよう（単語の中の文字はそのまま）。
>>>
入力：hello cyber world
出力：world cyber hello
<<<`,
        code: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char line[256];
    fgets(line, sizeof(line), stdin);
    line[strcspn(line, "\n")] = '\0';

    return 0;
}
`,
        tests: [['hello cyber world', 'world cyber hello'], ['one', 'one'], ['a b c d e', 'e d c b a'], ['break the code', 'code the break']],
        hints: ["空白を '\\0' に変えながら、各単語の先頭を char *w[] にためておき、最後から順に出す。"],
        ans: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char line[256];
    fgets(line, sizeof(line), stdin);
    line[strcspn(line, "\n")] = '\0';
    char *w[128];
    int n = 0;
    char *p = line;
    w[n++] = p;
    while (*p) {
        if (*p == ' ') {
            *p = '\0';
            w[n++] = p + 1;
        }
        p++;
    }
    for (int i = n - 1; i >= 0; i--) {
        printf("%s", w[i]);
        if (i > 0) printf(" ");
    }
    printf("\n");
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 9, name: 'データ構造体', sub: 'struct・typedef・->', lang: 'c', bossName: 'DATABASE',
    intro: ['ZERO：データベースの中は、いくつもの情報がひとまとめになったレコードだらけだ。', '構造体で整理して読みとけ。'],
    stages: [
      {
        t: 'teach', title: '構造体 struct',
        lesson: R`いくつかの変数をひとまとめにした型を自分で作れる。それが **構造体**。
>>>
struct Point {
    int x;
    int y;
};

struct Point p;
p.x = 3;          // . でメンバ（中の変数）にアクセス
p.y = 4;
<<<
読みこみも [[scanf("%d %d", &p.x, &p.y);]] のようにできる。

マンハッタン距離：(x1, y1) と (x2, y2) のあいだを、たて・よこにだけ進んだときの距離。|x1 - x2| + |y1 - y2|。絶対値は **abs()**（#include <stdlib.h>）。`,
        task: R`2つの点を読みこんで、マンハッタン距離を出力しよう。
>>>
入力：
1 2
4 6
出力：7
<<<`,
        code: R`#include <stdio.h>
#include <stdlib.h>

struct Point {
    int x;
    int y;
};

int main(void) {
    struct Point a, b;
    scanf("%d %d", &a.x, &a.y);
    scanf("%d %d", &b.x, &b.y);
    // 距離を出力

    return 0;
}
`,
        tests: [['1 2\n4 6', '7'], ['0 0\n0 0', '0'], ['-3 5\n2 -1', '11'], ['10 10\n3 20', '17']],
        hints: ['x のちがいは a.x - b.x。', 'abs(a.x - b.x) + abs(a.y - b.y)', R`printf("%d\n", abs(a.x - b.x) + abs(a.y - b.y));`],
        ans: R`#include <stdio.h>
#include <stdlib.h>

struct Point {
    int x;
    int y;
};

int main(void) {
    struct Point a, b;
    scanf("%d %d", &a.x, &a.y);
    scanf("%d %d", &b.x, &b.y);
    printf("%d\n", abs(a.x - b.x) + abs(a.y - b.y));
    return 0;
}
`,
      },
      {
        t: 'think', title: 'トップの侵入者',
        task: R`1行目に人数 n、つづいて n 行「名前 点数」がくる。点数がいちばん高い人の名前を出力しよう（同点なら先に出てきた人）。構造体を使うこと。`,
        code: R`#include <stdio.h>

struct Player {
    char name[20];
    int score;
};

int main(void) {

    return 0;
}
`,
        tests: [['3\nneo 80\ntrinity 95\nmorpheus 90', 'trinity'], ['1\nzero 0', 'zero'], ['4\na 5\nb 9\nc 9\nd 1', 'b']],
        hints: ['struct Player p[100]; に読みこみ、best = 0 として p[i].score > p[best].score なら best = i。'],
        ans: R`#include <stdio.h>

struct Player {
    char name[20];
    int score;
};

int main(void) {
    int n;
    struct Player p[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%s %d", p[i].name, &p[i].score);
    int best = 0;
    for (int i = 1; i < n; i++) if (p[i].score > p[best].score) best = i;
    printf("%s\n", p[best].name);
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'typedef と構造体の並べかえ',
        lesson: R`毎回 [[struct Player]] と書くのは長い。**typedef** で短い名前をつけられる。
>>>
typedef struct {
    char name[20];
    int score;
} Player;

Player p[100];    // struct がいらない
<<<
構造体は **まるごと代入** できる。だから並べかえの入れかえも、ふつうの int と同じ書き方でいい。
>>>
Player tmp = p[j];
p[j] = p[j + 1];
p[j + 1] = tmp;
<<<`,
        task: R`1行目に n、つづいて n 行「名前 点数」がくる。点数の高い順に並べて「名前 点数」を出力しよう。同点なら入力の順番のまま。`,
        code: R`#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Player;

int main(void) {
    int n;
    Player p[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%s %d", p[i].name, &p[i].score);
    // 点数の高い順にバブルソート

    for (int i = 0; i < n; i++) printf("%s %d\n", p[i].name, p[i].score);
    return 0;
}
`,
        tests: [['3\nneo 80\ntrinity 95\nmorpheus 90', 'trinity 95\nmorpheus 90\nneo 80'], ['4\na 5\nb 9\nc 9\nd 1', 'b 9\nc 9\na 5\nd 1'], ['1\nx 3', 'x 3']],
        hints: ['p[j].score < p[j + 1].score のときだけ入れかえる（同点は入れかえない → 順番が保たれる）。', 'Player tmp = p[j]; で構造体ごとコピーできる。', R`for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (p[j].score < p[j + 1].score) {
            Player t = p[j]; p[j] = p[j + 1]; p[j + 1] = t;
        }`],
        ans: R`#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Player;

int main(void) {
    int n;
    Player p[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%s %d", p[i].name, &p[i].score);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (p[j].score < p[j + 1].score) {
                Player t = p[j];
                p[j] = p[j + 1];
                p[j + 1] = t;
            }
    for (int i = 0; i < n; i++) printf("%s %d\n", p[i].name, p[i].score);
    return 0;
}
`,
      },
      {
        t: 'think', title: '時刻の合成',
        task: R`2つの時間「時 分 秒」を読みこんで、たした時間を「時 分 秒」で出力しよう（秒と分は 0〜59 にくり上げる。時は 24 をこえてもよい）。構造体 Time を使うこと。`,
        code: R`#include <stdio.h>

typedef struct {
    int h, m, s;
} Time;

int main(void) {

    return 0;
}
`,
        tests: [['1 20 30\n2 50 45', '4 11 15'], ['0 0 59\n0 0 1', '0 1 0'], ['23 59 59\n0 0 1', '24 0 0'], ['0 0 0\n0 0 0', '0 0 0']],
        hints: ['全部を秒になおして足し、/ 3600、% 3600 / 60、% 60 でもどすとかんたん。'],
        ans: R`#include <stdio.h>

typedef struct {
    int h, m, s;
} Time;

Time add(Time a, Time b) {
    int t = (a.h + b.h) * 3600 + (a.m + b.m) * 60 + a.s + b.s;
    Time r = { t / 3600, t % 3600 / 60, t % 60 };
    return r;
}

int main(void) {
    Time a, b;
    scanf("%d %d %d", &a.h, &a.m, &a.s);
    scanf("%d %d %d", &b.h, &b.m, &b.s);
    Time c = add(a, b);
    printf("%d %d %d\n", c.h, c.m, c.s);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '構造体のポインタと ->',
        lesson: R`構造体を関数にわたすと、ふつうは **コピー** がわたされる。中身を書きかえたいときはポインタでわたす。
>>>
void heal(Hero *h) {
    h->hp += 10;     // (*h).hp += 10 と同じ
}

Hero me;
heal(&me);
<<<
ポインタから構造体のメンバを使うときは **->**（アロー）を使う。[[(*h).hp]] と書くのはめんどうなので、ほとんどの場合 [[h->hp]] と書く。`,
        task: R`ヒーローをレベルアップさせる関数 [[level_up(Hero *h)]] を作ろう。1回で lv +1、hp +10、atk +3。入力「名前 hp atk k」を読み、k 回レベルアップしたあとの状態を出力する（lv は 1 から始まる）。`,
        code: R`#include <stdio.h>

typedef struct {
    char name[20];
    int lv, hp, atk;
} Hero;

void level_up(Hero *h) {
    // -> を使って書きかえる

}

int main(void) {
    Hero h;
    int k;
    scanf("%s %d %d %d", h.name, &h.hp, &h.atk, &k);
    h.lv = 1;
    for (int i = 0; i < k; i++) level_up(&h);
    printf("%s Lv%d HP%d ATK%d\n", h.name, h.lv, h.hp, h.atk);
    return 0;
}
`,
        tests: [['neo 100 20 3', 'neo Lv4 HP130 ATK29'], ['zero 1 1 0', 'zero Lv1 HP1 ATK1'], ['x 50 5 10', 'x Lv11 HP150 ATK35']],
        hints: ['h->lv += 1; のように書く。', 'hp は +10、atk は +3。', R`h->lv += 1;
h->hp += 10;
h->atk += 3;`],
        ans: R`#include <stdio.h>

typedef struct {
    char name[20];
    int lv, hp, atk;
} Hero;

void level_up(Hero *h) {
    h->lv += 1;
    h->hp += 10;
    h->atk += 3;
}

int main(void) {
    Hero h;
    int k;
    scanf("%s %d %d %d", h.name, &h.hp, &h.atk, &k);
    h.lv = 1;
    for (int i = 0; i < k; i++) level_up(&h);
    printf("%s Lv%d HP%d ATK%d\n", h.name, h.lv, h.hp, h.atk);
    return 0;
}
`,
      },
      {
        t: 'think', title: '分数レジスタ',
        task: R`a/b + c/d を計算して、約分した「分子/分母」で出力しよう。入力は「a b c d」（すべて正の整数）。構造体 Frac を返す関数を作ること。
>>>
入力：1 2 1 3
出力：5/6
<<<`,
        code: R`#include <stdio.h>

typedef struct {
    int n, d;
} Frac;

int main(void) {

    return 0;
}
`,
        tests: [['1 2 1 3', '5/6'], ['1 4 1 4', '1/2'], ['2 3 1 3', '1/1'], ['3 10 1 6', '7/15']],
        hints: ['分子 a*d + c*b、分母 b*d。最大公約数 g で両方を割れば約分できる。'],
        ans: R`#include <stdio.h>

typedef struct {
    int n, d;
} Frac;

int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }

Frac add(Frac x, Frac y) {
    Frac r;
    r.n = x.n * y.d + y.n * x.d;
    r.d = x.d * y.d;
    int g = gcd(r.n, r.d);
    r.n /= g;
    r.d /= g;
    return r;
}

int main(void) {
    Frac x, y;
    scanf("%d %d %d %d", &x.n, &x.d, &y.n, &y.d);
    Frac z = add(x, y);
    printf("%d/%d\n", z.n, z.d);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '名前つきの数 enum',
        lesson: R`**enum** を使うと、数に名前をつけられる。「状態」をあらわすのにぴったり。
>>>
enum Light { RED, GREEN, YELLOW };   // RED=0, GREEN=1, YELLOW=2

enum Light s = RED;
if (s == GREEN) { … }
<<<
名前で書けるので、0 や 1 と書くよりずっと読みやすい。switch と相性がいい。
>>>
switch (s) {
case RED:    s = GREEN;  break;
case GREEN:  s = YELLOW; break;
case YELLOW: s = RED;    break;
}
<<<`,
        task: R`信号は RED → GREEN → YELLOW → RED … と変わる。RED から始めて k 回変わったあとの色を出力しよう。`,
        code: R`#include <stdio.h>

enum Light { RED, GREEN, YELLOW };

int main(void) {
    int k;
    scanf("%d", &k);
    enum Light s = RED;
    for (int i = 0; i < k; i++) {
        // switch で次の色へ

    }
    // s によって RED / GREEN / YELLOW を出力

    return 0;
}
`,
        tests: [['0', 'RED'], ['1', 'GREEN'], ['2', 'YELLOW'], ['3', 'RED'], ['100', 'GREEN']],
        hints: ['ループの中に解説の switch をそのまま書ける。', '最後の出力も switch か if で。', R`switch (s) {
case RED: printf("RED\n"); break;
case GREEN: printf("GREEN\n"); break;
case YELLOW: printf("YELLOW\n"); break;
}`],
        ans: R`#include <stdio.h>

enum Light { RED, GREEN, YELLOW };

int main(void) {
    int k;
    scanf("%d", &k);
    enum Light s = RED;
    for (int i = 0; i < k; i++) {
        switch (s) {
        case RED: s = GREEN; break;
        case GREEN: s = YELLOW; break;
        case YELLOW: s = RED; break;
        }
    }
    switch (s) {
    case RED: printf("RED\n"); break;
    case GREEN: printf("GREEN\n"); break;
    case YELLOW: printf("YELLOW\n"); break;
    }
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：データベース',
        task: R`在庫データベースに問い合わせよう。1行目に商品数 n、つづいて n 行「名前 値段 個数」。次に問い合わせ数 q、つづいて q 行の商品名。それぞれ「値段×個数」の在庫金額を出力し、ない商品なら NOT FOUND。`,
        code: R`#include <stdio.h>
#include <string.h>

int main(void) {

    return 0;
}
`,
        tests: [['3\napple 100 5\nchip 2500 3\ncable 300 10\n3\nchip\nbanana\napple', '7500\nNOT FOUND\n500'], ['1\nx 1 1\n1\nx', '1'], ['2\nram 8000 0\nssd 12000 2\n2\nram\nssd', '0\n24000']],
        hints: ['構造体の配列に入れて、問い合わせごとに strcmp で探す。'],
        ans: R`#include <stdio.h>
#include <string.h>

typedef struct {
    char name[32];
    int price, qty;
} Item;

int main(void) {
    int n, q;
    Item it[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%s %d %d", it[i].name, &it[i].price, &it[i].qty);
    scanf("%d", &q);
    for (int k = 0; k < q; k++) {
        char s[32];
        scanf("%s", s);
        int found = -1;
        for (int i = 0; i < n; i++) if (strcmp(it[i].name, s) == 0) { found = i; break; }
        if (found < 0) printf("NOT FOUND\n");
        else printf("%d\n", it[found].price * it[found].qty);
    }
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 10, name: 'ヒープ領域', sub: 'malloc・free・連結リスト', lang: 'c', bossName: 'HEAP OVERLORD',
    intro: ['ZERO：ここはヒープ。必要なぶんだけメモリを借りて、使ったら返す場所だ。', '返しわすれると、メモリがもれていくぞ。'],
    stages: [
      {
        t: 'teach', title: 'malloc と free',
        lesson: R`配列の大きさが、動かしてみるまでわからないことがある。そんなときは **malloc** でメモリを借りる。
>>>
#include <stdlib.h>

int *a = malloc(sizeof(int) * n);   // int を n 個ぶん借りる
a[0] = 5;                           // 配列と同じように使える
free(a);                            // 使いおわったら返す
<<<
**sizeof(int)** … int 1個の大きさ（バイト数）。
**free** … 借りたメモリを返す。返しわすれを **メモリリーク** という。

借りられなかったときは NULL が返る。ちゃんとしたプログラムでは [[if (a == NULL)]] で調べる。`,
        task: R`1行目に n、2行目に n 個の整数がくる。malloc で配列を作って読みこみ、逆順に空白区切りで出力し、free しよう。`,
        code: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = /* malloc で n 個 */;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]);
    printf("\n");
    // 返す

    return 0;
}
`,
        tests: [['3\n1 2 3', '3 2 1'], ['1\n7', '7'], ['6\n5 4 3 2 1 0', '0 1 2 3 4 5']],
        hints: ['malloc(sizeof(int) * n)', '最後に free(a);', R`int *a = malloc(sizeof(int) * n);
...
free(a);`],
        ans: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
`,
      },
      {
        t: 'think', title: '累積ログ',
        task: R`1行目に n、2行目に n 個の整数がくる。malloc で配列を作り、先頭からの合計（累積和）を空白区切りで出力しよう。
>>>
入力：
4
1 2 3 4
出力：1 3 6 10
<<<`,
        code: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {

    return 0;
}
`,
        tests: [['4\n1 2 3 4', '1 3 6 10'], ['1\n5', '5'], ['5\n3 -3 3 -3 3', '3 0 3 0 3']],
        hints: ['s[0] = a[0]、s[i] = s[i-1] + a[i]。free もわすれずに。'],
        ans: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 1; i < n; i++) a[i] += a[i - 1];
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'のびる配列 realloc',
        lesson: R`**realloc** を使うと、借りたメモリの大きさをあとから変えられる。中身はそのまま引きつがれる。
>>>
int cap = 4, n = 0;
int *a = malloc(sizeof(int) * cap);
// いっぱいになったら2倍にする
if (n == cap) {
    cap *= 2;
    a = realloc(a, sizeof(int) * cap);
}
a[n++] = x;
<<<
1個ずつふやすより、2倍ずつふやすほうがずっと速い。C++ の vector も中でこうしている。

**calloc(n, sizeof(int))** は、借りたメモリを全部 0 にしてくれる malloc。`,
        task: R`整数を 0 が来るまで読みこむ（個数はわからない）。realloc でのびる配列に入れて、1行目に個数、2行目に逆順の数を空白区切りで出力しよう（0 はふくめない）。`,
        code: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int cap = 2, n = 0, x;
    int *a = malloc(sizeof(int) * cap);
    while (scanf("%d", &x) == 1 && x != 0) {
        // いっぱいなら2倍に広げてから入れる

    }
    printf("%d\n", n);
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
`,
        tests: [['1 2 3 0', '3\n3 2 1'], ['0', '0\n'], ['5 4 3 2 1 9 8 7 6 0', '9\n6 7 8 9 1 2 3 4 5']],
        hints: ['if (n == cap) { cap *= 2; a = realloc(a, sizeof(int) * cap); }', 'そのあと a[n++] = x;', R`if (n == cap) {
    cap *= 2;
    a = realloc(a, sizeof(int) * cap);
}
a[n++] = x;`],
        ans: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int cap = 2, n = 0, x;
    int *a = malloc(sizeof(int) * cap);
    while (scanf("%d", &x) == 1 && x != 0) {
        if (n == cap) {
            cap *= 2;
            a = realloc(a, sizeof(int) * cap);
        }
        a[n++] = x;
    }
    printf("%d\n", n);
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]);
    printf("\n");
    free(a);
    return 0;
}
`,
      },
      {
        t: 'think', title: '文字列クローン',
        task: R`文字列を malloc でコピーする関数 [[char *my_strdup(const char *s)]] を作ろう。main は1単語読んでコピーを作り、コピーだけを大文字にして「元 コピー」を出力し、free する。`,
        code: R`#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char s[100];
    scanf("%s", s);
    char *t = my_strdup(s);
    for (int i = 0; t[i]; i++) t[i] = toupper(t[i]);
    printf("%s %s\n", s, t);
    free(t);
    return 0;
}
`,
        tests: [['hello', 'hello HELLO'], ['a', 'a A'], ['Neo2', 'Neo2 NEO2']],
        hints: ["'\\0' のぶん +1 して malloc(strlen(s) + 1)、strcpy でコピー。"],
        ans: R`#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

char *my_strdup(const char *s) {
    char *p = malloc(strlen(s) + 1);
    strcpy(p, s);
    return p;
}

int main(void) {
    char s[100];
    scanf("%s", s);
    char *t = my_strdup(s);
    for (int i = 0; t[i]; i++) t[i] = toupper(t[i]);
    printf("%s %s\n", s, t);
    free(t);
    return 0;
}
`,
      },
      {
        t: 'teach', title: '連結リスト',
        lesson: R`**連結リスト** は、データを「くさり」のようにつなげる方法。各ノードが「次のノードの場所」を持っている。
>>>
typedef struct Node {
    int v;
    struct Node *next;
} Node;
<<<
先頭に追加する：
>>>
Node *head = NULL;            // からっぽ
Node *n = malloc(sizeof(Node));
n->v = 5;
n->next = head;               // 今の先頭の前に入れる
head = n;
<<<
たどる：
>>>
for (Node *p = head; p != NULL; p = p->next) {
    printf("%d\n", p->v);
}
<<<
最後は1つずつ free する（次の場所を先に覚えておいてから）。`,
        task: R`整数を 0 が来るまで読みこみ、そのたびに連結リストの **先頭** に追加しよう。最後にリストを先頭からたどって空白区切りで出力し、全部 free する。`,
        code: R`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int v;
    struct Node *next;
} Node;

int main(void) {
    Node *head = NULL;
    int x;
    while (scanf("%d", &x) == 1 && x != 0) {
        // 先頭に追加

    }
    // たどって出力

    printf("\n");
    // free
    while (head) {
        Node *nx = head->next;
        free(head);
        head = nx;
    }
    return 0;
}
`,
        tests: [['1 2 3 0', '3 2 1'], ['42 0', '42'], ['0', ''], ['5 10 15 20 0', '20 15 10 5']],
        hints: ['Node *n = malloc(sizeof(Node)); n->v = x; n->next = head; head = n;', 'for (Node *p = head; p; p = p->next) printf("%d ", p->v);', R`Node *n = malloc(sizeof(Node));
n->v = x;
n->next = head;
head = n;`],
        ans: R`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int v;
    struct Node *next;
} Node;

int main(void) {
    Node *head = NULL;
    int x;
    while (scanf("%d", &x) == 1 && x != 0) {
        Node *n = malloc(sizeof(Node));
        n->v = x;
        n->next = head;
        head = n;
    }
    for (Node *p = head; p != NULL; p = p->next) printf("%d ", p->v);
    printf("\n");
    while (head) {
        Node *nx = head->next;
        free(head);
        head = nx;
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: 'ノード削除',
        task: R`1行目に n、2行目に n 個の整数、3行目に x がくる。入力の順番で連結リストを作り（末尾に追加）、値が x のノードを **すべて** 取りのぞいて、残りを空白区切りで出力しよう。何も残らなければ EMPTY。`,
        code: R`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int v;
    struct Node *next;
} Node;

int main(void) {

    return 0;
}
`,
        tests: [['5\n1 2 3 2 4\n2', '1 3 4'], ['3\n7 7 7\n7', 'EMPTY'], ['4\n1 2 3 4\n9', '1 2 3 4'], ['3\n5 1 5\n5', '1']],
        hints: ['ポインタのポインタ Node **pp = &head; を使い、(*pp)->v == x なら *pp = (*pp)->next にしてつなぎかえる（free もする）。'],
        ans: R`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int v;
    struct Node *next;
} Node;

int main(void) {
    int n, x;
    Node *head = NULL, *tail = NULL;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        Node *p = malloc(sizeof(Node));
        scanf("%d", &p->v);
        p->next = NULL;
        if (tail) tail->next = p; else head = p;
        tail = p;
    }
    scanf("%d", &x);
    Node **pp = &head;
    while (*pp) {
        if ((*pp)->v == x) {
            Node *d = *pp;
            *pp = d->next;
            free(d);
        } else {
            pp = &(*pp)->next;
        }
    }
    if (!head) printf("EMPTY\n");
    else {
        for (Node *p = head; p; p = p->next) printf("%d ", p->v);
        printf("\n");
    }
    while (head) { Node *nx = head->next; free(head); head = nx; }
    return 0;
}
`,
      },
      {
        t: 'teach', title: '2次元の動的配列',
        lesson: R`行数も列数もわからない表は、「行へのポインタ」の配列を作り、1行ずつ malloc する。
>>>
int **m = malloc(sizeof(int *) * r);    // 行ポインタを r 個
for (int i = 0; i < r; i++) {
    m[i] = malloc(sizeof(int) * c);     // 各行に c 個
}
m[1][2] = 5;                            // ふつうの2次元配列のように使える
<<<
返すときは逆の順番で：先に各行を free、最後に m を free。

**90度回転（時計回り）**：r 行 c 列 → c 行 r 列になる。新しい表の i 行 j 列は、元の表の (r-1-j) 行 i 列。`,
        task: R`1行目に r と c、つづいて r 行 c 列の表がくる。動的な2次元配列に読みこみ、時計回りに90度回転した表を出力しよう。`,
        code: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    // m を作って読みこむ

    // 回転して出力（c 行 r 列）

    // free

    return 0;
}
`,
        tests: [['2 3\n1 2 3\n4 5 6', '4 1\n5 2\n6 3'], ['1 1\n9', '9'], ['3 3\n1 2 3\n4 5 6\n7 8 9', '7 4 1\n8 5 2\n9 6 3'], ['1 3\n1 2 3', '1\n2\n3']],
        hints: ['解説の malloc の形をそのまま使う。', 'for (int i = 0; i < c; i++) { for (int j = 0; j < r; j++) printf("%d ", m[r - 1 - j][i]); … }', R`for (int i = 0; i < c; i++) {
    for (int j = 0; j < r; j++) printf("%d ", m[r - 1 - j][i]);
    printf("\n");
}
for (int i = 0; i < r; i++) free(m[i]);
free(m);`],
        ans: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    int **m = malloc(sizeof(int *) * r);
    for (int i = 0; i < r; i++) {
        m[i] = malloc(sizeof(int) * c);
        for (int j = 0; j < c; j++) scanf("%d", &m[i][j]);
    }
    for (int i = 0; i < c; i++) {
        for (int j = 0; j < r; j++) printf("%d ", m[r - 1 - j][i]);
        printf("\n");
    }
    for (int i = 0; i < r; i++) free(m[i]);
    free(m);
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：ヒープオーバーロード',
        task: R`のびる配列でスタック（あとから入れたものが先に出る）を作ろう。1行目に命令数 q、つづいて q 行の命令がくる。

・push x … x を積む
・pop … いちばん上を取り出して出力（からなら EMPTY）
・top … いちばん上を出力（取り出さない。からなら EMPTY）
・size … 積まれている数を出力`,
        code: R`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {

    return 0;
}
`,
        tests: [['6\npush 1\npush 2\ntop\npop\nsize\npop', '2\n2\n1\n1'], ['3\npop\nsize\ntop', 'EMPTY\n0\nEMPTY'], ['12\npush 1\npush 2\npush 3\npush 4\npush 5\npush 6\npush 7\nsize\npop\npop\npop\nsize', '7\n7\n6\n5\n4']],
        hints: ['char cmd[8]; scanf("%s", cmd); で命令を読み、strcmp で分ける。push で満杯なら realloc で2倍に。'],
        ans: R`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int q, cap = 2, n = 0;
    int *st = malloc(sizeof(int) * cap);
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        char cmd[8];
        scanf("%s", cmd);
        if (strcmp(cmd, "push") == 0) {
            int x;
            scanf("%d", &x);
            if (n == cap) { cap *= 2; st = realloc(st, sizeof(int) * cap); }
            st[n++] = x;
        } else if (strcmp(cmd, "pop") == 0) {
            if (n == 0) printf("EMPTY\n");
            else printf("%d\n", st[--n]);
        } else if (strcmp(cmd, "top") == 0) {
            if (n == 0) printf("EMPTY\n");
            else printf("%d\n", st[n - 1]);
        } else {
            printf("%d\n", n);
        }
    }
    free(st);
    return 0;
}
`,
      },
    ],
  });
})();

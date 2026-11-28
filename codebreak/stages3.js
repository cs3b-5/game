// CODE://BREAK ステージ（第11〜14章：C++）
(function () {
  const R = String.raw;
  const C = window.CB_CHAPTERS = window.CB_CHAPTERS || [];

  C.push({
    id: 11, name: 'C++ 転送層', sub: 'cout・cin・string・参照', lang: 'cpp', bossName: 'TRANSLATOR',
    intro: ['ZERO：ここから先は C++ で組まれたシステムだ。', 'C の知識はそのまま使える。もっと便利な道具が増えるだけさ。'],
    stages: [
      {
        t: 'teach', title: 'cout と cin',
        lesson: R`C++ では、画面に出すのに **cout**、読みこむのに **cin** を使う。%d のような書式はいらない。
>>>
#include <iostream>
using namespace std;

int main() {
    int age;
    string name;
    cin >> name >> age;                 // 順番に読む
    cout << name << " " << age << endl; // つなげて出す
    return 0;
}
<<<
**<<** で出したいものをどんどんつなげる。**endl** は改行（"\n" でもOK）。
**using namespace std;** … これを書くと [[std::cout]] を [[cout]] と短く書ける。
**string** … C++ の文字列。char 配列より安全で、大きさも気にしなくていい。`,
        task: R`名前と年齢を読みこんで、「名前 is 年齢 years old.」と出力しよう。
>>>
入力：Neo 20
出力：Neo is 20 years old.
<<<`,
        code: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;
    // 読みこんで出力

    return 0;
}
`,
        tests: [['Neo 20', 'Neo is 20 years old.'], ['Trinity 29', 'Trinity is 29 years old.'], ['Z 0', 'Z is 0 years old.']],
        hints: ['cin >> name >> age;', 'cout << name << " is " << age << " years old." << endl;', R`cin >> name >> age;
cout << name << " is " << age << " years old." << endl;`],
        ans: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;
    cin >> name >> age;
    cout << name << " is " << age << " years old." << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: '三連演算',
        task: R`cin で整数 a, b を読みこんで、a+b、a-b、a*b を1行ずつ cout で出力しよう。`,
        code: R`#include <iostream>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['3 4', '7\n-1\n12'], ['10 10', '20\n0\n100'], ['-2 5', '3\n-7\n-10']],
        hints: ['cout << a + b << endl; のように書ける。'],
        ans: R`#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl << a - b << endl << a * b << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'string を使いこなす',
        lesson: R`**string** には便利な機能がたくさんある。
>>>
string s = "cyber";
s.size()            // 5（文字数）
s[0]                // 'c'
s + "punk"          // "cyberpunk"（+ でつなげる）
s == "cyber"        // true（== でくらべられる！）
s.substr(1, 3)      // "ybe"（1文字目から3文字）
s.find("be")        // 2（見つかった位置）
<<<
見つからないとき、find は **string::npos** という特別な値を返す。
>>>
if (s.find("x") == string::npos) { … }   // 見つからなかった
<<<`,
        task: R`「名 姓」の2単語を読みこんで、1行目に「姓, 名」、2行目に名と姓の文字数の合計を出力しよう。
>>>
入力：John Smith
出力：
Smith, John
9
<<<`,
        code: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    string first, last;
    cin >> first >> last;

    return 0;
}
`,
        tests: [['John Smith', 'Smith, John\n9'], ['Neo Anderson', 'Anderson, Neo\n11'], ['A B', 'B, A\n2']],
        hints: ['cout << last << ", " << first << endl;', '文字数は first.size() + last.size()。', R`cout << last << ", " << first << endl;
cout << first.size() + last.size() << endl;`],
        ans: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    string first, last;
    cin >> first >> last;
    cout << last << ", " << first << endl;
    cout << first.size() + last.size() << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: 'キーワード検知',
        task: R`1行を [[getline(cin, s)]] で読みこんで、"cat" という文字のならびが何回出てくるか出力しよう（重ならないように数える）。`,
        code: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    return 0;
}
`,
        tests: [['a cat and a cat', '2'], ['concatenate', '1'], ['dog', '0'], ['catcat', '2'], ['cacat ca t', '1']],
        hints: ['pos = s.find("cat", pos) で pos 文字目から探せる。見つかるたびに count++、pos += 3。npos になったら終わり。'],
        ans: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int count = 0;
    size_t pos = 0;
    while ((pos = s.find("cat", pos)) != string::npos) {
        count++;
        pos += 3;
    }
    cout << count << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: '参照 &',
        lesson: R`C++ には **参照** がある。変数に「別名」をつけるもの。関数の引数にすると、ポインタを使わずに呼んだ側の変数を書きかえられる。
>>>
void twice(int &x) {   // & をつけると参照
    x *= 2;
}

int a = 5;
twice(a);              // & も * もいらない
cout << a << endl;     // 10
<<<
C のポインタ版 [[void twice(int *x) { *x *= 2; }]] と同じことが、もっとすっきり書ける。`,
        task: R`時間 h と分 m を参照で受けとって、分が 60 以上なら時にくり上げる関数 [[normalize(int &h, int &m)]] を作ろう。`,
        code: R`#include <iostream>
using namespace std;

void normalize(int &h, int &m) {

}

int main() {
    int h, m;
    cin >> h >> m;
    normalize(h, m);
    cout << h << " " << m << endl;
    return 0;
}
`,
        tests: [['1 130', '3 10'], ['0 59', '0 59'], ['2 60', '3 0'], ['5 600', '15 0']],
        hints: ['くり上がる時間は m / 60。', 'h += m / 60; m %= 60;', R`h += m / 60;
m %= 60;`],
        ans: R`#include <iostream>
using namespace std;

void normalize(int &h, int &m) {
    h += m / 60;
    m %= 60;
}

int main() {
    int h, m;
    cin >> h >> m;
    normalize(h, m);
    cout << h << " " << m << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: '三つの出力ポート',
        task: R`配列の最小値・最大値・合計を **参照** で返す関数 [[stats(int a[], int n, int &mn, int &mx, int &sum)]] を作ろう。main は「mn mx sum」を出力する。`,
        code: R`#include <iostream>
using namespace std;

int main() {
    int n, a[100], mn, mx, sum;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    stats(a, n, mn, mx, sum);
    cout << mn << " " << mx << " " << sum << endl;
    return 0;
}
`,
        tests: [['3\n4 1 7', '1 7 12'], ['1\n-5', '-5 -5 -5'], ['5\n2 2 2 2 2', '2 2 10']],
        hints: ['ふつうの変数のように mn = a[0]; と書けば、呼んだ側の変数が変わる。'],
        ans: R`#include <iostream>
using namespace std;

void stats(int a[], int n, int &mn, int &mx, int &sum) {
    mn = mx = a[0];
    sum = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < mn) mn = a[i];
        if (a[i] > mx) mx = a[i];
        sum += a[i];
    }
}

int main() {
    int n, a[100], mn, mx, sum;
    cin >> n;
    for (int i = 0; i < n; i++) cin >> a[i];
    stats(a, n, mn, mx, sum);
    cout << mn << " " << mx << " " << sum << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'オーバーロードとデフォルト引数',
        lesson: R`C++ では、**引数がちがえば同じ名前の関数をいくつも作れる**（オーバーロード）。
>>>
int area(int w, int h) { return w * h; }   // 長方形
int area(int s) { return s * s; }          // 正方形
<<<
呼ぶときの引数の数や型で、どちらが使われるか自動で決まる。

**デフォルト引数**：省略されたときに使う値を決めておける。
>>>
void hello(string name = "guest") { cout << "hi " << name << endl; }
hello();        // hi guest
hello("neo");   // hi neo
<<<`,
        task: R`main が使っている3つの関数を作ろう。
・area(w, h) … 長方形の面積
・area(s) … 正方形の面積
・repeat(s, n) … 文字列 s を n 回つなげたもの。n を省略したら 2 回`,
        code: R`#include <iostream>
#include <string>
using namespace std;

// ここに3つの関数


int main() {
    int w, h, s;
    string word;
    cin >> w >> h >> s >> word;
    cout << area(w, h) << endl;
    cout << area(s) << endl;
    cout << repeat(word) << endl;
    cout << repeat(word, 3) << endl;
    return 0;
}
`,
        tests: [['3 4 5 ab', '12\n25\nabab\nababab'], ['1 1 1 x', '1\n1\nxx\nxxx'], ['10 2 0 neo', '20\n0\nneoneo\nneoneoneo']],
        hints: ['area は2つ書く。int area(int w, int h) と int area(int s)。', 'string repeat(string s, int n = 2) { string r; for (…) r += s; return r; }', R`int area(int w, int h) { return w * h; }
int area(int s) { return s * s; }
string repeat(string s, int n = 2) {
    string r;
    for (int i = 0; i < n; i++) r += s;
    return r;
}`],
        ans: R`#include <iostream>
#include <string>
using namespace std;

int area(int w, int h) { return w * h; }
int area(int s) { return s * s; }
string repeat(string s, int n = 2) {
    string r;
    for (int i = 0; i < n; i++) r += s;
    return r;
}

int main() {
    int w, h, s;
    string word;
    cin >> w >> h >> s >> word;
    cout << area(w, h) << endl;
    cout << area(s) << endl;
    cout << repeat(word) << endl;
    cout << repeat(word, 3) << endl;
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：トランスレーター',
        task: R`**ランレングス圧縮** をしよう。1単語を読みこんで、同じ文字が続くところを「文字＋続いた数」に置きかえて出力する。
>>>
入力：aaabccdddd
出力：a3b1c2d4
<<<`,
        code: R`#include <iostream>
#include <string>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['aaabccdddd', 'a3b1c2d4'], ['abc', 'a1b1c1'], ['zzzzzzzzzzzz', 'z12'], ['aabbaa', 'a2b2a2'], ['x', 'x1']],
        hints: ['i から始めて s[j] == s[i] のあいだ j を進める。s[i] と (j - i) を結果につなげ、i = j にして続ける。数を文字列にするのは to_string()。'],
        ans: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, r;
    cin >> s;
    size_t i = 0;
    while (i < s.size()) {
        size_t j = i;
        while (j < s.size() && s[j] == s[i]) j++;
        r += s[i];
        r += to_string(j - i);
        i = j;
    }
    cout << r << endl;
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 12, name: 'オブジェクト防壁', sub: 'class・継承・virtual・演算子', lang: 'cpp', bossName: 'OBJECT WALL',
    intro: ['ZERO：この区域はオブジェクトでできている。データと処理がひとつのカプセルにまとまっているんだ。', 'クラスを設計して突破しろ。'],
    stages: [
      {
        t: 'teach', title: 'クラスとメンバ関数',
        lesson: R`**クラス** は、データ（メンバ変数）と、それを使う処理（メンバ関数）をひとまとめにしたもの。
>>>
class Counter {
public:
    int count = 0;
    void inc() { count++; }
    int get() { return count; }
};

Counter c;
c.inc();
c.inc();
cout << c.get() << endl;   // 2
<<<
**public:** … 外から使っていいメンバ、という意味（次のステージでくわしく）。
メンバ関数の中では、自分のメンバ変数をそのまま名前で使える。`,
        task: R`長方形をあらわすクラス Rect に、面積を返す [[area()]] と周の長さを返す [[perimeter()]] を作ろう。`,
        code: R`#include <iostream>
using namespace std;

class Rect {
public:
    int w, h;
    // area() と perimeter() を作る

};

int main() {
    Rect r;
    cin >> r.w >> r.h;
    cout << r.area() << endl;
    cout << r.perimeter() << endl;
    return 0;
}
`,
        tests: [['3 4', '12\n14'], ['1 1', '1\n4'], ['10 0', '0\n20']],
        hints: ['int area() { return w * h; }', '周の長さは (w + h) * 2。', R`int area() { return w * h; }
int perimeter() { return (w + h) * 2; }`],
        ans: R`#include <iostream>
using namespace std;

class Rect {
public:
    int w, h;
    int area() { return w * h; }
    int perimeter() { return (w + h) * 2; }
};

int main() {
    Rect r;
    cin >> r.w >> r.h;
    cout << r.area() << endl;
    cout << r.perimeter() << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: '電子ウォレット',
        task: R`クラス Wallet を作ろう。所持金は 0 から始まる。
・earn(x) … x 円ふやす
・spend(x) … 足りれば x 円へらして true、足りなければ何もせず false
・get() … 所持金を返す
main は命令を処理して、spend のたびに OK か NG を出し、最後に所持金を出す。`,
        code: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    Wallet w;
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        string cmd;
        int x;
        cin >> cmd >> x;
        if (cmd == "earn") w.earn(x);
        else cout << (w.spend(x) ? "OK" : "NG") << endl;
    }
    cout << w.get() << endl;
    return 0;
}
`,
        tests: [['3\nearn 100\nspend 30\nspend 80', 'OK\nNG\n70'], ['1\nspend 1', 'NG\n0'], ['4\nearn 5\nearn 5\nspend 10\nspend 0', 'OK\nOK\n0']],
        hints: ['class Wallet { public: int money = 0; void earn(int x) {…} bool spend(int x) {…} int get() {…} }; を main より上に。'],
        ans: R`#include <iostream>
#include <string>
using namespace std;

class Wallet {
    int money = 0;
public:
    void earn(int x) { money += x; }
    bool spend(int x) {
        if (x > money) return false;
        money -= x;
        return true;
    }
    int get() { return money; }
};

int main() {
    Wallet w;
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        string cmd;
        int x;
        cin >> cmd >> x;
        if (cmd == "earn") w.earn(x);
        else cout << (w.spend(x) ? "OK" : "NG") << endl;
    }
    cout << w.get() << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'コンストラクタと private',
        lesson: R`**private:** にしたメンバは、クラスの外から直接さわれない。勝手に hp を書きかえられたりしないように守る（**カプセル化**）。

**コンストラクタ** は、オブジェクトを作るときに自動で呼ばれる特別な関数。クラスと同じ名前で、返す型は書かない。
>>>
class Monster {
private:
    string name;
    int hp;
public:
    Monster(string n, int h) : name(n), hp(h) {}   // : のうしろで初期化
    void damage(int d) { hp -= d; if (hp < 0) hp = 0; }
};

Monster m("slime", 30);   // コンストラクタが呼ばれる
<<<
[[: name(n), hp(h)]] は「メンバ初期化子」。name = n; と書くのと同じようなもの。`,
        task: R`クラス Monster を完成させよう。damage(d) で hp が減る（0 より下にはならない）。show() は「名前 HP 数」を出力。alive() は hp が 0 より大きければ true。`,
        code: R`#include <iostream>
#include <string>
using namespace std;

class Monster {
private:
    string name;
    int hp;
public:
    Monster(string n, int h) : name(n), hp(h) {}
    // damage, show, alive を作る

};

int main() {
    string name;
    int hp, q;
    cin >> name >> hp >> q;
    Monster m(name, hp);
    for (int i = 0; i < q; i++) {
        int d;
        cin >> d;
        m.damage(d);
        m.show();
        if (!m.alive()) {
            cout << "DEFEATED" << endl;
            break;
        }
    }
    return 0;
}
`,
        tests: [['slime 30 3\n10 10 5', 'slime HP 20\nslime HP 10\nslime HP 5'], ['boss 50 3\n30 30 30', 'boss HP 20\nboss HP 0\nDEFEATED'], ['bug 1 1\n0', 'bug HP 1']],
        hints: ['void damage(int d) { hp -= d; if (hp < 0) hp = 0; }', 'void show() { cout << name << " HP " << hp << endl; }  bool alive() { return hp > 0; }', R`void damage(int d) { hp -= d; if (hp < 0) hp = 0; }
void show() { cout << name << " HP " << hp << endl; }
bool alive() { return hp > 0; }`],
        ans: R`#include <iostream>
#include <string>
using namespace std;

class Monster {
private:
    string name;
    int hp;
public:
    Monster(string n, int h) : name(n), hp(h) {}
    void damage(int d) { hp -= d; if (hp < 0) hp = 0; }
    void show() { cout << name << " HP " << hp << endl; }
    bool alive() { return hp > 0; }
};

int main() {
    string name;
    int hp, q;
    cin >> name >> hp >> q;
    Monster m(name, hp);
    for (int i = 0; i < q; i++) {
        int d;
        cin >> d;
        m.damage(d);
        m.show();
        if (!m.alive()) {
            cout << "DEFEATED" << endl;
            break;
        }
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: '成績クラス',
        task: R`クラス Student を作ろう。コンストラクタで名前と3教科の点数を受けとる。total() は合計、grade() は合計が 240 以上なら "A"、180 以上なら "B"、それ以外は "C" を返す（どちらも const メンバ関数にしよう）。main は「名前 合計 ランク」を出力する。`,
        code: R`#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        string name;
        int a, b, c;
        cin >> name >> a >> b >> c;
        const Student s(name, a, b, c);
        cout << name << " " << s.total() << " " << s.grade() << endl;
    }
    return 0;
}
`,
        tests: [['3\nneo 90 80 70\nzero 50 60 70\nai 100 100 40', 'neo 240 A\nzero 180 B\nai 240 A'], ['1\nx 0 0 0', 'x 0 C'], ['1\ny 60 60 59', 'y 179 C']],
        hints: ['const オブジェクトから呼べるように、int total() const { … } と書く。'],
        ans: R`#include <iostream>
#include <string>
using namespace std;

class Student {
    string name;
    int s[3];
public:
    Student(string n, int a, int b, int c) : name(n) { s[0] = a; s[1] = b; s[2] = c; }
    int total() const { return s[0] + s[1] + s[2]; }
    string grade() const {
        int t = total();
        if (t >= 240) return "A";
        if (t >= 180) return "B";
        return "C";
    }
};

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        string name;
        int a, b, c;
        cin >> name >> a >> b >> c;
        const Student s(name, a, b, c);
        cout << name << " " << s.total() << " " << s.grade() << endl;
    }
    return 0;
}
`,
      },
      {
        t: 'teach', title: '継承と virtual',
        lesson: R`**継承**：あるクラス（親）の性質を受けついで、新しいクラス（子）を作れる。
>>>
class Shape {
public:
    virtual int area() const = 0;   // 子が必ず作る（純粋仮想関数）
    virtual ~Shape() {}             // 親のデストラクタは virtual に
};

class Square : public Shape {
    int s;
public:
    Square(int s) : s(s) {}
    int area() const override { return s * s; }
};
<<<
**virtual** をつけた関数は、親のポインタから呼んでも **子のほうの関数** が動く（**ポリモーフィズム**）。
>>>
Shape *p = new Square(3);
cout << p->area() << endl;   // 9（Square の area が呼ばれる）
delete p;
<<<
**override** … 「親の関数を上書きしています」という印。書きまちがいをコンパイラが見つけてくれる。`,
        task: R`Shape を継承した3つのクラスを作ろう。
・Rect(w, h) … 面積 w × h
・Square(s) … 面積 s × s
・Tri(b, h) … 面積 b × h ÷ 2（整数の割り算）
main は図形ごとの面積と、最後に合計を出力する。`,
        code: R`#include <iostream>
#include <string>
using namespace std;

class Shape {
public:
    virtual int area() const = 0;
    virtual ~Shape() {}
};

// Rect, Square, Tri を作る


int main() {
    int n;
    cin >> n;
    Shape *s[100];
    for (int i = 0; i < n; i++) {
        string t;
        cin >> t;
        if (t == "R") { int w, h; cin >> w >> h; s[i] = new Rect(w, h); }
        else if (t == "S") { int a; cin >> a; s[i] = new Square(a); }
        else { int b, h; cin >> b >> h; s[i] = new Tri(b, h); }
    }
    int total = 0;
    for (int i = 0; i < n; i++) {
        cout << s[i]->area() << endl;
        total += s[i]->area();
    }
    cout << "total " << total << endl;
    for (int i = 0; i < n; i++) delete s[i];
    return 0;
}
`,
        tests: [['3\nR 3 4\nS 5\nT 6 3', '12\n25\n9\ntotal 46'], ['1\nT 3 3', '4\ntotal 4'], ['2\nS 1\nR 10 10', '1\n100\ntotal 101']],
        hints: ['解説の Square をまねして、Rect と Tri も作る。', 'Rect は int w, h; を持ち、コンストラクタ Rect(int w, int h) : w(w), h(h) {}', R`class Rect : public Shape {
    int w, h;
public:
    Rect(int w, int h) : w(w), h(h) {}
    int area() const override { return w * h; }
};`],
        ans: R`#include <iostream>
#include <string>
using namespace std;

class Shape {
public:
    virtual int area() const = 0;
    virtual ~Shape() {}
};

class Rect : public Shape {
    int w, h;
public:
    Rect(int w, int h) : w(w), h(h) {}
    int area() const override { return w * h; }
};

class Square : public Shape {
    int s;
public:
    Square(int s) : s(s) {}
    int area() const override { return s * s; }
};

class Tri : public Shape {
    int b, h;
public:
    Tri(int b, int h) : b(b), h(h) {}
    int area() const override { return b * h / 2; }
};

int main() {
    int n;
    cin >> n;
    Shape *s[100];
    for (int i = 0; i < n; i++) {
        string t;
        cin >> t;
        if (t == "R") { int w, h; cin >> w >> h; s[i] = new Rect(w, h); }
        else if (t == "S") { int a; cin >> a; s[i] = new Square(a); }
        else { int b, h; cin >> b >> h; s[i] = new Tri(b, h); }
    }
    int total = 0;
    for (int i = 0; i < n; i++) {
        cout << s[i]->area() << endl;
        total += s[i]->area();
    }
    cout << "total " << total << endl;
    for (int i = 0; i < n; i++) delete s[i];
    return 0;
}
`,
      },
      {
        t: 'think', title: '敵プログラムの群れ',
        task: R`Enemy を継承して3種類の敵を作ろう。damage(turn) は、そのターンに与えるダメージ。
・Slime … いつも 3
・Goblin … 奇数ターン 5、偶数ターン 2
・Dragon … 10 × ターン数
make(種類名) で敵を new して返す関数も作ること。main は 1〜T ターンの合計ダメージを出す。`,
        code: R`#include <iostream>
#include <string>
using namespace std;

class Enemy {
public:
    virtual int damage(int turn) const = 0;
    virtual ~Enemy() {}
};

// Slime, Goblin, Dragon と make を作る


int main() {
    int n, T;
    cin >> n;
    Enemy *e[100];
    for (int i = 0; i < n; i++) {
        string t;
        cin >> t;
        e[i] = make(t);
    }
    cin >> T;
    int total = 0;
    for (int turn = 1; turn <= T; turn++)
        for (int i = 0; i < n; i++) total += e[i]->damage(turn);
    cout << total << endl;
    for (int i = 0; i < n; i++) delete e[i];
    return 0;
}
`,
        tests: [['3\nSlime Goblin Dragon\n2', '43'], ['1\nSlime\n10', '30'], ['2\nGoblin Goblin\n3', '24'], ['1\nDragon\n4', '100']],
        hints: ['Enemy *make(string t) { if (t == "Slime") return new Slime(); … }'],
        ans: R`#include <iostream>
#include <string>
using namespace std;

class Enemy {
public:
    virtual int damage(int turn) const = 0;
    virtual ~Enemy() {}
};

class Slime : public Enemy {
public:
    int damage(int turn) const override { return 3; }
};
class Goblin : public Enemy {
public:
    int damage(int turn) const override { return turn % 2 == 1 ? 5 : 2; }
};
class Dragon : public Enemy {
public:
    int damage(int turn) const override { return 10 * turn; }
};

Enemy *make(string t) {
    if (t == "Slime") return new Slime();
    if (t == "Goblin") return new Goblin();
    return new Dragon();
}

int main() {
    int n, T;
    cin >> n;
    Enemy *e[100];
    for (int i = 0; i < n; i++) {
        string t;
        cin >> t;
        e[i] = make(t);
    }
    cin >> T;
    int total = 0;
    for (int turn = 1; turn <= T; turn++)
        for (int i = 0; i < n; i++) total += e[i]->damage(turn);
    cout << total << endl;
    for (int i = 0; i < n; i++) delete e[i];
    return 0;
}
`,
      },
      {
        t: 'teach', title: '演算子オーバーロード',
        lesson: R`自分で作った型にも、+ や == などの演算子を使えるようにできる。
>>>
struct Vec2 {
    int x, y;
};

Vec2 operator+(Vec2 a, Vec2 b) {
    return {a.x + b.x, a.y + b.y};
}

bool operator==(Vec2 a, Vec2 b) {
    return a.x == b.x && a.y == b.y;
}
<<<
cout << で出せるようにするには、**operator<<** を作る。
>>>
ostream &operator<<(ostream &os, Vec2 v) {
    return os << "(" << v.x << ", " << v.y << ")";
}
<<<
これで [[cout << a + b << endl;]] と書ける。`,
        task: R`Vec2 に4つの演算子を作ろう：+（足し算）、-（引き算）、*（整数倍）、<<（「(x, y)」の形で出力）。== はもう書いてある。`,
        code: R`#include <iostream>
using namespace std;

struct Vec2 {
    int x, y;
};

bool operator==(Vec2 a, Vec2 b) { return a.x == b.x && a.y == b.y; }
// +, -, *, << を作る


int main() {
    Vec2 a, b;
    int k;
    cin >> a.x >> a.y >> b.x >> b.y >> k;
    cout << a + b << endl;
    cout << a - b << endl;
    cout << a * k << endl;
    cout << (a == b ? "same" : "diff") << endl;
    return 0;
}
`,
        tests: [['1 2 3 4 5', '(4, 6)\n(-2, -2)\n(5, 10)\ndiff'], ['0 0 0 0 0', '(0, 0)\n(0, 0)\n(0, 0)\nsame'], ['-3 7 3 -7 -1', '(0, 0)\n(-6, 14)\n(3, -7)\ndiff']],
        hints: ['Vec2 operator-(Vec2 a, Vec2 b) は + をまねする。', 'Vec2 operator*(Vec2 a, int k) { return {a.x * k, a.y * k}; }', R`Vec2 operator+(Vec2 a, Vec2 b) { return {a.x + b.x, a.y + b.y}; }
Vec2 operator-(Vec2 a, Vec2 b) { return {a.x - b.x, a.y - b.y}; }
Vec2 operator*(Vec2 a, int k) { return {a.x * k, a.y * k}; }
ostream &operator<<(ostream &os, Vec2 v) {
    return os << "(" << v.x << ", " << v.y << ")";
}`],
        ans: R`#include <iostream>
using namespace std;

struct Vec2 {
    int x, y;
};

bool operator==(Vec2 a, Vec2 b) { return a.x == b.x && a.y == b.y; }
Vec2 operator+(Vec2 a, Vec2 b) { return {a.x + b.x, a.y + b.y}; }
Vec2 operator-(Vec2 a, Vec2 b) { return {a.x - b.x, a.y - b.y}; }
Vec2 operator*(Vec2 a, int k) { return {a.x * k, a.y * k}; }
ostream &operator<<(ostream &os, Vec2 v) {
    return os << "(" << v.x << ", " << v.y << ")";
}

int main() {
    Vec2 a, b;
    int k;
    cin >> a.x >> a.y >> b.x >> b.y >> k;
    cout << a + b << endl;
    cout << a - b << endl;
    cout << a * k << endl;
    cout << (a == b ? "same" : "diff") << endl;
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：オブジェクト防壁',
        task: R`分数クラス Frac を作って、分数の四則演算をしよう。入力は「a b 記号 c d」で a/b 記号 c/d を意味する（記号は + - * /）。答えを約分して「分子/分母」で出力する。分母はいつも正、答えが 0 なら 0/1。
>>>
入力：1 2 + 1 3
出力：5/6
<<<`,
        code: R`#include <iostream>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['1 2 + 1 3', '5/6'], ['1 2 - 3 4', '-1/4'], ['2 3 * 3 4', '1/2'], ['1 2 / 1 4', '2/1'], ['1 3 - 1 3', '0/1'], ['3 4 / -3 8', '-2/1']],
        hints: ['コンストラクタの中で約分と符号の調整（分母が負なら両方 -1 倍）をすると、どの演算もかんたんになる。'],
        ans: R`#include <iostream>
using namespace std;

long long gcdll(long long a, long long b) {
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    while (b) { long long t = a % b; a = b; b = t; }
    return a;
}

class Frac {
public:
    long long n, d;
    Frac(long long n_, long long d_) : n(n_), d(d_) {
        if (d < 0) { n = -n; d = -d; }
        long long g = gcdll(n, d);
        if (g == 0) g = 1;
        n /= g;
        d /= g;
        if (n == 0) d = 1;
    }
};

Frac operator+(Frac a, Frac b) { return Frac(a.n * b.d + b.n * a.d, a.d * b.d); }
Frac operator-(Frac a, Frac b) { return Frac(a.n * b.d - b.n * a.d, a.d * b.d); }
Frac operator*(Frac a, Frac b) { return Frac(a.n * b.n, a.d * b.d); }
Frac operator/(Frac a, Frac b) { return Frac(a.n * b.d, a.d * b.n); }
ostream &operator<<(ostream &os, Frac f) { return os << f.n << "/" << f.d; }

int main() {
    long long a, b, c, d;
    char op;
    cin >> a >> b >> op >> c >> d;
    Frac x(a, b), y(c, d);
    if (op == '+') cout << x + y << endl;
    else if (op == '-') cout << x - y << endl;
    else if (op == '*') cout << x * y << endl;
    else cout << x / y << endl;
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 13, name: 'STL 迷宮', sub: 'vector・sort・map・set', lang: 'cpp', bossName: 'MAZE RUNNER',
    intro: ['ZERO：STL は C++ の標準ライブラリ。先人たちが作った強力な部品の倉庫だ。', '自分で全部作る必要はない。使いこなせ。'],
    stages: [
      {
        t: 'teach', title: 'vector：のびる配列',
        lesson: R`**vector** は、大きさが自由にのびる配列。malloc や realloc を自分で書かなくていい。
>>>
#include <vector>

vector<int> v;        // int の vector（最初はからっぽ）
v.push_back(5);       // 最後に追加
v.push_back(8);
v.size()              // 2
v[0]                  // 5
<<<
**範囲 for 文**：全部の要素を順番に取り出せる。
>>>
for (int x : v) {
    cout << x << endl;
}
<<<
個数がわからない入力は [[while (cin >> x)]] で、入力が終わるまで読める。`,
        task: R`整数を入力が終わるまで読みこんで vector に入れよう。1行目に個数、2行目に偶数だけを空白区切りで出力する。`,
        code: R`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) {
        // v に追加

    }
    cout << v.size() << endl;
    // 偶数だけ出力

    cout << endl;
    return 0;
}
`,
        tests: [['1 2 3 4 5 6', '6\n2 4 6'], ['7', '1\n'], ['10 -2 0 3', '4\n10 -2 0']],
        hints: ['v.push_back(x);', 'for (int y : v) if (y % 2 == 0) cout << y << " ";', R`for (int y : v) {
    if (y % 2 == 0) cout << y << " ";
}`],
        ans: R`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) {
        v.push_back(x);
    }
    cout << v.size() << endl;
    for (int y : v) {
        if (y % 2 == 0) cout << y << " ";
    }
    cout << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: '重複フィルタ',
        task: R`1行目に n、2行目に n 個の整数がくる。2回目以降に出てきた数を取りのぞいて、最初に出てきた順に空白区切りで出力しよう。`,
        code: R`#include <iostream>
#include <vector>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['6\n3 1 3 2 1 4', '3 1 2 4'], ['3\n5 5 5', '5'], ['4\n1 2 3 4', '1 2 3 4']],
        hints: ['答え用の vector を作り、入れる前に「もう入っていないか」をループで調べる。'],
        ans: R`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> out;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        bool found = false;
        for (int y : out) if (y == x) found = true;
        if (!found) out.push_back(x);
    }
    for (int y : out) cout << y << " ";
    cout << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'sort と algorithm',
        lesson: R`**#include <algorithm>** には便利な関数がそろっている。
>>>
sort(v.begin(), v.end());                   // 小さい順
sort(v.begin(), v.end(), greater<int>());   // 大きい順
reverse(v.begin(), v.end());                // 逆順
*max_element(v.begin(), v.end())            // 最大値
*min_element(v.begin(), v.end())            // 最小値
<<<
**#include <numeric>** の accumulate で合計。
>>>
accumulate(v.begin(), v.end(), 0)           // 合計（0 から足していく）
<<<
**v.begin()** と **v.end()** は「最初」と「最後のひとつ先」をあらわす（**イテレータ**）。範囲を指定するときはこの2つをわたす。`,
        task: R`1行目に n、2行目に n 個の整数がくる。次の4行を出力しよう。
1. 小さい順（空白区切り）
2. 大きい順（空白区切り）
3. 最大値
4. 合計`,
        code: R`#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);   // n 個の箱を最初から用意
    for (int i = 0; i < n; i++) cin >> v[i];

    return 0;
}
`,
        tests: [['5\n3 1 4 1 5', '1 1 3 4 5\n5 4 3 1 1\n5\n14'], ['1\n-7', '-7\n-7\n-7\n-7'], ['4\n10 -10 20 0', '-10 0 10 20\n20 10 0 -10\n20\n20']],
        hints: ['sort してから出力、つづけて greater<int>() で sort して出力。', 'cout << *max_element(v.begin(), v.end()) << endl;', R`sort(v.begin(), v.end());
for (int x : v) cout << x << " ";
cout << endl;
sort(v.begin(), v.end(), greater<int>());
for (int x : v) cout << x << " ";
cout << endl;
cout << *max_element(v.begin(), v.end()) << endl;
cout << accumulate(v.begin(), v.end(), 0) << endl;`],
        ans: R`#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";
    cout << endl;
    sort(v.begin(), v.end(), greater<int>());
    for (int x : v) cout << x << " ";
    cout << endl;
    cout << *max_element(v.begin(), v.end()) << endl;
    cout << accumulate(v.begin(), v.end(), 0) << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: '単語ソーター',
        task: R`1行目に n、2行目に n 個の英単語（小文字）がくる。辞書順に並べて空白区切りで出力しよう。`,
        code: R`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['4\nzero neo morpheus apoc', 'apoc morpheus neo zero'], ['1\na', 'a'], ['5\nbb b ba a ab', 'a ab b ba bb']],
        hints: ['vector<string> でも sort はそのまま使える。string は < で辞書順にくらべられる。'],
        ans: R`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> v(n);
    for (auto &s : v) cin >> s;
    sort(v.begin(), v.end());
    for (auto &s : v) cout << s << " ";
    cout << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'map：名前で引く表',
        lesson: R`**map** は「キー → 値」の対応表。キーで値をすぐに取り出せる。
>>>
#include <map>

map<string, int> m;
m["neo"] = 3;          // 追加・書きかえ
m["neo"]++;            // 4
m["zero"] += 10;       // ないキーは 0 から始まる → 10
m.count("ai")          // あれば 1、なければ 0
<<<
map の中は **キーの順（辞書順）に並んでいる**。全部取り出すときは：
>>>
for (auto &p : m) {
    cout << p.first << " " << p.second << endl;   // キー 値
}
<<<
**auto** は「型をコンパイラにまかせる」書き方。ここでは pair<const string, int>。`,
        task: R`英単語を入力が終わるまで読みこんで、それぞれの出てきた回数を「単語 回数」の形で辞書順に出力しよう。`,
        code: R`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> cnt;
    string w;
    while (cin >> w) {
        // 数える

    }
    // 出力

    return 0;
}
`,
        tests: [['the cat and the hat', 'and 1\ncat 1\nhat 1\nthe 2'], ['a a a', 'a 3'], ['zero one zero two one zero', 'one 2\ntwo 1\nzero 3']],
        hints: ['cnt[w]++;', 'for (auto &p : cnt) cout << p.first << " " << p.second << endl;', R`while (cin >> w) cnt[w]++;
for (auto &p : cnt) cout << p.first << " " << p.second << endl;`],
        ans: R`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> cnt;
    string w;
    while (cin >> w) {
        cnt[w]++;
    }
    for (auto &p : cnt) {
        cout << p.first << " " << p.second << endl;
    }
    return 0;
}
`,
      },
      {
        t: 'think', title: 'スコア集計サーバー',
        task: R`1行目に n、つづいて n 行「名前 点数」がくる（同じ人が何度も出てくる）。名前の辞書順に「名前 合計」を出力し、最後の行に「TOP 合計がいちばん多い人」を出力しよう（同点なら辞書順で先の人）。`,
        code: R`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['5\nneo 10\nzero 30\nneo 25\nai 5\nzero 1', 'ai 5\nneo 35\nzero 31\nTOP neo'], ['1\nx 0', 'x 0\nTOP x'], ['4\nb 5\na 3\na 2\nc 1', 'a 5\nb 5\nc 1\nTOP a']],
        hints: ['map<string,int> に足しこんで、辞書順に回しながら「今までより大きい（>）」ときだけトップを更新する。'],
        ans: R`#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;
    map<string, int> total;
    for (int i = 0; i < n; i++) {
        string name;
        int s;
        cin >> name >> s;
        total[name] += s;
    }
    string top;
    int best = -1;
    for (auto &p : total) {
        cout << p.first << " " << p.second << endl;
        if (p.second > best) { best = p.second; top = p.first; }
    }
    cout << "TOP " << top << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'set・pair・queue',
        lesson: R`**set** は「重複なし・自動で並ぶ」入れもの。
>>>
set<int> s;
s.insert(3); s.insert(1); s.insert(3);   // {1, 3}
s.size()      // 2
s.count(3)    // 1（入っている）
<<<
**pair** は2つの値のセット。[[.first]] と [[.second]] で取り出す。pair どうしは first → second の順でくらべられるので、そのまま sort や set に入れられる。
>>>
pair<int, int> p = {2, 5};
set<pair<int, int>> pts;
<<<
**queue**（先に入れたものが先に出る）と **priority_queue**（いちばん大きいものが先に出る）もある。
>>>
queue<int> q;
q.push(1); q.push(2);
q.front()   // 1
q.pop();    // 1 を取り出す
q.empty()   // からっぽか
<<<`,
        task: R`1行目に n、つづいて n 行に点の座標「x y」がくる。重複をのぞいた点の数を出力し、そのあと点を（x が小さい順、x が同じなら y が小さい順に）1行ずつ出力しよう。`,
        code: R`#include <iostream>
#include <set>
#include <utility>
using namespace std;

int main() {
    int n;
    cin >> n;
    set<pair<int, int>> pts;
    for (int i = 0; i < n; i++) {
        int x, y;
        cin >> x >> y;
        // set に入れる

    }
    // 個数と点を出力

    return 0;
}
`,
        tests: [['4\n1 2\n0 5\n1 2\n1 -1', '3\n0 5\n1 -1\n1 2'], ['1\n0 0', '1\n0 0'], ['3\n2 2\n2 2\n2 2', '1\n2 2']],
        hints: ['pts.insert({x, y});', 'for (auto &p : pts) cout << p.first << " " << p.second << endl;', R`pts.insert({x, y});
...
cout << pts.size() << endl;
for (auto &p : pts) cout << p.first << " " << p.second << endl;`],
        ans: R`#include <iostream>
#include <set>
#include <utility>
using namespace std;

int main() {
    int n;
    cin >> n;
    set<pair<int, int>> pts;
    for (int i = 0; i < n; i++) {
        int x, y;
        cin >> x >> y;
        pts.insert({x, y});
    }
    cout << pts.size() << endl;
    for (auto &p : pts) cout << p.first << " " << p.second << endl;
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'BOSS：メイズランナー',
        task: R`迷路の最短経路を求めよう。1行目に高さ H と幅 W、つづいて H 行の地図がくる。S がスタート、G がゴール、# は壁、. は通路。上下左右に1マスずつ動けるとき、S から G までの最短の手数を出力しよう。たどりつけなければ -1。`,
        code: R`#include <iostream>
#include <vector>
#include <string>
#include <queue>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['3 4\nS..#\n.#..\n...G', '5'], ['1 2\nSG', '1'], ['3 3\nS#.\n##.\n..G', '-1'], ['5 5\nS....\n####.\n.....\n.####\n....G', '16']],
        hints: ['幅優先探索（BFS）：queue に (行, 列) を入れ、取り出すたびに上下左右で未訪問のマスを dist+1 にして push する。'],
        ans: R`#include <iostream>
#include <vector>
#include <string>
#include <queue>
using namespace std;

int main() {
    int H, W;
    cin >> H >> W;
    vector<string> g(H);
    for (auto &s : g) cin >> s;
    vector<vector<int>> dist(H, vector<int>(W, -1));
    queue<pair<int, int>> q;
    int gr = -1, gc = -1;
    for (int i = 0; i < H; i++)
        for (int j = 0; j < W; j++) {
            if (g[i][j] == 'S') { dist[i][j] = 0; q.push({i, j}); }
            if (g[i][j] == 'G') { gr = i; gc = j; }
        }
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [r, c] = q.front();
        q.pop();
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= H || nc < 0 || nc >= W) continue;
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;
            dist[nr][nc] = dist[r][c] + 1;
            q.push({nr, nc});
        }
    }
    cout << dist[gr][gc] << endl;
    return 0;
}
`,
      },
    ],
  });

  C.push({
    id: 14, name: '最終防衛ライン', sub: 'テンプレート・ラムダ・スマートポインタ・ムーブ', lang: 'cpp', bossName: 'CORE',
    intro: ['ZERO：ついにコアの目の前だ。ここはプロの技術でしか破れない。', 'テンプレート、ラムダ、スマートポインタ、ムーブ。全部使って、終わらせろ。'],
    stages: [
      {
        t: 'teach', title: '関数テンプレート',
        lesson: R`**テンプレート** を使うと、型ちがいの関数を1つにまとめられる。
>>>
template <typename T>
T maxOf(T a, T b) {
    return a > b ? a : b;
}

maxOf(3, 5)                          // int 版として動く → 5
maxOf(string("ab"), string("b"))     // string 版として動く → "b"
<<<
**T** は「あとで決まる型」の名前。使うときに、コンパイラが T を int や string に置きかえた関数を自動で作ってくれる。

**T()** は「T のからっぽの値」。int なら 0、string なら ""。`,
        task: R`vector の要素を全部 += でまとめる関数テンプレート [[sumAll]] を作ろう。int なら合計、string なら全部つなげた文字列になる。`,
        code: R`#include <iostream>
#include <vector>
#include <string>
using namespace std;

// sumAll を作る


int main() {
    int n, m;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    cin >> m;
    vector<string> b(m);
    for (auto &x : b) cin >> x;
    cout << sumAll(a) << endl;
    cout << sumAll(b) << endl;
    return 0;
}
`,
        tests: [['3\n1 2 3\n2\ncode break', '6\ncodebreak'], ['1\n-5\n1\nx', '-5\nx'], ['4\n10 20 30 40\n3\na b c', '100\nabc']],
        hints: ['template <typename T> T sumAll(const vector<T> &v)', '中身：T s = T(); for (auto &x : v) s += x; return s;', R`template <typename T>
T sumAll(const vector<T> &v) {
    T s = T();
    for (auto &x : v) s += x;
    return s;
}`],
        ans: R`#include <iostream>
#include <vector>
#include <string>
using namespace std;

template <typename T>
T sumAll(const vector<T> &v) {
    T s = T();
    for (auto &x : v) s += x;
    return s;
}

int main() {
    int n, m;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    cin >> m;
    vector<string> b(m);
    for (auto &x : b) cin >> x;
    cout << sumAll(a) << endl;
    cout << sumAll(b) << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: '汎用スタック',
        task: R`クラステンプレート [[Stack<T>]] を作ろう。push(x)、pop()（取り出して返す）、empty() の3つ。main は Stack<int> と Stack<string> の両方を使う。`,
        code: R`#include <iostream>
#include <vector>
#include <string>
using namespace std;

// template <typename T> class Stack { … };


int main() {
    int n, m;
    Stack<int> si;
    Stack<string> ss;
    cin >> n;
    for (int i = 0; i < n; i++) { int x; cin >> x; si.push(x); }
    cin >> m;
    for (int i = 0; i < m; i++) { string x; cin >> x; ss.push(x); }
    while (!si.empty()) cout << si.pop() << " ";
    cout << endl;
    while (!ss.empty()) cout << ss.pop() << " ";
    cout << endl;
    return 0;
}
`,
        tests: [['3\n1 2 3\n2\na b', '3 2 1\nb a'], ['1\n9\n3\nx y z', '9\nz y x'], ['0\n1\nsolo', '\nsolo']],
        hints: ['中に vector<T> を持って、push_back / back() / pop_back() を使う。'],
        ans: R`#include <iostream>
#include <vector>
#include <string>
using namespace std;

template <typename T>
class Stack {
    vector<T> v;
public:
    void push(const T &x) { v.push_back(x); }
    T pop() {
        T x = v.back();
        v.pop_back();
        return x;
    }
    bool empty() const { return v.empty(); }
};

int main() {
    int n, m;
    Stack<int> si;
    Stack<string> ss;
    cin >> n;
    for (int i = 0; i < n; i++) { int x; cin >> x; si.push(x); }
    cin >> m;
    for (int i = 0; i < m; i++) { string x; cin >> x; ss.push(x); }
    while (!si.empty()) cout << si.pop() << " ";
    cout << endl;
    while (!ss.empty()) cout << ss.pop() << " ";
    cout << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'ラムダ式',
        lesson: R`**ラムダ式** は、その場で作れる名前のない関数。sort の並べ方を決めるときなどに大活躍する。
>>>
auto sq = [](int x) { return x * x; };
sq(4)   // 16

// 絶対値の小さい順に並べる
sort(v.begin(), v.end(), [](int a, int b) {
    return abs(a) < abs(b);   // a を先にしたいとき true
});
<<<
**[ ]** … キャプチャ（外の変数を使うときにここに書く。次のステージで）
**( )** … 引数
**{ }** … 中身

sort にわたす関数は「a を b より前にしたいなら true」を返す。`,
        task: R`1行目に n、2行目に n 個の英単語がくる。**文字数の少ない順**、文字数が同じなら辞書順に並べて空白区切りで出力しよう。`,
        code: R`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> v(n);
    for (auto &s : v) cin >> s;
    sort(v.begin(), v.end(), [](const string &a, const string &b) {
        // ここを書く

    });
    for (auto &s : v) cout << s << " ";
    cout << endl;
    return 0;
}
`,
        tests: [['5\nbanana kiwi apple fig cherry', 'fig kiwi apple banana cherry'], ['1\nx', 'x'], ['4\nbb aa c ab', 'c aa ab bb']],
        hints: ['文字数がちがうなら a.size() < b.size() を返す。', '同じなら a < b を返す。', R`if (a.size() != b.size()) return a.size() < b.size();
return a < b;`],
        ans: R`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> v(n);
    for (auto &s : v) cin >> s;
    sort(v.begin(), v.end(), [](const string &a, const string &b) {
        if (a.size() != b.size()) return a.size() < b.size();
        return a < b;
    });
    for (auto &s : v) cout << s << " ";
    cout << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: 'キャプチャ・フィルタ',
        task: R`1行目に n と k、2行目に n 個の正の整数がくる。1行目に k で割り切れる数の個数、2行目に「k で割ったあまりが小さい順、あまりが同じなら数が小さい順」に並べた数を空白区切りで出力しよう。ラムダのキャプチャ [k] を使ってみよう。`,
        code: R`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['6 3\n1 2 3 4 5 6', '2\n3 6 1 4 2 5'], ['3 1\n5 3 9', '3\n3 5 9'], ['4 10\n15 25 5 11', '0\n11 5 15 25']],
        hints: ['count_if(v.begin(), v.end(), [k](int x) { return x % k == 0; }) で数えられる。sort も [k] で x % k をくらべる。'],
        ans: R`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> v(n);
    for (auto &x : v) cin >> x;
    cout << count_if(v.begin(), v.end(), [k](int x) { return x % k == 0; }) << endl;
    sort(v.begin(), v.end(), [k](int a, int b) {
        if (a % k != b % k) return a % k < b % k;
        return a < b;
    });
    for (int x : v) cout << x << " ";
    cout << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'unique_ptr：自動で返すポインタ',
        lesson: R`new したら delete しないといけない…のは、わすれやすくて危ない。**スマートポインタ** を使うと、いらなくなったとき自動で delete してくれる。
>>>
#include <memory>

unique_ptr<Shape> p = make_unique<Square>(3);
cout << p->area() << endl;   // ふつうのポインタのように使える
// delete はいらない！ p がなくなるとき自動で消える
<<<
**unique_ptr** は「持ち主は1人だけ」のポインタ。コピーはできない。ほかに移すときは **std::move** を使う。
>>>
vector<unique_ptr<Shape>> shapes;
shapes.push_back(make_unique<Square>(2));   // そのまま入れられる
auto q = make_unique<Square>(5);
shapes.push_back(move(q));                  // q から vector に持ち主が移る
<<<`,
        task: R`図形を [[vector<unique_ptr<Shape>>]] に入れて、面積の **大きい順** に「名前 面積」を出力しよう（同じ面積なら入力順）。Rect・Square のクラスと name() はもう書いてある。main の空いているところをうめよう。`,
        code: R`#include <iostream>
#include <vector>
#include <string>
#include <memory>
#include <algorithm>
using namespace std;

class Shape {
public:
    virtual int area() const = 0;
    virtual string name() const = 0;
    virtual ~Shape() {}
};
class Rect : public Shape {
    int w, h;
public:
    Rect(int w, int h) : w(w), h(h) {}
    int area() const override { return w * h; }
    string name() const override { return "Rect"; }
};
class Square : public Shape {
    int s;
public:
    Square(int s) : s(s) {}
    int area() const override { return s * s; }
    string name() const override { return "Square"; }
};

int main() {
    int n;
    cin >> n;
    vector<unique_ptr<Shape>> v;
    for (int i = 0; i < n; i++) {
        string t;
        cin >> t;
        if (t == "R") {
            int w, h;
            cin >> w >> h;
            // v に Rect を追加
        } else {
            int s;
            cin >> s;
            // v に Square を追加
        }
    }
    // 面積の大きい順に並べる（stable_sort を使うと同じ面積は入力順のまま）

    for (auto &p : v) cout << p->name() << " " << p->area() << endl;
    return 0;
}
`,
        tests: [['3\nR 2 3\nS 3\nR 1 1', 'Square 9\nRect 6\nRect 1'], ['1\nS 0', 'Square 0'], ['3\nR 2 2\nS 2\nR 1 4', 'Rect 4\nSquare 4\nRect 4']],
        hints: ['v.push_back(make_unique<Rect>(w, h));', 'stable_sort(v.begin(), v.end(), [](const unique_ptr<Shape> &a, const unique_ptr<Shape> &b) { … });', R`stable_sort(v.begin(), v.end(), [](const unique_ptr<Shape> &a, const unique_ptr<Shape> &b) {
    return a->area() > b->area();
});`],
        ans: R`#include <iostream>
#include <vector>
#include <string>
#include <memory>
#include <algorithm>
using namespace std;

class Shape {
public:
    virtual int area() const = 0;
    virtual string name() const = 0;
    virtual ~Shape() {}
};
class Rect : public Shape {
    int w, h;
public:
    Rect(int w, int h) : w(w), h(h) {}
    int area() const override { return w * h; }
    string name() const override { return "Rect"; }
};
class Square : public Shape {
    int s;
public:
    Square(int s) : s(s) {}
    int area() const override { return s * s; }
    string name() const override { return "Square"; }
};

int main() {
    int n;
    cin >> n;
    vector<unique_ptr<Shape>> v;
    for (int i = 0; i < n; i++) {
        string t;
        cin >> t;
        if (t == "R") {
            int w, h;
            cin >> w >> h;
            v.push_back(make_unique<Rect>(w, h));
        } else {
            int s;
            cin >> s;
            v.push_back(make_unique<Square>(s));
        }
    }
    stable_sort(v.begin(), v.end(), [](const unique_ptr<Shape> &a, const unique_ptr<Shape> &b) {
        return a->area() > b->area();
    });
    for (auto &p : v) cout << p->name() << " " << p->area() << endl;
    return 0;
}
`,
      },
      {
        t: 'think', title: '共有リンク',
        task: R`**shared_ptr** は、何人でも持ち主になれるスマートポインタ。最後の持ち主がいなくなったときに消える。[[use_count()]] で今の持ち主の数がわかる。

n を読みこみ、[[make_shared<int>(0)]] で p を作る。i = 1〜n について、p のコピーを vector に入れ、そのコピーを通して中身に i を足す。そのあと「*p の値」「p.use_count()」を1行ずつ出し、vector を clear() してもう一度 use_count() を出そう。`,
        code: R`#include <iostream>
#include <vector>
#include <memory>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['3', '6\n4\n1'], ['0', '0\n1\n1'], ['10', '55\n11\n1']],
        hints: ['v.push_back(p); *v.back() += i; ——コピーでも同じ int を指しているので、p から見ても値が変わる。'],
        ans: R`#include <iostream>
#include <vector>
#include <memory>
using namespace std;

int main() {
    int n;
    cin >> n;
    auto p = make_shared<int>(0);
    vector<shared_ptr<int>> v;
    for (int i = 1; i <= n; i++) {
        v.push_back(p);
        *v.back() += i;
    }
    cout << *p << endl;
    cout << p.use_count() << endl;
    v.clear();
    cout << p.use_count() << endl;
    return 0;
}
`,
      },
      {
        t: 'teach', title: 'ムーブセマンティクス',
        lesson: R`大きなデータを持つオブジェクトをコピーすると、中身を全部複製するので重い。でも「もう使わない」オブジェクトなら、中身を **うばって** しまえば一瞬で終わる。これが **ムーブ**。
>>>
class Buffer {
public:
    int *data;
    int size;
    // ムーブコンストラクタ：o の中身をうばう
    Buffer(Buffer &&o) noexcept : data(o.data), size(o.size) {
        o.data = nullptr;   // うばったので o はからっぽに
        o.size = 0;
    }
};
<<<
**Buffer &&o** … 「右辺値参照」。もうすぐ消える（または move された）オブジェクトを受けとる。
**std::move(a)** … 「a はもう使わないので、ムーブしていいよ」という印。これ自体は何も動かさない。

うばったあと、元のポインタを nullptr にしないと、両方のデストラクタが同じメモリを delete してしまう！`,
        task: R`Buffer に **ムーブコンストラクタ** を作ろう。呼ばれたら「move」と1行出し、元のオブジェクトを size 0・data nullptr にすること。（コピーコンストラクタはもう書いてある）`,
        code: R`#include <iostream>
#include <vector>
#include <utility>
using namespace std;

class Buffer {
public:
    int *data;
    int size;
    Buffer(int n) : data(new int[n]), size(n) {
        for (int i = 0; i < n; i++) data[i] = i;
    }
    Buffer(const Buffer &o) : data(new int[o.size]), size(o.size) {
        for (int i = 0; i < size; i++) data[i] = o.data[i];
        cout << "copy" << endl;
    }
    // ここにムーブコンストラクタ

    ~Buffer() { delete[] data; }
};

int main() {
    int n;
    cin >> n;
    Buffer a(n);
    Buffer b = a;
    Buffer c = std::move(a);
    cout << a.size << " " << b.size << " " << c.size << endl;
    vector<Buffer> v;
    v.reserve(4);
    v.push_back(std::move(b));
    v.push_back(c);
    cout << b.size << " " << c.size << " " << v.size() << endl;
    return 0;
}
`,
        tests: [['5', 'copy\nmove\n0 5 5\nmove\ncopy\n0 5 2'], ['1', 'copy\nmove\n0 1 1\nmove\ncopy\n0 1 2']],
        hints: ['形は Buffer(Buffer &&o) noexcept : data(o.data), size(o.size) { … }', '中で o.data = nullptr; o.size = 0; cout << "move" << endl;', R`Buffer(Buffer &&o) noexcept : data(o.data), size(o.size) {
    o.data = nullptr;
    o.size = 0;
    cout << "move" << endl;
}`],
        ans: R`#include <iostream>
#include <vector>
#include <utility>
using namespace std;

class Buffer {
public:
    int *data;
    int size;
    Buffer(int n) : data(new int[n]), size(n) {
        for (int i = 0; i < n; i++) data[i] = i;
    }
    Buffer(const Buffer &o) : data(new int[o.size]), size(o.size) {
        for (int i = 0; i < size; i++) data[i] = o.data[i];
        cout << "copy" << endl;
    }
    Buffer(Buffer &&o) noexcept : data(o.data), size(o.size) {
        o.data = nullptr;
        o.size = 0;
        cout << "move" << endl;
    }
    ~Buffer() { delete[] data; }
};

int main() {
    int n;
    cin >> n;
    Buffer a(n);
    Buffer b = a;
    Buffer c = std::move(a);
    cout << a.size << " " << b.size << " " << c.size << endl;
    vector<Buffer> v;
    v.reserve(4);
    v.push_back(std::move(b));
    v.push_back(c);
    cout << b.size << " " << c.size << " " << v.size() << endl;
    return 0;
}
`,
      },
      {
        t: 'boss', title: 'FINAL BOSS：CORE',
        task: R`コアへの最短ルートを計算しよう。1行目にノード数 n と通路数 m、つづいて m 行「u v w」（u から v へ、コスト w の一方通行。w は 0 以上）。ノード 1 からノード n までの最小コストを出力しよう。たどりつけなければ -1。
>>>
入力：
4 5
1 2 1
2 4 5
1 3 2
3 4 1
2 3 1
出力：3
<<<`,
        code: R`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {

    return 0;
}
`,
        tests: [['4 5\n1 2 1\n2 4 5\n1 3 2\n3 4 1\n2 3 1', '3'], ['2 0', '-1'], ['1 0', '0'], ['3 3\n1 2 1000000000\n2 3 1000000000\n1 3 2000000001', '2000000000'], ['5 4\n2 1 1\n1 3 4\n3 5 4\n1 5 10', '8']],
        hints: ['ダイクストラ法：priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> で「距離が小さいノード」から確定させていく。コストの合計は int をこえるので long long。'],
        ans: R`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, long long>>> g(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        long long w;
        cin >> u >> v >> w;
        g[u].push_back({v, w});
    }
    const long long INF = 1LL << 60;
    vector<long long> d(n + 1, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    d[1] = 0;
    pq.push({0, 1});
    while (!pq.empty()) {
        auto [dist, u] = pq.top();
        pq.pop();
        if (dist > d[u]) continue;
        for (auto [v, w] : g[u]) {
            if (d[u] + w < d[v]) {
                d[v] = d[u] + w;
                pq.push({d[v], v});
            }
        }
    }
    cout << (d[n] == INF ? -1 : d[n]) << endl;
    return 0;
}
`,
      },
    ],
  });
})();

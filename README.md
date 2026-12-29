<a href="https://github.com/radiann-kswg/LustrousTechnica_Instrument"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/brand/LustrousTechnica-Instrument-light.svg"><img src="docs/brand/LustrousTechnica-Instrument.svg" alt="LustrousTechnica Instrument" width="64" align="right"></picture></a>

# Sept Logic

**0〜6 の 7 つの値で、論理演算（否定・連言・選言・含意など）と、7 で割った余りの四則を計算する、依存ライブラリなしの七値論理です。**

JavaScript・Python・Unity C#・.NET C#・Claude Code プラグインで使えます。三値論理の [trit-logic](https://github.com/radiann-kswg/trit-logic)、四値論理の [quadit-logic](https://github.com/radiann-kswg/quadit-logic)、五値論理の [quint-logic](https://github.com/radiann-kswg/quint-logic)、六値論理の [sext-logic](https://github.com/radiann-kswg/sext-logic)、平衡 n 進の算術の [balanced-radix](https://github.com/radiann-kswg/balanced-radix) の兄弟パッケージです。

## 7 つの値

| 値 | 一列の名前 | 七つの美徳の名前 |
| --- | --- | --- |
| 0 | 偽 `FALSE` | 謙遜 `HUMILITY` |
| 1 | | 寛大 `LIBERALITY` |
| 2 | | 兄弟愛 `BROTHERLY_LOVE` |
| 3 | 真ん中 `MIDDLE` | 忍耐 `PATIENCE` |
| 4 | | 貞潔 `CHASTITY` |
| 5 | | 節食 `ABSTINENCE` |
| 6 | 真 `TRUE` | 勤勉 `DILIGENCE` |


- 値は整数 `0`〜`6` です。どの名前も同じ値の定数で、混ぜて書けます。7 つの値が何を表すかは決めていません（一列の名前や七つの美徳の名前は、解釈の一例です）。
- 3 は値の並びの真ん中で、否定 `not` で動かない値は 3 だけです。0・3・6 だけを使うと、trit-logic の `false`・`null`・`true` と同じ表になります。

## まず試す

[Python](#python) はリポジトリ直下で `python -m pip install .` を実行し、`import sept_logic` で使えます。

```sh
npm install git+https://github.com/radiann-kswg/sept-logic.git#v0.1.0
```

```js
import { MIDDLE, TRUE, HUMILITY, CHASTITY, not, and, implies, add, divide, prevail } from '@radiann-kswg/sept-logic';
not(2);                      // 4: 6 − 2
and(TRUE, MIDDLE);           // 3 (MIDDLE): 小さい方
implies(3, 2);               // 3: or(not(3), 2)
add(5, 4);                   // 2: 9 を 7 で割った余り
divide(3, 2);                // 5: 2 × 5 = 10 → 3
prevail(HUMILITY, CHASTITY); // 0 (HUMILITY): 4 歩先に勝つ
```

Unity C#・.NET・Claude Code プラグインでの入れ方は、下の「使い方」にあります。

## 演算の早見表

同じ 7 つの値でも、並べ方（見方）を変えると、その上で決まる演算が変わります。

| 見方 | 決め手 | 演算 |
| --- | --- | --- |
| 一列 | 0 < 1 < 2 < 3 < 4 < 5 < 6 の大小 | `not`・`and`・`or`・`nand`・`nor`・`xor`・`xnor`・`implies`・`median`・`min`・`max`・`mirror`・`impliesLukasiewicz`・`andLukasiewicz`・`orLukasiewicz`・`impliesGodel`・`impliesSugihara` |
| 体 | 7 で割った余りの四則 | `add`・`subtract`・`negate`・`multiply`・`inverse`・`divide` |
| 輪 | 1 を足す向きの輪の上の歩数 | `relation`・`prevail`・`succumb` |


`and`・`or` は一列の小さい方・大きい方で、`min`・`max` の別名です。輪の演算の名前は七つの美徳から借りたもので、美徳は値の読み方の一例です。

すべての表と出典は [docs/OPERATIONS.md](docs/OPERATIONS.md) にあります。

## 詳しく

見出しを押すと開きます。

<details>
<summary><b>値の名前と予約語</b>　言語ごとの定数、式評価で書ける語、範囲外の値</summary>

![値と名前の早見表。7 つの値それぞれの、JavaScript と C# の定数（一列の名前・七つの美徳の名前）、式評価で書ける語。下に、同じ演算の 3 つの書き方と、式評価の記号と日本語名](docs/design/images/names.png)

#### 値の名前

| 値 | JavaScript の定数 | C# の定数 | 式評価で書ける語 |
| --- | --- | --- | --- |
| 0 | `FALSE`・`HUMILITY` | `SeptTruth.False`・`Sept.Humility` | `0`・`false`・`humility`・`謙遜` |
| 1 | `LIBERALITY` | `Sept.Liberality` | `1`・`liberality`・`寛大` |
| 2 | `BROTHERLY_LOVE` | `Sept.BrotherlyLove` | `2`・`brotherly_love`・`兄弟愛` |
| 3 | `MIDDLE`・`PATIENCE` | `SeptTruth.Middle`・`Sept.Patience` | `3`・`middle`・`patience`・`忍耐` |
| 4 | `CHASTITY` | `Sept.Chastity` | `4`・`chastity`・`貞潔` |
| 5 | `ABSTINENCE` | `Sept.Abstinence` | `5`・`abstinence`・`節食` |
| 6 | `TRUE`・`DILIGENCE` | `SeptTruth.True`・`Sept.Diligence` | `6`・`true`・`diligence`・`勤勉` |

- JavaScript と Python の値は整数そのもので、独自の型は足していません。C# の型は `enum Sept { Humility, Liberality, BrotherlyLove, Patience, Chastity, Abstinence, Diligence }`（要素の名前は七つの美徳から借りたもの）で、`SeptTruth` は同じ値の定数です。
- 式評価は、大文字と小文字を区別しません。値の語は変数の名前に使えないので、変数には a・b・c などを使います。

#### 演算の書き方

![式評価の読み方。節食 + 貞潔 * 3 の木（* が先で 5、節食を足して 3）、同じ演算の 3 通りの書き方と日本語名、変数が残ると 7・49・343 行の表になり 4 つ以上はエラー、範囲外の値と 0 での割り算の扱い](docs/design/images/eval.png)

| | 書き方 | 例 |
| --- | --- | --- |
| JavaScript | 関数 | `and(TRUE, MIDDLE)` |
| C# | `Sept` の拡張メソッド。名前は JavaScript の関数名の先頭を大文字にしたもの | `SeptTruth.True.And(SeptTruth.Middle)` |
| 式評価 | 関数、記号、日本語名 | `and(true, middle)`、`節食 + 貞潔`、`勝(謙遜, 貞潔)` |

式評価だけで使える記号と日本語名は、次のとおりです。値の決まっていない変数は、3 つまで総当たりにして表で出します。

| 記号（結び付きの強い順） | `a * b` | `a + b`・`a - b` |
| --- | --- | --- |
| 演算 | `multiply` | `add`・`subtract` |

| 日本語名 | 演算 |
| --- | --- |
| 否定・論理積・論理和・含意・中央値 | `not`・`and`・`or`・`implies`・`median` |
| 小・大・鏡映 | `min`・`max`・`mirror` |
| 和・差・積・商・反数・逆数 | `add`・`subtract`・`multiply`・`divide`・`negate`・`inverse` |
| 関係・勝・負 | `relation`・`prevail`・`succumb` |

#### 範囲外の値と、値の無い計算

| 場合 | JavaScript | C# | 式評価 |
| --- | --- | --- | --- |
| 0〜6 でない値、整数でない値 | `RangeError` | `ArgumentOutOfRangeException` | エラー（終了コード 2） |
| 0 の逆数、0 での割り算 | `RangeError` | `DivideByZeroException` | 表では `—`、値の決まった式ではエラー |

JavaScript は文字列や真偽値を数に変換しません。`-0` は `0` として扱います。

</details>

<details>
<summary><b>一列の論理</b>　<code>not</code>・<code>and</code>・<code>or</code>・<code>nand</code>・<code>nor</code>・<code>xor</code> の表と例</summary>

![一列の論理。not の表と、and・or・nand・nor・xor の 7×7 の表](docs/design/images/chain_logic.png)

0 < 1 < 2 < 3 < 4 < 5 < 6 の並びの上の論理です。読み方の一例として、0 が偽、6 が真、3 が真ん中です。

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `not(x)` | 6 | 5 | 4 | 3 | 2 | 1 | 0 |

```js
not(0);          // 6
not(MIDDLE);     // 3: 真ん中は動かない
and(2, 5);       // 2: 小さい方
or(2, 5);        // 5: 大きい方
nand(2, 5);      // 4: not(and(2, 5))
nor(2, 5);       // 1: not(or(2, 5))
xor(1, 5);       // 5: and(or(1, 5), nand(1, 5))
xor(3, 3);       // 3: 真ん中どうしでは 0 にならない
median(0, 6, 4); // 4: 3 つの値の真ん中
```

`not`・`and`・`or` は、交換律・結合律・分配律・ド・モルガンの法則を満たします。2 入力の表は [docs/OPERATIONS.md](docs/OPERATIONS.md#一列の論理) にあります。

</details>

<details>
<summary><b>含意と、ほかの体系の演算</b>　Kleene・Łukasiewicz・Gödel・Sugihara の七値版</summary>

![含意の 4 通り（implies・impliesLukasiewicz・impliesGodel・impliesSugihara）と、andLukasiewicz・orLukasiewicz の表。a = 3、b = 2 のマスに枠がある](docs/design/images/chain_systems.png)

含意は 4 種類あり、関数の名前で選びます。

| 関数 | 式 | 体系 |
| --- | --- | --- |
| `implies` | `or(not(a), b)` | Kleene の形 |
| `impliesLukasiewicz` | `min(6, 6 − a + b)` | Łukasiewicz（Ł₇）。値を 0・⅙・…・1 と読む |
| `impliesGodel` | `a ≤ b` なら 6、そうでなければ `b` | Gödel（G₇） |
| `impliesSugihara` | `a ≤ b` なら `or(not(a), b)`、そうでなければ `and(not(a), b)` | 7 要素の Sugihara 鎖（RM₇） |

```js
implies(3, 2);            // 3
impliesLukasiewicz(3, 2); // 5
impliesGodel(3, 2);       // 2
impliesSugihara(5, 4);    // 1
implies(5, 4);            // 4
andLukasiewicz(5, 3);     // 2: max(0, 5 + 3 − 6)
orLukasiewicz(5, 3);      // 6: 6 で止まる足し算
```

`a ≤ b` のとき、`impliesLukasiewicz` と `impliesGodel` は 6 を返します。`impliesSugihara` は 3 以上を返します。

</details>

<details>
<summary><b>先行する論理との対応</b>　三値論理（0・3・6）、採用していない七値論理</summary>

![先行する論理との対応。0・3・6 だけを使うと三値論理（K₃・Ł₃・G₃・RM₃）と同じ表になる。0・2・4・6 は四値の Łukasiewicz 鎖。0 と 6 を含んで閉じている集まりは 4 つ](docs/design/images/prior.png)

0・3・6 だけを使うと、一列の論理のどの演算も trit-logic の `false`・`null`・`true` と同じ表になります。Kleene（K₃）、Łukasiewicz（Ł₃）、Gödel（G₃）、Sugihara（RM₃、trit-logic の `impliesRM3`）のすべてです。

```js
and(MIDDLE, TRUE);                // 3
implies(MIDDLE, MIDDLE);          // 3: K₃ では null → null は null
impliesLukasiewicz(MIDDLE, MIDDLE); // 6: Ł₃ では true
impliesSugihara(TRUE, MIDDLE);    // 0: RM₃ では false
```

0・2・4・6 も Łukasiewicz の演算で閉じていて、四値の Łukasiewicz 鎖と同じ形です。

Spector（2016）や Greco・Słowiński（2023）の七値論理は、値ごとに決まった役割があり、0〜6 への割り当てが 1 つに決まらないので入れていません。詳しくは [docs/OPERATIONS.md](docs/OPERATIONS.md#先行する論理との対応) にあります。

</details>

<details>
<summary><b>体の演算</b>　7 で割った余りの四則。割り算ができる</summary>

![体の演算。add・subtract・multiply・divide の表と、negate・inverse・not の表。積が 1 になるマスに枠がある](docs/design/images/field.png)

7 は素数なので、0 でないどの値にも逆数があります。

```js
add(5, 4);      // 2
subtract(1, 3); // 5
negate(2);      // 5
multiply(3, 5); // 1
inverse(2);     // 4: 2 × 4 = 8 → 1
inverse(3);     // 5
divide(3, 2);   // 5
subtract(1, multiply(subtract(4, 4), subtract(4, 4))); // 1
```

- 逆数の組は 1↔1、2↔4、3↔5、6↔6 です。`inverse(0)` と `divide(a, 0)` はエラーです。
- 一列の `not(2)` は 4、体の `negate(2)` は 5 で、別の演算です。
- JavaScript の `+` `-` `*` は 7 で割った余りにならないので、`add`・`subtract`・`multiply` を使います。

</details>

<details>
<summary><b>平衡 7 進の桁との対応</b>　balanced-radix の桁 −3〜3</summary>

![平衡 7 進の桁との対応。桁 −3〜3 と値 0〜6、符号の反転が not になる表、桁どうしの和の下の桁の表](docs/design/images/balanced.png)

[balanced-radix](https://github.com/radiann-kswg/balanced-radix) の平衡 7 進の桁 −3〜3 を、小さい順に 0〜6 と数えた番号が sept-logic の値です。

```js
fromBalanced(-3);      // 0
fromBalanced(0);       // 3 (MIDDLE)
toBalanced(6);         // 3
toBalanced(not(5));    // -2: 否定は桁の符号の反転
subtract(add(6, 6), 3); // 2: 桁 3 + 3 の下の桁は −1（番号 2）
```

`min`・`max` は桁の小・大です。桁上げと複数桁の計算は balanced-radix の仕事で、実行時に balanced-radix は読み込みません。

</details>

<details>
<summary><b>7 つの値だからこそ</b>　5 つや 6 つの値には無い形</summary>

![7 つの値だからこそ成り立つこと。割り算ができる、真ん中の値が否定で動かない、何歩ずつ巡っても 7 つすべてを通る、引き分け無しで全員が 3 勝 3 敗になる、等しいかどうかを式で書ける](docs/design/images/only_seven.png)

- **割り算ができる。** 7 が素数だからです。六値では 2・3・4 に逆数がありません。
- **真ん中の値があり、両端と真ん中だけで三値論理になる。** 0・2・4・6 は四値の Łukasiewicz 鎖にもなります。
- **何歩ずつ巡っても、7 つすべてを通る。** 六値では 2 歩ずつだと 3 つしか通りません。
- **引き分けの無い総当たりで、全員が 3 勝 3 敗になる。** さらに、どの 2 つにも共通して勝つ相手と負ける相手がちょうど 1 つずつあるように作れます。五値の総当たり（2 勝 2 敗）では、この形は作れません。
- **等しいかどうかを式で書ける。** `1 − (a − b)⁶` は、同じなら 1、違えば 0 です。

詳しくは [docs/OPERATIONS.md](docs/OPERATIONS.md#7-つの値だからこそ) にあります。

</details>

<details>
<summary><b>輪の演算（七つの美徳の名前による読み方）</b>　歩数・勝・負と、3 つの勝ち方</summary>

値を 1 を足す向きに輪に並べます。名前は、七つの大罪に対置される七つの美徳（謙遜・寛大・兄弟愛・忍耐・貞潔・節食・勤勉）から借りています。美徳は読み方の一例で、どちらが勝つかは設計上の約束（ゲームの相性）です。

![七つの美徳の輪。7 つの値を輪に並べ、1 歩先・2 歩先・4 歩先に勝つことを矢印で示す。右に勝の表と、3 つの勝ち方の名前](docs/design/images/ring.png)

![3 つの勝ち方（1 歩先・2 歩先・4 歩先）の矢印と、2 倍で勝ち方が入れ替わること。どの 2 つの値にも、共通して勝つ相手と負ける相手が 1 つずつある表](docs/design/images/paley.png)

```js
relation(HUMILITY, CHASTITY);  // 4: 謙遜から貞潔へ 4 歩
prevail(HUMILITY, LIBERALITY); // 0: 1 歩先に勝つ（信仰）
prevail(HUMILITY, BROTHERLY_LOVE); // 0: 2 歩先に勝つ（希望）
prevail(HUMILITY, CHASTITY);   // 0: 4 歩先に勝つ（愛）
prevail(HUMILITY, PATIENCE);   // 3: 3 歩先には負ける
succumb(HUMILITY, PATIENCE);   // 0: 負けた方
prevail(multiply(2, 0), multiply(2, 3)); // 6: 2 倍しても勝敗は同じ（0 と 6 では 6 が勝つ）
not(prevail(1, 2));            // 5: 否定は勝と負を入れ替える（succumb(5, 4) と同じ）
```

| 歩数 `relation(a, b)` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 勝つ方 | 同じ値 | a | a | b | a | b | b |
| 勝ち方 | | 信仰 | 希望 | 愛 | 愛 | 希望 | 信仰 |

- どの値も 3 つに勝ち、3 つに負けます。引き分けはありません。
- 勝ち方の 3 種類（1 歩先・2 歩先・4 歩先）は、三対神徳の名前を借りて信仰・希望・愛と呼びます。この割り当ても設計上の約束です。2 倍すると 信仰→希望→愛→信仰 と入れ替わり、3 つは対等です。
- どの 2 つの値にも、共通して勝つ相手と負ける相手がちょうど 1 つずつあります（7 頂点の Paley トーナメント）。
- 勝・負は結合律を満たしません。3 つ以上の値に続けて使うと、順番で結果が変わります。1 歩先へ進むのは `add(x, 1)` です。

</details>

<details>
<summary><b>値の読み方（解釈の一例）</b>　ほかのすくみの案、七曜、名前の候補</summary>

パッケージが定めているのは、0〜6 の値と演算の結果だけです。次の読み方は、どれも解釈の一例です。

![解釈の一例。七曜の日送りの表、ほかのすくみの案（1〜3 歩先に勝つ・1＋6・1＋3＋3）、名前の候補](docs/design/images/readings.png)

#### 七曜として使う

値を七曜（0 日・1 月・2 火・3 水・4 木・5 金・6 土）と読むと、日送りは `add` でできます。専用の関数はありません。

```js
add(6, 1);        // 0: 土曜の翌日は日曜
subtract(3, 1);   // 2: 水曜の前日は火曜
add(1, 100 % 7);  // 3: 月曜の 100 日後は水曜
```

月が変わっても同じ順で巡ります。

#### ほかのすくみの案と、名前の候補

- **1〜3 歩先に勝つ**: 近い 3 つに勝つ 3 勝 3 敗。共通して勝つ相手の数は組によってばらつく。
- **1＋6**: 3 を中央の白、ほかを sext-logic と同じ光の六色と読む。白と外周は互角。
- **1＋3＋3**: `prevail` を、中心 1 つと三すくみ 2 組として見る見方。
- 名前の候補: 四枢要徳と三対神徳、七要素、スペクトルの七色、七金属、七宝、七音、六方＋中。

どれも関数にはしていません。表と由来は [docs/OPERATIONS.md](docs/OPERATIONS.md#値の読み方解釈の一例) にあります。

</details>

<details>
<summary><b>演算の一覧</b>　すべての演算の式と内容</summary>

![演算の地図。一列の論理は not・and・or から、体の演算は add・negate・multiply・inverse から、輪の演算は relation から組み立てる。下に、見方をつなぐ式 not(x) = subtract(6, x)、relation(a, b) = subtract(b, a)、平衡 7 進では否定が符号の反転](docs/design/images/map.png)

| 関数 | 式 | 内容 |
| --- | --- | --- |
| `not`（`mirror`） | `6 − x` | 否定。0↔6、1↔5、2↔4。3 は動かない |
| `and`（`min`）／`or`（`max`） | 小さい方／大きい方 | 連言・選言 |
| `nand`／`nor`／`xnor` | `not(and)`／`not(or)`／`not(xor)` | |
| `xor` | `and(or(a, b), nand(a, b))` | 排他的論理和 |
| `implies` | `or(not(a), b)` | 含意（Kleene の形） |
| `impliesLukasiewicz` | `min(6, 6 − a + b)` | Łukasiewicz（Ł₇）の含意 |
| `andLukasiewicz`／`orLukasiewicz` | `max(0, a + b − 6)`／`min(6, a + b)` | Ł₇ の強い連言・強い選言 |
| `impliesGodel` | `a ≤ b` なら 6、そうでなければ `b` | Gödel（G₇）の含意 |
| `impliesSugihara` | `a ≤ b` なら `or(not(a), b)`、そうでなければ `and(not(a), b)` | 7 要素の Sugihara 鎖（RM₇）の含意 |
| `median` | 3 つの値の真ん中 | |
| `add`／`subtract`／`negate` | `a + b`／`a − b`／`−x` | 7 で割った余りの和・差・反数 |
| `multiply` | `a·b` | 7 で割った余りの積 |
| `inverse`／`divide` | `x⁻¹`／`a·b⁻¹` | 逆数と商。0 の逆数と 0 での割り算は無い |
| `fromBalanced`／`toBalanced` | `d + 3`／`x − 3` | 平衡 7 進の桁（−3〜3）との変換 |
| `relation(a, b)` | `b − a` | a から b へ進む歩数 |
| `prevail(a, b)` | | 勝。b が 1・2・4 歩先なら a、3・5・6 歩先なら b |
| `succumb(a, b)` | | 負。勝で選ばれなかった方 |

範囲の外の値や整数でない値を渡すと、JavaScript は `RangeError`、C# は `ArgumentOutOfRangeException` です。0 の逆数と 0 での割り算は、JavaScript は `RangeError`、C# は `DivideByZeroException` です。

表と出典の正本は [docs/OPERATIONS.md](docs/OPERATIONS.md) です。

</details>

<details>
<summary><b>使い方</b>　JavaScript／Python／Unity C#／.NET／Claude Code プラグイン</summary>

![1 つの表を 5 つの入り口で使う。js/sept.js は npm、python/sept_logic.py は pip install .（L.not_(2) は 4）、unity/Runtime/SeptLogic.cs は Unity パッケージと .NET（NuGet）が共有し、skills/sept-logic/ は Claude Code プラグイン。下に、同じ結果であることの確かめ方（docs/OPERATIONS.md、tests/vectors.txt 2484 件、npm test、python -m unittest）](docs/design/images/packages.png)

#### Python

Python 3.10 以上で、リポジトリ直下から `python -m pip install .` で導入します。[実装](python/sept_logic.py)の実行には標準ライブラリだけを使います。

```python
import sept_logic as L

assert L.divide(1, 5) == 3
assert L.to_balanced(L.MIDDLE) == 0
```

値は整数 0〜6。`divide` は法 7 の体の商です。

| 項目 | Python での扱い |
| --- | --- |
| 論理演算の予約語 | `and_`・`or_`・`not_` |
| 関数名 | snake_case（`fromBalanced → from_balanced`） |
| 整数以外（`bool` を含む） | `TypeError` |
| 範囲外の値 | `ValueError` |
| 0 での除算 | `ZeroDivisionError` |

リポジトリ直下で `python -m unittest discover -s tests` を実行します。JavaScript・C# と共通の [照合データ](tests/vectors.txt) を使います。[位取りの例](cheatsheat/examples/radix.py)はパッケージに含めません。

#### JavaScript (ES modules)

```sh
npm install git+https://github.com/radiann-kswg/sept-logic.git#v0.1.0
```

```js
import { MIDDLE, TRUE, HUMILITY, PATIENCE, not, and, add, divide, prevail } from '@radiann-kswg/sept-logic';
not(2);                      // 4
and(TRUE, MIDDLE);           // 3 (MIDDLE)
add(5, 4);                   // 2
divide(3, 2);                // 5
prevail(HUMILITY, PATIENCE); // 3 (PATIENCE)
```

#### Unity C#

Package Manager の **Install package from git URL** に次を入力します（[Unity公式手順](https://docs.unity3d.com/jp/current/Manual/upm-git.html)）。

```text
https://github.com/radiann-kswg/sept-logic.git?path=/unity#v0.1.0
```

```csharp
using RadianN.Logic;

Sept a = SeptTruth.True.And(SeptTruth.Middle);        // Patience（3、Middle）
Sept q = Sept.Patience.Divide(Sept.BrotherlyLove);    // Abstinence（5: 3 ÷ 2）
Sept w = Sept.Humility.Prevail(Sept.Chastity);        // Humility（0）
```

演算は `Sept` の拡張メソッドで、名前は JavaScript の関数名の先頭を大文字にしたものです（`impliesGodel` → `ImpliesGodel`）。数として見せたいときは `(int)` に変換します。

リポジトリをサブモジュールごと（`git clone --recursive` など）`Assets` に置かないでください。照合用の trit-logic が `trit/` と `radix/trit/` の 2 か所に入り、GUID とアセンブリ名が衝突してコンパイルが止まります。上の URL は `unity/` だけを取り込むので、衝突しません。

#### C# (.NET)

`dotnet/RadianN.SeptLogic.csproj` は .NET Standard 2.0 向けのパッケージです。Unity 版と同じ `unity/Runtime/SeptLogic.cs` をビルドするので、API は Unity 版と同じです。

```sh
dotnet pack dotnet -c Release -o artifacts
dotnet add package RadianN.SeptLogic --source ./artifacts
```

リポジトリを手元に置く場合は、`ProjectReference` で `dotnet/RadianN.SeptLogic.csproj` を参照しても使えます。

#### Claude Code プラグイン

このリポジトリは Claude Code のプラグイン兼マーケットプレイスでもあります。演算表、式の評価、JavaScript・Python・C# での使い方をまとめたスキル `sept-logic` が入ります。

```text
/plugin marketplace add radiann-kswg/sept-logic
/plugin install sept-logic@sept-logic
```

入れた後は、式を渡すと結果や表を出します。式の評価には、同梱の `skills/sept-logic/scripts/sept-eval.mjs`（Node.js 18 以上）を使います。

```text
/sept-logic:sept-logic nand(a, b)
/sept-logic:sept-logic divide(3, 2)
/sept-logic:sept-logic 勝(謙遜, a)
```

</details>

<details>
<summary><b>応用例（7 進の桁）</b>　定数での割り算、多重集合、Gray・Morton、先読み加算</summary>

![7 進の応用例。48 × 13（7 進）= 12│54 の上位 2 桁が 5 で割った商 9、下位 2 桁から余り 3 が出ること。n = 6 では下位 2 桁 L を 5 倍した 14₇ × 5 = 01│06 の上位 2 桁が余り 1。下に、多重集合・ワード内並列・反射 Gray 符号・Morton 順・記号列とトライ・先読み加算の例と、それぞれの根拠の強さ](docs/design/images/applied.png)

本体の演算（7 で割った余りの四則）とは別に、0〜6 を 7 進の桁として並べて使う例を [cheatsheat/](cheatsheat/README.md) に置いています。JavaScript（BigInt）のデモ、[Python 版](cheatsheat/examples/radix.py)、C# 版（[cheatsheat/csharp/SeptRadix.cs](cheatsheat/csharp/SeptRadix.cs)、BigInteger）があり、いずれもパッケージの公開 API には入れていません。

| 系統 | デモの例 | 根拠の強さ |
| --- | --- | --- |
| 1 整数乗除算 | 7 進 2 桁の n に 13（7 進）を掛け、上位 2 桁を商、下位 2 桁から余りを読む（5 で割る） | 案 |
| 2 多重集合 | 1 桁を 1 要素の個数（0〜6）にし、共通・差・補を桁ごとに求める | 式 |
| 3 ワード内並列 | 1 桁を 3 ビット＋見張り 1 ビットに詰め、引き算 1 回で全桁の大小を比べる | 報告 |
| 4 Gray・Morton | 反射 Gray 符号（1 桁だけ ±1 ずつ変わる順）と、x・y の桁を交互に並べる Morton 順 | 式 |
| 5 記号列・トライ | 7 種類の記号の rank／select と、最大 7 分岐のトライ | 推定 |
| 6 先読み加算 | 局所和が 7 以上なら生成、6 なら伝播として、桁上げを区間ごとにまとめる | 式 |

[桁和 6 を保つ 28 通りの配分](cheatsheat/README.md#fixed-sum)を、`006` から `600` まで 1 単位ずつ移す順に並べます。先頭へ戻すと 6 単位が動くので、末尾で止めます。

[Morton 順で地図の 4 マスを探す例](cheatsheat/README.md#morton-range)では、7 進の区画の角をまたぐと、両隅の番号を含む 345 個のうち 341 個が範囲外になります。

```sh
node cheatsheat/examples/demo.mjs
node --test cheatsheat/tests/radix.test.mjs
powershell -NoProfile -File cheatsheat/tests/Test-SeptRadix.ps1
```

- 根拠の強さ（実装・報告・案・式・推定）と未確認の点は、[cheatsheat/README.md](cheatsheat/README.md)「7 進の先行例と未確認の点」にあります。2〜7 進の比較は [bit-logic-cheatsheet の比較表](https://github.com/radiann-kswg/bit-logic-cheatsheet/blob/main/docs/radix.md) です。
- 確かめたのは二値 CPU 上の計算だけです。7 値の信号で動く回路の動作と処理速度は確かめていません。
- JavaScript のテストは `npm test` に、C# のテストは `tests/Test-SeptLogic.ps1` に入っています。上のコマンドは応用例だけを確かめるときに使います。.NET で走らせるときは `dotnet run --project cheatsheat/tests/SeptRadix.Tests.csproj` です。

</details>

<details>
<summary><b>テストと図</b>　確かめ方、図の作り方</summary>

![変えたら、作り直して確かめる。js/sept.js から tests/vectors.txt と docs/OPERATIONS.md を、sept.mjs から図を、README などから PDF を作るコマンド。最後に npm test・python -m unittest・Test-SeptLogic.ps1 を通す](docs/design/images/workflow.png)

- テスト: `npm test`（式評価スクリプト、兄弟パッケージとの照合、この README の例の確認を含む）と、Windows で `powershell -NoProfile -File tests/Test-SeptLogic.ps1` を実行します。兄弟パッケージとの照合は、サブモジュール（`git submodule update --init`）が無ければ省きます。`npm test` には応用例（[cheatsheat/](cheatsheat/README.md)）のテストも入っていて、`.ps1` は最後に応用例の C# 版（`cheatsheat/tests/Test-SeptRadix.ps1`）も別のプロセスで走らせます。
- 仕様書: `node docs/design/work/operations.mjs` で [docs/OPERATIONS.md](docs/OPERATIONS.md) を作り直します。
- PDF: `node docs/design/work/pdf.mjs` で、この README・応用例・仕様書・図の一覧・.NET の README・スキルの説明を A4 の PDF にします（pandoc と Google Chrome が要ります）。出力先は `docs/design/work/out/pdf/` で、Git には入れません。
- 図: `node docs/design/work/build.mjs sept` で書き出します。図の定義は `docs/design/work/sept.mjs` にあり、表のマスは `js/sept.js` の実行結果、図に書いた文は `assert` で確かめています。同じ図を Claude Design のキャンバスにも置いていますが、直すのは作図スクリプトの方です。図の一覧と、色と線の約束は [docs/design/images/README.md](docs/design/images/README.md) にあります。

</details>

## ライセンス

[MIT License](LICENSE)。`SOUL.md`（開発時の会話のペルソナ）だけは MIT License の対象外で、条件は [ROLEPLAY-LICENSE.md](ROLEPLAY-LICENSE.md) にあります。

ラストラステクニカ・インストゥルメントのロゴ（[`docs/brand/`](docs/brand/README.md)）はこのリポジトリの MIT License の対象に含まず、[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.ja) で提供します。

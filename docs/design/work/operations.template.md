> これは雛形です。組み立てた仕様書は [docs/OPERATIONS.md](../../OPERATIONS.md) にあります（`node docs/design/work/operations.mjs` で組み立てる）。

# 演算の仕様

sept-logic が持つすべての演算の表です。値は 0〜6 の 7 つの整数です。JavaScript（`js/sept.js`）と C#（`unity/Runtime/SeptLogic.cs`）は、どちらもこの表と同じ結果を返します。

- 主役は七値論理そのもの（値と演算と、先行する論理との対応）です。7 つの値が何を表すかは決めていません。七つの美徳などの名前は、どれも読み方の一例です。
- このファイルの表が正本です。表のマスは `js/sept.js` の実行結果から生成しています（`node docs/design/work/operations.mjs`）。
- 2 入力の表は、行が a（左）、列が b（右）です。`—` は結果が無いマスです。

## 3 つの見方

同じ 7 つの値を、3 通りに見ます。

| 見方 | 並べ方 | 演算 |
| --- | --- | --- |
| 一列 | 0 < 1 < 2 < 3 < 4 < 5 < 6 と一列にする。0 が偽の端、6 が真の端、3 が真ん中 | `not` `and` `or` `nand` `nor` `xor` `xnor` `implies` `impliesLukasiewicz` `andLukasiewicz` `orLukasiewicz` `impliesGodel` `impliesSugihara` `median` |
| 体 | 7 で割った余りの四則（GF(7)） | `add` `subtract` `negate` `multiply` `inverse` `divide` |
| 輪 | 1 を足す向きに輪にし、何歩離れているかで決める | `relation` `prevail` `succumb` |

このほかに、平衡 7 進の桁との変換（`fromBalanced` `toBalanced`）があります。

![演算の地図。一列の論理は not・and・or から、体の演算は add・negate・multiply・inverse から、輪の演算は relation から組み立てる。下に、見方をつなぐ式 not(x) = subtract(6, x)、relation(a, b) = subtract(b, a)、平衡 7 進では否定が符号の反転](design/images/map.png)

## 一覧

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

## 一列の論理

![一列の論理。not の表と、and・or・nand・nor・xor の 7×7 の表](design/images/chain_logic.png)

![含意の 4 通り（implies・impliesLukasiewicz・impliesGodel・impliesSugihara）と、andLukasiewicz・orLukasiewicz の表。a = 3、b = 2 のマスに枠がある](design/images/chain_systems.png)

0 < 1 < 2 < 3 < 4 < 5 < 6 の並びの上で決まる論理です。読み方の一例として、0 が偽、6 が真、3 が真ん中で、その間に 2 段階ずつの中間があります。定数は `FALSE`（0）・`MIDDLE`（3）・`TRUE`（6）で、C# では `SeptTruth.False`・`Middle`・`True` です。

{{unary not}}

否定で動かないのは 3 だけです。3 を 0 と数え直すと（`x − 3` は −3〜+3）、否定は符号の反転です。

{{binary and}}

{{binary or}}

{{binary nand}}

{{binary nor}}

{{binary xor}}

{{binary xnor}}

{{binary implies}}

`not`・`and`・`or` は、交換律・結合律・分配律・ド・モルガンの法則を満たします。

### Łukasiewicz（Ł₇）

値を 0・⅙・⅓・½・⅔・⅚・1 と読むと、Łukasiewicz の七値論理の式そのものです。指定値は 6 だけです。

{{binary impliesLukasiewicz}}

{{binary andLukasiewicz}}

{{binary orLukasiewicz}}

`andLukasiewicz(a, b) ≤ c` と `a ≤ impliesLukasiewicz(b, c)` は同じ条件です（随伴）。`not(x)` は `impliesLukasiewicz(x, 0)` と同じです。

### Gödel（G₇）

{{binary impliesGodel}}

`and(a, b) ≤ c` と `a ≤ impliesGodel(b, c)` は同じ条件です。Gödel の否定 `impliesGodel(x, 0)` は、0 に 6、ほかの値に 0 を返します。

### Sugihara の鎖（RM₇）

Sugihara 鎖は、整数の上で否定を符号の反転、含意を「`x ≤ y` なら `max(−x, y)`、そうでなければ `min(−x, y)`」と定める代数です。7 要素の鎖は −3〜3 で、これを 0〜6 と数えたものが `impliesSugihara` です。否定・連言・選言は `not`・`and`・`or` と同じです。

{{binary impliesSugihara}}

結果が 3 以上（指定値 3・4・5・6）になるのは、`a ≤ b` のときだけです。定義は Fussner・Galatos（2019）の例 2.6〜2.8 によります。0・3・6 だけを使うと、trit-logic の `impliesRM3` と同じ表になります。6 要素の鎖は sext-logic にあります。

### 3 つの値の真ん中

`median(a, b, c)` は 3 つの値を並べた真ん中です。`median(a, b, 0)` は `and(a, b)`、`median(a, b, 6)` は `or(a, b)` と同じです。

## 先行する論理との対応

![先行する論理との対応。0・3・6 だけを使うと三値論理（K₃・Ł₃・G₃・RM₃）と同じ表になる。0・2・4・6 は四値の Łukasiewicz 鎖。0 と 6 を含んで閉じている集まりは 4 つ](design/images/prior.png)

### 三値論理（0・3・6）

0・3・6 だけを使うと、一列の論理のどの演算も 0・3・6 を返し、trit-logic の `false`・`null`・`true` と同じ表になります。`not`・`and`・`or`・`nand`・`nor`・`xor`・`xnor`・`implies`（K₃）、`impliesLukasiewicz`・`andLukasiewicz`・`orLukasiewicz`（Ł₃）、`impliesGodel`（G₃）、`impliesSugihara`（RM₃）、`median` のすべてです（`tests/siblings.test.js`）。

0 と 6 だけを使うと、二値論理です。

### 採用していないもの

次の七値論理は、7 つの値が一列に並ばず、値ごとに決まった役割を持ちます。0〜6 への割り当てが 1 つに決まらないので、入れていません。

- B. Spector の、前提の不成立とあいまいさを同時に扱う七値の意味論（2016）。
- S. Greco と R. Słowiński の、ラフ集合の枠組みで不精密さと情報の粗さを分ける七値論理（2023）。
- ジャイナ教の七句表示（saptabhaṅgī）を七値論理として読む試み。

## 体の演算

![体の演算。add・subtract・multiply・divide の表と、negate・inverse・not の表。積が 1 になるマスに枠がある](design/images/field.png)

7 で割った余りの四則です。7 は素数なので、0 でないどの値にも逆数があり、割り算ができます。

{{unary negate inverse}}

{{binary add}}

{{binary subtract}}

{{binary multiply}}

{{binary divide}}

- 逆数の組は 1↔1、2↔4、3↔5、6↔6 です。
- `negate` で動かないのは 0 だけです。一列の `not` で動かないのは 3 です。`not(x)` は `subtract(6, x)` と同じです。
- 和の単位元は 0、積の単位元は 1 です。一列の真ん中 3 は、体では特別な値ではありません。

## 平衡 7 進の桁との対応

![平衡 7 進の桁との対応。桁 −3〜3 と値 0〜6、符号の反転が not になる表、桁どうしの和の下の桁の表](design/images/balanced.png)

平衡 7 進の桁 −3〜3 を、小さい順に 0〜6 と数えた番号が sept-logic の値です。

{{rows 桁 `toBalanced` :: toBalanced(x)}}

- 番号の大小が桁の大小です。`min`・`max` は桁の小・大、`not`（`mirror`）は桁の符号の反転です。
- 桁の 0 は値 3 です。体の 0（和の単位元）は値 0 で、別のものです。
- 桁どうしの和の下の桁は、番号では `subtract(add(a, b), 3)` です。3 を引くのも 7 で割った余りの差です。桁 3 + 3 = 6 は平衡 7 進で（1, −1）と書き、下の桁 −1 の番号は 2 です。`add(6, 6)` は 5 で、`subtract(5, 3)` が 2 です。桁 −3 + −3 = −6 は（−1, 1）と書き、下の桁 1 の番号は 4 です。`add(0, 0)` は 0 で、`subtract(0, 3)` が 4 です。
- 桁上げと複数桁の計算は balanced-radix の仕事で、このパッケージは 1 つの値だけを扱います。balanced-radix の `toUnsigned`・`fromUnsigned`・`digitwise` と同じ番号です（`tests/siblings.test.js`）。実行時に balanced-radix は読み込みません。

## 7 つの値だからこそ

![7 つの値だからこそ成り立つこと。割り算ができる、真ん中の値が否定で動かない、何歩ずつ巡っても 7 つすべてを通る、引き分け無しで全員が 3 勝 3 敗になる、等しいかどうかを式で書ける](design/images/only_seven.png)

値が 7 つあることで成り立つことを挙げます。どれもテスト（`tests/sept.test.js`）で確かめています。

- **割り算ができる。** 7 が素数だからです。六値では 2・3・4 に逆数がありません。
- **真ん中の値があり、両端と真ん中だけで三値論理になる。** 0・3・6 は trit-logic と同じ表です。0・2・4・6 も Łukasiewicz の演算で閉じていて、四値の Łukasiewicz 鎖と同じ形です。0 と 6 を含み `not` と `impliesLukasiewicz` で閉じる集まりは、{0, 6}・{0, 3, 6}・{0, 2, 4, 6}・全体の 4 つです（段の数 6 の約数 1・2・3・6 にあたります）。
- **何歩ずつ巡っても、7 つすべてを通る。** 1 歩ずつでも 2 歩ずつでも 3 歩ずつでも一巡します。六値では 2 歩ずつだと 3 つ、3 歩ずつだと 2 つしか通りません。
- **3 を掛け続けると、0 以外の 6 つをすべて巡る。** 3→2→6→4→5→1 です。
- **引き分けの無い総当たりで、全員が 3 勝 3 敗になる。** 値の数が奇数のときだけ作れます。さらに 7 つの値では、どの 2 つにも「共通して勝つ相手」と「共通して負ける相手」がちょうど 1 つずつあるように作れます（下の `prevail`）。勝つ歩数 1・2・4 は、体の 0 でない平方数（`multiply(x, x)` になる値）です。
- **等しいかどうかを式で書ける。** `1 − (a − b)⁶` は、a と b が同じなら 1、違えば 0 です。和と積と定数だけで、どんな七値の関数も表せます。

## 輪の演算（七つの美徳の名前による読み方）

![七つの美徳の輪。7 つの値を輪に並べ、1 歩先・2 歩先・4 歩先に勝つことを矢印で示す。右に勝の表と、3 つの勝ち方の名前](design/images/ring.png)

![3 つの勝ち方（1 歩先・2 歩先・4 歩先）の矢印と、2 倍で勝ち方が入れ替わること。どの 2 つの値にも、共通して勝つ相手と負ける相手が 1 つずつある表](design/images/paley.png)

値を 1 を足す向きに輪に並べると、何歩離れているかで決まる演算ができます。名前は、七つの大罪に対置される七つの美徳から借りています。美徳は読み方の一例で、どちらが勝つかは設計上の約束（ゲームの相性）です。美徳そのものの優劣を主張するものではありません。

| 値 | 定数（JavaScript／C#） | 美徳 | 対置される大罪 |
| --- | --- | --- | --- |
| 0 | `HUMILITY`／`Sept.Humility` | 謙遜 | 傲慢 |
| 1 | `LIBERALITY`／`Sept.Liberality` | 寛大 | 強欲 |
| 2 | `BROTHERLY_LOVE`／`Sept.BrotherlyLove` | 兄弟愛 | 嫉妬 |
| 3 | `PATIENCE`／`Sept.Patience` | 忍耐 | 憤怒 |
| 4 | `CHASTITY`／`Sept.Chastity` | 貞潔 | 色欲 |
| 5 | `ABSTINENCE`／`Sept.Abstinence` | 節食 | 暴食 |
| 6 | `DILIGENCE`／`Sept.Diligence` | 勤勉 | 怠惰 |

美徳の名前はピウス10世の『大教理問答』が各大罪に対置する徳、番号は『カトリック教会のカテキズム』1866 の大罪の列挙順です。C# の enum `Sept` は、この名前を要素名にしています。演算は数で決まっています。

{{binary relation @names}}

{{binary prevail @names}}

{{binary succumb @names}}

`relation(a, b)` は a から b へ進む歩数（`b − a`）です。勝 `prevail` は歩数から決まります。勝ち方は 3 種類あり、三対神徳（信仰・希望・愛）の名前を借りて呼びます。この割り当ても設計上の約束です。

| 歩数 `relation(a, b)` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `prevail(a, b)` | 同じ値 | a | a | b | a | b | b |
| 勝ち方 | | 信仰 | 希望 | 愛 | 愛 | 希望 | 信仰 |

1 歩先に勝つのが信仰、2 歩先に勝つのが希望、4 歩先に勝つのが愛です。歩数 6・5・3 は、b から見て a が 1・2・4 歩先にあるので、b が同じ勝ち方で勝ちます。

- どの値も 3 つに勝ち、3 つに負けます。引き分けはありません。謙遜は寛大（信仰）・兄弟愛（希望）・貞潔（愛）に勝ち、忍耐・節食・勤勉に負けます。
- どの 2 つの値にも、共通して勝つ相手と、共通して負ける相手が、ちょうど 1 つずつあります（7 頂点の Paley トーナメント）。
- どの値から見ても、自分が勝つ 3 つは三すくみで、自分が負ける 3 つも三すくみです。謙遜が勝つ 寛大→兄弟愛→貞潔→寛大 と、謙遜が負ける 忍耐→節食→勤勉→忍耐 です（1＋3＋3 の見方）。
- 輪を回しても勝敗は変わりません: `prevail(add(a, 1), add(b, 1))` は `add(prevail(a, b), 1)` です。
- 2 倍しても勝敗は変わりません: `prevail(multiply(2, a), multiply(2, b))` は `multiply(2, prevail(a, b))` です。このとき勝ち方は 信仰→希望→愛→信仰 と入れ替わるので、3 つの勝ち方は対等です。
- 一列の否定 `not` は、勝と負を入れ替えます: `not(prevail(a, b))` は `succumb(not(a), not(b))` です。
- 勝・負は交換律・冪等律・吸収律（`prevail(a, succumb(a, b)) = a`）を満たしますが、結合律は満たしません。いちばん強い値が無いので、3 つ以上の値に続けて使うと、順番で結果が変わります。
- 正七角形には正反対の頂点がありません。sext-logic の `opposite` にあたる関数はありません。1 歩先へ進むのは `add(x, 1)` です。

## 値の読み方（解釈の一例）

![解釈の一例。七曜の日送りの表、ほかのすくみの案（1〜3 歩先に勝つ・1＋6・1＋3＋3）、名前の候補](design/images/readings.png)

パッケージが定めているのは、0〜6 の値と演算の結果だけです。ここに挙げる読み方は、どれも解釈の一例です。

### ほかのすくみの案

`prevail` とは別の決め方も作れます。どちらも関数にはしていません。表は、a が有利なら 1、b が有利なら −1、互角なら 0 です。

**1〜3 歩先に勝つ。** 近い 3 つに勝ち、遠い 3 つに負けます。全員 3 勝 3 敗で引き分けが無いのは `prevail` と同じですが、共通して勝つ相手の数は組によって 0〜2 とばらつきます。7 つの手を 3 勝 3 敗にした先例に、Lovelace の RPS-7（2003 年）があります。

{{grid 1〜3 歩先 :: [0, 1, 1, 1, -1, -1, -1][relation(a, b)]}}

**1＋6。** 3 を中央の白、ほかの 6 つを sext-logic と同じ光の六色（0 赤・1 黄・2 緑・4 シアン・5 青・6 マゼンタ）と読みます。外周どうしは sext-logic の `advantage` と同じで、白と外周はすべて互角です。外周は 2 勝 2 敗 2 分、白は 6 分です。

{{grid 1＋6 :: a === 3 || b === 3 || a === b ? 0 : [0, 1, 1, 0, -1, -1][((b > 3 ? b - 1 : b) - (a > 3 ? a - 1 : a) + 6) % 6]}}

### 七曜として使う

値を七曜（0 日・1 月・2 火・3 水・4 木・5 金・6 土）と読むと、日送りは `add` でできます。専用の関数はありません。

- 翌日は `add(x, 1)`、前日は `subtract(x, 1)` です。土曜の翌日は日曜、水曜の前日は火曜です。
- n 日後は `add(x, n を 7 で割った余り)` です。月が変わっても同じ順で巡ります。

### ほかの名前の候補

構想の段階で挙がった、7 つの値に付ける名前の候補です。名前の並びを借りているだけで、演算は割り当てていません。

| 読み方 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 並びの由来 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 四枢要徳と三対神徳 | 賢慮 | 正義 | 勇気 | 節制 | 信仰 | 希望 | 愛 | 『カトリック教会のカテキズム』1805・1813 |
| 七要素 | 地 | 水 | 火 | 風 | 楽 | 苦 | 霊魂 | 『沙門果経』（DN 2）が伝えるパクダ・カッチャーヤナの説 |
| スペクトルの七色 | 赤 | 橙 | 黄 | 緑 | 青 | 藍 | 紫 | ニュートン『光学』（1704 年）の区分 |
| 七金属 | 金 | 銀 | 鉄 | 水銀 | 鉛 | 錫 | 銅 | チョーサー『錬金術師の徒弟の話』の列挙順 |
| 七宝 | 金 | 銀 | 瑠璃 | 玻璃 | 硨磲 | 赤珠 | 瑪瑙 | 『阿弥陀経』 |
| 七音 | 宮 | 商 | 角 | 変徴 | 徴 | 羽 | 変宮 | 『声律通考』。1 歩が音階の隣 |
| 六方＋中 | 東 | 南 | 上 | 中 | 下 | 北 | 西 | `not` で東西・南北・上下が入れ替わり、中は動かない並べ方 |

勝ち方の名前に使った信仰・希望・愛は、1 行目の候補と同じ三対神徳です。

## 兄弟パッケージとの対応

- **trit-logic。** 0・3・6 が `false`・`null`・`true` にあたります。
- **quint-logic。** 一列の論理と体の演算は同じ式です。五値の勝 `prevail` は 2 勝 2 敗、七値は 3 勝 3 敗です。
- **sext-logic。** 一列の論理は同じ式です。六値には否定で動かない値が無く、逆数を持たない値があります。六値の相性には互角があり、七値にはありません。
- **balanced-radix。** 平衡 7 進の桁の番号が、sept-logic の値です。

## 参考

- W. Fussner, N. Galatos, "[Categories of models of R-mingle](https://cs.du.edu/~ngalatos/research/31-R-mingle%20Fussner%20Gaatos.pdf)", Annals of Pure and Applied Logic, 2019（例 2.6〜2.8）
- [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)（Stanford Encyclopedia of Philosophy）: Łukasiewicz と Gödel の有限値論理の式
- B. Spector, "[Multivalent semantics for vagueness and presupposition](https://semanticsarchive.net/Archive/GNmNmY5Y/.VaguenessPresupMultivalentSpector.pdf)", 2016
- S. Greco, R. Słowiński, [arXiv:2310.11483](https://arxiv.org/abs/2310.11483), 2023（ラフ集合の枠組みの七値論理）
- 7 頂点の Paley トーナメント: 差が 7 を法とする平方数 1・2・4 のときに勝つ総当たり（[OEIS A362137](https://oeis.org/A362137) の注に同じ作り方があります）
- D. C. Lovelace, "[RPS-7](https://www.umop.com/rps7.htm)", 2003
- ピウス10世『大教理問答』の、大罪に対置する徳（[英訳](https://www.catholicgallery.org/catechism/pius-x-the-vices-and-other-very-grievous-sins)）
- 『[カトリック教会のカテキズム](https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_8/v_the_proliferation_of_sin.html)』1866（大罪の列挙）、1813（三対神徳）
- 国立天文台 暦計算室「[曜日の名前](https://eco.mtk.nao.ac.jp/koyomi/wiki/CDD7C1C72F1BDB5B4D6A4C8A4CFA1A92FCDCBC6FCA4CECCBEC1B0.html)」

---
name: sept-logic
description: Seven-valued logic on the values 0..6 — the chain logic on 0<1<2<3<4<5<6 (NOT / AND / OR / NAND / NOR / XOR / implication in the Kleene, Łukasiewicz, Gödel and Sugihara RM7 seven-valued forms, with 0 / 3 / 6 behaving as the three-valued false / null / true), the field operations of GF(7) (add, subtract, negate, multiply, inverse, divide), the digits of balanced septenary, and, as one example reading, the seven virtues (humility, liberality, brotherly love, patience, chastity, abstinence, diligence) with the ring operations relation, prevail and succumb of the Paley tournament on seven points (each value beats the values 1, 2 and 4 steps ahead, read as faith, hope and charity). Use when evaluating or explaining 7値論理・七値論理・sept・septenary logic・七値の NAND/NOR/XOR/含意・mod 7 の割り算・RM7・七すくみ・七つの美徳・三対神徳・Paley トーナメント・七曜の日送り, building operation tables, or writing Python / JavaScript / Unity C# / .NET C# code with the @radiann-kswg/sept-logic npm package, the com.radiann-kswg.sept-logic Unity package or the RadianN.SeptLogic NuGet package.
argument-hint: "[expression] [name=0..6|false|middle|true|謙遜..勤勉|humility..diligence ...]"
---

# Sept Logic（七値論理）

このプラグインは、0〜6 の 7 つの値の上の論理演算である。同じ 7 つの値を 3 通りに見る。一列（`0<1<2<3<4<5<6` の上の NOT・AND・OR・NAND・NOR・XOR・含意）、体（mod 7 の足し算・引き算・掛け算・割り算）、輪（1 を足す向きの輪の上の、歩数・勝・負）。

値と一部の関数には七つの美徳（謙遜・寛大・兄弟愛・忍耐・貞潔・節食・勤勉）の名前が付いているが、美徳は値の読み方の一例として説明する。主役は七値論理の値と演算。表の正本はリポジトリの `docs/OPERATIONS.md`。

## 7 つの値

パッケージが定めているのは、0〜6 の値と演算の結果だけ。7 つの値が何を表すかは 1 つに決めていない。次の読み方は、どれも解釈の一例として説明する。

| 値 | 一列の名前 | 七つの美徳の名前 |
| --- | --- | --- |
| 0 | 偽 `FALSE` | 謙遜 `HUMILITY` |
| 1 | | 寛大 `LIBERALITY` |
| 2 | | 兄弟愛 `BROTHERLY_LOVE` |
| 3 | 真ん中 `MIDDLE` | 忍耐 `PATIENCE` |
| 4 | | 貞潔 `CHASTITY` |
| 5 | | 節食 `ABSTINENCE` |
| 6 | 真 `TRUE` | 勤勉 `DILIGENCE` |

- 3 は値の並びの真ん中で、否定 `not`（`mirror`）で動かないのは 3 だけ。3 を 0 として数え直すと `x−3` は −3〜+3（平衡 7 進の桁）になり、否定は符号の反転になる。
- 0・3・6 だけを使うと、trit-logic の `false`・`null`・`true` と同じ表になる（K₃・Ł₃・G₃・RM₃ のどれも）。0・2・4・6 も Łukasiewicz の演算で閉じていて、四値の Łukasiewicz 鎖と同じ形。
- 美徳の並びは、七つの大罪（傲慢・強欲・嫉妬・憤怒・色欲・暴食・怠惰）に対置される順。0〜6 への割り当ては解釈の一例。

## 演算

説明するときは、手元で表を作らず、下の式評価スクリプトで確かめる。

| 関数 | 見方 | 決まり |
| --- | --- | --- |
| `not` `and` `or` | 一列（Kleene の七値版） | `mirror`・`min`・`max` の別名。`6−x`・小さい方・大きい方 |
| `nand` `nor` `xor` `xnor` `implies` | 一列 | `not(and)`・`not(or)`・`and(or(a, b), nand(a, b))`・`not(xor)`・`or(not(a), b)` |
| `impliesLukasiewicz` | Łukasiewicz（Ł₇） | `min(6, 6 − a + b)`。`a ≤ b` なら 6 |
| `andLukasiewicz` `orLukasiewicz` | Ł₇ の強い連言・選言 | `max(0, a + b − 6)`・`min(6, a + b)` |
| `impliesGodel` | Gödel（G₇） | `a ≤ b` なら 6、そうでなければ `b` |
| `impliesSugihara` | 7 要素の Sugihara 鎖（RM₇） | `a ≤ b` なら `or(not(a), b)`、そうでなければ `and(not(a), b)`。指定値（真として扱う値）は 3 以上 |
| `median` | 3 入力 | 3 つの値の真ん中 |
| `add` `negate` `subtract` | 体 | `a + b`・`−x`・`a − b`（mod 7） |
| `multiply` `inverse` `divide` | 体 | `a·b`・`x⁻¹`（1→1、2→4、3→5、4→2、5→3、6→6）・`a·b⁻¹`。0 の逆数と 0 での割り算は無い |
| `fromBalanced` `toBalanced` | 平衡 7 進の桁 | balanced-radix の桁 −3〜3 と、番号 0〜6 の変換（`u = d + 3`） |
| `relation` `prevail` `succumb` | 輪 | 下の「輪の演算」 |

- `not`・`and`・`or` は交換律・結合律・分配律・ド・モルガンの法則を満たす。3 つ以上の値をまとめるなら `and`・`or`・`median` が向く（勝・負は結合律を満たさない）。
- 一列の `not(2)` は 4、体の `negate(2)` は 5 で、別の演算。
- 7 つの値だからこそ成り立つこと: 割り算ができる（7 が素数）。真ん中の値があり、両端と真ん中だけで三値論理になる。何歩ずつ巡っても 7 つすべてを通る。引き分けの無い総当たりで全員が 3 勝 3 敗になり、どの 2 つにも共通して勝つ相手と負ける相手がちょうど 1 つずつあるように作れる。`1 − (a − b)⁶` は、同じなら 1、違えば 0。
- Spector（2016）や Greco・Słowiński（2023）の七値論理、ジャイナ教の七句表示（saptabhaṅgī）は、値ごとの役割が 0〜6 に 1 つに決まらないので入れていない（`docs/OPERATIONS.md`「先行する論理との対応」）。入っていない演算を「ある」と言わない。

## 輪の演算と七つの美徳の読み方（解釈の一例）

値を 1 を足す向きに輪に並べると、何歩離れているかで決まる演算ができる。名前は七つの美徳から借りている。美徳は読み方の一例で、どちらが勝つかは設計上の約束（ゲームの相性）。徳に優劣があるという主張ではない。

| 関数 | 決まり |
| --- | --- |
| `relation(a, b)` | a から b への歩数。`b − a`（mod 7）。結果は 0〜6 の整数 |
| `prevail(a, b)` 勝 | 歩数が 1・2・4 なら a、3・5・6 なら b。同じ値どうしはその値 |
| `succumb(a, b)` 負 | `prevail` で選ばれなかった方 |

| 歩数 `relation(a, b)` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 勝つ方 | 同じ値 | a | a | b | a | b | b |
| 勝ち方 | | 信仰 | 希望 | 愛 | 愛 | 希望 | 信仰 |

- どの値も 3 つに勝ち、3 つに負ける。引き分けは無い。
- 勝ち方の 3 種類（勝つ側から見て 1 歩先・2 歩先・4 歩先）は、三対神徳の名前を借りて信仰・希望・愛と呼ぶ。この割り当ても設計上の約束で、関数や定数は無い（`relation` の値から読む）。2 倍すると 信仰→希望→愛→信仰 と入れ替わり、3 つは対等。
- 1・2・4 は 7 を法とする平方数。どの 2 つの値にも、共通して勝つ相手と負ける相手がちょうど 1 つずつある（7 頂点の Paley トーナメント）。
- 否定は勝と負を入れ替える（`not(prevail(a, b)) = succumb(not(a), not(b))`）。回す（`add`）のと 2 倍する（`multiply(2, x)`）のでは勝敗が変わらない。
- 1 歩先へ進むのは `add(x, 1)`。
- ほかのすくみの案（1〜3 歩先に勝つ、1＋6、1＋3＋3）と名前の候補（四枢要徳と三対神徳、七要素、スペクトルの七色、七金属、七宝、七音、六方＋中）は関数にしていない。`docs/OPERATIONS.md`「値の読み方（解釈の一例）」に表がある。
- 七曜（0 日・1 月・2 火・3 水・4 木・5 金・6 土）として使うときは、日送りを `add` で行う（`add(6, 1)` は 0）。専用の関数は無い。

## 式を評価するとき

手計算せず、同梱スクリプトで評価してから答える（ライブラリ本体の関数を使うので、パッケージと同じ結果になる）。Node.js 18 以上が必要。

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/sept-logic/scripts/sept-eval.mjs" "<式>" [name=値 ...] [--json]
```

- 値: `0`〜`6`、`false` `middle` `true`、`謙遜` `寛大` `兄弟愛` `忍耐` `貞潔` `節食` `勤勉`、`humility` `liberality` `brotherly_love` `patience` `chastity` `abstinence` `diligence`（大文字小文字を区別しない）。値の語は変数の名前に使えない。
- 関数: 上の表の関数（`fromBalanced`・`toBalanced` を除く。式に負の数が書けないため）。日本語の別名は `否定` `論理積` `論理和` `含意` `中央値` `小` `大` `鏡映` `和` `差` `積` `商` `反数` `逆数` `関係` `勝` `負`。
- 中置演算子: `+`（和）、`-`（差）、`*`（積）と括弧。`*` が `+` `-` より先。単項の `-` は無い。
- 値を与えた変数はその値で評価し、値を与えなかった変数は 0〜6 を総当たりして Markdown の表を出す（未割り当ての変数は 3 個まで）。
- 結果は数で出す。`--json` を付けると `{ expression, assigned, variables, rows }` を出す。
- 0 での割り算になる行は、表では `—` と出す。値の決まった式が 0 での割り算になるときは、エラーで終了コード 2。`--json` でも同じで、`result: null` の行を出したうえで終了コード 2。
- 構文エラーや不正な代入（`a=7` など）、長すぎる式や括弧の深すぎる式は終了コード 2。

例:

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/sept-logic/scripts/sept-eval.mjs" "nand(a, b)"            # a と b の表
node "${CLAUDE_PLUGIN_ROOT}/skills/sept-logic/scripts/sept-eval.mjs" "and(true, middle)"     # => 3
node "${CLAUDE_PLUGIN_ROOT}/skills/sept-logic/scripts/sept-eval.mjs" "divide(3, 2)"          # => 5
node "${CLAUDE_PLUGIN_ROOT}/skills/sept-logic/scripts/sept-eval.mjs" "節食 + 貞潔"           # => 2
node "${CLAUDE_PLUGIN_ROOT}/skills/sept-logic/scripts/sept-eval.mjs" "勝(謙遜, 貞潔)"        # => 0
node "${CLAUDE_PLUGIN_ROOT}/skills/sept-logic/scripts/sept-eval.mjs" "prevail(a, b)" a=謙遜  # b の表
```

`/sept-logic:sept-logic nand(a, b)` のように、スキル呼び出しの引数（ARGUMENTS）として式と代入が渡された場合は、それをそのままこのスクリプトに渡して評価し、結果を示す。

## コードを書くとき

### Python

Python 3.10 以上。リポジトリ直下で `python -m pip install .`。関数は snake_case（fromBalanced → from_balanced）。予約語には `_` を付ける。値は整数 0〜6。`divide` は法 7 の体の商です。

```python
import sept_logic as L

assert L.divide(1, 5) == 3
assert L.to_balanced(L.MIDDLE) == 0
```

符号なしの位取りは [cheatsheat/examples/radix.py](../../cheatsheat/examples/radix.py) の例を参照する。本体の公開 API には含めない。

### JavaScript（ES modules）

```sh
npm install git+https://github.com/radiann-kswg/sept-logic.git#v0.1.0
```

```js
import { MIDDLE, TRUE, HUMILITY, CHASTITY, not, and, implies, add, divide, prevail } from '@radiann-kswg/sept-logic';
not(2);                      // 4
and(TRUE, MIDDLE);           // 3 (MIDDLE)
implies(3, 2);               // 3
add(5, 4);                   // 2
divide(3, 2);                // 5: 2 × 5 = 3 (mod 7)
prevail(HUMILITY, CHASTITY); // 0 (HUMILITY)
```

- 値は整数 `0`〜`6`。`FALSE`・`MIDDLE`・`TRUE`（0・3・6）と `HUMILITY`〜`DILIGENCE`（0〜6 の順）は、どちらもその定数。それ以外（範囲外の数、小数、文字列、`null`、`undefined` など）は `RangeError`。`inverse(0)` と `divide(a, 0)` も `RangeError`。
- 独自の型は追加しない。結果も整数（`toBalanced` は桁 −3〜3）。
- JavaScript の `+` `-` `*` は mod 7 にならないので、このパッケージの `add`・`subtract`・`multiply` を使う。

### C#（Unity / .NET 共通）

Unity と素の .NET は同じソース `unity/Runtime/SeptLogic.cs` を使う。名前空間は `RadianN.Logic`。

```csharp
using RadianN.Logic;

Sept a = SeptTruth.True.And(SeptTruth.Middle);     // Patience（3、Middle）
Sept q = Sept.Patience.Divide(Sept.BrotherlyLove); // Abstinence（5: 3 ÷ 2）
Sept w = Sept.Humility.Prevail(Sept.Chastity);     // Humility（0）
```

- 値の型は `enum Sept { Humility, Liberality, BrotherlyLove, Patience, Chastity, Abstinence, Diligence }`（0〜6。要素の名前は七つの美徳から借りたもの）。同じ値の定数 `SeptTruth.False`・`Middle`・`True` もある（enum の外の定数。`ToString()` は美徳の名前のまま）。
- 拡張メソッドは、JavaScript の関数名の先頭を大文字にしたもの（`Not` `And` `Or` `Nand` `ImpliesLukasiewicz` `Median` `Add` `Multiply` `Divide` `Relation` `Prevail` `Succumb` など）。
- `(Sept)7` のような範囲外の値は `ArgumentOutOfRangeException`。`Sept.Humility.Inverse()` と 0 での `Divide` は `DivideByZeroException`。
- `Relation` の結果は `int`（歩数）。結果を数として見せたいときは `(int)` に変換する。
- 名前空間は兄弟の論理パッケージと同じ `RadianN.Logic`。クラス名が違うので併用できる。

導入方法:

- **Unity**: Package Manager の **Install package from git URL** に `https://github.com/radiann-kswg/sept-logic.git?path=/unity#v0.1.0` を入力する。アセンブリ定義は `RadianN.SeptLogic`（`noEngineReferences: true`）。
- **.NET（C#）**: `dotnet/RadianN.SeptLogic.csproj`（.NET Standard 2.0、PackageId `RadianN.SeptLogic`）を使う。リポジトリを手元に置いて `ProjectReference` で参照するか、`dotnet pack dotnet -c Release -o artifacts` で作った `.nupkg` をローカルソースとして `dotnet add package RadianN.SeptLogic --source ./artifacts` で追加する。nuget.org への公開は、所有者が行うまでは前提にしない。

## 桁和を保って 1 単位ずつ移す

[3 桁の配分と反射 Gray 順](../../cheatsheat/README.md#fixed-sum)を開き、リポジトリ直下で `node cheatsheat/examples/demo.mjs` を実行する。整数の桁和 6 を保つ 28 語では、各移動で 2 桁が +1 と −1 になる。`600 → 006` は L1 が 12 なので周回させない。

## 固定値で割る・積の下位桁から余りを求める

符号なし 7 進の質問では、[定数で割る例と反例](../../cheatsheat/README.md#fixed-divmod)を開く。七値の真理値や体の `divide` とは区別する。
`SKILL.md` の 2 階層上（Claude Code では `${CLAUDE_PLUGIN_ROOT}`）で `node cheatsheat/examples/demo.mjs` を実行する。教材がない場合は[ソース一式](https://github.com/radiann-kswg/sept-logic/tree/main/cheatsheat)を参照する。

最初の積の上位が商。下位 k 桁に除数を掛け、二度目の積の上位が余り。`Ne < B` を先に確かめ、等号を含め条件を外れたら直接法は使わない。商は合うのに直接余りが外れる例（除数 13、入力 43）も示す。

## テスト

Python はリポジトリ直下で `python -m unittest discover -s tests`。

リポジトリのルートで `npm test`。Windows では `powershell -NoProfile -File tests/Test-SeptLogic.ps1` で、JavaScript の結果（`tests/vectors.txt`、2484 件）を C# の実装で 1 件ずつ確かめられる。

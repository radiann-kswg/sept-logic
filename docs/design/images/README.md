# 閲覧用の図

7 つの値の名前と、演算の表や性質を人が読み取るための図です。作図スクリプトで HTML を組み立て、PNG に書き出しました。同じ図を Claude Design のキャンバス「sept-logic README 図解」にも置いています。

- 正本ではありません。内容の正本は下の表の「対応する箇所」です。食い違ったら正本を正とし、図を直します。
- 図の中の値・表のマス・式評価の結果は、作図時に `js/sept.js` と `skills/sept-logic/scripts/sept-eval.mjs` を実行して得た値です。図に書いた文（「どの値も 3 つに勝ち、3 つに負ける」「どの 2 つの値にも、共通して勝つ相手と負ける相手がちょうど 1 つずつある」「0・3・6 だけを使うと三値論理と同じ表になる」「五値の総当たりでは、この形は作れない」など）は、作図スクリプトの `assert` で確かめています。確かめに失敗すると図は書き出されません。
- 図を直すときは、作図スクリプトを直して書き出し直します。この PNG を画像編集で直しません。

図 1〜11 と図 14〜16 は README の「詳しく」の章の中に、図 13 は「使い方」に置いています。図 12・17 は `cheatsheat/README.md` に、図 11 はそこにも置いています。図 2・4・5・7〜10・15 は `docs/OPERATIONS.md` の該当する節にも置いています。

| 図 | ファイル（キャンバスの枠） | 内容 | 対応する箇所 |
|---|---|---|---|
| 1 | `names.png`（SeptNames） | 7 つの値それぞれの、JavaScript と C# の定数（一列の名前・七つの美徳の名前）と、式評価で書ける語。同じ演算の 3 つの書き方、式評価だけの記号と日本語名 | `README.md`「7 つの値」「値の名前と予約語」、`skills/sept-logic/SKILL.md`「式を評価するとき」 |
| 2 | `ring.png`（SeptRing） | 7 つの値の輪。1 歩先・2 歩先・4 歩先に勝つ矢印、`prevail(a, b)` の表、歩数ごとの勝つ方と勝ち方（信仰・希望・愛） | `README.md`「輪の演算（七つの美徳の名前による読み方）」、`docs/OPERATIONS.md`「輪の演算」 |
| 3 | `chain_logic.png`（SeptChain） | 一列の論理。`not` の表と、`and`・`or`・`nand`・`nor`・`xor` の 7×7 の表 | `README.md`「一列の論理」 |
| 4 | `chain_systems.png`（SeptSystems） | 含意の 4 通り（`implies`・`impliesLukasiewicz`・`impliesGodel`・`impliesSugihara`）と、`andLukasiewicz`・`orLukasiewicz` の表。a = 3、b = 2 のマスに太枠 | `README.md`「含意と、ほかの体系の演算」、`docs/OPERATIONS.md`「一列の論理」 |
| 5 | `prior.png`（SeptPrior） | 0・3・6 だけを使うと三値論理（K₃・Ł₃・G₃・RM₃）と同じ表になること。取り出した三値の表 6 つ。0・2・4・6 の四値の Łukasiewicz 鎖と、0 と 6 を含んで閉じている 4 つの集まり | `README.md`「先行する論理との対応」、`docs/OPERATIONS.md`「先行する論理との対応」「7 つの値だからこそ」 |
| 6 | `field.png`（SeptField） | 体の演算。`add`・`subtract`・`multiply`・`divide` の表と、`negate`・`inverse`・`not` の表。積が 1 になるマスに太枠 | `README.md`「体の演算」 |
| 7 | `balanced.png`（SeptBalanced） | 平衡 7 進の桁 −3〜3 と値 0〜6。符号の反転が `not` になる表。桁どうしの和の下の桁の表（桁上げが起きるマスに太枠） | `README.md`「平衡 7 進の桁との対応」、`docs/OPERATIONS.md`「平衡 7 進の桁との対応」 |
| 8 | `only_seven.png`（SeptOnlySeven） | 7 つの値だからこそ。割り算ができる、真ん中の値が否定で動かない、何歩ずつ巡っても 7 つすべてを通る、引き分け無しで全員が 3 勝 3 敗になる、等しいかどうかを式で書ける | `README.md`「7 つの値だからこそ」、`docs/OPERATIONS.md`「7 つの値だからこそ」 |
| 9 | `paley.png`（SeptPaley） | 3 つの勝ち方（1 歩先・2 歩先・4 歩先）の矢印と、2 倍で勝ち方が入れ替わること。共通して勝つ相手・負ける相手の表。否定・輪の回転・結合律 | `README.md`「輪の演算（七つの美徳の名前による読み方）」、`docs/OPERATIONS.md`「輪の演算」 |
| 10 | `readings.png`（SeptReadings） | 解釈の一例。七曜の日送りの表、ほかのすくみの案（1〜3 歩先に勝つ・1＋6・1＋3＋3）、名前の候補 | `README.md`「値の読み方（解釈の一例）」、`docs/OPERATIONS.md`「値の読み方（解釈の一例）」 |
| 11 | `applied.png`（SeptApplied） | 7 進の応用例。48 × 13（7 進）の積を上位 2 桁と下位 2 桁に切って商と余りを読む手順と条件、下位 2 桁 L を 5 倍した二度目の積で余りを読む例（n = 6）、多重集合・ワード内並列・反射 Gray 符号・Morton 順（範囲検索の要点つき）・記号列とトライ・先読み加算の例、根拠の強さ（案・式・報告・推定） | `README.md`「応用例（7 進の桁）」、`cheatsheat/README.md`、`cheatsheat/examples/radix.mjs` |
| 12 | `bounds.png`（SeptBounds） | 上位桁で割れる範囲。主例（B = 49、x = 10、n = 0〜48）と、入力を広げる・落とす桁を 1 桁にする・十分条件を外す（除数 13）の 3 通りで、どの n から破れるか。④ は商が合っても直接求めた余りが破れる例 | `cheatsheat/README.md`「1.」の「範囲を変えるとき」「十分条件の限界」、`cheatsheat/examples/radix.mjs` |
| 13 | `packages.png`（SeptPackages） | 5 つの入り口（npm・Python・Unity パッケージ・.NET・Claude Code プラグイン）と、どれも 2 の否定が 4 になる書き方。同じ結果であることの確かめ方 4 つ | `README.md`「使い方」、`dotnet/RadianN.SeptLogic.csproj`、`package.json`、`pyproject.toml`、`python/sept_logic.py` |
| 14 | `eval.png`（SeptEval） | 式評価の読み方。`節食 + 貞潔 * 3` の木（`*` が先）、同じ演算の 3 通りの書き方と日本語名、変数が残ると総当たりの表（変数 1〜3 つで 7・49・343 行、4 つ以上はエラー）、範囲外の値と 0 での割り算の扱い | `README.md`「値の名前と予約語」、`skills/sept-logic/scripts/sept-eval.mjs` |
| 15 | `map.png`（SeptMap） | 演算の地図。28 の演算を一列・体・輪の 3 つの見方に分け、どの演算から組み立てるかを示す。見方をつなぐ式 3 つ | `README.md`「演算の一覧」、`docs/OPERATIONS.md`「3 つの見方」 |
| 16 | `workflow.png`（SeptWorkflow） | 変えたら、作り直して確かめる。変えるファイル・作り直すコマンド・できるものの 4 行と、最後に通す `npm test`・`python -m unittest`・`Test-SeptLogic.ps1` | `README.md`「テストと図」、`package.json`、`tests/Test-SeptLogic.ps1` |
| 17 | `fixed_sum.png`（SeptFixedSum） | 桁和 6 の 28 語を三角形に並べる。27 回の移動と、折返しの L1 距離 12 | `cheatsheat/README.md`「多重集合と反射 Gray」、`cheatsheat/examples/radix.mjs` |

図 17 は 2026-12-19 に書き出し、キャンバスの応用例の頁にも置いた。単独での再生成には `node docs/design/work/build.mjs sept SeptFixedSum` を使う。定義は `work/fixed-sum.mjs` にある。

書き出し: 2026-12-14。v0.1.0 に対応。図 11 は 2026-12-15 に、Morton 順の範囲検索（`mortonRanges`）の要点を足して書き出し直した。図 13・16 は 2026-12-17 に、Python 版（`python/sept_logic.py`）を足して書き出し直した（書き出しには Python 3.10 以上が要り、Python 版を実行して値とテストの件数を確かめる）。図 16 は 2026-12-25 に、図の枚数を 17 枚に直して書き出し直した。

## 図の直し方

作図スクリプトは `docs/design/work/` にあります。Node.js 18 以上と Google Chrome が要ります（Chrome の場所が既定と違うときは環境変数 `CHROME` で指定します）。

```sh
node docs/design/work/build.mjs sept           # 17 枚すべて
node docs/design/work/build.mjs sept SeptRing  # 1 枚だけ
```

| ファイル | 役割 |
|---|---|
| `work/sept.mjs` | 17 枚の図の定義。`js/sept.js` と式評価スクリプト（図 11・12・17 は `cheatsheat/examples/radix.mjs`、図 13 は `dotnet/RadianN.SeptLogic.csproj` と `package.json`、図 14 は式評価スクリプトの終了コード、図 16 は `package.json` と各スクリプトも）を実行して値と表を作り、図の文を `assert` で確かめる |
| `work/lib.mjs` | 図の共通部品（書体、カード、矢印） |
| `work/build.mjs` | 高さを測り、PNG を 2 倍の解像度で撮って `docs/design/images/` へ写す。キャンバス用の `.dc.html` を `work/canvas/` に、撮影用の HTML を `work/out/sept/` に書く（どちらも Git には入れない） |
| `work/canvas-index.mjs` | キャンバスの索引 `project/canvas.json` に、4 つの頁（「値と読み方」「論理・含意と先行事例」「輪・体の演算と平衡 7 進」「応用例（7 進の桁）」）と 17 枚の枠（高さと名前）を書き足す。すでにある枠は、キャンバス上で動かした位置と頁を保つ |
| `work/operations.mjs` | `docs/OPERATIONS.md` を `js/sept.js` の実行結果から組み立てる（図ではなく仕様書の生成） |
| `work/pdf.mjs` | README・`cheatsheat/README.md`・`docs/OPERATIONS.md`・この一覧・`dotnet/README.md`・`skills/sept-logic/SKILL.md` を、図と同じ書体と色で A4 の PDF にする。pandoc で HTML にして、畳んだ章を開き、Chrome で印刷する。出力は `work/out/pdf/`（Git には入れない）。pandoc と Chrome の場所は環境変数 `PANDOC`・`CHROME` で変えられる |

キャンバスも直すときは、キャンバスの `project/canvas.json` を読み出して `node docs/design/work/canvas-index.mjs <読み出した canvas.json> <書き出し先>` に通し、書き出した索引と `work/canvas/Sept*.dc.html` をキャンバスの `project/` へ送ります。

## 図の約束

- 値の色は一列の位置を表します。小さい方（0）が赤 `#a52f25`、真ん中（3）が灰、大きい方（6）が青 `#1e4f8f` で、端に近いほど濃くなります。balanced-radix の図の、平衡 7 進の桁 −3〜3 の色と同じ並びです。色だけに頼らず、どの印にも数字を添えます。
- 美徳の名前は値の読み方の一例です。図でも、数（主）に美徳の名前（副）を添える書き方にしています。読み方だけを扱う図（図 10）は、題に「解釈の一例」と書きます。
- 演算の表は、行が a、列が b です。マスの数と色は結果の値で、値が決まらないマスは白地の「—」です（3 の灰色と区別するため）。太枠は、その図の説明が指しているマスです。
- 図 2・9 の矢印は、勝つ方から負ける方へ向かいます。黒い実線が 1 歩先（信仰）、緑の実線が 2 歩先（希望）、紫の破線が 4 歩先（愛）です。図 2 は 21 本すべてを薄く描き、0（謙遜）から出る 3 本だけを濃くしてあります。
- 図 2 の `prevail` の表は、行が a、列が b です。マスの数と色は、勝った方の値です。
- 図 7 の下の桁の表は、見出しもマスも桁（−3〜3）で書いてあります。色は、その桁の番号（値）の色です。
- 相性の表（図 10 のすくみの案）は、青いマスが 1（a が有利）、灰色が 0（互角）、赤が −1（b が有利）です。
- 文字は図の幅 1128 px に対して 16 px 以上です（GitHub の 830 px 幅に縮めても約 12 px）。
- 書体は見出しが明朝（Noto Serif JP）、本文がゴシック（BIZ UDP ゴシック）、コードが等幅です。

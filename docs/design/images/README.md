# 閲覧用の図

7 つの値の名前と、輪の演算（歩数・勝・負）を人が読み取るための図です。作図スクリプトで HTML を組み立て、PNG に書き出しました。同じ図を Claude Design のキャンバス「リポジトリ README 図解」の頁「sept-logic」にも置いています。

- 正本ではありません。内容の正本は下の表の「対応する箇所」です。食い違ったら正本を正とし、図を直します。
- 図の中の値・表のマス・式評価の結果は、作図時に `js/sept.js` と `skills/sept-logic/scripts/sept-eval.mjs` を実行して得た値です。図に書いた文（「どの値も 3 つに勝ち、3 つに負ける」「どの 2 つの値にも、共通して勝つ相手と負ける相手がちょうど 1 つずつある」「2 倍すると 信仰 → 希望 → 愛 → 信仰 と入れ替わる」など）は、作図スクリプトの `assert` で確かめています。確かめに失敗すると図は書き出されません。
- 図を直すときは、作図スクリプトを直して書き出し直します。この PNG を画像編集で直しません。

| 図 | ファイル | アートボード | 内容 | 対応する箇所 |
|---|---|---|---|---|
| 1 | `names.png` | SeptNames | 7 つの値それぞれの、JavaScript と C# の定数（一列の名前・七つの美徳の名前）と、式評価で書ける語。同じ演算の 3 つの書き方、式評価だけの記号と日本語名 | `README.md`「7 つの値」「値の名前と予約語」、`skills/sept-logic/SKILL.md`「式を評価するとき」 |
| 2 | `ring.png` | SeptRing | 7 つの値の輪。1 歩先・2 歩先・4 歩先に勝つ矢印、`prevail(a, b)` の表、歩数ごとの勝つ方と勝ち方（信仰・希望・愛） | `README.md`「演算の早見表」「輪の演算（七つの美徳の名前による読み方）」、`docs/OPERATIONS.md`「輪の演算」 |

書き出し: 2026-12-07。v0.1.0 に対応。

## 図の直し方

作図スクリプトは `docs/design/work/` にあります。Node.js 18 以上と Google Chrome が要ります（Chrome の場所が既定と違うときは環境変数 `CHROME` で指定します）。

```sh
node docs/design/work/build.mjs sept           # 2 枚すべて
node docs/design/work/build.mjs sept SeptRing  # 1 枚だけ
```

| ファイル | 役割 |
|---|---|
| `work/sept.mjs` | 2 枚の図の定義。`js/sept.js` と式評価スクリプトを実行して値と表を作り、図の文を `assert` で確かめる |
| `work/lib.mjs` | 図の共通部品（書体、カード、矢印） |
| `work/build.mjs` | 高さを測り、PNG を 2 倍の解像度で撮って `docs/design/images/` へ写す。キャンバス用の `.dc.html` を `work/canvas/` に、撮影用の HTML を `work/out/sept/` に書く（どちらも Git には入れない） |
| `work/canvas-index.mjs` | キャンバスの索引 `project/canvas.json` に、頁「sept-logic」と 2 枚の枠（高さと名前）を書き足す |
| `work/operations.mjs` | `docs/OPERATIONS.md` を `js/sept.js` の実行結果から組み立てる（図ではなく仕様書の生成） |

キャンバスも直すときは、キャンバスの `project/canvas.json` を読み出して `node docs/design/work/canvas-index.mjs <読み出した canvas.json> <書き出し先>` に通し、書き出した索引と `work/canvas/Sept*.dc.html` をキャンバスの `project/` へ送ります。

## 図の約束

- 値の色は一列の位置を表します。小さい方（0）が赤 `#a52f25`、真ん中（3）が灰、大きい方（6）が青 `#1e4f8f` で、端に近いほど濃くなります。balanced-radix の図の、平衡 7 進の桁 −3〜3 の色と同じ並びです。色だけに頼らず、どの印にも数字を添えます。
- 美徳の名前は値の読み方の一例です。図でも、数（主）に美徳の名前（副）を添える書き方にしています。
- 図 2 の矢印は、勝つ方から負ける方へ向かいます。黒い実線が 1 歩先（信仰）、緑の実線が 2 歩先（希望）、紫の破線が 4 歩先（愛）です。21 本すべてを薄く描き、0（謙遜）から出る 3 本だけを濃くしてあります。
- 図 2 の `prevail` の表は、行が a、列が b です。マスの数と色は、勝った方の値です。
- 文字は図の幅 1128 px に対して 13 px 以上です。
- 書体は見出しが明朝（Noto Serif JP）、本文がゴシック（BIZ UDP ゴシック）、コードが等幅です。

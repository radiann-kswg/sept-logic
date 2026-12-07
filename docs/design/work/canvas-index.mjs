// キャンバス「リポジトリ README 図解」の project/canvas.json に、sept-logic のページと図の枠を書き足す。
// 使い方: node canvas-index.mjs <読み出した canvas.json> <書き出し先の canvas.json>
// 図の高さは out/sept/sizes.json（node build.mjs sept が書く）から取る。ほかのページの枠には触れない。
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [, , src, dst] = process.argv;
if (!src || !dst) throw new Error('usage: node canvas-index.mjs <in canvas.json> <out canvas.json>');
const here = dirname(fileURLToPath(import.meta.url));
const sizes = JSON.parse(readFileSync(join(here, 'out', 'sept', 'sizes.json'), 'utf8'));
const index = JSON.parse(readFileSync(src, 'utf8'));

// 枠の名前（キャンバスの枠の上に出る）
const titles = {
  SeptNames: '値と名前の早見表', SeptRing: '輪の演算',
  SeptChain: '一列の論理', SeptSystems: '含意と、ほかの体系の演算', SeptPrior: '先行する論理との対応', SeptField: '体の演算',
  SeptBalanced: '平衡 7 進の桁との対応', SeptOnlySeven: '7 つの値だからこそ', SeptPaley: '3 つの勝ち方と、共通の相手', SeptReadings: '値の読み方',
};
const names = Object.keys(titles);
for (const n of names) if (!sizes[n]) throw new Error(`sizes.json に ${n} が無い。先に node build.mjs sept`);

if (!index.pages.some(p => p.id === 'sept')) index.pages.push({ id: 'sept', name: 'sept-logic' });
const W = 1128, GAP_X = 80, GAP_Y = 160;
// 1 段目は README の冒頭の 2 枚、2 段目からは「詳しく」の図を 4 枚ずつ
const rows = [names.slice(0, 2)];
for (let i = 2; i < names.length; i += 4) rows.push(names.slice(i, i + 4));
let y = 0;
for (const r of rows) {
  r.forEach((n, i) => {
    const key = `${n}.dc.html`;
    // 人がキャンバス上で動かした枠は位置を保ち、高さと名前だけ更新する
    const old = index.boards[key];
    index.boards[key] = { ...(old ?? { x: i * (W + GAP_X), y }), w: W, h: sizes[n].h, title: titles[n], page: 'sept' };
    if (!index.order.includes(key)) index.order.push(key);
  });
  y += Math.max(...r.map(n => sizes[n].h)) + GAP_Y;
}
writeFileSync(dst, JSON.stringify(index, null, 1));
console.log(`${names.length} boards on page sept -> ${dst}`);

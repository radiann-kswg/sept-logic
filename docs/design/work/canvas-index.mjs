// キャンバス「sept-logic README 図解」の project/canvas.json に、頁と図の枠を書き足す。
// 使い方: node canvas-index.mjs <読み出した canvas.json> <書き出し先の canvas.json>
// 図の高さは out/sept/sizes.json（node build.mjs sept が書く）から取る。
// すでにある枠は、人がキャンバス上で動かした位置と頁を保ち、高さと名前だけ更新する。
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [, , src, dst] = process.argv;
if (!src || !dst) throw new Error('usage: node canvas-index.mjs <in canvas.json> <out canvas.json>');
const here = dirname(fileURLToPath(import.meta.url));
const sizes = JSON.parse(readFileSync(join(here, 'out', 'sept', 'sizes.json'), 'utf8'));
const index = JSON.parse(readFileSync(src, 'utf8'));

// 頁と、その頁に置く図（枠の名前はキャンバスの枠の上に出る）
const pages = [
  { id: 'sept', name: 'sept-logic：値と読み方', boards: {
    SeptNames: '値と名前の早見表', SeptReadings: '値の読み方', SeptPaley: '3 つの勝ち方と、共通の相手', SeptOnlySeven: '7 つの値だからこそ', SeptPackages: '1 つの表を、5 つの入り口で', SeptEval: '式評価の読み方', SeptWorkflow: '変えたら、作り直して確かめる' } },
  { id: 'sept-logic', name: 'sept-logic：論理・含意と先行事例', boards: {
    SeptChain: '一列の論理', SeptSystems: '含意と、ほかの体系の演算', SeptPrior: '先行する論理との対応', SeptMap: '演算の地図' } },
  { id: 'sept-ring', name: 'sept-logic：輪・体の演算と平衡 7 進', boards: {
    SeptRing: '輪の演算', SeptField: '体の演算', SeptBalanced: '平衡 7 進の桁との対応' } },
  { id: 'sept-applied', name: 'sept-logic：応用例（7 進の桁）', boards: {
    SeptApplied: '7 進の応用例　桁を並べて使う 6 系統', SeptBounds: '上位桁で割れる範囲', SeptFixedSum: '桁和 6 を保つ順' } },
];
const W = 1128, GAP_X = 80;
index.pages ??= [];
index.boards ??= {};
index.order ??= [];
let count = 0;
for (const page of pages) {
  if (!index.pages.some(p => p.id === page.id)) index.pages.push({ id: page.id, name: page.name });
  Object.entries(page.boards).forEach(([n, title], i) => {
    if (!sizes[n]) throw new Error(`sizes.json に ${n} が無い。先に node build.mjs sept`);
    const key = `${n}.dc.html`;
    const old = index.boards[key];
    index.boards[key] = { ...(old ?? { x: i * (W + GAP_X), y: 0, page: page.id }), w: W, h: sizes[n].h, title };
    if (!index.order.includes(key)) index.order.push(key);
    count++;
  });
}
writeFileSync(dst, JSON.stringify(index, null, 1));
console.log(`${count} boards on ${pages.length} pages -> ${dst}`);

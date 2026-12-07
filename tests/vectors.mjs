// tests/vectors.txt を書き出す: node tests/vectors.mjs
// js/sept.js のすべての関数の結果を、1 行 1 件（「関数 引数… = 結果」）で総当たりに並べる。
// tests/Test-SeptLogic.ps1 が、同じ行を C# の実装で確かめる。
// 値は −1〜7 を渡す（−1 と 7 は範囲外）。例外になる件の結果は !range（範囲外）・!zero（0 の逆数）。
import { realpathSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as S from '../js/sept.js';

const FILE = fileURLToPath(new URL('vectors.txt', import.meta.url));
const span = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const VALUE = span(-1, 7);
// 値ではなく整数を受ける関数の、引数ごとの候補（両端が範囲外）
const INTS = { fromBalanced: [span(-4, 4)] };
const product = lists => lists.reduce((rows, list) => rows.flatMap(row => list.map(x => [...row, x])), [[]]);

function result(fn, args) {
  try {
    return String(fn(...args));
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return error.message.startsWith('0 has no inverse') ? '!zero' : '!range';
  }
}

export function lines() {
  return Object.entries(S).filter(([, fn]) => typeof fn === 'function').sort(([a], [b]) => (a < b ? -1 : 1))
    .flatMap(([name, fn]) => product(INTS[name] ?? Array(fn.length).fill(VALUE))
      .map(args => `${name} ${args.join(' ')} = ${result(fn, args)}`));
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const all = lines();
  writeFileSync(FILE, all.join('\n') + '\n');
  console.log(`${all.length} lines -> tests/vectors.txt`);
}

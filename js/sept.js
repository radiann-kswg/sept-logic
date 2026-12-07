// 値は 0〜6 の 7 つの整数。名前は読み方の一例で、どれも同じ値の定数。
// 両端と真ん中の名前。0・3・6 だけを使うと、三値論理の 偽・中間・真 と同じ表になる。
export const FALSE = 0, MIDDLE = 3, TRUE = 6;

function sept(value) {
  if (!Number.isInteger(value) || value < 0 || value > 6) {
    throw new RangeError('Expected an integer from 0 to 6');
  }
  return value + 0; // -0 を 0 にそろえる
}

// 一列の論理: 0 < 1 < 2 < 3 < 4 < 5 < 6 を偽から真への段階として読む。表の正本は docs/OPERATIONS.md。
export function mirror(x) { return 6 - sept(x); }
export function min(a, b) { return Math.min(sept(a), sept(b)); }
export function max(a, b) { return Math.max(sept(a), sept(b)); }
export { mirror as not, min as and, max as or };
export function nand(a, b) { return 6 - min(a, b); }
export function nor(a, b) { return 6 - max(a, b); }
export function xor(a, b) {
  const x = sept(a), y = sept(b);
  return Math.max(Math.min(x, 6 - y), Math.min(6 - x, y));
}
export function xnor(a, b) { return 6 - xor(a, b); }
export function implies(a, b) { return Math.max(6 - sept(a), sept(b)); }
// Łukasiewicz (Ł7): 含意、強い連言 ⊗、強い選言 ⊕。⊕ は 6 で止まる足し算
export function impliesLukasiewicz(a, b) { return Math.min(6, 6 - sept(a) + sept(b)); }
export function andLukasiewicz(a, b) { return Math.max(0, sept(a) + sept(b) - 6); }
export function orLukasiewicz(a, b) { return Math.min(6, sept(a) + sept(b)); }
// Gödel (G7)
export function impliesGodel(a, b) {
  const x = sept(a), y = sept(b);
  return x <= y ? 6 : y;
}
// Sugihara の 7 要素の鎖（−3〜3 を 0〜6 と数える）。RM の含意
export function impliesSugihara(a, b) {
  const x = sept(a), y = sept(b);
  return x <= y ? Math.max(6 - x, y) : Math.min(6 - x, y);
}
// 3 つの値の真ん中
export function median(a, b, c) { return [sept(a), sept(b), sept(c)].sort()[1]; }

// 体 GF(7): 7 は素数なので、7 で割った余りの計算では 0 以外の値に逆数がある
export function add(a, b) { return (sept(a) + sept(b)) % 7; }
export function subtract(a, b) { return (sept(a) - sept(b) + 7) % 7; }
export function negate(x) { return (7 - sept(x)) % 7; }
export function multiply(a, b) { return (sept(a) * sept(b)) % 7; }
export function inverse(x) {
  if (sept(x) === 0) throw new RangeError('0 has no inverse');
  return [0, 1, 4, 5, 2, 3, 6][x];
}
export function divide(a, b) { return (sept(a) * inverse(b)) % 7; }

// 平衡 7 進の桁 −3〜3 との変換（balanced-radix の符号なしの桁と同じ番号）。大小を保ち、0 の桁は値 3
export function fromBalanced(d) {
  if (!Number.isInteger(d) || d < -3 || d > 3) throw new RangeError('Expected a balanced digit as an integer from -3 to 3');
  return d + 3;
}
export function toBalanced(x) { return sept(x) - 3; }

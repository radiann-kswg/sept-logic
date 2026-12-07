import { deepEqual, equal, throws } from 'node:assert/strict';
import { test } from 'node:test';
import * as S from '@radiann-kswg/sept-logic';
import {
  FALSE, MIDDLE, TRUE,
  mirror, min, max, not, and, or, nand, nor, xor, xnor, implies,
  impliesLukasiewicz, andLukasiewicz, orLukasiewicz, impliesGodel, impliesSugihara, median,
  add, subtract, negate, multiply, inverse, divide, fromBalanced, toBalanced,
  HUMILITY, LIBERALITY, BROTHERLY_LOVE, PATIENCE, CHASTITY, ABSTINENCE, DILIGENCE, relation, prevail, succumb,
} from '@radiann-kswg/sept-logic';

const states = [0, 1, 2, 3, 4, 5, 6];
const table = op => states.map(a => states.map(b => op(a, b)));

test('names of the ends and the middle', () => {
  deepEqual([FALSE, MIDDLE, TRUE], [0, 3, 6]);
});

// 以下の表は docs/OPERATIONS.md の表と同じもの（行が a、列が b）。実装とは別に、定義から手で作った
test('tables of the chain logic (7 + 343 cases)', () => {
  deepEqual(states.map(not), [6, 5, 4, 3, 2, 1, 0]);
  deepEqual(table(and), [
    [0, 0, 0, 0, 0, 0, 0], [0, 1, 1, 1, 1, 1, 1], [0, 1, 2, 2, 2, 2, 2], [0, 1, 2, 3, 3, 3, 3],
    [0, 1, 2, 3, 4, 4, 4], [0, 1, 2, 3, 4, 5, 5], [0, 1, 2, 3, 4, 5, 6],
  ]);
  deepEqual(table(or), [
    [0, 1, 2, 3, 4, 5, 6], [1, 1, 2, 3, 4, 5, 6], [2, 2, 2, 3, 4, 5, 6], [3, 3, 3, 3, 4, 5, 6],
    [4, 4, 4, 4, 4, 5, 6], [5, 5, 5, 5, 5, 5, 6], [6, 6, 6, 6, 6, 6, 6],
  ]);
  deepEqual(table(xor), [
    [0, 1, 2, 3, 4, 5, 6], [1, 1, 2, 3, 4, 5, 5], [2, 2, 2, 3, 4, 4, 4], [3, 3, 3, 3, 3, 3, 3],
    [4, 4, 4, 3, 2, 2, 2], [5, 5, 4, 3, 2, 1, 1], [6, 5, 4, 3, 2, 1, 0],
  ]);
  deepEqual(table(implies), [
    [6, 6, 6, 6, 6, 6, 6], [5, 5, 5, 5, 5, 5, 6], [4, 4, 4, 4, 4, 5, 6], [3, 3, 3, 3, 4, 5, 6],
    [2, 2, 2, 3, 4, 5, 6], [1, 1, 2, 3, 4, 5, 6], [0, 1, 2, 3, 4, 5, 6],
  ]);
  deepEqual(table(impliesLukasiewicz), [
    [6, 6, 6, 6, 6, 6, 6], [5, 6, 6, 6, 6, 6, 6], [4, 5, 6, 6, 6, 6, 6], [3, 4, 5, 6, 6, 6, 6],
    [2, 3, 4, 5, 6, 6, 6], [1, 2, 3, 4, 5, 6, 6], [0, 1, 2, 3, 4, 5, 6],
  ]);
  deepEqual(table(impliesGodel), [
    [6, 6, 6, 6, 6, 6, 6], [0, 6, 6, 6, 6, 6, 6], [0, 1, 6, 6, 6, 6, 6], [0, 1, 2, 6, 6, 6, 6],
    [0, 1, 2, 3, 6, 6, 6], [0, 1, 2, 3, 4, 6, 6], [0, 1, 2, 3, 4, 5, 6],
  ]);
  deepEqual(table(impliesSugihara), [
    [6, 6, 6, 6, 6, 6, 6], [0, 5, 5, 5, 5, 5, 6], [0, 1, 4, 4, 4, 5, 6], [0, 1, 2, 3, 4, 5, 6],
    [0, 1, 2, 2, 4, 5, 6], [0, 1, 1, 1, 1, 5, 6], [0, 0, 0, 0, 0, 0, 6],
  ]);
});

test('not, and, or are mirror, min, max', () => {
  equal(not, mirror);
  equal(and, min);
  equal(or, max);
});

test('chain logic identities', () => {
  for (const a of states) {
    equal(not(not(a)), a);
    for (const b of states) {
      equal(nand(a, b), or(not(a), not(b)));                              // ド・モルガン則
      equal(nor(a, b), and(not(a), not(b)));
      equal(xor(a, b), and(or(a, b), nand(a, b)));
      equal(xnor(a, b), not(xor(a, b)));
      equal(implies(a, b), or(not(a), b));
      equal(impliesLukasiewicz(a, b), Math.round(6 * Math.min(1, 1 - a / 6 + b / 6))); // 真理度 x/6 での式
      equal(or(a, b), impliesLukasiewicz(impliesLukasiewicz(a, b), b));   // Ł: a ∨ b = (a → b) → b
      equal(andLukasiewicz(a, b), not(impliesLukasiewicz(a, not(b))));
      equal(orLukasiewicz(a, b), impliesLukasiewicz(not(a), b));
      equal(and(a, b), median(a, b, FALSE));
      equal(or(a, b), median(a, b, TRUE));
      for (const c of states) {
        equal(and(a, or(b, c)), or(and(a, b), and(a, c)));                // 分配律
        equal(andLukasiewicz(a, b) <= c, a <= impliesLukasiewicz(b, c));  // 随伴
        equal(and(a, b) <= c, a <= impliesGodel(b, c));
        equal(median(a, b, c), [a, b, c].sort()[1]);
        equal(not(median(a, b, c)), median(not(a), not(b), not(c)));
      }
    }
  }
  deepEqual([implies(3, 2), impliesLukasiewicz(3, 2), impliesGodel(3, 2)], [3, 5, 2]); // docs/DESIGN.md の例
  deepEqual([impliesSugihara(5, 4), implies(5, 4)], [1, 4]);
  deepEqual(states.filter(x => not(x) === x), [MIDDLE]);                  // 否定で動かない値は 3 だけ
});

// Fussner・Galatos (2019) 例 2.6〜2.8: 整数の上の Sugihara モノイドの、−3〜3 の 7 要素の部分代数
test('impliesSugihara is the implication of the 7-element Sugihara chain', () => {
  const fusion = (x, y) => (Math.abs(x) === Math.abs(y) ? Math.min(x, y) : Math.abs(x) < Math.abs(y) ? y : x);
  const arrow = (x, y) => (x <= y ? Math.max(-x, y) : Math.min(-x, y));
  for (const a of states) {
    equal(toBalanced(not(a)), 0 - toBalanced(a));
    for (const b of states) {
      equal(toBalanced(impliesSugihara(a, b)), arrow(toBalanced(a), toBalanced(b)));
      equal(impliesSugihara(a, b) >= MIDDLE, a <= b);                      // 指定値（単位元 0 以上）は a ≤ b のときだけ
      for (const c of states) {
        equal(fusion(toBalanced(a), toBalanced(b)) <= toBalanced(c), toBalanced(a) <= arrow(toBalanced(b), toBalanced(c))); // 随伴
      }
    }
    equal(fusion(toBalanced(a), 0), toBalanced(a));                        // 単位元は 0（値 3）
  }
});

// trit-logic の docs/OPERATIONS.md の表（並びは true・null・false）
test('0, 3 and 6 alone behave as false, null and true of trit-logic', () => {
  const three = [TRUE, MIDDLE, FALSE];
  const sub = op => three.map(a => three.map(b => op(a, b)));
  deepEqual(three.map(not), [0, 3, 6]);
  deepEqual(sub(and), [[6, 3, 0], [3, 3, 0], [0, 0, 0]]);
  deepEqual(sub(or), [[6, 6, 6], [6, 3, 3], [6, 3, 0]]);
  deepEqual(sub(xor), [[0, 3, 6], [3, 3, 3], [6, 3, 0]]);
  deepEqual(sub(implies), [[6, 3, 0], [6, 3, 3], [6, 6, 6]]);
  deepEqual(sub(impliesLukasiewicz), [[6, 3, 0], [6, 6, 3], [6, 6, 6]]);
  deepEqual(sub(impliesGodel), [[6, 3, 0], [6, 6, 0], [6, 6, 6]]);
  deepEqual(sub(impliesSugihara), [[6, 0, 0], [6, 3, 0], [6, 6, 6]]);    // trit-logic の impliesRM3
});

test('the Lukasiewicz chain of 7 values contains those of 2, 3 and 4 values', () => {
  const closed = set => set.every(a => set.includes(not(a)) && set.every(b => set.includes(impliesLukasiewicz(a, b))));
  const subsets = Array.from({ length: 2 ** 7 }, (_, mask) => states.filter(x => mask >> x & 1)).filter(s => s.length && closed(s));
  deepEqual(subsets.sort((p, q) => p.length - q.length), [[0, 6], [0, 3, 6], [0, 2, 4, 6], states]);
});

test('field GF(7) (7 + 6 + 189 cases)', () => {
  deepEqual(states.map(negate), [0, 6, 5, 4, 3, 2, 1]);
  deepEqual([1, 2, 3, 4, 5, 6].map(inverse), [1, 4, 5, 2, 3, 6]);
  deepEqual(table(add), [
    [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 0], [2, 3, 4, 5, 6, 0, 1], [3, 4, 5, 6, 0, 1, 2],
    [4, 5, 6, 0, 1, 2, 3], [5, 6, 0, 1, 2, 3, 4], [6, 0, 1, 2, 3, 4, 5],
  ]);
  deepEqual(table(subtract), [
    [0, 6, 5, 4, 3, 2, 1], [1, 0, 6, 5, 4, 3, 2], [2, 1, 0, 6, 5, 4, 3], [3, 2, 1, 0, 6, 5, 4],
    [4, 3, 2, 1, 0, 6, 5], [5, 4, 3, 2, 1, 0, 6], [6, 5, 4, 3, 2, 1, 0],
  ]);
  deepEqual(table(multiply), [
    [0, 0, 0, 0, 0, 0, 0], [0, 1, 2, 3, 4, 5, 6], [0, 2, 4, 6, 1, 3, 5], [0, 3, 6, 2, 5, 1, 4],
    [0, 4, 1, 5, 2, 6, 3], [0, 5, 3, 1, 6, 4, 2], [0, 6, 5, 4, 3, 2, 1],
  ]);
  deepEqual(states.map(a => [1, 2, 3, 4, 5, 6].map(b => divide(a, b))), [
    [0, 0, 0, 0, 0, 0], [1, 4, 5, 2, 3, 6], [2, 1, 3, 4, 6, 5], [3, 5, 1, 6, 2, 4],
    [4, 2, 6, 1, 5, 3], [5, 6, 4, 3, 1, 2], [6, 3, 2, 5, 4, 1],
  ]);
  throws(() => inverse(0), { name: 'RangeError', message: '0 has no inverse' });
  throws(() => inverse(-0), RangeError);
  for (const a of states) {
    throws(() => divide(a, 0), RangeError);
    equal(add(a, negate(a)), 0);
    for (const b of states) {
      equal(subtract(a, b), add(a, negate(b)));
      if (b !== 0) {
        equal(multiply(b, inverse(b)), 1);
        equal(multiply(divide(a, b), b), a);
      }
    }
  }
  deepEqual([add(5, 4), not(2), negate(2)], [2, 4, 5]);                    // docs/DESIGN.md の例
});

// docs/OPERATIONS.md「7 つの値だからこそ」の記述
test('facts that need seven values', () => {
  const orbit = step => { const seen = []; for (let x = 0; !seen.includes(x); x = add(x, step)) seen.push(x); return seen.length; };
  deepEqual([1, 2, 3].map(orbit), [7, 7, 7]);                              // 何歩ずつ巡っても一巡する
  for (const a of [0, 2, 4, 6]) {                                          // 0・2・4・6 は四値の Łukasiewicz 鎖
    for (const b of [0, 2, 4, 6]) equal(impliesLukasiewicz(a, b), 2 * Math.min(3, 3 - a / 2 + b / 2));
  }
  const power = (x, n) => Array.from({ length: n }).reduce(p => multiply(p, x), 1);
  deepEqual([1, 2, 3, 4, 5, 6].map(n => power(3, n)), [3, 2, 6, 4, 5, 1]); // 3 の累乗は 0 以外をすべて巡る
  deepEqual([...new Set([1, 2, 3, 4, 5, 6].map(x => multiply(x, x)))].sort(), [1, 2, 4]); // 平方になる値
  for (const a of states) {
    equal(not(a), subtract(6, a));                                         // 一列の否定は、体では 6 − x
    equal(not(a), add(negate(a), 6));
    for (const b of states) {
      equal(subtract(1, power(subtract(a, b), 6)), Number(a === b));       // 等しいかどうか: 1 − (a − b)⁶
    }
  }
});

test('digits of balanced septenary: -3..3', () => {
  deepEqual([-3, -2, -1, 0, 1, 2, 3].map(fromBalanced), states);
  equal(fromBalanced(0), MIDDLE);
  for (const u of states) {
    equal(fromBalanced(toBalanced(u)), u);
    equal(toBalanced(not(u)), 0 - toBalanced(u));                          // 桁の符号反転は mirror
    for (const v of states) {
      equal(toBalanced(min(u, v)), Math.min(toBalanced(u), toBalanced(v))); // 大小を保つ
      equal(toBalanced(max(u, v)), Math.max(toBalanced(u), toBalanced(v)));
      const sum = toBalanced(u) + toBalanced(v);                           // 桁の和の下の桁は add(u, v) − 3
      equal(fromBalanced(sum - 7 * Math.round(sum / 7)), (u + v - 3 + 7) % 7);
    }
  }
  deepEqual([add(6, 6), (6 + 6 - 3) % 7], [5, 2]);                         // docs/DESIGN.md の例: 3 + 3 = 6 は (1, −1)
  for (const bad of [-4, 4, 0.5, '0', null, undefined, NaN]) throws(() => fromBalanced(bad), RangeError);
  equal(Object.is(fromBalanced(-3), 0), true);
});

// 輪の演算。名前は七つの美徳、優位は Paley 型（docs/DESIGN.md「七つの美徳を用いる七すくみの例」）
test('ring operations: steps and the Paley tournament of the seven virtues', () => {
  deepEqual([HUMILITY, LIBERALITY, BROTHERLY_LOVE, PATIENCE, CHASTITY, ABSTINENCE, DILIGENCE], states);
  deepEqual(table(prevail), [
    [0, 0, 0, 3, 0, 5, 6],
    [0, 1, 1, 1, 4, 1, 6],
    [0, 1, 2, 2, 2, 5, 2],
    [3, 1, 2, 3, 3, 3, 6],
    [0, 4, 2, 3, 4, 4, 4],
    [5, 1, 5, 3, 4, 5, 5],
    [6, 6, 2, 6, 4, 5, 6],
  ]);
  const beats = (a, b) => a !== b && prevail(a, b) === a;
  for (const a of states) {
    equal(states.filter(b => beats(a, b)).length, 3);                      // 3 勝 3 敗
    equal(states.filter(b => beats(b, a)).length, 3);
    for (const b of states) {
      equal(relation(a, b), subtract(b, a));
      equal(add(a, relation(a, b)), b);
      equal(beats(a, b), [1, 2, 4].includes(relation(a, b)));              // 1・2・4 歩先に勝つ
      equal(prevail(a, b), prevail(b, a));                                 // 交換律
      deepEqual([prevail(a, b), succumb(a, b)].sort(), [a, b].sort());
      equal(prevail(a, succumb(a, b)), a);                                 // 吸収律
      equal(prevail(add(a, 1), add(b, 1)), add(prevail(a, b), 1));         // 輪を回しても変わらない
      equal(prevail(multiply(2, a), multiply(2, b)), multiply(2, prevail(a, b))); // 2 倍しても変わらない
      equal(not(prevail(a, b)), succumb(not(a), not(b)));                  // 鏡映は勝と負を入れ替える
      if (a !== b) {                                                       // どの 2 つにも、共通して勝つ相手と負ける相手が 1 つずつ
        equal(states.filter(c => beats(a, c) && beats(b, c)).length, 1);
        equal(states.filter(c => beats(c, a) && beats(c, b)).length, 1);
      }
    }
  }
  equal(states.some(a => states.some(b => states.some(c => prevail(prevail(a, b), c) !== prevail(a, prevail(b, c))))), true); // 結合律は成り立たない
  for (const a of states) {                                                // 勝つ 3 つも負ける 3 つも三すくみ（1＋3＋3 の見方）
    for (const group of [states.filter(b => beats(a, b)), states.filter(b => beats(b, a))]) {
      for (const b of group) equal(group.filter(c => beats(b, c)).length, 1);
    }
  }
  deepEqual([1, 2, 4].map(d => relation(0, multiply(2, d))), [2, 4, 1]);   // 2 倍で勝ち方が入れ替わる
  // 別の案「1〜3 歩先に勝つ」では、共通して勝つ相手の数が組によってばらつく
  const near = (a, b) => [1, 2, 3].includes(relation(a, b));
  const common = new Set(states.flatMap(a => states.filter(b => b !== a).map(b => states.filter(c => near(a, c) && near(b, c)).length)));
  deepEqual([...common].sort(), [0, 1, 2]);
});

test('rejects anything other than the integers 0 to 6', () => {
  const unary = [mirror, negate, inverse, toBalanced];
  const binary = [min, max, nand, nor, xor, xnor, implies, impliesLukasiewicz, andLukasiewicz, orLukasiewicz,
    impliesGodel, impliesSugihara, add, subtract, multiply, divide, relation, prevail, succumb];
  equal(new Set([...unary, ...binary, fromBalanced, median]).size, new Set(Object.values(S).filter(f => typeof f === 'function')).size);
  for (const input of [undefined, null, true, -1, 7, 1.5, '1', NaN, Infinity, 1n, {}, [1]]) {
    for (const op of unary) throws(() => op(input), RangeError);
    for (const op of binary) {
      throws(() => op(1, input), RangeError);
      throws(() => op(input, 1), RangeError);
    }
    for (const args of [[input, 1, 1], [1, input, 1], [1, 1, input]]) throws(() => median(...args), RangeError);
  }
  deepEqual([not(6), add(-0, -0), min(-0, 0), multiply(-0, 3), xor(-0, -0), negate(-0), median(-0, -0, -0)], [0, 0, 0, 0, 0, 0, 0]);
  equal(Object.is(not(6), 0) && Object.is(min(-0, -0), 0), true);
});

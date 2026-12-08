// 兄弟パッケージ（サブモジュール radix/・trit/）との照合。
// サブモジュールを取っていなければ、その照合は省く（git submodule update --init）。
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import * as S from '../js/sept.js';

const states = [0, 1, 2, 3, 4, 5, 6];
// サブモジュールの読み込み。無ければ省いたと出す
async function sibling(t, path) {
  const url = new URL(`../${path}`, import.meta.url);
  if (existsSync(url)) return import(url);
  t.skip(`${path.split('/')[0]}/ が無い（git submodule update --init）`);
}

test('実行時のコードは、ほかのファイルを読み込まない', () => {
  assert.doesNotMatch(readFileSync(new URL('../js/sept.js', import.meta.url), 'utf8'), /\bimport\b|\brequire\(/);
});

test('balanced-radix: 平衡 7 進の桁は fromBalanced、小・大・反転は min・max・mirror', async t => {
  const R = await sibling(t, 'radix/js/balanced-radix.js');
  if (!R) return;
  const one = u => R.fromUnsigned(7, [u]);
  for (const u of states) {
    assert.deepEqual(one(u).digits, [S.toBalanced(u)]);                     // 符号なしの桁は同じ番号
    assert.deepEqual(R.toUnsigned(R.word(7, 1, S.toBalanced(u))), [u]);
    assert.deepEqual(R.digitwise(S.mirror, one(u)), R.not(one(u)));
    assert.deepEqual(R.not(one(u)), R.negate(one(u)));                      // 桁の反転は符号反転
    assert.deepEqual(R.digitwise(x => S.add(x, 1), one(u)), R.add(one(u), R.word(7, 1, 1)).word); // 1 を足す（桁上げは捨てる）
    for (const v of states) {
      assert.deepEqual(R.digitwise(S.min, one(u), one(v)), R.and(one(u), one(v)));
      assert.deepEqual(R.digitwise(S.max, one(u), one(v)), R.or(one(u), one(v)));
      // 桁の和の下の桁は、番号では subtract(add(u, v), 3)（引くのも 7 で割った余りの差）
      assert.deepEqual(R.toUnsigned(R.add(one(u), one(v)).word), [S.subtract(S.add(u, v), 3)]);
    }
  }
});

test('trit-logic: 0・3・6 だけを使うと false・null・true と同じ表', async t => {
  const T = await sibling(t, 'trit/js/trit.js');
  if (!T) return;
  const trits = [false, null, true], sub = [S.FALSE, S.MIDDLE, S.TRUE];
  const same = (ours, theirs, ...args) => assert.equal(ours(...args.map(i => sub[i])), sub[trits.indexOf(theirs(...args.map(i => trits[i])))]);
  const pairs = { and: 'and', or: 'or', nand: 'nand', nor: 'nor', xor: 'xor', xnor: 'xnor', implies: 'implies',
    impliesLukasiewicz: 'impliesLukasiewicz', andLukasiewicz: 'andLukasiewicz', orLukasiewicz: 'orLukasiewicz',
    impliesGodel: 'impliesGodel', impliesSugihara: 'impliesRM3' };
  for (const a of [0, 1, 2]) {
    same(S.not, T.not, a);
    for (const b of [0, 1, 2]) {
      for (const [ours, theirs] of Object.entries(pairs)) same(S[ours], T[theirs], a, b);
      for (const c of [0, 1, 2]) same(S.median, T.median, a, b, c);
    }
  }
});

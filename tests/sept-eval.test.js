import { deepEqual, equal, throws } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { SeptSyntaxError, evaluate, parse, valueTable } from '../skills/sept-logic/scripts/sept-eval.mjs';

const script = fileURLToPath(new URL('../skills/sept-logic/scripts/sept-eval.mjs', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const value = source => evaluate(parse(source));

test('evaluates values, functions and infix operators mod 7', () => {
  equal(value('5 + 4'), 2);
  equal(value('middle * true'), 4);
  equal(value('1 - 3'), 5);
  equal(value('1 + 2 * 3'), 0);
  equal(value('(1 + 2) * 3'), 2);
  equal(value('6 - 1 - 2'), 3);
  equal(value('not(TRUE)'), 0);
  equal(value('否定(2)'), 4);
  equal(value('論理和(1, 3) + 逆数(2)'), 0);
  equal(value('impliesLukasiewicz(3, 2)'), 5);
  equal(value('impliesSugihara(5, 4) + implies(5, 4)'), 5);
  equal(value('median(false, true, middle)'), 3);
  equal(value('divide(3, 2) - 商(1, 3)'), 0);
});

test('reads the names of the virtues and the ring operations', () => {
  equal(value('勝(謙遜, chastity)'), 0);
  equal(value('succumb(humility, patience)'), 0);
  equal(value('relation(DILIGENCE, humility)'), 1);
  equal(value('prevail(brotherly_love, 節食)'), 5);
  deepEqual(valueTable('prevail(a, 忍耐)').rows.map(row => row.result), [3, 1, 2, 3, 3, 3, 6]);
});

test('enumerates unassigned variables over 0 to 6', () => {
  const { variables, rows } = valueTable('a + b', { a: 3 });
  deepEqual(variables, ['b']);
  deepEqual(rows.map(row => row.result), [3, 4, 5, 6, 0, 1, 2]);
  equal(valueTable('xor(x, y)').rows.length, 49);
  deepEqual(valueTable('xor(a, 6) - not(a)').rows.map(row => row.result), [0, 0, 0, 0, 0, 0, 0]);
  deepEqual(valueTable('inverse(b)').rows.map(row => row.result), [null, 1, 4, 5, 2, 3, 6]);
  deepEqual(valueTable('1 - (x - c) * (x - c) * (x - c) * (x - c) * (x - c) * (x - c)', { c: 2 }).rows.map(row => row.result),
    [0, 0, 1, 0, 0, 0, 0]);
});

test('rejects malformed input', () => {
  for (const source of ['', 'a +', '(a', 'a b', 'a ^ b', '7', '12', 'foo(a)', 'add(a)', 'mirror(a, b)', 'constructor(a)',
    'toBalanced(a)', 'fromBalanced(1)', 'MIDDLE(a)']) {
    throws(() => valueTable(source), SeptSyntaxError, source);
  }
  throws(() => valueTable('a+b+c+d'), SeptSyntaxError);
  equal(valueTable('constructor').rows.length, 7);
});

test('CLI prints a result, a table, JSON and exit codes', () => {
  equal(run('5 + 4').stdout.trim(), '2');
  const table = run('a * b', 'b=middle').stdout.trim().split(/\r?\n/);
  deepEqual(table, ['| a | a * b |', '| --- | --- |', '| 0 | 0 |', '| 1 | 3 |', '| 2 | 6 |', '| 3 | 2 |', '| 4 | 5 |', '| 5 | 1 |', '| 6 | 4 |']);
  deepEqual(JSON.parse(run('not(a)', 'a=true', '--json').stdout).rows, [{ inputs: { a: 6 }, result: 0 }]);
  equal(run('divide(a, b)', 'a=1').stdout.trim().split(/\r?\n/)[2], '| 0 | — |');
  deepEqual(JSON.parse(run('inverse(a)', 'a=0', '--json').stdout).rows, [{ inputs: { a: 0 }, result: null }]);
  equal(run('a +').status, 2);
  equal(run('a', 'a=7').status, 2);
  equal(run('a', 'true=1').status, 2);
  equal(run('inverse(0)').status, 2);
  equal(run('--help').status, 0);
});

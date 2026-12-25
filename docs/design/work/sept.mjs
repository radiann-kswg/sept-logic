// README の図（17 枚）。node build.mjs sept で書き出す。
// 図に書く値・表・文は、実装（js/sept.js）と式評価スクリプトを実行して作り、言い切る文は assert で確かめる
import assert from 'node:assert/strict';
import { figures as fixedSumFigures } from './fixed-sum.mjs';
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as S from '../../../js/sept.js';
import { parse, evaluate, valueTable } from '../../../skills/sept-logic/scripts/sept-eval.mjs';
import * as R from '../../../cheatsheat/examples/radix.mjs';
import { MONO, SERIF, INK, SUB, PANEL, RULE, h2, serifH, note, col, row, card, page, arrow, link, label, svg } from './lib.mjs';

const V = [0, 1, 2, 3, 4, 5, 6];
const 徳 = ['謙遜', '寛大', '兄弟愛', '忍耐', '貞潔', '節食', '勤勉'];
const VIRTUE = ['HUMILITY', 'LIBERALITY', 'BROTHERLY_LOVE', 'PATIENCE', 'CHASTITY', 'ABSTINENCE', 'DILIGENCE'];
const CHAIN = { 0: ['FALSE', '偽'], 3: ['MIDDLE', '真ん中'], 6: ['TRUE', '真'] };
// 値の色は一列の位置（平衡 7 進の桁 −3〜3 と同じ並び）。小さい方が赤、真ん中が灰、大きい方が青
const C = [
  { dot: '#a52f25', bg: '#f1cbc6', fg: '#8f271e' },
  { dot: '#c4564b', bg: '#f6dad6', fg: '#a52f25' },
  { dot: '#c9776e', bg: '#fbece9', fg: '#a8463c' },
  { dot: '#7d858d', bg: '#e4e7ea', fg: '#555c63' },
  { dot: '#6f95c9', bg: '#edf2f9', fg: '#3b67a3' },
  { dot: '#4474b3', bg: '#dbe5f3', fg: '#2a5a99' },
  { dot: '#1e4f8f', bg: '#c7d7ec', fg: '#1e4f8f' },
];
// 勝ち方の 3 種類（勝つ側から見た歩数 → 三対神徳の名前）
const KIND = { 1: { name: '信仰', color: INK, width: 2.2 }, 2: { name: '希望', color: '#2f7d5a', width: 2 }, 4: { name: '愛', color: '#8a2470', width: 2, dash: true } };

const pascal = n => n.toLowerCase().replace(/(^|_)(\w)/g, (_, _u, c) => c.toUpperCase());
const run = source => evaluate(parse(source));
const dot = v => `<span aria-hidden="true" style="display: inline-block; flex: none; width: 12px; height: 12px; border-radius: 50%; background: ${C[v].dot}"></span>`;
const mono = (s, fs = 17, color = INK, weight = 400) => `<span style="font-family: ${MONO}; font-size: ${fs}px; color: ${color}; font-weight: ${weight}; white-space: nowrap">${s}</span>`;
const box = (inner, bg, h, extra = '') => `<div style="box-sizing: border-box; min-height: ${h}px; background: ${bg}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 6px 10px; ${extra}">${inner}</div>`;
const grid = (cols, inner, radius = 12) => `<div style="display: grid; grid-template-columns: ${cols}; gap: 2px; border-radius: ${radius}px; overflow: hidden">${inner}</div>`;
const chip = v => `<span style="display: inline-flex; align-items: center; gap: 6px">${dot(v)}${mono(v, 16, INK, 600)}</span>`;
const text = (s, fs = 16, color = INK) => `<span style="font-size: ${fs}px; line-height: ${fs + 8}px; color: ${color}">${s}</span>`;
const ngon = (n, cx, cy, R) => Array.from({ length: n }, (_, i) => { const t = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
const node = (v, [x, y], r = 24) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${C[v].dot}"></circle><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="0.36em" text-anchor="middle" style="font-family: ${MONO}; font-size: 21px; font-weight: 600; fill: #ffffff">${v}</text>`;

// ---- 1. 値と名前の早見表 ----
function namesFig() {
  V.forEach(v => { assert.equal(S[VIRTUE[v]], v); if (CHAIN[v]) assert.equal(S[CHAIN[v][0]], v); });
  const head = (a, b) => box(`<b style="font-size: 17px; white-space: nowrap">${a}</b>${text(b, 16, SUB)}`, PANEL, 60);
  const two = (name, ja, cs) => box(`<div style="display: flex; align-items: baseline; gap: 10px">${mono(name, 17, INK, 600)}${text(ja, 16, SUB)}</div>${mono(cs, 16, SUB)}`, '#ffffff', 60);
  const none = box(text('—', 16, SUB), '#ffffff', 60);
  const words = v => {
    const ws = [`${v}`, CHAIN[v] ? CHAIN[v][0].toLowerCase() : '', VIRTUE[v].toLowerCase(), 徳[v]];
    ws.filter(Boolean).forEach(w => assert.equal(run(w), v));
    return box(`<div style="display: grid; grid-template-columns: 16px 62px 146px 58px; column-gap: 10px; align-items: baseline">${ws.slice(0, 3).map(w => mono(w, 17, INK, 600)).join('')}<b style="font-size: 17px">${ws[3]}</b></div>`, '#ffffff', 60);
  };
  const table = grid('96px 230px 310px 1fr',
    head('値', '整数') + head('一列の名前', 'JavaScript ／ C#') + head('七つの美徳の名前', 'JavaScript ／ C#') + head('式評価で書ける語', '大文字でも小文字でも')
    + V.map(v => box(`<span style="display: inline-flex; align-items: center; gap: 10px">${dot(v)}${mono(v, 22, INK, 600)}</span>`, C[v].bg, 60)
      + (CHAIN[v] ? two(CHAIN[v][0], CHAIN[v][1], `SeptTruth.${pascal(CHAIN[v][0])}`) : none) + two(VIRTUE[v], 徳[v], `Sept.${pascal(VIRTUE[v])}`) + words(v)).join(''));

  const r = S.and(S.TRUE, S.MIDDLE);
  assert.equal(run('and(true, middle)'), r);
  assert.equal(run('論理積(6, 3)'), r);
  const way = (lang, expr, res) => box(text(lang, 16, SUB), PANEL, 48) + box(mono(expr, 16, INK, 600), '#ffffff', 48, 'align-items: flex-start; padding-left: 16px') + box(mono(res, 16, C[r].fg, 600), C[r].bg, 48);
  const ways = card(col(14, serifH('同じ演算の 3 つの書き方'),
    grid('108px 1fr 140px', way('JavaScript', 'and(TRUE, MIDDLE)', r) + way('C#', 'SeptTruth.True<br>.And(SeptTruth.Middle)', `Sept.${pascal(VIRTUE[r])}`) + way('式評価', 'and(true, middle)　論理積(6, 3)', `${r}`), 8),
    text(`C# のメソッド名は、JavaScript の関数名の先頭を大文字にしたもの（${mono('impliesGodel', 16)} → ${mono('ImpliesGodel', 16)}）。C# の ${mono('Sept', 16)} は、値の名前に七つの美徳を借りた enum。`)), 600);

  const pair = (ja, en) => `<span style="white-space: nowrap; margin-right: 14px"><b style="font-size: 17px">${ja}</b> ${mono(en, 16, SUB)}</span>`;
  const NAMES = [['否定', 'not'], ['論理積', 'and'], ['論理和', 'or'], ['含意', 'implies'], ['中央値', 'median'], ['小', 'min'], ['大', 'max'], ['鏡映', 'mirror'], ['和', 'add'], ['差', 'subtract'], ['積', 'multiply'], ['商', 'divide'], ['反数', 'negate'], ['逆数', 'inverse'], ['関係', 'relation'], ['勝', 'prevail'], ['負', 'succumb']];
  assert.equal(run('勝(謙遜, 貞潔)'), S.prevail(S.HUMILITY, S.CHASTITY));
  assert.equal(run('4 + 5 * 2'), S.add(4, S.multiply(5, 2)));
  const symbols = card(col(12, serifH('式評価だけの記号と日本語名'),
    `<div style="line-height: 30px">${[['a + b', 'add'], ['a − b', 'subtract'], ['a * b', 'multiply']].map(([a, b]) => `<span style="white-space: nowrap; margin-right: 14px">${mono(a, 17, INK, 600)} ${mono(b, 16, SUB)}</span>`).join(' ')}</div>`,
    `<div style="line-height: 30px">${NAMES.map(([a, b]) => pair(a, b)).join('')}</div>`,
    text('記号は * が + − より強い。かっこでまとめられる', 16, SUB)), 380);

  return page({
    title: '値と名前の早見表',
    sub: 'どの名前も同じ 0〜6 の整数で、混ぜて書ける。一列の名前と七つの美徳の名前は別名（解釈の一例）',
    body: table + `<div style="display: flex; gap: 20px; align-items: stretch">${ways}${symbols}</div>`,
    foot: `値は整数そのもので、独自の型は足していない（C# は ${mono('enum Sept', 16, SUB)}）。0〜6 以外の値は、JavaScript では RangeError、C# では ArgumentOutOfRangeException になる。式評価では、値の語を変数の名前に使えない。`,
  });
}

// ---- 2. 七つの美徳の輪 ----
function ringFig() {
  const P = ngon(7, 232, 226, 156), OUT = ngon(7, 232, 226, 192);
  const tag = v => { const [x, y] = OUT[v], anchor = x < 222 ? 'end' : x > 242 ? 'start' : 'middle'; return label(徳[v], x, y + (anchor === 'middle' ? -4 : y > 226 ? 12 : 5), { anchor, fs: 16, color: INK, weight: 600 }); };
  const wins = a => V.filter(b => b !== a && S.prevail(a, b) === a);
  // 矢印は勝つ方から負ける方へ。全部を薄く描き、0（謙遜）から出る 3 本だけを濃くする
  let faint = '', strong = '';
  for (const d of [4, 2, 1]) for (const a of V) {
    const b = S.add(a, d);
    assert.equal(S.relation(a, b), d); assert.equal(S.prevail(a, b), a); assert.equal(S.succumb(a, b), b); assert.equal(S.prevail(b, a), a);
    const line = link(P[a], P[b], 28, KIND[d]);
    if (a === 0) strong += line; else faint += line;
  }
  const g = `<g opacity="0.3">${faint}</g>${strong}${V.map(v => node(v, P[v]) + tag(v)).join('')}`;
  const sample = (k, s) => `<div style="display: flex; align-items: center; gap: 10px">${svg(46, 14, '', arrow(2, 7, 44, 7, k))}<b style="font-size: 16px; color: ${k.color}">${k.name}</b>${text(s)}</div>`;
  const ring = col(4, svg(464, 440, '0〜6 を輪に並べた図。どの値からも、1 歩先・2 歩先・4 歩先へ矢印が出ている。0 から出る 3 本だけを濃く描いてある', g),
    `<div style="padding-left: 70px">${col(4, sample(KIND[1], '1 歩先に勝つ'), sample(KIND[2], '2 歩先に勝つ'), sample(KIND[4], '4 歩先に勝つ'), text('濃い矢印は 0（謙遜）から出る 3 本', 16, SUB))}</div>`);

  // 言い切る文の確かめ
  for (const a of V) {
    assert.equal(wins(a).length, 3);
    assert.equal(S.prevail(a, a), a);
    for (const b of V) if (a < b) {
      assert.equal(V.filter(c => wins(a).includes(c) && wins(b).includes(c)).length, 1);
      assert.equal(V.filter(c => wins(c).includes(a) && wins(c).includes(b)).length, 1);
    }
  }
  [[1, 2], [2, 4], [4, 1]].forEach(([d, e]) => assert.equal(S.multiply(2, d), e)); // 2 倍で 信仰→希望→愛→信仰

  const cell = (inner, bg, h = 38) => box(inner, bg, h, 'padding: 0');
  const table = grid('repeat(8, 56px)', cell(text('a＼b', 16, SUB), PANEL) + V.map(b => cell(chip(b), PANEL)).join('')
    + V.map(a => cell(chip(a), PANEL) + V.map(b => { const r = S.prevail(a, b); return cell(mono(r, 16, C[r].fg, 600), C[r].bg); }).join('')).join(''), 10);
  const who = d => (d === 0 ? text('同じ値', 16, SUB) : mono(S.prevail(0, d) === 0 ? 'a' : 'b', 17, INK, 600));
  const how = d => { if (d === 0) return text('—', 16, SUB); const k = KIND[S.prevail(0, d) === 0 ? d : 7 - d]; return `<b style="font-size: 16px; color: ${k.color}">${k.name}</b>`; };
  const strip = grid('100px repeat(7, 56px)', [['歩数', d => mono(d, 17, INK, 600)], ['勝つ方', who], ['勝ち方', how]].map(([name, f]) => cell(text(name, 16, SUB), PANEL, 36) + V.map(d => cell(f(d), '#ffffff', 36)).join('')).join(''), 10);
  const right = col(20, col(8, text(`${mono('prevail(a, b)', 16, SUB)}　行が a、列が b`, 16, SUB), table),
    col(8, text(`歩数 ${mono('relation(a, b)', 16, SUB)} と、勝つ方・勝ち方`, 16, SUB), `<div style="border: 1px solid #d5d8dc; border-radius: 11px">${strip}</div>`));

  return page({
    title: '七つの美徳の輪　歩数・勝・負',
    sub: '値を 1 を足す向きに輪に並べる。1 歩先・2 歩先・4 歩先に勝ち、3 歩先・5 歩先・6 歩先に負ける',
    body: row(30, ring, right),
    foot: `どの値も 3 つに勝ち、3 つに負ける。どの 2 つの値にも、共通して勝つ相手と負ける相手がちょうど 1 つずつある（7 頂点の Paley トーナメント）。${mono('succumb(a, b)', 16, SUB)} は負けた方を返す。2 倍すると 信仰 → 希望 → 愛 → 信仰 と入れ替わる。美徳と三対神徳の名前は読み方の一例で、勝ち負けと勝ち方の割り当ては設計上の約束（ゲームの相性）。`,
  });
}

// ---- 表の部品（図 3〜10）----
const num = n => (n < 0 ? `−${-n}` : `${n}`);
const MARK = `box-shadow: inset 0 0 0 2px ${INK}`, INSET = `box-shadow: inset 0 0 0 1px ${RULE}`;
const safe = f => (...a) => { try { return f(...a); } catch { return null; } };
const cell = (inner, bg, h = 40, extra = '') => box(inner, bg, h, `padding: 0; ${extra}`);
// 結果の値のマス。値が決まらないときは白地の「—」（3 の灰色と区別する）
const vcell = (v, h = 40, mark = false) => (v == null ? cell(mono('—', 17, SUB), '#ffffff', h, INSET) : cell(mono(v, 16, C[v].fg, 600), C[v].bg, h, mark ? MARK : ''));
const plain = (s, h = 40) => cell(mono(s, 16, INK, 600), '#ffffff', h, INSET);
const hchip = v => `<span style="display: inline-flex; align-items: center; gap: 5px">${dot(v)}${mono(v, 17, INK, 600)}</span>`;
// 2 入力の表。行が a、列が b。set で一部の値だけの表にできる
const table2 = (f, { size = 36, mark = () => false, show = vcell, set = V, head = hchip } = {}) => grid(`repeat(${set.length + 1}, ${size}px)`,
  cell(`<span style="white-space: nowrap; letter-spacing: -1px">${text('a∖b', 16, SUB)}</span>`, PANEL, size) + set.map(b => cell(head(b), PANEL, size)).join('')
  + set.map(a => cell(head(a), PANEL, size) + set.map(b => show(safe(f)(a, b), size, mark(a, b))).join('')).join(''), 10);
// 1 入力の表。rows は [名前, 関数, 結果が 0〜6 の値でないなら true]
const table1 = (rows, head = 116) => grid(`${head}px repeat(7, 62px)`,
  cell(mono('x', 16, SUB), PANEL) + V.map(v => cell(chip(v), PANEL)).join('')
  + rows.map(([name, f, raw]) => cell(mono(name, 16, INK, 600), PANEL) + V.map(x => { const r = safe(f)(x); return raw && r != null ? plain(num(r)) : vcell(r); }).join('')).join(''), 10);
// 相性の表のマス（1・0・−1）
const TONE = { 1: { bg: '#e1e9f4', fg: '#1e4f8f' }, 0: { bg: '#e4e7ea', fg: '#555c63' }, [-1]: { bg: '#f8e4e1', fg: '#a52f25' } };
const tcell = (r, h = 40) => cell(mono(num(r), 16, TONE[r].fg, 600), TONE[r].bg, h);
const toneKey = (r, s) => `<div style="display: flex; align-items: center; gap: 12px"><span style="flex: none; width: 40px; border-radius: 6px; background: ${TONE[r].bg}; text-align: center; line-height: 26px">${mono(num(r), 17, TONE[r].fg, 600)}</span>${text(s)}</div>`;
const block = (name, sub, body, strong, more = '') => col(12, h2(name, sub), body, `<div style="font-size: 16px; line-height: 24px"><b>${strong}</b>${more ? `<br>${more}` : ''}</div>`);
const cols3 = (...xs) => `<div style="display: grid; grid-template-columns: repeat(3, 302px); column-gap: 47px; row-gap: 40px; align-items: start">${xs.join('')}</div>`;
const stretch = (...xs) => `<div style="display: flex; gap: 40px; align-items: stretch">${xs.join('')}</div>`;
const mini = (v, [x, y], r = 13) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${C[v].dot}"></circle><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="0.36em" text-anchor="middle" style="font-family: ${MONO}; font-size: 16px; font-weight: 600; fill: #ffffff">${v}</text>`;
const wins = a => V.filter(b => b !== a && S.prevail(a, b) === a), loses = a => V.filter(b => b !== a && S.prevail(a, b) === b);
const T3 = [0, 3, 6], T4 = [0, 2, 4, 6];

// ---- 3. 一列の論理 ----
function chainFig() {
  assert.deepEqual(V.filter(x => S.not(x) === x), [3]);
  for (const a of V) {
    assert.equal(S.nand(0, a), 6);
    assert.equal(S.nor(6, a), 0);
    for (const b of V) {
      assert.equal(S.nand(a, b), S.not(S.and(a, b)));
      assert.equal(S.nor(a, b), S.not(S.or(a, b)));
      assert.equal(S.median(a, b, 0), S.and(a, b));
      assert.equal(S.median(a, b, 6), S.or(a, b));
      if ([a, b].every(x => x === 0 || x === 6)) assert.equal(S.xor(a, b), a === b ? 0 : 6);
      if ([a, b].every(x => x > 0 && x < 6)) assert.notEqual(S.xor(a, b), 0);
      if ([a, b].every(x => T3.includes(x))) for (const f of [S.and, S.or, S.nand, S.nor, S.xor]) assert.ok(T3.includes(f(a, b)));
    }
  }
  assert.equal(S.xor(3, 3), 3);
  const notT = `<div style="width: 302px">${grid('1fr 1fr', cell(mono('x', 16, SUB), PANEL, 36) + cell(mono('not(x)', 16, SUB), PANEL, 36) + V.map(x => cell(chip(x), PANEL, 36) + vcell(S.not(x), 36, x === 3)).join(''), 10)}</div>`;
  return page({
    title: '一列の論理　NOT・AND・OR・NAND・NOR・XOR',
    sub: '0 < 1 < 2 < 3 < 4 < 5 < 6 と一列に並べた上の論理演算。行が a、列が b。色と数は結果の値',
    body: cols3(
      block('not(x)', '否定', notT, `3 を軸に折り返す。${mono('mirror', 16, INK, 600)} の別名。`, '真ん中の 3 だけは動かない（太枠）。'),
      block('and(a, b)', '論理積', table2(S.and), '小さい方を取る。', `${mono('min', 16)} の別名。`),
      block('or(a, b)', '論理和', table2(S.or), '大きい方を取る。', `${mono('max', 16)} の別名。`),
      block('nand(a, b)', '否定論理積', table2(S.nand), 'and の結果を折り返す。', '0 が 1 つでもあれば 6。'),
      block('nor(a, b)', '否定論理和', table2(S.nor), 'or の結果を折り返す。', '6 が 1 つでもあれば 0。'),
      block('xor(a, b)', '排他的論理和', table2(S.xor, { mark: (a, b) => a === 3 && b === 3 }), '0 と 6 だけなら、二値の XOR と同じ。', '1〜5 どうしでは 0 にならない（太枠は 3）。')),
    foot: `両端（0・6）だけを見ると二値論理の表と同じになり、0・3・6 だけを見ると三値論理の表と同じになる。${mono('median(a, b, c)', 16, SUB)} は 3 つの値の真ん中で、${mono('median(a, b, 0)', 16, SUB)} は ${mono('and(a, b)', 16, SUB)}、${mono('median(a, b, 6)', 16, SUB)} は ${mono('or(a, b)', 16, SUB)} と同じ。`,
  });
}

// ---- 4. 含意と、ほかの体系の演算 ----
const IMPLIES = [S.implies, S.impliesLukasiewicz, S.impliesGodel, S.impliesSugihara];
function systemsFig() {
  assert.deepEqual(IMPLIES.map(f => f(3, 2)), [3, 5, 2, 2]);
  assert.equal(S.implies(3, 3), 3);
  for (const a of V) for (const b of V) {
    assert.equal(S.impliesLukasiewicz(a, b) === 6, a <= b);
    assert.equal(S.impliesGodel(a, b) === 6, a <= b);
    assert.equal(S.impliesSugihara(a, b) >= 3, a <= b);
  }
  const at32 = { mark: (a, b) => a === 3 && b === 2 };
  return page({
    title: '含意と、ほかの体系の演算',
    sub: '含意は 4 種類あり、関数の名前で選ぶ。行が a（前件）、列が b（後件）。太枠は a = 3、b = 2 のマス',
    body: cols3(
      block('implies(a, b)', 'Kleene の形', table2(S.implies, at32), mono('or(not(a), b)', 16, INK, 600), 'a = b = 3 なら 3 で、6 にならない。'),
      block('impliesLukasiewicz(a, b)', 'Ł₇', table2(S.impliesLukasiewicz, at32), mono('min(6, 6 − a + b)', 16, INK, 600), 'a ≤ b なら 6。a が b を超えた分だけ下がる。'),
      block('impliesGodel(a, b)', 'G₇', table2(S.impliesGodel, at32), 'a ≤ b なら 6、そうでなければ b。', '後件の値がそのまま出る。'),
      block('impliesSugihara(a, b)', 'RM₇', table2(S.impliesSugihara, at32), 'a ≤ b のときだけ 3 以上になる。', `a ≤ b なら ${mono('or(not(a), b)', 16)}、そうでなければ ${mono('and(not(a), b)', 16)}。`),
      block('andLukasiewicz(a, b)', 'Ł₇', table2(S.andLukasiewicz), mono('max(0, a + b − 6)', 16, INK, 600), '足して 6 を超えた分だけが残る。'),
      block('orLukasiewicz(a, b)', 'Ł₇', table2(S.orLukasiewicz), mono('min(6, a + b)', 16, INK, 600), '6 で止まる足し算。')),
    foot: `太枠のマス（a = 3、b = 2）は、${mono('implies', 16, SUB)} が 3、${mono('impliesLukasiewicz', 16, SUB)} が 5、${mono('impliesGodel', 16, SUB)} と ${mono('impliesSugihara', 16, SUB)} が 2。Łukasiewicz の演算は、値を <span style="white-space: nowrap">0・⅙・⅓・½・⅔・⅚・1</span> と読んだときの計算にあたる。`,
  });
}

// ---- 5. 先行する論理との対応 ----
function priorFig() {
  // 三値論理の表（行が前件 false・null・true、列が後件）。0・3・6 で書いたもの
  const K3 = { and: [[0, 0, 0], [0, 3, 3], [0, 3, 6]], or: [[0, 3, 6], [3, 3, 6], [6, 6, 6]], implies: [[6, 6, 6], [3, 3, 6], [0, 3, 6]] };
  const L3 = [[6, 6, 6], [3, 6, 6], [0, 3, 6]], G3 = [[6, 6, 6], [0, 6, 6], [0, 3, 6]], RM3 = [[6, 6, 6], [0, 3, 6], [0, 0, 6]];
  const sub3 = f => T3.map(a => T3.map(b => f(a, b)));
  assert.deepEqual(sub3(S.and), K3.and); assert.deepEqual(sub3(S.or), K3.or); assert.deepEqual(sub3(S.implies), K3.implies);
  assert.deepEqual(sub3(S.impliesLukasiewicz), L3); assert.deepEqual(sub3(S.impliesGodel), G3); assert.deepEqual(sub3(S.impliesSugihara), RM3);
  // 4 つの含意で値が分かれるマス
  const split = (a, b) => new Set(IMPLIES.map(f => f(a, b))).size > 1;
  assert.deepEqual(T3.flatMap(a => T3.filter(b => split(a, b)).map(b => [a, b])), [[3, 0], [3, 3], [6, 3]]);
  // 0・2・4・6 は四値の Łukasiewicz 鎖（値を半分にして 0〜3 と読む）
  for (const a of T4) for (const b of T4) {
    assert.equal(S.impliesLukasiewicz(a, b) / 2, Math.min(3, 3 - a / 2 + b / 2));
    for (const f of [S.and, S.or, S.andLukasiewicz, S.orLukasiewicz]) assert.ok(T4.includes(f(a, b)));
  }
  // 0 と 6 を含み、not と impliesLukasiewicz で閉じる集まり
  const closed = Array.from({ length: 32 }, (_, m) => [0, ...[1, 2, 3, 4, 5].filter(i => m >> (i - 1) & 1), 6])
    .filter(T => T.every(a => T.includes(S.not(a)) && T.every(b => T.includes(S.impliesLukasiewicz(a, b))))).sort((p, q) => p.length - q.length);
  assert.deepEqual(closed, [[0, 6], T3, T4, V]);

  const in3 = { mark: (a, b) => T3.includes(a) && T3.includes(b) }, in4 = { mark: (a, b) => T4.includes(a) && T4.includes(b) };
  const small = (name, sys, f, set, mark) => col(8, `<div style="line-height: 23px; white-space: nowrap">${mono(name, 16, INK, 600)}<br>${text(sys, 16, SUB)}</div>`, table2(f, { set, mark }));
  const extracts = `<div style="display: flex; justify-content: space-between">${[
    small('and', 'K₃', S.and, T3), small('or', 'K₃', S.or, T3), small('implies', 'K₃', S.implies, T3, split),
    small('impliesLukasiewicz', 'Ł₃', S.impliesLukasiewicz, T3, split), small('impliesGodel', 'G₃', S.impliesGodel, T3, split), small('impliesSugihara', 'RM₃', S.impliesSugihara, T3, split)].join('')}</div>`;
  const LABEL = [['二値論理', '0 と 6'], ['三値論理', 'trit-logic と同じ表'], ['四値の Łukasiewicz 鎖', '値を 0・⅓・⅔・1 と読む'], ['七値', '全体']];
  const sets = grid('repeat(7, 44px) 1fr', closed.map((T, i) => V.map(v => (T.includes(v) ? cell(hchip(v), C[v].bg, 44) : cell('', '#ffffff', 44, INSET))).join('')
    + cell(`<div style="display: flex; align-items: baseline; gap: 12px"><b style="font-size: 16px; white-space: nowrap">${LABEL[i][0]}</b>${text(LABEL[i][1], 16, SUB)}</div>`, PANEL, 44, 'align-items: flex-start; padding-left: 16px')).join(''), 10);
  return page({
    title: '先行する論理との対応　三値論理が中に入っている',
    sub: '0・3・6 だけを使うと、trit-logic の false・null・true と同じ表になる。0・2・4・6 だけでも閉じている',
    body: col(12, h2('0・3・6 だけを使う', '太枠は、a も b も 0・3・6 のマス。結果も 0・3・6 になる'),
        cols3(
          block('and(a, b)', 'K₃', table2(S.and, in3), 'Kleene の三値論理の and と同じ。', '3（null）と 6（true）の and は 3。'),
          block('impliesLukasiewicz(a, b)', 'Ł₃', table2(S.impliesLukasiewicz, in3), 'Łukasiewicz の三値論理の含意と同じ。', '3 → 3 は 6（true）。'),
          block('impliesSugihara(a, b)', 'RM₃', table2(S.impliesSugihara, in3), `trit-logic の ${mono('impliesRM3', 16)} と同じ。`, '6 → 3 は 0（false）。')))
      + col(12, h2('取り出した三値の表', '0 は false、3 は null、6 は true。太枠は、4 つの含意で値が分かれるマス'), extracts,
        note(`含意の 4 つは、3 → 0、3 → 3、6 → 3 の 3 マスだけが違う。${mono('not', 16)}・${mono('nand', 16)}・${mono('nor', 16)}・${mono('xor', 16)}・${mono('xnor', 16)}・${mono('median', 16)} と Łukasiewicz の ${mono('and', 16)}・${mono('or', 16)} も、0・3・6 の中で閉じている。`))
      + row(47,
        block('impliesLukasiewicz(a, b)', 'Ł₄', table2(S.impliesLukasiewicz, in4), '太枠の 16 マスは 0・2・4・6 だけ。', '値を半分にすると、四値の Łukasiewicz 鎖。'),
        col(12, h2('閉じている集まり', '0 と 6 を含み、not と impliesLukasiewicz で閉じるもの'), sets,
          note('この 4 つですべて。値の間の段の数は 1・2・3・6 で、全体の段の数 6 の約数にあたる。0 と 6 だけを使うと二値論理になる。'))),
    foot: 'B. Spector（2016）や S. Greco・R. Słowiński（2023）の七値論理、ジャイナ教の七句表示を七値論理として読む試みは、7 つの値が一列に並ばず、値ごとに決まった役割を持つ。0〜6 への割り当てが 1 つに決まらないので、入れていない。',
  });
}

// ---- 6. 体の演算 ----
function fieldFig() {
  for (const a of V) {
    assert.equal(S.add(a, S.negate(a)), 0);
    if (a) { assert.equal(S.multiply(a, S.inverse(a)), 1); assert.equal(V.filter(b => S.multiply(a, b) === 1).length, 1); }
    for (const b of V) {
      assert.equal(S.add(S.subtract(a, b), b), a);
      assert.equal(S.multiply(a, b) === 0, a === 0 || b === 0);
      assert.equal(safe(S.divide)(a, b) != null, b !== 0);
      if (b) assert.equal(S.multiply(S.divide(a, b), b), a);
    }
  }
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(S.inverse), [1, 4, 5, 2, 3, 6]);
  assert.equal(safe(S.inverse)(0), null);
  assert.deepEqual([S.not(2), S.negate(2)], [4, 5]);
  assert.deepEqual(V.filter(x => S.negate(x) === x), [0]);
  return page({
    title: '体の演算　7 で割った余りの四則',
    sub: '7 は素数なので、0 でないどの値でも割れる。行が a、列が b。色と数は結果の値。「—」は値が決まらないマス',
    body: cols3(
      block('add(a, b)', '和', table2(S.add), '足して、7 で割った余り。', '1 を足すと、輪を 1 歩進む。'),
      block('subtract(a, b)', '差', table2(S.subtract), '引いて、7 で割った余り。', `${mono('add', 16)} の逆。同じ値どうしは 0。`),
      block('multiply(a, b)', '積', table2(S.multiply, { mark: (a, b) => S.multiply(a, b) === 1 }), '太枠は、積が 1 になるマス。', '0 以外のどの行にも、1 が 1 つずつある。'))
      + row(47,
        block('divide(a, b)', '商', table2(S.divide), '0 で割るとき以外は、いつでも割れる。', `${mono('multiply(a, inverse(b))', 16)} と同じ。`),
        col(12, h2('1 つの値を取る演算'), table1([['negate(x)', S.negate], ['inverse(x)', S.inverse], ['not(x)', S.not]]),
          note(`${mono('negate', 16)} は足して 0 になる値、${mono('inverse', 16)} は掛けて 1 になる値。<br><b>逆数の組は 1 と 1、2 と 4、3 と 5、6 と 6。</b>0 に逆数は無い。<br>一列の ${mono('not', 16)}（下の段）は別の演算で、${mono('not(2)', 16)} は 4、${mono('negate(2)', 16)} は 5。${mono('negate', 16)} で動かないのは 0、${mono('not', 16)} で動かないのは 3。`, 564))),
    foot: `和の単位元は 0、積の単位元は 1 で、一列の真ん中 3 は体では特別な値ではない。六値では 2・3・4 に逆数が無い。JavaScript の ${mono('+ − *', 16, SUB)} は 7 で割った余りにならないので、${mono('add', 16, SUB)}・${mono('subtract', 16, SUB)}・${mono('multiply', 16, SUB)} を使う。`,
  });
}

// ---- 7. 平衡 7 進の桁との対応 ----
function balancedFig() {
  const flip = x => 0 - S.toBalanced(x);
  for (const x of V) {
    assert.equal(S.toBalanced(x), x - 3);
    assert.equal(S.fromBalanced(S.toBalanced(x)), x);
    assert.equal(S.fromBalanced(flip(x)), S.not(x));   // 否定は桁の符号の反転
  }
  // 桁どうしの和の下の桁（番号）と、桁上げ
  const low = (a, b) => S.subtract(S.add(a, b), 3);
  const carry = (a, b) => (S.toBalanced(a) + S.toBalanced(b) - S.toBalanced(low(a, b))) / 7;
  for (const a of V) for (const b of V) assert.ok([-1, 0, 1].includes(carry(a, b)));
  assert.equal(low(6, 6), 2); assert.equal(carry(6, 6), 1);
  const side = (a, b) => cell(`<div style="display: flex; flex-direction: column; gap: 2px; align-items: flex-start"><b style="font-size: 16px">${a}</b>${text(b, 16, SUB)}</div>`, PANEL, 52, 'align-items: flex-start; padding-left: 16px');
  const line = grid('210px repeat(7, 104px)',
    side('桁', '平衡 7 進の 1 桁') + V.map(x => cell(mono(num(S.toBalanced(x)), 17, INK, 600), PANEL, 52, x === 3 ? MARK : '')).join('')
    + side('値', '小さい順に数えた番号') + V.map(x => cell(`<span style="display: inline-flex; align-items: center; gap: 8px">${dot(x)}${mono(x, 18, C[x].fg, 600)}</span>`, C[x].bg, 52)).join(''));
  const digit = v => mono(num(v - 3), 16, INK, 600);
  const lowT = table2(low, { head: digit, mark: (a, b) => carry(a, b) !== 0, show: (r, h, mark) => cell(mono(num(r - 3), 17, C[r].fg, 600), C[r].bg, h, mark ? MARK : '') });
  return page({
    title: '平衡 7 進の桁との対応',
    sub: 'balanced-radix の平衡 7 進の桁 −3〜3 を、小さい順に 0〜6 と数えた番号が sept-logic の値',
    body: col(12, h2('桁と値', '太枠は桁の 0。値では 3（MIDDLE）'), line,
        note(`値の大小が桁の大小になる（${mono('min', 16)}・${mono('max', 16)} は桁の小・大）。${mono('toBalanced(x)', 16)} は x − 3、${mono('fromBalanced(d)', 16)} は d + 3。`))
      + row(47,
        col(12, h2('符号の反転', '桁の符号を反転すると、番号は not になる'),
          table1([['toBalanced(x)', S.toBalanced, true], ['反転した桁', flip, true], ['fromBalanced(…)', x => S.fromBalanced(flip(x))], ['not(x)', S.not]], 166),
          note(`桁 ${mono('toBalanced(x)', 16)} の符号を反転して番号に戻すと、${mono('not(x)', 16)} と同じ値になる。<b>否定は、桁の符号の反転。</b>桁の 0（値 3）は動かない。`, 578)),
        block('桁どうしの和の下の桁', '見出しもマスも桁', lowT, mono('subtract(add(a, b), 3)', 16, INK, 600), '番号での計算。太枠は、桁上げが起きるマス。')),
    foot: `桁 3 + 3 = 6 は、平衡 7 進で（1, −1）と書く。下の桁 −1 の番号は 2 で、${mono('subtract(add(6, 6), 3)', 16, SUB)} も 2。桁の 0 は値 3 で、体の 0（和の単位元、値 0）とは別のもの。桁上げと複数桁の計算は balanced-radix の仕事で、実行時に balanced-radix は読み込まない。`,
  });
}

// ---- 8. 7 つの値だからこそ ----
function onlyFig() {
  const serifCard = (title, inner, w = 480) => card(col(16, serifH(title), inner), w);
  // 割り算ができる
  const times = grid('80px repeat(7, 36px) 80px', cell(mono('x', 16, SUB), PANEL) + V.map(v => cell(hchip(v), PANEL)).join('') + cell(text('逆数', 16, SUB), PANEL)
    + [1, 2, 3, 4, 5, 6].map(k => { assert.equal(V.filter(x => S.multiply(k, x) === 1).length, 1); return cell(mono(`${k} × x`, 16, INK, 600), PANEL) + V.map(x => vcell(S.multiply(k, x), 40, S.multiply(k, x) === 1)).join('') + vcell(S.inverse(k)); }).join(''), 10);
  const divide = serifCard('割り算ができる', times + note('太枠は積が 1 になるマス。0 でないどの値の行にも 1 があるので、どの値にも逆数がある。7 が素数だから成り立つ。六値では 2・3・4 に逆数が無い。'));

  // 真ん中の値がある
  const X = v => 40 + 60 * v;
  let g = `<path d="M 220 8 L 220 138" fill="none" stroke="${SUB}" stroke-width="1.5" stroke-dasharray="6 6"></path>`;
  for (const a of [0, 1, 2]) { const b = S.not(a), h = 34 + 30 * (2 - a); assert.equal(b, 6 - a); g += `<path d="M ${X(a)} 88 C ${X(a)} ${88 - h}, ${X(b)} ${88 - h}, ${X(b)} 88" fill="none" stroke="${INK}" stroke-width="1.5"></path>`; }
  assert.equal(S.not(3), 3);
  g += V.map(v => node(v, [X(v), 112], 20)).join('');
  const middle = serifCard('真ん中の値があり、否定で動かない', svg(440, 140, '0〜6 を一列に並べ、0 と 6、1 と 5、2 と 4 を弧で結んだ図。折り返しの軸は 3 の上にある', g)
    + note(`${mono('not', 16)} は 3 を軸に折り返す。値が奇数個なので、軸の上に 3 がある。両端と真ん中の 0・3・6 だけを使うと、三値論理と同じ表になる。`));

  // 何歩ずつ巡っても、すべてを通る
  const orbit = d => { const seen = [0]; for (let x = S.add(0, d); x !== 0; x = S.add(x, d)) seen.push(x); return seen; };
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(d => orbit(d).length), [7, 7, 7, 7, 7, 7]);
  const H = ngon(7, 70, 72, 54);
  const hept = (d, aria) => svg(140, 140, aria, V.map(a => link(H[a], H[S.add(a, d)], 16, { width: 1.5 })).join('') + V.map(v => mini(v, H[v])).join(''));
  const cap = (a, b) => `<div style="text-align: center; line-height: 24px"><b style="font-size: 16px">${a}</b><br>${text(b, 16, SUB)}</div>`;
  const steps = serifCard('何歩ずつ巡っても、7 つすべてを通る', `<div style="display: flex; justify-content: space-between">${[1, 2, 3].map(d =>
    col(6, hept(d, `${d} 歩ずつ進むと、${orbit(d).join('、')} の順に 7 つすべてを巡る`), cap(`${d} 歩ずつ`, mono(orbit(d).join(' '), 16, SUB)))).join('')}</div>`
    + note('下の数は通る順。4 歩・5 歩・6 歩ずつでも、7 つすべてを通る。六値では、2 歩ずつだと 3 つ、3 歩ずつだと 2 つしか通らない。'));

  // 総当たり
  const all = V.flatMap(a => V.filter(b => b > a).map(b => [a, b]));
  assert.equal(all.length, 21);
  for (const a of V) assert.deepEqual([wins(a).length, loses(a).length], [3, 3]);
  const both = (a, b, f) => V.filter(c => f(a).includes(c) && f(b).includes(c));
  for (const [a, b] of all) assert.deepEqual([both(a, b, wins).length, both(a, b, loses).length], [1, 1]);
  // 五値の総当たり（全員 2 勝 2 敗）では、共通して勝つ相手の数をそろえられない
  const P5 = [0, 1, 2, 3, 4].flatMap(a => [0, 1, 2, 3, 4].filter(b => b > a).map(b => [a, b]));
  let even5 = 0;
  for (let m = 0; m < 1 << P5.length; m++) {
    const beats = (a, b) => { const i = P5.findIndex(p => p[0] === Math.min(a, b) && p[1] === Math.max(a, b)); return (m >> i & 1) === (a < b ? 1 : 0); };
    const w = a => [0, 1, 2, 3, 4].filter(b => b !== a && beats(a, b));
    if ([0, 1, 2, 3, 4].every(a => w(a).length === 2) && new Set(P5.map(([a, b]) => w(a).filter(c => w(b).includes(c)).length)).size === 1) even5++;
  }
  assert.equal(even5, 0);
  const big = s => `<span style="font-family: ${SERIF}; font-size: 34px; line-height: 40px; font-weight: 600">${s}</span>`;
  const [c1] = both(0, 1, wins), [c2] = both(0, 1, loses);
  const tournament = serifCard('引き分け無しで、全員が 3 勝 3 敗になる', col(10,
    `<div style="display: flex; align-items: baseline; gap: 8px; white-space: nowrap">${big(all.length)}${text('組 ÷ 7 ＝', 17)}${big(all.length / 7)}${text('勝', 17)}<span style="margin-left: 10px">${text('半端が出ない', 16, SUB)}</span></div>`,
    `<div style="display: flex; align-items: center; gap: 8px; white-space: nowrap; font-size: 16px">${chip(0)}と${chip(1)}は、どちらも${chip(c1)}に勝ち、どちらも${chip(c2)}に負ける</div>`,
    note(`違う 2 つの値の組は 21 組。${mono('prevail', 16)} では、どの 2 つの値にも、共通して勝つ相手と負ける相手がちょうど 1 つずつある。五値の総当たり（2 勝 2 敗）では、この形は作れない。`)));

  // 等しいかどうかを式で書ける
  const pow6 = x => [1, 2, 3, 4, 5].reduce(p => S.multiply(p, x), x);
  const same = (a, b) => S.subtract(1, pow6(S.subtract(a, b)));
  for (const a of V) { assert.equal(pow6(a), a ? 1 : 0); for (const b of V) assert.equal(same(a, b), a === b ? 1 : 0); }
  const strip = grid('80px repeat(7, 44px)', cell(mono('x', 16, SUB), PANEL) + V.map(v => cell(hchip(v), PANEL)).join('') + cell(mono('x⁶', 16, INK, 600), PANEL) + V.map(x => vcell(pow6(x))).join(''), 10);
  const equal = serifCard('等しいかどうかを式で書ける', strip
    + note(`x を 6 回掛けた ${mono('x⁶', 16)} は、x が 0 なら 0、ほかは 1 になる。だから ${mono('1 − (a − b)⁶', 16)} は、a と b が同じなら 1、違えば 0。${mono('subtract', 16)} と ${mono('multiply', 16)} だけで書ける。`));
  const stack = (...cards) => `<div style="display: flex; flex-direction: column; gap: 40px">${cards.slice(0, -1).join('')}<div style="flex: 1; display: flex">${cards.at(-1)}</div></div>`;

  // 脚注の文
  const powers3 = [3]; while (powers3.at(-1) !== 1) powers3.push(S.multiply(powers3.at(-1), 3));
  assert.deepEqual(powers3, [3, 2, 6, 4, 5, 1]);
  assert.deepEqual([...new Set([1, 2, 3, 4, 5, 6].map(x => S.multiply(x, x)))].sort(), [1, 2, 4]);
  return page({
    title: '7 つの値だからこそ成り立つこと',
    sub: '値の数が 7（奇数で、素数）だから起きること。どれも実装を総当たりで確かめている',
    body: stretch(stack(divide, steps), stack(middle, tournament, equal)),
    foot: `3 を掛け続けると、0 以外の 6 つをすべて巡る（3 → 2 → 6 → 4 → 5 → 1）。${mono('prevail', 16, SUB)} で勝つ歩数 1・2・4 は、体の 0 でない平方数（${mono('multiply(x, x)', 16, SUB)} になる値）。0・2・4・6 だけを使うと、四値の Łukasiewicz 鎖にもなる（先行する論理との対応の図）。`,
  });
}

// ---- 9. 3 つの勝ち方と、共通の相手 ----
function paleyFig() {
  const P = ngon(7, 135, 128, 100);
  const NEXT = { 1: 2, 2: 4, 4: 1 };
  for (const d of [1, 2, 4]) for (const a of V) {
    const b = S.add(a, d);
    assert.equal(S.prevail(a, b), a);
    assert.equal(S.relation(S.multiply(2, a), S.multiply(2, b)), NEXT[d]);                         // 2 倍すると、次の勝ち方の矢印になる
    assert.equal(S.prevail(S.multiply(2, a), S.multiply(2, b)), S.multiply(2, S.prevail(a, b)));
  }
  const hept = d => col(8, svg(270, 250, `${KIND[d].name}。どの値からも ${d} 歩先へ矢印が出ている`, V.map(a => link(P[a], P[S.add(a, d)], 24, KIND[d])).join('') + V.map(v => node(v, P[v], 20)).join('')),
    `<div style="text-align: center; font-size: 16px; line-height: 24px"><b style="color: ${KIND[d].color}">${KIND[d].name}</b>　${d} 歩先に勝つ</div>`);
  const twice = `<div style="flex: none; width: 95px; padding-top: 104px">${col(4, `<div style="text-align: center">${text('2 倍', 16, SUB)}</div>`, svg(95, 14, '', arrow(14, 7, 81, 7, { color: SUB, width: 1.5 })))}</div>`;
  const kinds = `<div style="display: flex">${hept(1)}${twice}${hept(2)}${twice}${hept(4)}</div>`;

  const both = (f, a, b) => V.filter(c => f(a).includes(c) && f(b).includes(c));
  for (const a of V) for (const b of V) {
    if (a !== b) assert.deepEqual([both(wins, a, b).length, both(loses, a, b).length], [1, 1]);
    assert.equal(S.not(S.prevail(a, b)), S.succumb(S.not(a), S.not(b)));
    assert.equal(S.prevail(S.add(a, 1), S.add(b, 1)), S.add(S.prevail(a, b), 1));
    assert.equal(S.prevail(a, b), S.prevail(b, a));
    assert.equal(S.prevail(a, S.succumb(a, b)), a);
  }
  const common = f => table2((a, b) => (a === b ? null : both(f, a, b)[0]));
  const L = S.prevail(S.prevail(0, 1), 3), R = S.prevail(0, S.prevail(1, 3));
  assert.notEqual(L, R);
  const item = (title, body) => `<div style="font-size: 16px; line-height: 24px"><b>${title}</b><br>${body}</div>`;
  return page({
    title: '輪の演算　3 つの勝ち方と、共通の相手',
    sub: '矢印は勝つ方から負ける方へ向かう。勝ち方の名前（信仰・希望・愛）は読み方の一例で、勝ち負けは設計上の約束',
    body: col(14, kinds, note(`2 倍（${mono('multiply(2, x)', 16)}）すると、信仰の矢印は希望の矢印に、希望は愛に、愛は信仰に重なる。<br>勝つ方は変わらず、勝ち方だけが入れ替わるので、<b>3 つの勝ち方は対等。</b>`))
      + cols3(
        block('共通して勝つ相手', 'a も b も勝つ値', common(wins), 'どの 2 つの値にも、ちょうど 1 つある。', '同じ値どうしのマスは「—」。'),
        block('共通して負ける相手', 'a も b も負ける値', common(loses), 'こちらも、ちょうど 1 つある。', '7 頂点の Paley トーナメントの性質。'),
        col(14, h2('そのほかの性質'),
          item('否定は、勝と負を入れ替える。', `${mono('not(prevail(a, b))', 16)} は ${mono('succumb(not(a), not(b))', 16)} と同じ。`),
          item('輪を回しても、勝敗は同じ。', `${mono('prevail(add(a, 1), add(b, 1))', 16)} は ${mono('add(prevail(a, b), 1)', 16)} と同じ。`),
          item('結合律は成り立たない。', `${mono('prevail(prevail(0, 1), 3)', 16)} は ${L}、<br>${mono('prevail(0, prevail(1, 3))', 16)} は ${R}。`))),
    foot: `勝・負は、交換律・冪等律・吸収律（${mono('prevail(a, succumb(a, b))', 16, SUB)} は a）を満たす。いちばん強い値が無いので、3 つ以上の値に続けて使うと、順番で結果が変わる。正七角形には正反対の頂点が無く、sext-logic の ${mono('opposite', 16, SUB)} にあたる関数は無い。`,
  });
}

// ---- 10. 値の読み方（七曜、ほかのすくみの案、名前の候補）----
function readingsFig() {
  const 曜 = ['日', '月', '火', '水', '木', '金', '土'];
  for (const x of V) for (let n = 0; n <= 400; n++) assert.equal(S.add(x, n % 7), (x + n) % 7);
  assert.equal(S.add(6, 1), 0); assert.equal(S.subtract(3, 1), 2); assert.equal(S.add(1, 100 % 7), 3); assert.equal(100 % 7, 2);
  const named = x => cell(`<span style="display: inline-flex; align-items: center; gap: 6px">${dot(x)}${mono(x, 17, INK, 600)}${text(`${曜[x]}曜`, 16)}</span>`, C[x].bg, 44);
  const side = (a, b) => cell(`<div style="display: flex; flex-direction: column; align-items: flex-start"><b style="font-size: 16px; white-space: nowrap">${a}</b>${b ? mono(b, 16, SUB) : ''}</div>`, PANEL, 44, 'align-items: flex-start; padding-left: 16px');
  const week = grid('170px repeat(7, 116px)', [['今日', 'x', x => x], ['翌日', 'add(x, 1)', x => S.add(x, 1)], ['前日', 'subtract(x, 1)', x => S.subtract(x, 1)], ['100 日後', 'add(x, 100 % 7)', x => S.add(x, 100 % 7)]]
    .map(([a, b, f]) => side(a, b) + V.map(x => named(f(x))).join('')).join(''));

  // docs/OPERATIONS.md「ほかのすくみの案」と同じ式
  const near = (a, b) => [0, 1, 1, 1, -1, -1, -1][S.relation(a, b)];
  const outer = v => (v < 3 ? v : v - 1);   // 3 を除いた 6 つを、光の六色の輪の番号 0〜5 に
  const oneSix = (a, b) => (a === 3 || b === 3 ? 0 : [0, 1, 1, 0, -1, -1][(outer(b) - outer(a) + 6) % 6]);
  const tally = (f, a) => [1, -1, 0].map(r => V.filter(b => b !== a && f(a, b) === r).length);
  for (const a of V) { assert.deepEqual(tally(near, a), [3, 3, 0]); assert.deepEqual(tally(oneSix, a), a === 3 ? [0, 0, 6] : [2, 2, 2]); }
  const nearWins = a => V.filter(b => near(a, b) === 1);
  assert.deepEqual([...new Set(V.flatMap(a => V.filter(b => b > a).map(b => nearWins(a).filter(c => nearWins(b).includes(c)).length)))].sort(), [0, 1, 2]);
  const tones = f => table2(f, { show: (r, h) => tcell(r, h) });

  // 1＋3＋3: どの値から見ても、勝つ 3 つは三すくみ、負ける 3 つも三すくみ
  const cycle = T => { const [x] = T, y = T.find(t => t !== x && S.prevail(x, t) === x), z = T.find(t => t !== x && t !== y); assert.equal(S.prevail(y, z), y); assert.equal(S.prevail(z, x), z); return [x, y, z]; };
  for (const a of V) { cycle(wins(a)); cycle(loses(a)); }
  const tri = (T, cx) => { const Q = ngon(3, cx, 97, 28), c = cycle(T); return `<circle cx="${cx}" cy="95" r="46" fill="${PANEL}" stroke="${RULE}" stroke-width="1.5"></circle>${c.map((_, i) => link(Q[i], Q[(i + 1) % 3], 14, { width: 1.5 })).join('')}${c.map((v, i) => mini(v, Q[i], 12)).join('')}`; };
  const view = svg(302, 176, '0 から見た図。0 は 1・2・4 に勝ち、3・5・6 に負ける。1・2・4 どうしも、3・5・6 どうしも三すくみになっている',
    tri(wins(0), 56) + tri(loses(0), 246) + arrow(131, 95, 107, 95, { width: 2 }) + arrow(195, 95, 171, 95, { width: 2 }) + node(0, [151, 95], 18)
    + label('0 が勝つ 3 つ', 56, 164) + label('0 が負ける 3 つ', 300, 164, { anchor: 'end' }));

  const NAMES = [['四枢要徳と三対神徳', '賢慮 正義 勇気 節制 信仰 希望 愛', '『カトリック教会のカテキズム』1805・1813'], ['七要素', '地 水 火 風 楽 苦 霊魂', '『沙門果経』が伝えるパクダ・カッチャーヤナの説'],
    ['スペクトルの七色', '赤 橙 黄 緑 青 藍 紫', 'ニュートン『光学』（1704 年）の区分'], ['七金属', '金 銀 鉄 水銀 鉛 錫 銅', 'チョーサー『錬金術師の徒弟の話』の列挙順'], ['七宝', '金 銀 瑠璃 玻璃 硨磲 赤珠 瑪瑙', '『阿弥陀経』'],
    ['七音', '宮 商 角 変徴 徴 羽 変宮', '『声律通考』。1 歩が音階の隣'], ['六方＋中', '東 南 上 中 下 北 西', 'not で東西・南北・上下が入れ替わる並べ方']];
  const names = grid('150px repeat(7, 62px) 1fr', cell(text('読み方', 16, SUB), PANEL) + V.map(v => cell(hchip(v), PANEL)).join('') + cell(text('並びの由来', 16, SUB), PANEL)
    + NAMES.map(([n, xs, from]) => cell(text(n, 16), PANEL) + xs.split(' ').map(x => cell(text(x, 17), '#ffffff', 40, INSET)).join('')
      + cell(text(from, 16, SUB), '#ffffff', 40, `align-items: flex-start; padding-left: 14px; ${INSET}`)).join(''), 10);

  return page({
    title: '値の読み方（解釈の一例）',
    sub: 'パッケージが定めているのは、0〜6 の値と演算の結果だけ。ここにある読み方は、どれも関数にしていない',
    body: col(12, h2('七曜として使う', '日送りは add。それぞれの列は、いちばん上の x から見た日'), week,
        note('n 日後は、n を 7 で割った余りだけ進む。100 を 7 で割った余りは 2 なので、100 日後は 2 歩先。土曜（6）の翌日は日曜（0）で、月が変わっても同じ順で巡る。'))
      + col(14, cols3(
          block('1〜3 歩先に勝つ', '近い 3 つに勝つ', tones(near), '全員 3 勝 3 敗で、引き分けが無い。', '共通して勝つ相手は、組によって 0〜2 つ。'),
          block('1＋6', '中央の白と、光の六色', tones(oneSix), '3 は、どの値とも互角。', `外周の 6 つは、六値の ${mono('advantage', 16)} と同じ。`),
          block('1＋3＋3', 'prevail の見方', view, '勝つ 3 つも、負ける 3 つも三すくみ。', 'どの値から見ても同じ形になる。')),
        `<div style="display: flex; align-items: center; gap: 28px">${toneKey(1, 'a が有利')}${toneKey(0, '互角')}${toneKey(-1, 'b が有利')}${text('左の 2 つの表は、行が a、列が b。prevail とは別の決め方', 16, SUB)}</div>`)
      + col(12, h2('名前の候補', '名前の並びを借りているだけで、演算は割り当てていない'), names),
    foot: '名前の候補の由来と、すくみの表の式は docs/OPERATIONS.md「値の読み方（解釈の一例）」にある。7 つの手を 3 勝 3 敗にした先例に、Lovelace の <span style="white-space: nowrap">RPS-7</span>（2003 年）がある。勝ち方の名前に使った信仰・希望・愛は、名前の候補の 1 行目と同じ三対神徳。',
  });
}

// ---- 11. 7 進の応用例（cheatsheat/） ----
// 固定除算の二度掛け。色の役割は 6 リポジトリの除算の図で共通: 商＝紺、余りの材料 L＝淡い琥珀、余り＝濃い琥珀、使わない桁＝白
const DV = {
  q: { bg: '#1f4e8c', fg: '#ffffff', bd: '#1f4e8c', ink: '#1f4e8c' },
  l: { bg: '#fbe6c8', fg: '#7a4210', bd: '#e8bf86', ink: '#8a4b14' },
  r: { bg: '#e0973a', fg: '#2b1700', bd: '#c27a1f', ink: '#8a4b14' },
  x: { bg: '#ffffff', fg: '#9aa0a6', bd: RULE, ink: SUB },
};
const dvCell = (d, role) => `<span style="display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 30px; box-sizing: border-box; border-radius: 5px; border: 1px solid ${DV[role].bd}; background: ${DV[role].bg}; color: ${DV[role].fg}; font-family: ${MONO}; font-size: 16px; font-weight: 700">${d}</span>`;
const dvGroup = (s, role) => `<span style="display: inline-flex; gap: 3px">${[...s].map(d => dvCell(d, role)).join('')}</span>`;
// 二度掛けの 2 行。各行は [見出し, 左の桁, 右の桁, 左の役, 右の役, 結果]。縦線の位置を揃える
const twoStep = rows => `<div style="display: grid; grid-template-columns: auto auto 2px auto auto; justify-content: start; align-items: center; gap: 8px 6px">${rows.map(([lab, l, r, lr, rr, res]) => `<span style="font-family: ${MONO}; font-size: 16px; color: ${SUB}; white-space: nowrap">${lab}</span><span style="justify-self: end">${dvGroup(l, lr)}</span><span style="width: 2px; height: 34px; background: ${INK}"></span>${dvGroup(r, rr)}<span style="margin-left: 8px; font-size: 16px; font-weight: 700; color: ${DV[lr].ink}; white-space: nowrap">${res}</span>`).join('')}</div>`;
function appliedFig() {
  const b = Number(R.b), seven = n => BigInt(n).toString(b);
  const digitsOf = (n, w) => [...seven(n).padStart(w, '0')].map(Number);
  // 桁のマス。色は値の色（一列の位置）と同じ
  const dg = (v, w = 30) => `<span style="display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; width: ${w}px; height: 34px; border-radius: 6px; background: ${C[v].bg}; font-family: ${MONO}; font-size: 17px; font-weight: 600; color: ${C[v].fg}">${v}</span>`;
  const word = (vs, gap = 3) => `<span style="display: inline-flex; gap: ${gap}px; vertical-align: middle">${vs.map(v => dg(Number(v))).join('')}</span>`;
  const op = s => `<span style="font-family: ${MONO}; font-size: 16px; color: ${SUB}; padding: 0 4px">${s}</span>`;
  const line = (...xs) => `<div style="display: flex; align-items: center; flex-wrap: wrap; gap: 6px">${xs.join('')}</div>`;
  const EVIDENCE = { 案: '設計・シミュレーションの先例', 式: '一般の定義・式の適用', 報告: '著者の実験報告', 推定: '実装から導いた上限' };
  const pill = k => `<span style="flex: none; border: 1px solid ${INK}; border-radius: 999px; padding: 1px 10px; font-size: 16px; line-height: 24px; font-weight: 700">${k}</span>`;
  const badge = k => `<span style="display: inline-flex; align-items: center; gap: 8px; white-space: nowrap">${pill(k)}${text(EVIDENCE[k], 16, SUB)}</span>`;
  const evid = (k, checked) => `<div style="display: flex; align-items: center; gap: 10px">${pill(k)}${text(checked, 16, SUB)}</div>`;
  const fcard = (no, name, sub, body, strong, k, checked) => card(col(12,
    `<div style="display: flex; align-items: baseline; gap: 10px">${mono(no, 17, SUB, 600)}${serifH(name, 17)}</div>`,
    text(sub, 16, SUB), body, `<div style="font-size: 16px; line-height: 24px">${strong}</div>`,
    `<div style="margin-top: auto; padding-top: 12px; border-top: 1px solid ${RULE}">${evid(k, checked)}</div>`).replace('flex-direction: column; gap: 12px', 'flex-direction: column; gap: 12px; height: 100%'));

  // 1. 上位桁で割る（主例）
  assert.deepEqual([R.b, R.y, R.x, R.k, R.W, R.N], [7n, 5n, 10n, 2, 4, 48n]);
  const B = R.b ** BigInt(R.k), e = R.x * R.y - B;
  assert.ok(R.N * e < B);
  let flips = 0;
  for (let n = 0n; n <= R.N; n++) {
    const h = R.high(n);
    assert.deepEqual([h.q, h.r, R.direct(n)], [n / R.y, n % R.y, n % R.y]);
    if (n && h.q !== R.high(n - 1n).q) flips++;
  }
  assert.equal(flips, 9);
  const ex = R.high(R.N);
  assert.deepEqual([ex.top, ex.low, ex.q, ex.r], ['12', '54', 9n, 3n]);
  const rem = (BigInt(parseInt(ex.low, b)) * R.y) / B;
  assert.equal(rem, ex.r);
  const tag = (s, color = SUB) => `<span style="font-size: 16px; line-height: 22px; color: ${color}; white-space: nowrap">${s}</span>`;
  const stack = (inner, cap, color) => `<div style="display: flex; flex-direction: column; align-items: center; gap: 6px">${inner}${tag(cap, color)}</div>`;
  const bigLine = `<div style="display: flex; align-items: flex-start; gap: 10px">`
    + stack(word(digitsOf(R.N, 2)), `n = 48`) + `<div style="padding-top: 6px">${op('×')}</div>`
    + stack(word(digitsOf(R.x, 2)), `x = 10`) + `<div style="padding-top: 6px">${op('=')}</div>`
    + `<div style="display: flex; flex-direction: column; align-items: center; gap: 6px"><div style="display: flex; align-items: center; gap: 0">`
    + `<span style="display: inline-flex; gap: 3px; padding: 4px; border-radius: 9px; box-shadow: inset 0 0 0 2px ${INK}">${[...ex.top].map(v => dg(+v)).join('')}</span>`
    + `<span style="width: 2px; height: 46px; margin: 0 8px; background: ${INK}"></span>`
    + `<span style="display: inline-flex; gap: 3px; padding: 4px">${[...ex.low].map(v => dg(+v)).join('')}</span></div>`
    + `<div style="display: flex; gap: 40px">${tag(`上位 2 桁 → 商 ${ex.q}`, INK)}${tag(`下位 2 桁 → 余り ${ex.r}`, INK)}</div></div></div>`;
  const steps = grid('236px 1fr', [
    ['B = 7² = 49', '落とす 2 桁ぶんの重み'],
    [`x = ⌈49 ÷ 5⌉ = ${R.x}`, '7 進では 13。これを掛けるだけで割り算になる'],
    [`e = 5x − 49 = ${e}`, `最大入力 48 でも 48 × ${e} = ${R.N * e} < 49。補正なしで全 49 入力の商が合う`],
    [`余り = ⌊下位 × 5 ÷ 49⌋`, `下位 2 桁 54（十進 ${parseInt(ex.low, b)}）× 5 ÷ 49 → ${rem}。同じ条件で全入力が合う`],
  ].map(([a, c]) => cell(mono(a, 16, INK, 600), PANEL, 40, 'align-items: flex-start; padding-left: 14px') + cell(text(c, 16), '#ffffff', 40, `align-items: flex-start; padding-left: 14px; ${INSET}`)).join(''), 10);
  const h6 = R.high(6n), L6 = BigInt(parseInt(h6.low, b));
  assert.deepEqual([h6.top, h6.low, h6.q, L6], ['01', '14', 1n, 11n]); assert.equal((L6 * R.y).toString(b).padStart(4, '0'), '0106'); assert.equal(L6 * R.y / B, 1n); assert.equal(R.direct(6n), 1n);
  const two = `<div style="display: flex; align-items: center; gap: 24px">${text('二度掛けの例 n = 6', 16, INK)}${twoStep([['一度目 n × 13₇ =', '01', '14', 'q', 'l', '商 1'], ['二度目 L × 5 =', '01', '06', 'r', 'x', '余り 1']])}${text('右の L だけに 5 を掛け、<br>二度目の上位 2 桁を読む', 16, SUB)}</div>`;
  const main = card(col(18, row(40, bigLine, `<div style="padding-top: 2px">${note('7 進 2 桁の n を 5 で割る。積を丸めずに 4 桁取り、縦線で切って読む。マスの中は 7 進の桁、ほかの数は十進。', 380)}</div>`),
    steps, two, evid('案', '全 49 入力と、cheatsheat/README.md の境界の表 20 行を照合')));
  const head1 = `<div style="display: flex; align-items: baseline; gap: 10px">${mono('1', 17, SUB, 600)}${serifH('整数乗除算　5 で割る商を、積の上位 2 桁から読む', 17)}</div>`;

  // 2. 多重集合
  const A = [6n, 0n, 1n], Cw = [1n, 1n, 1n];
  const bg = R.bag(6n, 1n);
  assert.deepEqual(bg, { common: 1n, left: 5n, complement: 0n });
  assert.equal(R.total(A), 7n);
  const kv = (k, v) => `<span style="display: inline-flex; align-items: center; gap: 8px">${text(k, 16, SUB)}${dg(Number(v))}</span>`;
  const c2 = fcard('2', '多重集合', '1 桁 = 1 要素の個数（0〜6 個）', col(10, line(text('個数', 16, SUB), dg(6), op('と'), dg(1)), line(kv('共通', bg.common), kv('差', bg.left), kv('補', bg.complement))),
    '共通は小さい方、差は引き算、補は 6 から引く。', '式', '49 対をコピーの列挙と照合');

  // 3. ワード内並列（ガード付き比較）
  const flags = R.compare(A, Cw);
  const bitsOf = v => Number(v).toString(2).padStart(Number(R.bits), '0');
  const lanes = [0, 1, 2].map(i => Number((flags >> (BigInt(2 - i) * (R.bits + 1n))) & 1n));
  assert.deepEqual(lanes, [1, 0, 1]);
  const bitrow = (label2, vs, guard) => `<div style="display: flex; align-items: center; gap: 8px">${`<span style="width: 34px">${text(label2, 16, SUB)}</span>`}${vs.map(v => `<span style="font-family: ${MONO}; font-size: 17px; letter-spacing: 1px; padding: 2px 6px; border-radius: 4px; background: ${PANEL}"><b>${guard}</b>${bitsOf(v)}</span>`).join('')}</div>`;
  const c3 = fcard('3', 'ワード内並列', '1 桁 = 3 ビット＋見張り 1 ビット', col(6, bitrow('X', A, '1'), bitrow('Y', Cw, '0'),
    `<div style="display: flex; align-items: center; gap: 8px"><span style="width: 34px">${text('X≥Y', 16, SUB)}</span>${lanes.map(f => `<span style="width: 59px; text-align: center; font-size: 16px; font-weight: 700; color: ${f ? C[6].fg : C[0].fg}">${f ? '真' : '偽'}</span>`).join('')}</div>`),
    '見張りを立てて引き算 1 回。残った見張りが答え。', '報告', '3 レーン全 117649 対を照合');

  // 4. 反射 Gray と Morton
  const seq = [5, 6, 7, 8].map(n => R.gray(digitsOf(n, 3).map(BigInt)));
  seq.forEach((w, i) => { if (i) assert.equal(w.filter((d, j) => d !== seq[i - 1][j]).length, 1); });
  const all = Array.from({ length: 343 }, (_, n) => R.gray(digitsOf(n, 3).map(BigInt)));
  all.forEach((w, i) => { if (i) { const d = w.map((v, j) => v - all[i - 1][j]).filter(Boolean); assert.equal(d.length, 1); assert.ok(d[0] === 1n || d[0] === -1n); } });
  const c4 = fcard('4', '反射 Gray 符号', '数えるたびに 1 桁だけ ±1', col(8, ...[5, 6, 7, 8].map((n, i) => line(`<span style="width: 34px">${mono(seven(n).padStart(3, '0'), 16, SUB)}</span>`, op('→'), word(seq[i])))),
    '上の桁の和が奇数なら、次の桁を 6 − a に折り返す。', '式', '3 桁全 343 語を再帰生成と照合');
  const X = [0n, 1n], Y = [1n, 0n], mc = R.morton(X, Y);
  assert.deepEqual(mc, [1n, 0n, 0n, 1n]);
  assert.deepEqual(R.split(mc), [X, Y]);
  const lbl = ['y', 'x', 'y', 'x'];
  const c5 = fcard('4', 'Morton 順', 'x と y の桁を交互に並べる', col(10, line(text('x =', 16, SUB), word(X), text('y =', 16, SUB), word(Y)),
    `<div style="display: flex; gap: 3px">${mc.map((v, i) => `<span style="display: inline-flex; flex-direction: column; align-items: center; gap: 2px">${dg(Number(v))}${mono(lbl[i], 16, SUB)}</span>`).join('')}</div>`),
    '各段で 7×7 の区画を x + 7y の順に選ぶ。' + (() => { const rs = R.mortonRanges(6n, 6n, 7n, 7n).map(([p, q]) => [Number(p), Number(q)]); const all = rs.at(-1)[1] - rs[0][0] + 1; if (rs.length !== 4 || rs.some(([p, q]) => p !== q) || all !== 345) throw new Error('範囲検索の数が変わった'); return `範囲検索では、x・y が 6〜7 の 4 点の番号 ${rs.map(r => r[0]).join('・')} の間に、範囲外の ${all - 4} 個が入る（mortonRanges は 4 区間を返す）。`; })(), '式', '2 桁座標 2401 点で往復');

  // 5. 記号列とトライ
  const ix = R.index(A);
  assert.equal(ix.rank(1n, 3), 1);
  assert.equal(ix.select(1n, 0), 2);
  const count = R.trie([[0n, 1n], [0n, 2n], [1n, 0n]]);
  assert.equal(count([0n]), 2);
  const c6 = fcard('5', '記号列・トライ', '1 桁 = 7 種類の記号のどれか', col(8, line(text('列', 16, SUB), word(A)), line(mono('rank(1, 3) = 1', 16), `<span style="width: 10px"></span>`, mono('select(1, 0) = 2', 16)),
    line(text('語', 16, SUB), word([0, 1]), word([0, 2]), word([1, 0])), line(text('先頭が', 16, SUB), dg(0), text('の語は', 16, SUB), mono('2', 17, INK, 700), text('個', 16, SUB))),
    '記号ごとの出現位置と、最大 7 分岐の木で数える。', '推定', '空列と 3 桁全列の 344 列を照合');

  // 6. 先読み加算
  const sum = R.prefix([6n, 6n, 6n], [0n, 0n, 0n], 1n);
  assert.deepEqual(sum, [1n, 0n, 0n, 0n]);
  const c7 = fcard('6', '先読み加算', '局所和 7 以上で生成 G、6 で伝播 P', col(8, line(word([6, 6, 6]), op('+'), word([0, 0, 0]), op('+ 1')),
    line(text('局所和', 16, SUB), ...[6, 6, 6].map(() => `<span style="width: 30px; text-align: center; font-family: ${MONO}; font-size: 17px; font-weight: 700">P</span>`)),
    line(op('='), word(sum))),
    '(G, P) を区間ごとにまとめ、区間を倍にしていく。', '式', '3 桁全対とキャリーの 235298 件を照合');

  return page({
    title: '7 進の応用例　桁を並べて使う 6 系統',
    sub: '本体の演算（7 で割った余りの四則）とは別に、0〜6 を 7 進の桁として並べて使う。cheatsheat/ のデモの値をそのまま描いた',
    body: col(12, head1, main) + `<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; align-items: stretch">${[c2, c3, c4, c5, c6, c7].join('')}</div>`
      + `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px 28px">${text('根拠の強さ', 16, SUB)}${Object.keys(EVIDENCE).map(badge).join('')}</div>`,
    foot: '根拠の強さは、2〜7 進の比較表（bit-logic-cheatsheat の docs/radix.md）の 7 進の行。どれも二値 CPU 上の JavaScript のデモで、7 値の信号で動く回路や処理速度は確かめていない。同じ定数除算や先読み加算を 7 値で採用した製品も、一次資料では見つかっていない。',
  });
}

// ---- 12. 上位桁で割れる範囲（cheatsheat/README.md の「範囲を変えるとき」「十分条件の限界」） ----
function boundsFig() {
  const y = Number(R.y);
  // 下位 k 桁を落とす（scale = 7^k）。商と、下位桁だけから求めた余り
  const q = (n, x, scale) => Math.floor(n * x / scale);
  const r = (n, x, scale, d) => Math.floor(((n * x) % scale) * d / scale);
  const cases = [
    { key: '①', name: '主例', set: 'B = 7² = 49、x = 10、n = 0〜48', from: 0, to: 48, x: 10, scale: 49, d: y, what: 'q',
      say: `e = 5 × 10 − 49 = 1、Ne = 48 < 49。49 入力すべてで商が合う` },
    { key: '②', name: '入力の範囲を広げる', set: '同じ B = 49、x = 10 のまま n を 49 以上へ', from: 35, to: 62, x: 10, scale: 49, d: y, what: 'q',
      say: '' },
    { key: '③', name: '落とす桁を 1 桁にする', set: 'B = 7、x = ⌈7 ÷ 5⌉ = 2、n = 0〜27', from: 0, to: 27, x: 2, scale: 7, d: y, what: 'q',
      say: '' },
    { key: '④', name: '十分条件を外しても商は合う', set: '除数 13、B = 7³ = 343、x = 27、n = 0〜48（Ne = 384 > 343）', from: 0, to: 48, x: 27, scale: 343, d: 13, what: 'r',
      say: '' },
  ];
  // 実装（cheatsheat/examples/radix.mjs）と主例が同じであることを確かめる
  for (let n = 0; n <= 48; n++) {
    const h = R.high(BigInt(n));
    assert.deepEqual([Number(h.q), Number(R.direct(BigInt(n)))], [q(n, 10, 49), r(n, 10, 49, y)]);
  }
  const bad = c => { const out = []; for (let n = c.from; n <= c.to; n++) { const right = c.what === 'q' ? Math.floor(n / c.d) : n % c.d; const got = c.what === 'q' ? q(n, c.x, c.scale) : r(n, c.x, c.scale, c.d); if (got !== right) out.push({ n, got, right }); } return out; };
  const A = bad(cases[0]), B = bad(cases[1]), Cc = bad(cases[2]), D = bad(cases[3]);
  assert.equal(A.length, 0);
  assert.deepEqual(B[0], { n: 49, got: 10, right: 9 });
  assert.deepEqual(Cc[0], { n: 4, got: 1, right: 0 });
  // D: 商はすべて合い、余りだけが破れる
  for (let n = 0; n <= 48; n++) assert.equal(q(n, 27, 343), Math.floor(n / 13));
  assert.equal(48 * (27 * 13 - 343), 384);
  assert.ok(D.length > 0 && D.some(v => v.n === 43 && v.got === 5 && v.right === 4));
  cases[1].say = `n = 49 で初めて破れる（${B[0].got}、正解 ${B[0].right}）。範囲 ${cases[1].from}〜${cases[1].to} で ${B.length} 個`;
  cases[2].say = `n = 4 で早くも破れる（${Cc[0].got}、正解 ${Cc[0].right}）。範囲 0〜${cases[2].to} で ${Cc.length} 個`;
  cases[3].say = `商は 49 入力すべてで合う。下位桁から直接求めた余りは ${D.length} 個で破れる（n = 43 で 5、正解 4）。商から引き戻せば合う`;

  // 16px の数字が収まる幅のマスにし、28 マスを超える範囲は 2 段に折る
  const CELL = 32, GAP = 2;
  const strip = (c, wrong) => {
    const bads = new Map(wrong.map(v => [v.n, v]));
    const ns = [];
    for (let n = c.from; n <= c.to; n++) ns.push(n);
    const per = ns.length > 27 ? Math.ceil(ns.length / 2) : ns.length;
    const rows = [];
    for (let i = 0; i < ns.length; i += per) {
      const part = ns.slice(i, i + per);
      const cells = part.map(n => {
        const v = bads.get(n);
        const right = c.what === 'q' ? Math.floor(n / c.d) : n % c.d;
        // 合っているマスは商（または余り）ごとに濃淡を交互に。破れたマスは赤地に枠
        const bg = v ? C[0].bg : (Math.floor(n / c.d) % 2 ? '#e4e7ea' : PANEL);
        const inner = v ? mono(v.got, 16, C[0].fg, 700) : mono(right, 16, SUB);
        return `<span style="display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; width: ${CELL}px; height: 30px; border-radius: 4px; background: ${bg}; ${v ? `box-shadow: inset 0 0 0 1.5px ${C[0].fg}` : ''}">${inner}</span>`;
      });
      const ticks = part.map(n => `<span style="width: ${CELL}px; text-align: center; font-family: ${MONO}; font-size: 16px; line-height: 20px; color: ${SUB}">${n % 7 === 0 || n === part[0] ? n : ''}</span>`);
      rows.push(`<div style="display: flex; flex-direction: column; gap: 4px"><div style="display: flex; gap: ${GAP}px">${cells.join('')}</div><div style="display: flex; gap: ${GAP}px">${ticks.join('')}</div></div>`);
    }
    return `<div style="display: flex; flex-direction: column; gap: 10px">${rows.join('')}</div>`;
  };
  const rowOf = (c, wrong) => card(col(12,
    `<div style="display: flex; align-items: baseline; gap: 10px"><span style="font-size: 22px; line-height: 24px; color: ${SUB}">${c.key}</span>${serifH(c.name, 17)}${text(c.set, 16, SUB)}</div>`,
    strip(c, wrong),
    `<div style="display: flex; align-items: center; gap: 10px">${wrong.length ? `<span style="flex: none; width: 12px; height: 12px; border-radius: 3px; background: ${C[0].bg}; box-shadow: inset 0 0 0 1.5px ${C[0].fg}"></span>` : `<span style="flex: none; width: 12px; height: 12px; border-radius: 3px; background: #e4e7ea"></span>`}${text(c.say, 16)}</div>`));
  const key = `<div style="display: flex; flex-wrap: wrap; gap: 8px 28px; align-items: center">`
    + `<span style="display: inline-flex; align-items: center; gap: 8px">${`<span style="width: 18px; height: 18px; border-radius: 4px; background: ${PANEL}"></span><span style="width: 18px; height: 18px; border-radius: 4px; background: #e4e7ea"></span>`}${text('合っている（数は ①〜③ が商、④ が余り。濃淡は正しい商が変わるところ）', 16, SUB)}</span>`
    + `<span style="display: inline-flex; align-items: center; gap: 8px"><span style="display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 4px; background: ${C[0].bg}; box-shadow: inset 0 0 0 1.5px ${C[0].fg}">${mono('1', 16, C[0].fg, 700)}</span>${text('破れた（数は式が出した値）', 16, SUB)}</span>`
    + `<span style="display: inline-flex; align-items: center; gap: 8px">${text('目盛りは十進の n。7 の倍数と段の頭', 16, SUB)}</span></div>`;
  return page({
    title: '上位桁で割れる範囲　条件を外すとどこで破れるか',
    sub: '商 = ⌊n × x ÷ B⌋ が ⌊n ÷ 5⌋ と合うのは、入力の範囲と落とす桁数で決まる。マスは n を 1 つずつ並べたもの',
    body: col(20, ...[[cases[0], A], [cases[1], B], [cases[2], Cc], [cases[3], D]].map(([c, w]) => rowOf(c, w))) + key,
    foot: '十分条件は Ne < B（N は最大入力、e = xy − B）。① は満たし、② は N を広げて、③ は B を小さくして外した。④ は外しても商は合うが、下位桁だけから直接求める余りは保証されない例。どれも cheatsheat/examples/radix.mjs と同じ式を全入力で計算して描いた。',
  });
}

// Python 版を動かす（リポジトリ直下で）。値は JavaScript と同じになるはず
const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const python = code => { const r = spawnSync('python', ['-c', `import sys; sys.path.insert(0, "python"); import sept_logic as L\n${code}`], { cwd: ROOT, encoding: 'utf8' }); if (r.status !== 0) throw new Error(`python: ${r.stderr}`); return r.stdout.trim(); };
const pyCount = f => { const r = spawnSync('python', ['-m', 'unittest', 'discover', '-s', 'tests', '-p', f], { cwd: ROOT, encoding: 'utf8' }); if (r.status !== 0) throw new Error(`python ${f}: ${r.stderr}`); assert.ok(!/skipped/.test(r.stderr), `${f}: 省略あり`); return +r.stderr.match(/^Ran (\d+) tests?/m)[1]; };

// ---- 13. 1 つの表を、5 つの入り口で ----
function packagesFig() {
  const root = new URL('../../../', import.meta.url);
  const read = p => readFileSync(new URL(p, root), 'utf8');
  const vectors = read('tests/vectors.txt').split(/\r?\n/).filter(Boolean).length;
  assert.equal(vectors, 2484);
  assert.ok(read('dotnet/RadianN.SeptLogic.csproj').includes('../unity/Runtime/SeptLogic.cs'));
  assert.ok(read('dotnet/RadianN.SeptLogic.csproj').includes('<TargetFramework>netstandard2.0</TargetFramework>'));
  assert.equal(JSON.parse(read('package.json')).exports, './js/sept.js');
  assert.equal(S.not(2), 4);
  assert.equal(run('not(2)'), 4);
  const pyproject = read('pyproject.toml');
  assert.ok(pyproject.includes('py-modules = ["sept_logic"]') && pyproject.includes('requires-python = ">=3.10"') && pyproject.includes(`version = "${JSON.parse(read('package.json')).version}"`));
  assert.ok(read('README.md').includes('python -m pip install .'));
  assert.deepEqual(python('print(L.not_(2), L.divide(1, 5))').split(' ').map(Number), [S.not(2), S.divide(1, 5)]);
  assert.equal(S.divide(1, 5), 3);
  const path = s => mono(s, 16, INK, 600);
  const src = (name, sub) => `<div style="display: flex; flex-direction: column; gap: 4px">${path(name)}${text(sub, 16, SUB)}</div>`;
  const gate = (name, how, sub) => `<div style="display: flex; flex-direction: column; gap: 4px"><b style="font-size: 17px">${name}</b><span style="font-family: ${MONO}; font-size: 16px; color: ${SUB}; overflow-wrap: anywhere">${how}</span>${sub ? text(sub, 16, SUB) : ''}</div>`;
  const ex = s => mono(s, 16, INK);
  const cellL = (inner, span = 1) => `<div style="grid-row: span ${span}; box-sizing: border-box; padding: 14px 16px; background: ${PANEL}; display: flex; align-items: center">${inner}</div>`;
  const cellR = inner => `<div style="box-sizing: border-box; padding: 14px 16px; background: #ffffff; box-shadow: inset 0 0 0 1px ${RULE}; display: flex; align-items: center">${inner}</div>`;
  const headC = s => `<div style="padding: 0 16px 6px; font-size: 16px; color: ${SUB}">${s}</div>`;
  const table = `<div style="display: grid; grid-template-columns: 300px 330px 1fr; gap: 2px">`
    + headC('書いてある場所') + headC('入り口') + headC('書き方（どれも 2 の否定 → 4）')
    + cellL(src('js/sept.js', 'JavaScript の実装。表の正本を作る側'))
    + cellR(gate('npm（ES モジュール）', '@radiann-kswg/sept-logic')) + cellR(ex('not(2) // 4'))
    + cellL(src('python/sept_logic.py', 'Python の実装。標準ライブラリだけ'))
    + cellR(gate('Python（3.10 以上）', 'pip install .', 'リポジトリ直下で入れる')) + cellR(ex('import sept_logic as L<br>L.not_(2)  # 4'))
    + cellL(src('unity/Runtime/SeptLogic.cs', 'C# の実装。1 つのファイルを 2 つの入り口が共有する'), 2)
    + cellR(gate('Unity パッケージ', 'git URL ?path=/unity')) + cellR(ex('Sept.BrotherlyLove.Not() // Chastity (4)'))
    + cellR(gate('.NET（NuGet）', 'RadianN.SeptLogic', '.NET Standard 2.0。csproj が同じ .cs を参照')) + cellR(ex('Sept.BrotherlyLove.Not() // Chastity (4)'))
    + cellL(src('skills/sept-logic/', 'スキルと式評価 sept-eval.mjs'))
    + cellR(gate('Claude Code プラグイン', '/plugin install <span style="white-space: nowrap">sept-logic@sept-logic</span>')) + cellR(ex('/sept-logic:sept-logic not(2) → 4'))
    + `</div>`;
  const check = (n, name, sub) => card(col(8, `<div style="display: flex; align-items: baseline; gap: 10px">${mono(n, 17, SUB, 600)}<b style="font-size: 17px">${name}</b></div>`, text(sub, 16, SUB)));
  const checks = `<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; align-items: stretch">`
    + check('1', 'docs/OPERATIONS.md', 'すべての表の正本。表のマスは js/sept.js の実行結果から組み立てる（operations.mjs）')
    + check('2', `tests/vectors.txt　${vectors} 件`, 'JavaScript の結果を 1 行 1 件で書き出し、Python の test_sept.py と C# の Test-SeptLogic.ps1 が 1 件ずつ確かめる')
    + check('3', 'npm test', '法則と表、式評価、README の例、兄弟パッケージとの照合、7 進の応用例')
    + check('4', 'python -m unittest', `法 7 の 1 ÷ 5 = ${S.divide(1, 5)} などを vectors.txt で照合し、整数以外と範囲外を拒否する。応用例の Python 版も`)
    + `</div>`;
  return page({
    title: '1 つの表を、5 つの入り口で',
    sub: '実装は JavaScript・Python・C# の 3 本。C# は Unity と .NET が同じファイルを使う。同じ表を返すことをテストで確かめている',
    body: table + col(12, serifH('同じ結果であることの確かめ方', 17), checks),
    foot: 'Unity 版と .NET 版は API が同じ（演算は Sept の拡張メソッド）。Python 版は関数名を snake_case にし、予約語は and_・or_・not_。Claude Code プラグインは式評価に Node.js 18 以上を使う。入れ方は README の「使い方」。',
  });
}

// ---- 14. 式評価の読み方（README「値の名前と予約語」） ----
const EVAL_CLI = fileURLToPath(new URL('../../../skills/sept-logic/scripts/sept-eval.mjs', import.meta.url));
const evalCli = (...args) => spawnSync(process.execPath, [EVAL_CLI, ...args], { encoding: 'utf8' });
// 日本語名。[見方, [[日本語名, 関数, 例の引数]]]
const JA = [
  ['一列', [['否定', 'not', [2]], ['論理積', 'and', [2, 5]], ['論理和', 'or', [2, 5]], ['含意', 'implies', [5, 2]], ['中央値', 'median', [1, 5, 3]], ['小', 'min', [2, 5]], ['大', 'max', [2, 5]], ['鏡映', 'mirror', [2]]]],
  ['体', [['和', 'add', [4, 5]], ['差', 'subtract', [2, 5]], ['積', 'multiply', [4, 5]], ['商', 'divide', [4, 5]], ['反数', 'negate', [2]], ['逆数', 'inverse', [3]]]],
  ['輪', [['関係', 'relation', [0, 4]], ['勝', 'prevail', [0, 4]], ['負', 'succumb', [0, 4]]]],
];
// 見方ごとの色（図 15 と共通）
const VIEW = { 一列: '#1e4f8f', 体: '#2f7d5a', 輪: '#8a2470' };
const pill = (s, tone) => `<span style="display: inline-block; padding: 3px 10px; border-radius: 999px; background: ${tone.bg}; color: ${tone.fg}; font-size: 16px; line-height: 24px; font-weight: 600; white-space: nowrap">${s}</span>`;
// 横向きの 1 行の値の表（上の行が入力、下の行が結果）
const strip = (name, head, f, w = 112) => grid(`${w}px repeat(7, 44px)`,
  cell(mono(head, 16, SUB), PANEL, 34) + V.map(v => cell(hchip(v), '#ffffff', 34, INSET)).join('')
  + cell(mono(name, 16, INK, 600), PANEL, 40) + V.map(v => vcell(f(v))).join(''), 10);

function evalFig() {
  // 結び付きの強さ: * が + より先
  assert.equal(run('節食 + 貞潔 * 3'), 3);
  assert.equal(run('貞潔 * 3'), 5);
  assert.equal(run('(節食 + 貞潔) * 3'), 6);
  assert.equal(4 * 3 % 7, 5); assert.equal((5 + 5) % 7, 3);
  const N = [['+', 3, [210, 46]], ['節食', 5, [100, 138]], ['*', 5, [320, 138]], ['貞潔', 4, [255, 230]], ['3', 3, [385, 230]]];
  const E = [[1, 0], [2, 0], [3, 2], [4, 2]];
  const tree = svg(420, 262, '式 節食 + 貞潔 * 3 の木。* の方が先に計算されて 5、それに節食 5 を足して 3',
    E.map(([c, p]) => link(N[c][2], N[p][2], 19, { color: SUB, width: 1.5 })).join('')
    + N.map(([tok, v, [x, y]]) => mini(v, [x, y], 16) + label(tok, x - 26, y + 6, { anchor: 'end', fs: 17, color: INK, mono: true, weight: 600 })).join(''));
  const step = (s, v) => `<div style="display: flex; align-items: center; gap: 10px">${mono(s, 16)}${text('→', 16, SUB)}${hchip(v)}</div>`;
  const left = card(col(14, serifH('結び付きの強さ', 17), text('<code>*</code> は <code>+</code>・<code>-</code> より先に計算する。矢印は値が上がっていく向き', 16, SUB), tree,
    col(6, step('貞潔 * 3 = 4·3 = 12 を 7 で割った余り', 5), step('節食 + 5 = 5 + 5 = 10 を 7 で割った余り', 3), step('(節食 + 貞潔) * 3　かっこで順番を変えると', 6))), 460);

  // 日本語名
  for (const [, xs] of JA) for (const [ja, en, args] of xs) {
    assert.equal(run(`${ja}(${args.join(', ')})`), S[en](...args));
    assert.equal(run(`${en}(${args.join(', ')})`), S[en](...args));
  }
  for (const s of ['prevail(humility, chastity)', 'prevail(0, 4)', '勝(謙遜, 貞潔)']) assert.equal(run(s), 0);
  const same = `<div style="display: flex; flex-direction: column; gap: 6px">${['prevail(humility, chastity)', 'prevail(0, 4)', '勝(謙遜, 貞潔)'].map(s => `<div style="display: flex; align-items: center; gap: 10px">${mono(s, 16)}${text('→', 16, SUB)}${hchip(0)}</div>`).join('')}</div>`;
  const group = ([view, xs]) => `<div style="display: grid; grid-template-columns: 44px 1fr; column-gap: 10px; align-items: start">`
    + `<b style="font-size: 16px; line-height: 28px; color: ${VIEW[view]}">${view}</b>`
    + `<div style="display: flex; flex-wrap: wrap; gap: 6px">${xs.map(([ja, en]) => `<span style="display: inline-flex; align-items: baseline; gap: 6px; padding: 3px 9px; border-radius: 8px; background: #ffffff; box-shadow: inset 0 0 0 1px ${RULE}"><span style="font-size: 16px; line-height: 24px; color: ${VIEW[view]}; font-weight: 600">${ja}</span>${mono(en, 16, SUB)}</span>`).join('')}</div></div>`;
  const right = card(col(14, serifH('同じ演算を 3 通りに書ける', 17), text('値は数・英語の名前・日本語の名前、演算は英語の関数名と日本語名のどれでもよい', 16, SUB), same,
    serifH('日本語名', 17), col(8, ...JA.map(group))), 500);

  // 変数が残ると総当たりの表になる
  const t1 = valueTable('inverse(a)');
  assert.deepEqual(t1.variables, ['a']);
  assert.deepEqual(t1.rows.map(r => r.result), V.map(v => (v === 0 ? null : S.inverse(v))));
  const rowsOf = n => valueTable(['a', 'b', 'c'].slice(0, n).join(' + ')).rows.length;
  assert.deepEqual([1, 2, 3].map(rowsOf), [7, 49, 343]);
  assert.throws(() => valueTable('a + b + c + d'), /Too many unassigned variables \(4 > 3\)/);
  const assigned = valueTable('prevail(a, 貞潔)', { a: 0 });
  assert.deepEqual(assigned.variables, []); assert.equal(assigned.rows[0].result, 0);
  assert.equal(evalCli('prevail(a, 貞潔)', 'a=謙遜').stdout.trim(), '0');
  const count = (n, rows, err = false) => `<div style="display: flex; align-items: center; gap: 10px">${mono(`変数 ${n}`, 16, INK, 600)}${text('→', 16, SUB)}${err ? pill('エラー（終了コード 2）', TONE[-1]) : pill(`${rows} 行の表`, TONE[1])}</div>`;
  const vars = card(col(14, serifH('値の決まっていない変数は、総当たりの表になる', 17),
    `<div style="display: flex; gap: 40px; align-items: flex-start">`
    + col(10, mono('sept-eval "inverse(a)"', 16), strip('inverse(a)', 'a', v => t1.rows[v].result), text('0 の逆数は無いので、そのマスは —', 16, SUB))
    + col(8, count(1, 7), count(2, 49), count(3, 343), count('4 つ以上', 0, true),
      `<div style="height: 8px"></div>`, text('名前=値 で代入すると、1 つの値になる', 16, SUB), `<div style="display: flex; align-items: center; gap: 10px">${mono('sept-eval "prevail(a, 貞潔)" a=謙遜', 16)}${text('→', 16, SUB)}${hchip(0)}</div>`)
    + `</div>`));

  // 値が無いとき
  const out = evalCli('not(7)');
  assert.equal(out.status, 2); assert.match(out.stderr, /"7" is not a value from 0 to 6/);
  const div0 = evalCli('divide(3, 0)');
  assert.equal(div0.status, 2); assert.match(div0.stderr, /divides by 0 and has no value/);
  const table = evalCli('divide(3, a)');
  assert.equal(table.status, 0); assert.match(table.stdout, /\| 0 \| — \|/);
  assert.throws(() => S.not(7), RangeError); assert.throws(() => S.divide(3, 0), RangeError);
  const cs = readFileSync(new URL('../../../unity/Runtime/SeptLogic.cs', import.meta.url), 'utf8');
  assert.ok(cs.includes('ArgumentOutOfRangeException') && cs.includes('DivideByZeroException'));
  const NEUTRAL = TONE[0];
  const when = (title, src, result, js, extra = '') => card(col(10, `<b style="font-size: 17px">${title}</b>`,
    `<div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap">${mono(src, 16)}${text('→', 16, SUB)}${result}</div>`, extra, text(js, 16, SUB)));
  const cases = `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: stretch">`
    + `<div style="display: flex; flex-direction: column; gap: 20px">`
    + when('0〜6 でない値', 'not(7)', pill('エラー（終了コード 2）', TONE[-1]), 'JavaScript は RangeError、C# は ArgumentOutOfRangeException')
    + when('値の決まった式で 0 で割る', 'divide(3, 0)', pill('エラー（終了コード 2）', TONE[-1]), 'JavaScript は RangeError、C# は DivideByZeroException')
    + `</div>`
    + when('表の中で 0 で割る', 'divide(3, a)', pill('表は出る（終了コード 0）', NEUTRAL), '値の無いマスだけ —。ほかのマスは計算する', strip('divide(3, a)', 'a', v => (v === 0 ? null : S.divide(3, v)), 136))
    + `</div>`;

  return page({
    title: '式評価の読み方',
    sub: 'sept-eval（Claude Code プラグインの式評価）は、記号・英語・日本語の名前を混ぜて書ける。変数が残ると表を出す',
    body: `<div style="display: flex; gap: 40px; align-items: stretch">${left}${right}</div>` + vars + col(12, serifH('値が無いとき', 17), cases),
    foot: '大文字と小文字は区別しない。値の名前（謙遜・true など）は変数に使えないので、変数は a・b・c などにする。JavaScript と C# の関数は、範囲の外の値と 0 での割り算を例外にする。',
  });
}

// ---- 15. 演算の地図（README「演算の一覧」、OPERATIONS「3 つの見方」） ----
function mapFig() {
  const pairs = V.flatMap(a => V.map(b => [a, b]));
  for (const [a, b] of pairs) {
    assert.equal(S.and(a, b), S.min(a, b)); assert.equal(S.or(a, b), S.max(a, b));
    assert.equal(S.nand(a, b), S.not(S.and(a, b))); assert.equal(S.nor(a, b), S.not(S.or(a, b)));
    assert.equal(S.xor(a, b), S.and(S.or(a, b), S.nand(a, b))); assert.equal(S.xnor(a, b), S.not(S.xor(a, b)));
    assert.equal(S.implies(a, b), S.or(S.not(a), b));
    assert.equal(S.impliesSugihara(a, b), a <= b ? S.or(S.not(a), b) : S.and(S.not(a), b));
    assert.equal(S.impliesLukasiewicz(a, b), Math.min(6, 6 - a + b));
    assert.equal(S.andLukasiewicz(a, b), Math.max(0, a + b - 6)); assert.equal(S.orLukasiewicz(a, b), Math.min(6, a + b));
    assert.equal(S.impliesGodel(a, b), a <= b ? 6 : b);
    assert.equal(S.subtract(a, b), S.add(a, S.negate(b)));
    if (b !== 0) assert.equal(S.divide(a, b), S.multiply(a, S.inverse(b)));
    assert.equal(S.relation(a, b), S.subtract(b, a));
    const winner = a === b ? a : [1, 2, 4].includes(S.relation(a, b)) ? a : b;
    assert.equal(S.prevail(a, b), winner); assert.equal(S.succumb(a, b), a === b ? a : a + b - winner);
    for (const c of V) assert.equal(S.median(a, b, c), S.max(S.min(a, b), S.min(S.max(a, b), c)));
  }
  for (const x of V) {
    assert.equal(S.mirror(x), S.not(x)); assert.equal(S.not(x), S.subtract(6, x));
    assert.equal(S.toBalanced(x), x - 3); assert.equal(S.fromBalanced(x - 3), x);
    assert.equal(S.toBalanced(S.not(x)) + S.toBalanced(x), 0);
    if (x !== 0) assert.equal(S.multiply(x, S.inverse(x)), 1);
  }
  assert.deepEqual(wins(0), [1, 2, 4]);
  assert.equal(Object.values(S).filter(f => typeof f === 'function').length, 28);

  // 式の中の関数名に、その関数の見方の色を付ける
  const OWNER = {};
  for (const [view, names] of Object.entries({ 一列: ['not', 'and', 'or', 'nand', 'xor', 'min', 'max'], 体: ['add', 'negate', 'multiply', 'inverse', 'subtract', 'fromBalanced', 'toBalanced'], 輪: ['relation'] })) for (const n of names) OWNER[n] = view;
  const fx = s => `<span style="font-family: ${MONO}; font-size: 16px; line-height: 24px; color: ${SUB}">${s.replace(/\b([a-zA-Z]+)(?=\()/g, (m, n) => (OWNER[n] ? `<span style="color: ${VIEW[OWNER[n]]}; font-weight: 600">${n}</span>` : n))}</span>`;
  const base = (view, name, sub) => `<div style="flex: 1; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; background: #ffffff; box-shadow: inset 0 0 0 1.5px ${VIEW[view]}; display: flex; flex-direction: column; align-items: center; gap: 2px">${mono(name, 17, VIEW[view], 700)}${sub.includes('(') ? fx(sub) : text(sub, 16, SUB)}</div>`;
  const item = (name, formula) => `<div style="display: grid; grid-template-columns: 184px 1fr; column-gap: 8px; align-items: baseline; padding: 7px 12px; border-radius: 8px; background: #ffffff">${mono(name, 16, INK, 600)}${fx(formula)}</div>`;
  const down = svg(24, 26, '', arrow(12, 2, 12, 24, { color: SUB, width: 1.5 }));
  const sub = s => `<div style="font-size: 16px; line-height: 24px; color: ${SUB}">${s}</div>`;
  const column = (view, title, note, bases, groups) => `<div style="box-sizing: border-box; padding: 20px; border-radius: 14px; background: ${PANEL}; border-top: 4px solid ${VIEW[view]}; display: flex; flex-direction: column; gap: 10px">`
    + `<div>${serifH(title, 18)}${sub(note)}</div>`
    + `<div style="display: flex; gap: 8px">${bases.map(([n, s]) => base(view, n, s)).join('')}</div>`
    + `<div style="display: flex; justify-content: center">${down}</div>`
    + groups.map(([head, items]) => col(6, head ? sub(head) : '', ...items.map(([n, f]) => item(n, f)))).join('<div style="height: 6px"></div>')
    + `</div>`;
  const ring = (() => {
    const P = ngon(7, 86, 86, 66);
    return svg(172, 172, '0 から見て 1・2・4 歩先に勝つ', [1, 2, 4].map(b => link(P[0], P[b], 16, { color: VIEW.輪, width: 1.8 })).join('') + V.map(v => mini(v, P[v], 14)).join(''));
  })();
  const cols = `<div style="display: grid; grid-template-columns: 500px 1fr; gap: 20px; align-items: start">`
    + column('一列', '一列の論理', '0 < 1 < … < 6 と並べる', [['not', '6 − x'], ['and', '小さい方'], ['or', '大きい方']], [
      ['', [['nand', 'not(and(a, b))'], ['nor', 'not(or(a, b))'], ['xor', 'and(or(a, b), nand(a, b))'], ['xnor', 'not(xor(a, b))'], ['implies', 'or(not(a), b)'], ['impliesSugihara', 'a ≤ b なら or(not(a), b)、でなければ and(not(a), b)'], ['median', 'max(min(a, b), min(max(a, b), c))']]],
      ['整数の和・差を 0〜6 に切る（7 で割らない）', [['impliesLukasiewicz', 'min(6, 6 − a + b)'], ['andLukasiewicz', 'max(0, a + b − 6)'], ['orLukasiewicz', 'min(6, a + b)'], ['impliesGodel', 'a ≤ b なら 6、でなければ b']]],
    ])
    + `<div style="display: flex; flex-direction: column; gap: 20px">`
    + column('体', '体の演算', '7 で割った余りで計算する', [['add', 'a + b'], ['negate', '−x'], ['multiply', 'a · b'], ['inverse', 'x⁻¹']], [
      ['', [['subtract', 'add(a, negate(b))'], ['divide', 'multiply(a, inverse(b))']]],
      ['平衡 7 進の桁（−3〜3）との変換', [['fromBalanced', 'd + 3'], ['toBalanced', 'x − 3']]],
    ])
    + column('輪', '輪の演算', '何歩先にあるかで決める', [['relation', 'subtract(b, a)']], [
      ['', [['prevail', '1・2・4 歩先なら a、3・5・6 歩先なら b'], ['succumb', '勝で選ばれなかった方']]],
    ]).replace(/<\/div>$/, `<div style="display: flex; align-items: center; gap: 14px; padding-top: 6px">${ring}${sub('0 は 1・2・4 に勝ち、3・5・6 に負ける。どの値も 3 勝 3 敗')}</div></div>`)
    + `</div></div>`;
  const bridge = (from, to, formula, sub2) => card(col(8, `<div style="display: flex; align-items: center; gap: 8px"><b style="font-size: 16px; color: ${VIEW[from]}">${from}</b>${text('⇄', 16, SUB)}<b style="font-size: 16px; color: ${VIEW[to]}">${to}</b></div>`, fx(formula), text(sub2, 16, SUB)));
  const bridges = `<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch">`
    + bridge('一列', '体', 'not(x) = subtract(6, x)', '否定は 6 からの引き算。真ん中の 3 だけが動かない')
    + bridge('体', '輪', 'relation(a, b) = subtract(b, a)', '勝ち負けは、引き算で出した歩数で決まる')
    + bridge('一列', '体', 'toBalanced(not(x)) = −toBalanced(x)', '平衡 7 進の桁にすると、否定は符号の反転')
    + `</div>`;
  return page({
    title: '演算の地図',
    sub: '28 の演算を 3 つの見方に分け、どの演算をもとに組み立てるかを示す。色の付いた関数名は、その見方の演算',
    body: cols + col(12, serifH('見方をつなぐ式', 17), bridges),
    foot: '式は、7 つの値（2 入力は 49 通り、median は 343 通り）すべてで js/sept.js と一致することを確かめている。mirror は not、min は and、max は or の別名。表は docs/OPERATIONS.md。',
  });
}

// ---- 16. 変えたら、作り直して確かめる（README「テストと図」） ----
function workflowFig() {
  const root = new URL('../../../', import.meta.url);
  const read = p => readFileSync(new URL(p, root), 'utf8');
  const has = p => existsSync(new URL(p, root));
  for (const p of ['tests/vectors.mjs', 'docs/design/work/operations.mjs', 'docs/design/work/build.mjs', 'docs/design/work/pdf.mjs', 'tests/Test-SeptLogic.ps1', 'cheatsheat/tests/Test-SeptRadix.ps1']) assert.ok(has(p), p);
  assert.equal(read('tests/vectors.txt').split(/\r?\n/).filter(Boolean).length, 2484);
  const testFiles = JSON.parse(read('package.json')).scripts.test.split(' ').filter(s => /\.m?js$/.test(s));
  assert.equal(testFiles.length, 6);
  const docs = ['README.md', 'cheatsheat/README.md', 'docs/OPERATIONS.md', 'docs/design/images/README.md', 'dotnet/README.md', 'skills/sept-logic/SKILL.md'];
  for (const d of docs) assert.ok(read('docs/design/work/pdf.mjs').includes(`'${d}'`), d);
  assert.ok(read('tests/Test-SeptLogic.ps1').includes('Test-SeptRadix.ps1'));
  assert.ok(read('tests/readme.test.js').includes('## 一覧'));
  assert.ok(read('tests/test_sept.py').includes('with_name("vectors.txt")'));
  const pyN = pyCount('test_sept.py') + pyCount('test_radix.py');

  const src = (path, sub) => `<div style="box-sizing: border-box; height: 100%; padding: 12px 14px; border-radius: 10px; background: ${PANEL}; display: flex; flex-direction: column; justify-content: center; gap: 4px">${mono(path, 16, INK, 600)}${text(sub, 16, SUB)}</div>`;
  const cmd = s => `<div style="box-sizing: border-box; height: 100%; padding: 12px 14px; border-radius: 10px; background: #ffffff; box-shadow: inset 0 0 0 1px ${RULE}; display: flex; align-items: center">${mono(s, 16)}</div>`;
  const res = (path, sub) => `<div style="box-sizing: border-box; height: 100%; padding: 12px 14px; border-radius: 10px; background: #ffffff; box-shadow: inset 0 0 0 1.5px ${INK}; display: flex; flex-direction: column; justify-content: center; gap: 4px">${mono(path, 16, INK, 600)}${text(sub, 16, SUB)}</div>`;
  const to = `<div style="display: flex; align-items: center; justify-content: center">${svg(22, 16, '', arrow(1, 8, 21, 8, { color: SUB, width: 1.5 }))}</div>`;
  const head = s => `<div style="font-size: 16px; color: ${SUB}; padding: 0 2px 2px">${s}</div>`;
  const ROWS = [
    [src('js/sept.js', '演算の実装。表の正本を作る側'), cmd('node tests/vectors.mjs'), res('tests/vectors.txt', '2484 行。Python と C# で 1 行ずつ確かめる')],
    [src('js/sept.js と<br>operations.template.md', '仕様書の文と、表の置き場所'), cmd('node docs/design/work/operations.mjs'), res('docs/OPERATIONS.md', 'README の「演算の一覧」と同じかを npm test が確かめる')],
    [src('docs/design/work/sept.mjs', '図の定義。値は実装を実行して作り、文は assert で確かめる'), cmd('node docs/design/work/build.mjs sept'), res('docs/design/images/*.png', '17 枚。キャンバス用の canvas/*.dc.html も書く')],
    [src('README.md など 6 本', '応用例・仕様書・図の一覧・.NET・スキル'), cmd('node docs/design/work/pdf.mjs'), res('docs/design/work/out/pdf/', 'PDF 6 本。Git には入れない（pandoc と Chrome を使う）')],
  ];
  const flow = `<div style="display: grid; grid-template-columns: 270px 24px 384px 24px 1fr; row-gap: 12px; align-items: stretch">`
    + head('変えたもの') + '<div></div>' + head('作り直すコマンド') + '<div></div>' + head('できるもの')
    + ROWS.map(([a, b, c]) => a + to + b + to + c).join('') + `</div>`;
  const check = (c, sub) => card(col(8, mono(c, 16, INK, 600), text(sub, 16, SUB)));
  const checks = `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: stretch">`
    + check('npm test', `${testFiles.length} つのテストファイル: 法則と表、tests/vectors.txt、兄弟パッケージとの照合、式評価、README の例と一覧、7 進の応用例`)
    + check('python -m unittest discover -s tests', `Python の実装で 2484 件と、整数以外・範囲外の拒否。応用例の Python 版も合わせて ${pyN} テスト`)
    + `<div style="grid-column: span 2">` + check('powershell -NoProfile -File tests/Test-SeptLogic.ps1', 'C# の実装で 2484 件。続けて応用例の C# 版（cheatsheat/tests/Test-SeptRadix.ps1）を別のプロセスで走らせる') + '</div>'
    + `</div>`;
  return page({
    title: '変えたら、作り直して確かめる',
    sub: '書き出すものはどれもスクリプトが作る。手で直すのは左の列だけ',
    body: flow + col(12, serifH('最後に通す 3 つ', 17), checks),
    foot: 'C# の実装（unity/Runtime/SeptLogic.cs）だけを変えたときは .ps1 だけ、Python の実装（python/sept_logic.py）だけなら unittest だけでよい。兄弟パッケージとの照合は、サブモジュール（git submodule update --init）が無ければ省く。',
  });
}

export const figures = {
  ...fixedSumFigures,
  SeptNames: { title: 'SeptNames', png: 'names.png', html: namesFig() },
  SeptRing: { title: 'SeptRing', png: 'ring.png', html: ringFig() },
  SeptChain: { title: 'SeptChain', png: 'chain_logic.png', html: chainFig() },
  SeptSystems: { title: 'SeptSystems', png: 'chain_systems.png', html: systemsFig() },
  SeptPrior: { title: 'SeptPrior', png: 'prior.png', html: priorFig() },
  SeptField: { title: 'SeptField', png: 'field.png', html: fieldFig() },
  SeptBalanced: { title: 'SeptBalanced', png: 'balanced.png', html: balancedFig() },
  SeptOnlySeven: { title: 'SeptOnlySeven', png: 'only_seven.png', html: onlyFig() },
  SeptPaley: { title: 'SeptPaley', png: 'paley.png', html: paleyFig() },
  SeptReadings: { title: 'SeptReadings', png: 'readings.png', html: readingsFig() },
  SeptApplied: { title: 'SeptApplied', png: 'applied.png', html: appliedFig() },
  SeptBounds: { title: 'SeptBounds', png: 'bounds.png', html: boundsFig() },
  SeptPackages: { title: 'SeptPackages', png: 'packages.png', html: packagesFig() },
  SeptEval: { title: 'SeptEval', png: 'eval.png', html: evalFig() },
  SeptMap: { title: 'SeptMap', png: 'map.png', html: mapFig() },
  SeptWorkflow: { title: 'SeptWorkflow', png: 'workflow.png', html: workflowFig() },
};
assert.equal(Object.keys(figures).length, 17);
assert.ok(figures.SeptWorkflow.html.includes(`${Object.keys(figures).length} 枚。`));

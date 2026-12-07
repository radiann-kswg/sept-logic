// README の図（2 枚）。node build.mjs sept で書き出す。
// 図に書く値・表・文は、実装（js/sept.js）と式評価スクリプトを実行して作り、言い切る文は assert で確かめる
import assert from 'node:assert/strict';
import * as S from '../../../js/sept.js';
import { parse, evaluate } from '../../../skills/sept-logic/scripts/sept-eval.mjs';
import { MONO, INK, SUB, PANEL, serifH, col, row, card, page, arrow, link, label, svg } from './lib.mjs';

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
const mono = (s, fs = 15, color = INK, weight = 400) => `<span style="font-family: ${MONO}; font-size: ${fs}px; color: ${color}; font-weight: ${weight}; white-space: nowrap">${s}</span>`;
const box = (inner, bg, h, extra = '') => `<div style="box-sizing: border-box; min-height: ${h}px; background: ${bg}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 6px 10px; ${extra}">${inner}</div>`;
const grid = (cols, inner, radius = 12) => `<div style="display: grid; grid-template-columns: ${cols}; gap: 2px; border-radius: ${radius}px; overflow: hidden">${inner}</div>`;
const chip = v => `<span style="display: inline-flex; align-items: center; gap: 6px">${dot(v)}${mono(v, 16, INK, 600)}</span>`;
const text = (s, fs = 14, color = INK) => `<span style="font-size: ${fs}px; line-height: ${fs + 8}px; color: ${color}">${s}</span>`;
const ngon = (n, cx, cy, R) => Array.from({ length: n }, (_, i) => { const t = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
const node = (v, [x, y], r = 24) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${C[v].dot}"></circle><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="0.36em" text-anchor="middle" style="font-family: ${MONO}; font-size: 21px; font-weight: 600; fill: #ffffff">${v}</text>`;

// ---- 1. 値と名前の早見表 ----
function namesFig() {
  V.forEach(v => { assert.equal(S[VIRTUE[v]], v); if (CHAIN[v]) assert.equal(S[CHAIN[v][0]], v); });
  const head = (a, b) => box(`<b style="font-size: 15px; white-space: nowrap">${a}</b>${text(b, 14, SUB)}`, PANEL, 60);
  const two = (name, ja, cs) => box(`<div style="display: flex; align-items: baseline; gap: 10px">${mono(name, 17, INK, 600)}${text(ja, 14, SUB)}</div>${mono(cs, 14, SUB)}`, '#ffffff', 60);
  const none = box(text('—', 14, SUB), '#ffffff', 60);
  const words = v => {
    const ws = [`${v}`, CHAIN[v] ? CHAIN[v][0].toLowerCase() : '', VIRTUE[v].toLowerCase(), 徳[v]];
    ws.filter(Boolean).forEach(w => assert.equal(run(w), v));
    return box(`<div style="display: grid; grid-template-columns: 18px 56px 124px 52px; column-gap: 12px; align-items: baseline">${ws.slice(0, 3).map(w => mono(w, 15, INK, 600)).join('')}<b style="font-size: 15px">${ws[3]}</b></div>`, '#ffffff', 60);
  };
  const table = grid('100px 250px 320px 1fr',
    head('値', '整数') + head('一列の名前', 'JavaScript ／ C#') + head('七つの美徳の名前', 'JavaScript ／ C#') + head('式評価で書ける語', '大文字でも小文字でも')
    + V.map(v => box(`<span style="display: inline-flex; align-items: center; gap: 10px">${dot(v)}${mono(v, 22, INK, 600)}</span>`, C[v].bg, 60)
      + (CHAIN[v] ? two(CHAIN[v][0], CHAIN[v][1], `SeptTruth.${pascal(CHAIN[v][0])}`) : none) + two(VIRTUE[v], 徳[v], `Sept.${pascal(VIRTUE[v])}`) + words(v)).join(''));

  const r = S.and(S.TRUE, S.MIDDLE);
  assert.equal(run('and(true, middle)'), r);
  assert.equal(run('論理積(6, 3)'), r);
  const way = (lang, expr, res) => box(text(lang, 14, SUB), PANEL, 48) + box(mono(expr, 14, INK, 600), '#ffffff', 48, 'align-items: flex-start; padding-left: 16px') + box(mono(res, 14, C[r].fg, 600), C[r].bg, 48);
  const ways = card(col(14, serifH('同じ演算の 3 つの書き方'),
    grid('92px 1fr 124px', way('JavaScript', 'and(TRUE, MIDDLE)', r) + way('C#', 'SeptTruth.True.And(SeptTruth.Middle)', `Sept.${pascal(VIRTUE[r])}`) + way('式評価', 'and(true, middle)　論理積(6, 3)', `${r}`), 8),
    text(`C# のメソッド名は、JavaScript の関数名の先頭を大文字にしたもの（${mono('impliesGodel', 14)} → ${mono('ImpliesGodel', 14)}）。C# の ${mono('Sept', 14)} は、値の名前に七つの美徳を借りた enum。`)), 600);

  const pair = (ja, en) => `<span style="white-space: nowrap; margin-right: 14px"><b style="font-size: 15px">${ja}</b> ${mono(en, 14, SUB)}</span>`;
  const NAMES = [['否定', 'not'], ['論理積', 'and'], ['論理和', 'or'], ['含意', 'implies'], ['中央値', 'median'], ['小', 'min'], ['大', 'max'], ['鏡映', 'mirror'], ['和', 'add'], ['差', 'subtract'], ['積', 'multiply'], ['商', 'divide'], ['反数', 'negate'], ['逆数', 'inverse'], ['関係', 'relation'], ['勝', 'prevail'], ['負', 'succumb']];
  assert.equal(run('勝(謙遜, 貞潔)'), S.prevail(S.HUMILITY, S.CHASTITY));
  assert.equal(run('4 + 5 * 2'), S.add(4, S.multiply(5, 2)));
  const symbols = card(col(12, serifH('式評価だけの記号と日本語名'),
    `<div style="line-height: 30px">${[['a + b', 'add'], ['a − b', 'subtract'], ['a * b', 'multiply']].map(([a, b]) => `<span style="white-space: nowrap; margin-right: 14px">${mono(a, 15, INK, 600)} ${mono(b, 14, SUB)}</span>`).join('')}</div>`,
    `<div style="line-height: 30px">${NAMES.map(([a, b]) => pair(a, b)).join('')}</div>`,
    text('記号は * が + − より強い。かっこでまとめられる', 13, SUB)), 380);

  return page({
    title: '値と名前の早見表',
    sub: 'どの名前も同じ 0〜6 の整数で、混ぜて書ける。一列の名前と七つの美徳の名前は別名（解釈の一例）',
    body: table + `<div style="display: flex; gap: 20px; align-items: stretch">${ways}${symbols}</div>`,
    foot: `値は整数そのもので、独自の型は足していない（C# は ${mono('enum Sept', 14, SUB)}）。0〜6 以外の値は、JavaScript では RangeError、C# では ArgumentOutOfRangeException になる。式評価では、値の語を変数の名前に使えない。`,
  });
}

// ---- 2. 七つの美徳の輪 ----
function ringFig() {
  const P = ngon(7, 232, 226, 156), OUT = ngon(7, 232, 226, 192);
  const tag = v => { const [x, y] = OUT[v], anchor = x < 222 ? 'end' : x > 242 ? 'start' : 'middle'; return label(徳[v], x, y + (anchor === 'middle' ? -4 : y > 226 ? 12 : 5), { anchor, fs: 14, color: INK, weight: 600 }); };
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
  const sample = (k, s) => `<div style="display: flex; align-items: center; gap: 10px">${svg(46, 14, '', arrow(2, 7, 44, 7, k))}<b style="font-size: 14px; color: ${k.color}">${k.name}</b>${text(s)}</div>`;
  const ring = col(4, svg(464, 440, '0〜6 を輪に並べた図。どの値からも、1 歩先・2 歩先・4 歩先へ矢印が出ている。0 から出る 3 本だけを濃く描いてある', g),
    `<div style="padding-left: 70px">${col(4, sample(KIND[1], '1 歩先に勝つ'), sample(KIND[2], '2 歩先に勝つ'), sample(KIND[4], '4 歩先に勝つ'), text('濃い矢印は 0（謙遜）から出る 3 本', 13, SUB))}</div>`);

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
  const table = grid('repeat(8, 56px)', cell(text('a＼b', 14, SUB), PANEL) + V.map(b => cell(chip(b), PANEL)).join('')
    + V.map(a => cell(chip(a), PANEL) + V.map(b => { const r = S.prevail(a, b); return cell(mono(r, 16, C[r].fg, 600), C[r].bg); }).join('')).join(''), 10);
  const who = d => (d === 0 ? text('同じ値', 13, SUB) : mono(S.prevail(0, d) === 0 ? 'a' : 'b', 15, INK, 600));
  const how = d => { if (d === 0) return text('—', 13, SUB); const k = KIND[S.prevail(0, d) === 0 ? d : 7 - d]; return `<b style="font-size: 14px; color: ${k.color}">${k.name}</b>`; };
  const strip = grid('100px repeat(7, 56px)', [['歩数', d => mono(d, 15, INK, 600)], ['勝つ方', who], ['勝ち方', how]].map(([name, f]) => cell(text(name, 14, SUB), PANEL, 36) + V.map(d => cell(f(d), '#ffffff', 36)).join('')).join(''), 10);
  const right = col(20, col(8, text(`${mono('prevail(a, b)', 14, SUB)}　行が a、列が b`, 14, SUB), table),
    col(8, text(`歩数 ${mono('relation(a, b)', 14, SUB)} と、勝つ方・勝ち方`, 14, SUB), `<div style="border: 1px solid #d5d8dc; border-radius: 11px">${strip}</div>`));

  return page({
    title: '七つの美徳の輪　歩数・勝・負',
    sub: '値を 1 を足す向きに輪に並べる。1 歩先・2 歩先・4 歩先に勝ち、3 歩先・5 歩先・6 歩先に負ける',
    body: row(30, ring, right),
    foot: `どの値も 3 つに勝ち、3 つに負ける。どの 2 つの値にも、共通して勝つ相手と負ける相手がちょうど 1 つずつある（7 頂点の Paley トーナメント）。${mono('succumb(a, b)', 14, SUB)} は負けた方を返す。2 倍すると 信仰 → 希望 → 愛 → 信仰 と入れ替わる。美徳と三対神徳の名前は読み方の一例で、勝ち負けと勝ち方の割り当ては設計上の約束（ゲームの相性）。`,
  });
}

export const figures = {
  SeptNames: { title: 'SeptNames', png: 'names.png', html: namesFig() },
  SeptRing: { title: 'SeptRing', png: 'ring.png', html: ringFig() },
};

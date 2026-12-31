/* 自分の文の和訳（js/chat-trans.js）の確認（node tools/trans-check.js）
   決まった文の訳が変わっていないか・読めない文に訳を出していないか・時間がかかりすぎないかを見る。
   node tools/trans-check.js "文" で、その文の訳を見る。--raw で、教材の全部の文を、教材の訳を使わずに訳して並べる。 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const sim = fs.readFileSync(path.join(__dirname, "chat-sim.js"), "utf8");
vm.runInThisContext("(function(require, __dirname){" + sim.slice(0, sim.indexOf("/* ---- 吹き出しを横どり")) + "\n})")(require, __dirname);
const tr = vm.runInThisContext("chTrans"), show = r => r ? (r.maybe ? "[たぶん] " : "") + r.ja : "（訳せない）";
const arg = process.argv.slice(2);
if (arg[0] === "--raw") { tr.raw = 1; for (const p of chDb().pool.values()) console.log(p.id + "  →  " + show(tr(p.id)) + "   ｜" + p.ja); process.exit(0); }
if (arg.length) { arg.forEach(s => console.log(s + "  →  " + show(tr(s)))); process.exit(0); }
const CASES = [
  ["Kucing saya lucu.", "わたしのネコはかわいい。"], ["Kemarin saya pergi ke sekolah.", "昨日、わたしは学校へ行った。"], ["Saya mau makan nasi goreng.", "わたしはナシゴレンを食べたい。"],
  ["Besok saya akan pergi ke Tokyo dengan ibu saya.", "明日、わたしはわたしの母と東京へ行くつもり。"], ["Saya tidak bisa tidur.", "わたしは寝ることができない。"], ["Kopi ini terlalu panas.", "このコーヒーは熱すぎる。"],
  ["Saya lebih suka kucing daripada anjing.", "わたしはイヌよりネコが好き。"], ["Apa yang kamu suka?", "あなたが好きなのは何？"], ["Bulan, kamu suka apa?", "Bulan、何が好き？"], ["Bulan suka apa?", "Bulanは何が好き？"],
  ["Halo, nama saya Yuki.", "こんにちは、わたしの名前はYuki。"], ["Terima kasih sudah membantu saya.", "わたしを手伝ってくれてありがとう。"], ["Ayo makan!", "食べよう！"], ["Saya bukan guru.", "わたしは先生ではありません。"],
  ["Saya tidak guru.", "[たぶん] わたしは先生じゃない。"], ["Saya suka seblak.", "[たぶん] わたしは「seblak」が好き。"], ["Saya sua kucing.", "[たぶん] ネコが好き。"], ["Saya nama Hana.", "（訳せない）"], ["asdf qwer zxcv", "（訳せない）"], ["こんにちは", "（訳せない）"], ["123", "（訳せない）"]
];
let bad = 0, max = 0;
for (const [s, want] of CASES) { const got = show(tr(s)); if (got !== want) { bad++; console.log("ちがう: " + s + "\n  今 " + got + "\n  前 " + want); } }
let none = 0, n = 0; tr.raw = 1;
for (const p of chDb().pool.values()) { const t = Date.now(); if (!tr(p.id)) none++; n++; max = Math.max(max, Date.now() - t); }
tr.raw = 0;
console.log(JSON.stringify({ cases: CASES.length, bad, textbook: n, noTrans: none, maxMs: max }));
process.exit(bad ? 1 : 0);

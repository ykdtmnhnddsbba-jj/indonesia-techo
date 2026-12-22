/* 会話モードの「1語ずつの意味」の確認（node tools/gloss-check.js）
   会話に出るインドネシア語の文（台本・話題・返事・教材の文・ボタンの文）を全部集めて、意味の出ない言葉（？）を数える。
   data/chat-gloss.js の、使われない「その文だけの意味」と、区切りの数のまちがいも調べる。
   --list で全部の文の分け方と意味を出す。 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
// ブラウザの部品のかわりと、ファイルの読みこみは chat-sim.js と同じものを使う
const sim = fs.readFileSync(path.join(__dirname, "chat-sim.js"), "utf8");
vm.runInThisContext("(function(require, __dirname){" + sim.slice(0, sim.indexOf("/* ---- 吹き出しを横どり")) + "\n})")(require, __dirname);

const SENT = new Map(), JP = /[\u3040-\u9fff…]/;
const fill = s => s.replace(/\$\{chNumWord\([^}]*\}/g, "dua").replace(/\$?\{[^{}]*(\{[^{}]*\}[^{}]*)*\}/g, "Hana");   // 置きかえの所は、数か名前
const add = (id, ja) => { if (typeof id === "string" && /[a-z]/i.test(id) && !/[\u3040-\u9fff]/.test(id)) { const k = fill(id).trim(); if (!SENT.has(k)) SENT.set(k, ja || ""); } };
const walk = o => {
  if (!o || typeof o !== "object") return;
  if (Array.isArray(o)) { if (typeof o[0] === "string" && typeof o[1] === "string" && JP.test(o[1])) return add(o[0], o[1]); return o.forEach(walk); }
  if (typeof o.id === "string" && typeof o.ja === "string") add(o.id, o.ja);
  if (o.b) add(o.b, o.ja); if (o.model) add(o.model, o.mja);
  for (const k in o) { if (k === "chips") o[k].forEach(c => add(c)); else if (!["p", "_tg", "_ng", "expect"].includes(k)) walk(o[k]); }
};
[CHAT_LINES, CHAT_OPEN, CHAT_RECALL, CHAT_IVAR, CHAT_WORDS, CHAT_CATS, CHAT_TOPICS, CHAT_QINTENTS, CHAT_SCENE_LINES, CHAT_SCENE_B].forEach(walk);
const G = vm.runInThisContext("({ CHAT_SCENES, CH_INTENT_EX, CH_STARTERS })");
walk(G.CHAT_SCENES); walk(G.CH_INTENT_EX); G.CH_STARTERS.forEach(s => add(s));
// 返事をその場で作っている所（js の中の文字列）
for (const f of ["js/chat.js", "js/chat-more.js", "js/chat-more2.js", "js/chat-flow.js"]) {
  const s = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const m of s.matchAll(/\[\s*"((?:[^"\\]|\\.)+)",\s*"((?:[^"\\]|\\.)*)"/g)) if (JP.test(m[2])) add(m[1], m[2]);
  for (const m of s.matchAll(/\bid:\s*[^"`]{0,60}?(["`])((?:(?!\1).)+)\1[^}]{0,40}?ja:\s*(["`])((?:(?!\3).)*)\3/g)) add(m[2], m[4]);
}
for (const p of chDb().pool.values()) add(p.id, p.ja);
// 自分で打ちそうな言葉（会話の辞書にある言葉ぜんぶ）
const words = [...chDb().vocab.keys()];

const miss = new Map(), used = new Set(), bad = [];
for (const [id, ja] of SENT) {
  if (process.argv.includes("--list")) console.log(id + " ｜" + ja.slice(0, 30) + "\n    " + chGloss(id, ja).filter(g => g.k).map(g => g.k + "=" + g.ja).join("  "));
  for (const g of chGloss(id, ja)) if (g.k && (g.ja === "？" || !g.ja)) miss.set(g.k, id);
  for (const k in CHAT_GLOSS.s) if (id.includes(k)) used.add(k);
}
for (const w of words) if (chGWord(w).no) miss.set(w, "（辞書）");
for (const [t, tbl] of [["p", CHAT_GLOSS.p], ["s", CHAT_GLOSS.s]]) for (const k in tbl) { const n = k.split(" ").length, m = tbl[k].split("/").length; if (m > 1 && m !== n) bad.push(t + ": " + k); if (t === "s" && m !== n) bad.push("s: " + k); }
console.log(JSON.stringify({ sentences: SENT.size, words: words.length, noMeaning: miss.size, badSplit: bad, unusedS: Object.keys(CHAT_GLOSS.s).filter(k => !used.has(k)) }, null, 1));
if (miss.size) console.log([...miss].map(([k, s]) => k + "\t" + s).join("\n"));
process.exit(miss.size || bad.length ? 1 : 0);

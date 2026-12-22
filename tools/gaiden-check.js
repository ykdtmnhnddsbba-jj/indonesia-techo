/* 外伝の台本の確認: node tools/gaiden-check.js
   例文と問題の言葉に、意味と読みがあるか／選択肢がちょうど8つで重なりがないか */
global.window = {};
require("../data/lessons.js"); require("../data/gaiden.js");
const G = window.GAIDEN, yomi = {}, bad = [];
for (const l of window.LESSON_DATA.lessons) for (const w of l.words) yomi[w.w.toLowerCase()] = w.yomi;
const words = s => s.toLowerCase().replace(/[^a-z\s-]/g, " ").split(/\s+/).filter(Boolean);
const need = (s, at) => words(s).forEach(w => { const g = G.words[w]; if (!g) bad.push(`${at}: 意味がない ${w}`); else if (!g.split("|")[1] && !yomi[w]) bad.push(`${at}: 読みがない ${w}`); });
const ids = G.vols.flatMap(v => v.ids);
if (ids.join() !== G.eps.map(e => e.id).join()) bad.push("vols と eps の順番がちがう");
let n = 0;
for (const e of G.eps) {
  for (const b of e.pages.flat()) {
    (b.ex || []).forEach(x => { if (x.split("|").length !== 2) bad.push(`${e.id}: 例文の形 ${x}`); need(x.split("|")[0], e.id); });
    if (b.ask && new Set(b.o).size !== 3) bad.push(`${e.id}: その場の問題は3択 ${b.ask}`);
  }
  for (const q of e.quiz) {
    n++;
    if (q.t) { need(q.t + " " + q.x, e.id); if (q.x.split(" ").some(x => words(q.t).includes(x))) bad.push(`${e.id}: 使わない語が文の中にある ${q.t}`); continue; }
    if (new Set([q.a, ...q.w]).size !== 8 || q.w.length !== 7) bad.push(`${e.id}: 選択肢 ${q.q} (${q.w.length + 1})`);
    if (q.m) need(q.m, e.id); else if (q.h !== "*") [q.a, ...q.w].forEach(o => need(o, e.id));
  }
}
console.log(`${G.eps.length}話・${n}問`, bad.length ? "\n" + [...new Set(bad)].join("\n") : "問題なし");
process.exit(bad.length ? 1 : 0);

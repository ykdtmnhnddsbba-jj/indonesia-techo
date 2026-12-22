/* 月下図書室：「月刊・月下図書室」のための月ごとの記録（雑誌の画面は js/magazine.js）
   日付つきで残っているもの（S.hist・S.learned・S.gold・S.badges・S.bm・S.visits）はそのまま使い、
   残っていなかったものだけをここで足す。
   S.mlog = { "YYYY-MM": { 端末の印: {
     wear: { 服のID: 点 }, pet: { ペットのID: 点 },   … サイトを開くたびに1点、勉強10秒ごとに1点
     w:  { 単語: その月に正解した回数 },
     up: { 単語 または "g:文法ID": 苦手をへらした回数 },
     ls: { レッスンID: その月のいちばんいい正解率 }, ts: { 章: 同じ },
     tot: { exp, lines, conquer }                      … その時点の合計（増えるだけ） } } }
   数はどれも増えるだけ。端末ごとに分けてあるので、同期は「同じ場所の大きい方」を残せばよい（mergeMlog）。 */
"use strict";
const MAG_DEV = (() => {
  const make = () => Math.random().toString(36).slice(2, 7);
  try { let d = localStorage.getItem("indonesia.dev"); if (!d) localStorage.setItem("indonesia.dev", d = make()); return d; } catch (e) { return make(); }
})();
function magLog(){
  const ym = today().slice(0, 7);
  S.mlog = S.mlog || {};
  const m = S.mlog[ym] = S.mlog[ym] || {};
  return m[MAG_DEV] = m[MAG_DEV] || {};
}
function magAdd(kind, id, n){ const g = magLog(), o = g[kind] = g[kind] || {}; o[id] = (o[id] || 0) + (n || 1); }
function magBest(kind, id, v){ const g = magLog(), o = g[kind] = g[kind] || {}; o[id] = Math.max(o[id] || 0, v || 0); }
function magTotals(){
  magBest("tot", "exp", S.exp); magBest("tot", "lines", S.stats.chatLines); magBest("tot", "conquer", S.stats.conquer);
}
/* 着ている服・連れているペット */
function magWear(){
  magAdd("wear", S.outfit.coord);
  if (S.pet) magAdd("pet", S.pet);
  magTotals();
}
setInterval(() => { if (S && recStudying()) magWear(); }, 10000);   // 保存は js/record.js の時間の記録といっしょ
/* js/learn.js の answer() から。苦手の回数をへらす前に呼ぶ */
function magAnswer(q, ok){
  if (!ok) return;
  if (q.w) { magAdd("w", q.w.w); if (S.weak[q.w.w]) magAdd("up", q.w.w); }
  if (q.g && S.weakG[q.g]) magAdd("up", "g:" + q.g);
}
/* js/learn.js の renderResult() から */
function magResult(L, pct){
  if (L.mode === "lesson") magBest("ls", L.id, pct);
  if (L.mode === "test" && L.ch) magBest("ts", L.ch.id, pct);
  magTotals();
}
/* js/cloud.js の mergeState() から: 入れ子の数を、大きい方でまとめる */
function mergeMlog(a, b){
  if (a == null) return b; if (b == null) return a;
  if (typeof a !== "object" || typeof b !== "object") return Math.max(+a || 0, +b || 0);
  const out = Object.assign({}, a);
  for (const k of Object.keys(b)) out[k] = mergeMlog(a[k], b[k]);
  return out;
}

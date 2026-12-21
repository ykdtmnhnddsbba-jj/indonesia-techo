/* =========================================================
   実績でもらえる飾りと、ショップで買える飾りの「そっくりさん」
   - 同じ見た目のものが両方にある（例: 読書のろうそく ↔ 金の燭台）
   - 実績をとったら、ショップの方も「実績でもらった」になる（もう買わなくていい）
   - 先にショップで買っていたら、実績をとったときに値段ぶんのしずくを返す
   - 記録: S.twin[ショップのID] = "badge"（実績でもらった）/ "refund"（返金した）
   ========================================================= */
"use strict";
// [実績の飾り（ROOM_ITEMS）, ショップの飾り（HOME_DECOR）]
const TWINS = [
  ["candle",    "decor-candle"],
  ["hourglass", "decor-hourglass"],
  ["teacup",    "decor-teacup"],
  ["musicbox",  "decor-musicbox"],
  ["crystal",   "decor-crystal"],
  ["starjar",   "decor-starjar"]
];
// 実績をとったあとの「そっくりさん」をそろえる。返したしずくの一覧を返す
function twinSync(st){
  st = st || S;
  st.twin = st.twin || {};
  const refunds = [];
  if (typeof ROOM_ITEMS === "undefined" || typeof HOME_DECOR === "undefined") return refunds;
  for (const [bid, sid] of TWINS) {
    const b = ROOM_ITEMS.find(x => x.id === bid), s = HOME_DECOR.find(x => x.id === sid);
    if (!b || !s || !st.badges || !st.badges[b.badge] || st.twin[sid]) continue;
    if (st.owned.includes(sid)) { st.drops += s.cost; st.twin[sid] = "refund"; refunds.push(s); }
    else { st.owned.push(sid); st.twin[sid] = "badge"; }
  }
  return refunds;
}
const twinGot = id => !!(S.twin && S.twin[id]);
// 返金のお知らせ（実績のお知らせのあとに出す）
function twinNotice(refunds){
  if (!refunds || !refunds.length || typeof toast !== "function") return;
  const sum = refunds.reduce((a, s) => a + s.cost, 0);
  setTimeout(() => toast(refunds.length === 1
    ? `「${refunds[0].name}」は実績でももらえたから、しずくを ${sum} 返したよ`
    : `買っていた飾り ${refunds.length} こが実績でももらえたから、しずくを ${sum} 返したよ`), 600);
}

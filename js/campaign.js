/* =========================================================
   キャンペーン（行事の特別ログインボーナス）
   - 行事のだいたい1週間前から開催。1日1つ、スタンプカードのごほうびがもらえる
   - あとから来ても大丈夫: 「開催してから今日までの日数」ぶん、まだのスタンプをまとめて受けとれる
   - 最終日（行事の当日）のスタンプが目玉（衣装）。当日にならないと受けとれない
   - 受けとった記録: S.camp[キャンペーンID] = { got: [番号…] }（クラウド同期は和集合）
   - ごほうび: { drops } / { bm: しおりID } / { decor: 家具ID } / { coord: 衣装ID }（いくつか同時も可）
   新しい行事は CAMPAIGNS に足すだけ。家具は HOME_DECOR、しおりは BOOKMARKS に ev つきで足す
   ========================================================= */
"use strict";

/* ---------- クリスマスの家具（絵は img/room。月下図書室ふう） ---------- */
// 家具（イベント限定。ショップには出ない）
const CAMP_DECOR = [
  { id: "decor-xm-wreath",   name: "月夜のリース",         cost: 0, kind: "wall", ev: "xmas2026" },
  { id: "decor-xm-candles",  name: "聖夜のキャンドル",     cost: 0, kind: "shelf", ev: "xmas2026" },
  { id: "decor-xm-stocking", name: "星のくつした",         cost: 0, kind: "wall", ev: "xmas2026" },
  { id: "decor-xm-tree",     name: "三日月のツリー",       cost: 0, kind: "floor", ev: "xmas2026" }
];
/* ---------- お正月の家具 ---------- */
CAMP_DECOR.push(
  { id: "decor-ny-kadomatsu", name: "月夜の門松",       cost: 0, kind: "floor", ev: "ny2027" },
  { id: "decor-ny-mochi",     name: "鏡もち",           cost: 0, kind: "shelf", ev: "ny2027" },
  { id: "decor-ny-shime",     name: "三日月のしめかざり", cost: 0, kind: "wall", ev: "ny2027" }
);
/* ---------- バレンタインの家具 ---------- */
CAMP_DECOR.push(
  { id: "decor-vd-garland", name: "ハートのガーランド",   cost: 0, kind: "wall", ev: "vd2027" },
  { id: "decor-vd-choco",   name: "月夜のチョコレート箱", cost: 0, kind: "shelf", ev: "vd2027" },
  { id: "decor-vd-roses",   name: "バラの花びん",         cost: 0, kind: "floor", ev: "vd2027" }
);
if (typeof HOME_DECOR !== "undefined") HOME_DECOR.push(...CAMP_DECOR);
// しおり（イベント限定）
if (typeof BOOKMARKS !== "undefined") {
  BM_KIND.campaign = "イベント限定";
  BOOKMARKS.push(
    { id: "bm-xm-candle", name: "聖夜のキャンドル", bg: ["#3a1420", "#140810"], m: "candle", mc: "#ffd59a", kind: "campaign", how: "クリスマスキャンペーン（2026）" },
    { id: "bm-xm-holly",  name: "ヒイラギと雪",     bg: ["#1d3326", "#0b160f"], m: "snow",   mc: "#e8f2ff", kind: "campaign", how: "クリスマスキャンペーン（2026）" },
    { id: "bm-ny-ume",    name: "紅白の梅",         bg: ["#5a1626", "#24070e"], m: "flower",  mc: "#fff2f4", kind: "campaign", how: "お正月キャンペーン（2027）" },
    { id: "bm-ny-sun",    name: "月と初日の出",     bg: ["#2a2350", "#c0606a"], m: "sunrise", mc: "#f6e2a8", kind: "campaign", how: "お正月キャンペーン（2027）" },
    { id: "bm-vd-heart",  name: "ハートとリボン",   bg: ["#5a2236", "#200a12"], m: "heart",   mc: "#ffc0cc", kind: "campaign", how: "バレンタインキャンペーン（2027）" },
    { id: "bm-vd-choco",  name: "いちごショコラ",   bg: ["#4a2418", "#1e0e08"], m: "ribbon",  mc: "#f0a0b4", kind: "campaign", how: "バレンタインキャンペーン（2027）" }
  );
}

/* ---------- キャンペーンの一覧 ---------- */
// 衣装: ready が false のあいだは「まだ秘密」。絵（img/bulan/<id>.webp と _happy/_wow）を置いたら ready: true にする
const CAMP_OUTFITS = [
  { id: "coord-xmas", name: "聖夜のサンタケープ", cost: 0, ev: "xmas2026", ready: true },
  { id: "coord-newyear", name: "月夜の晴れ着", cost: 0, ev: "ny2027", ready: true },
  { id: "coord-valentine", name: "ショコラのワンピース", cost: 0, ev: "vd2027", ready: true }
];
const CAMPAIGNS = [
  { id: "xmas2026", name: "月夜のクリスマス", en: "Selamat Natal", start: "2026-12-18", day: "2026-12-25", until: "2026-12-31",
    ic: "🎄", cls: "xmas", talk: "camp.xmas",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-xm-candle" },
      { decor: "decor-xm-wreath" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-xm-candles" },
      { decor: "decor-xm-stocking", bm: "bm-xm-holly" },
      { decor: "decor-xm-tree" },
      { coord: "coord-xmas", drops: 300 }
    ] },
  { id: "ny2027", name: "月夜のお正月", en: "Selamat Tahun Baru", start: "2026-12-26", day: "2027-01-01", until: "2027-01-07",
    ic: "🎍", cls: "ny", talk: "camp.ny", claimTalk: "camp.nyclaim", finalTalk: "camp.nyfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ny-ume" },
      { decor: "decor-ny-shime" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ny-mochi", bm: "bm-ny-sun" },
      { decor: "decor-ny-kadomatsu" },
      { coord: "coord-newyear", drops: 300 }
    ] },
  { id: "vd2027", name: "月夜のバレンタイン", en: "Hari Valentine", start: "2027-02-07", day: "2027-02-14", until: "2027-02-21",
    ic: "💝", cls: "vd", talk: "camp.vd", claimTalk: "camp.vdclaim", finalTalk: "camp.vdfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-vd-heart" },
      { decor: "decor-vd-garland" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-vd-choco" },
      { bm: "bm-vd-choco" },
      { decor: "decor-vd-roses" },
      { coord: "coord-valentine", drops: 300 }
    ] }
];

/* ---------- 日付 ---------- */
const campDay = s => new Date(s + "T00:00");
const campToday = () => campDay(today());
const campDiff = (a, b) => Math.round((b - a) / 864e5);
// いま開催中のキャンペーン（最終日のあとも until までは受けとれる）
// いくつか重なることもある（クリスマスの受けとり期間とお正月の開催など）
function campActive(){
  const t = campToday();
  return CAMPAIGNS.filter(c => t >= campDay(c.start) && t <= campDay(c.until || c.day));
}
function campNow(id){
  const a = campActive();
  return (id && a.find(c => c.id === id)) || a.find(c => campClaimable(c).length) || a[0] || null;
}
function campState(c){
  S.camp = S.camp || {};
  const st = S.camp[c.id] = S.camp[c.id] || { got: [] };
  st.got = st.got || [];
  return st;
}
// 今日までに受けとれる数（あとから来ても、開催日からの日数ぶん）
function campOpenN(c){
  const n = c.rewards.length, d = campDiff(campDay(c.start), campToday()) + 1;
  const last = campToday() >= campDay(c.day);         // 最終のごほうびは当日から
  return Math.min(n, last ? n : Math.min(d, n - 1));
}
function campClaimable(c){ const st = campState(c), open = campOpenN(c); return Array.from({ length: open }, (_, i) => i).filter(i => !st.got.includes(i)); }

/* ---------- ごほうびの見た目 ---------- */
function campOutfit(id){ return CAMP_OUTFITS.find(o => o.id === id); }
function rewardIcon(r, secret){
  if (r.coord) {
    const o = campOutfit(r.coord);
    return secret || !o.ready
      ? `<div class="cr-ic cr-secret"><img src="img/bulan/m/coord-hoodie.webp?v=${IMG_VER}" alt=""><b>?</b></div>`
      : `<div class="cr-ic cr-coord"><img src="img/bulan/m/${o.id}.webp?v=${IMG_VER}" alt=""></div>`;
  }
  if (r.decor) { const d = HOME_DECOR.find(x => x.id === r.decor); return `<div class="cr-ic">${decorArt(d)}</div>`; }
  if (r.bm) { const b = bmOf(r.bm); return `<div class="cr-ic cr-bm">${bmSvg(b)}</div>`; }
  return `<div class="cr-ic cr-drop">${ic("drop")}<b>${r.drops}</b></div>`;
}
// 衣装は当日まで（絵がまだのときも）ひみつ
function campSecret(r){
  if (!r.coord) return false;
  const o = campOutfit(r.coord), c = CAMPAIGNS.find(x => x.id === o.ev);
  return !o.ready || (c && campToday() < campDay(c.day));
}
function rewardName(r){
  const parts = [];
  if (r.coord) { const o = campOutfit(r.coord); parts.push(campSecret(r) ? "ひみつの衣装" : `衣装「${o.name}」`); }
  if (r.decor) parts.push(`家具「${HOME_DECOR.find(x => x.id === r.decor).name}」`);
  if (r.bm) parts.push(`しおり「${bmOf(r.bm).name}」`);
  if (r.drops) parts.push(`しずく ${r.drops}`);
  return parts.join("＋");
}
function giveReward(c, r){
  if (r.drops) S.drops += r.drops;
  if (r.decor) {
    const d = HOME_DECOR.find(x => x.id === r.decor);
    if (!S.owned.includes(r.decor)) S.owned.push(r.decor);
    else if (d && d.cost) S.drops += d.cost;   // ショップで買っていたら、値段ぶんのしずくを返す
  }
  if (r.bm) { ensureCollect(); if (!S.bm[r.bm]) S.bm[r.bm] = today(); }
  // 衣装はキャンペーンの記録で持つ（絵ができたら ITEMS に入り、きせかえに出る）
}
// 衣装の絵ができたら、きせかえに出す
function campOutfitsSync(){
  for (const o of CAMP_OUTFITS) {
    if (!o.ready) continue;
    const c = CAMPAIGNS.find(x => x.id === o.ev), st = c && S.camp && S.camp[c.id];
    const idx = c ? c.rewards.findIndex(r => r.coord === o.id) : -1;
    if (!(st && st.got && st.got.includes(idx))) continue;   // 受けとった人のきせかえにだけ出る
    if (!ITEMS.some(i => i.id === o.id)) ITEMS.push({ id: o.id, name: o.name, cost: 0, ev: o.ev });
    if (!S.owned.includes(o.id)) S.owned.push(o.id);
  }
}

/* ---------- ホームのバナー ---------- */
function campCountdown(c){
  const left = campDiff(campToday(), campDay(c.day));
  return left > 0 ? `${icOf(c.ic)} 当日まで あと <b>${left}</b> 日` : left === 0 ? `${icOf(c.ic)} 今日が当日！` : `受けとりは ${+(c.until || c.day).slice(5, 7)}/${+(c.until || c.day).slice(8)} まで`;
}
function campBannerHtml(){
  return campActive().map(campBanner1).join("");
}
function campBanner1(c){
  const st = campState(c), can = campClaimable(c).length;
  const dots = c.rewards.map((r, i) => `<i class="${st.got.includes(i) ? "got" : i < campOpenN(c) ? "open" : ""} ${i === c.rewards.length - 1 ? "last" : ""}"></i>`).join("");
  return `<button class="camp-banner ${c.cls}" data-camp="${c.id}">
    <div class="cb-t"><span class="cb-n">${esc(c.name)}</span><span class="cb-en">${esc(c.en)}</span></div>
    <div class="cb-c">${campCountdown(c)}　・　${+c.start.slice(5, 7)}/${+c.start.slice(8)}〜${+c.day.slice(5, 7)}/${+c.day.slice(8)}</div>
    <div class="cb-dots">${dots}</div>
    ${can ? `<span class="cb-badge">受けとれる ${can}</span>` : `<span class="cb-badge ok">また明日</span>`}</button>`;
}
function campBindBanner(){ app.querySelectorAll("[data-camp]").forEach(b => b.addEventListener("click", () => campShow(null, b.dataset.camp))); }
// ホームにバナーを差しこむ（ホームの中身は learn.js / home.js）
if (typeof renderHome === "function") {
  const _renderHome = renderHome;
  renderHome = function(){
    _renderHome.apply(this, arguments);
    const html = campBannerHtml(); if (!html) return;
    const logoEl = app.querySelector(".logo");
    const box = document.createElement("div"); box.innerHTML = html;
    const els = [...box.children];
    logoEl ? logoEl.after(...els) : app.prepend(...els);
    campBindBanner();
  };
}

/* ---------- スタンプカード ---------- */
function campShow(then, id){
  const c = campNow(id); if (!c) return then && then();
  const st = campState(c), open = campOpenN(c), can = campClaimable(c);
  const cells = c.rewards.map((r, i) => {
    const got = st.got.includes(i), last = i === c.rewards.length - 1;
    const d = new Date(campDay(c.start).getTime() + i * 864e5);
    return `<div class="cr ${got ? "got" : i < open ? "open" : "lock"} ${last ? "last" : ""}">
      <div class="cr-d">${last ? `${d.getMonth() + 1}/${d.getDate()} 当日` : `${i + 1}日目`}</div>
      ${rewardIcon(r, campSecret(r))}
      <div class="cr-n">${campSecret(r) ? "まだ秘密<br>お楽しみに！" : esc(rewardName(r))}</div>
      ${got ? `<div class="cr-stamp">${ic("home")}</div>` : ""}</div>`;
  }).join("");
  openModal(`<div class="camp-card ${c.cls}">
      <div class="sub">${icOf(c.ic)} 特別ログインボーナス</div>
      <div class="h2" style="margin:4px 0 0">${esc(c.name)}</div>
      <div class="sub" style="font-size:13px">${campCountdown(c)}</div>
      <div class="crs">${cells}</div>
      <div class="sub" style="font-size:12px;margin:8px 0 0">1日に1つずつスタンプがあくよ。来られなかった日の分も、あとからまとめて受けとれる。さいごの1つは ${+c.day.slice(5, 7)}/${+c.day.slice(8)} から。</div>
      <div class="bubble" style="margin:10px 0 0;text-align:left">${esc(Talk.say(can.length ? c.talk : "camp.wait", "……楽しみだね。"))}</div>
      ${can.length ? `<button class="btn" style="margin-top:12px" id="camp-claim">受けとる（${can.length}）</button>` : ""}
      <button class="btn ghost" style="margin-top:10px" data-close>とじる</button></div>`, then);
  const b = document.getElementById("camp-claim");
  b && b.addEventListener("click", () => {
    const list = campClaimable(c);
    for (const i of list) { giveReward(c, c.rewards[i]); st.got.push(i); }
    st.got.sort((a, b) => a - b);
    campOutfitsSync(); save();
    const names = list.map(i => rewardName(c.rewards[i])).join("、");
    const finalGot = list.includes(c.rewards.length - 1);
    openModal(`<div class="camp-card ${c.cls}"><div class="sub">${icOf(c.ic)} ${esc(c.name)}</div>
      <div class="h2" style="margin:6px 0">受けとった！</div>
      <div class="crs got-list">${list.map(i => `<div class="cr got">${rewardIcon(c.rewards[i], false)}<div class="cr-n">${esc(rewardName(c.rewards[i]))}</div></div>`).join("")}</div>
      <div class="sub" style="font-size:12px;margin-top:6px">${list.some(i => c.rewards[i].decor) ? "家具は、ホームの「模様がえ」で置けるよ。" : ""}${list.some(i => c.rewards[i].bm) ? "しおりは「実績」のしおり帳に。" : ""}${finalGot ? ((campOutfit(c.rewards[c.rewards.length - 1].coord) || {}).ready ? "衣装は、きせかえに届いたよ。" : "衣装は、できあがったらきせかえに届くよ。") : ""}</div>
      <div class="bubble" style="margin:10px 0 0;text-align:left">${esc(Talk.say(finalGot ? (c.finalTalk || "camp.final") : (c.claimTalk || "camp.claim"), "……どうぞ。"))}</div>
      <button class="btn" style="margin-top:12px" data-close>やった</button></div>`, () => {
        const got = checkBadges();
        showBadges(got, () => { if (CUR_VIEW === "home") renderHome(); then && then(); });
      });
    stardust();
    toast(names.length > 40 ? `${list.length}個のごほうびを受けとった` : names + " を受けとった");
  });
}
// 起動したときに、受けとれるものがあれば1日1回だけ見せる
function campAuto(then){
  const c = campActive().find(c => campClaimable(c).length && campState(c).shown !== today());
  if (!c) return then && then();
  campState(c).shown = today(); save();
  campShow(() => campAuto(then), c.id);
}

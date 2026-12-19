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

/* ---------- クリスマスの家具（絵は SVG。月下図書室ふう） ---------- */
const svgUri = s => "data:image/svg+xml;utf8," + encodeURIComponent(s);
const XMAS_ART = {
  wreath: () => {
    const leaves = Array.from({ length: 28 }, (_, i) => {
      const a = i / 28 * Math.PI * 2, r = 30 + (i % 2) * 5, x = 50 + Math.cos(a) * r, y = 48 + Math.sin(a) * r;
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="4.5" fill="${["#2f5a44", "#244a38", "#3a6b50"][i % 3]}" transform="rotate(${(a * 180 / Math.PI + 60).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }).join("");
    const berries = [[24, 30], [77, 34], [70, 72], [30, 70], [50, 15], [18, 52], [82, 55]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#c43a4c"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#ffb3bd"/>`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="48" r="44" fill="#efdcae" opacity=".08"/>${leaves}${berries}
      <path d="M62 30a10 10 0 1 1-8-12a8 8 0 1 0 8 12Z" fill="#efdcae"/>
      <path d="M50 80c-10-8-20-6-18 2c2 6 12 2 18-2c6 4 16 8 18 2c2-8-8-10-18-2Z" fill="#7a2a3e"/><path d="M50 80l-8 16M50 80l8 16" stroke="#7a2a3e" stroke-width="4"/><circle cx="50" cy="80" r="3.5" fill="#d9b86a"/></svg>`;
  },
  candles: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <radialGradient id="g" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffd59a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
    <ellipse cx="50" cy="34" rx="48" ry="34" fill="url(#g)"/>
    <ellipse cx="50" cy="70" rx="44" ry="7" fill="#b8924a"/><ellipse cx="50" cy="68" rx="40" ry="5" fill="#d9b86a"/>
    ${[[30, 40, 28], [50, 28, 40], [70, 44, 24]].map(([x, y, h]) => `<rect x="${x - 6}" y="${y}" width="12" height="${h}" rx="2" fill="#f4ead8"/><rect x="${x - 6}" y="${y}" width="3" height="${h}" fill="#fff" opacity=".6"/><path d="M${x} ${y - 13}q6 7 0 11q-6-4 0-11Z" fill="#ffc46a"/><path d="M${x} ${y - 8}q2 3 0 5q-2-2 0-5Z" fill="#fff6d8"/>`).join("")}
    <path d="M14 66c6-6 12-6 16-2M86 66c-6-6-12-6-16-2" stroke="#2f5a44" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="62" r="2.6" fill="#c43a4c"/><circle cx="82" cy="62" r="2.6" fill="#c43a4c"/></svg>`,
  stocking: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M38 2q12 6 24 0" stroke="#d9b86a" stroke-width="2" fill="none"/><path d="M50 4v8" stroke="#d9b86a" stroke-width="2"/>
    <path d="M32 20h36v40q0 10 8 14q14 8 8 20q-6 8-22 2l-22-10q-8-4-8-14Z" fill="#6b2438"/>
    <path d="M32 40h36M32 54h36" stroke="#8a3450" stroke-width="3"/>
    ${[[42, 32], [58, 46], [44, 62], [64, 80]].map(([x, y]) => `<path d="M${x} ${y - 4}l1.2 2.8 3 .2-2.3 2 .7 3-2.6-1.6-2.6 1.6.7-3-2.3-2 3-.2Z" fill="#efdcae"/>`).join("")}
    <rect x="28" y="10" width="44" height="14" rx="6" fill="#efe6f3"/><circle cx="34" cy="17" r="2" fill="#d7cfe3"/><circle cx="46" cy="15" r="2" fill="#d7cfe3"/><circle cx="60" cy="18" r="2" fill="#d7cfe3"/>
    <path d="M62 8a6 6 0 1 1-4-6a4.5 4.5 0 1 0 4 6Z" fill="#efdcae"/></svg>`,
  tree: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
    <ellipse cx="50" cy="104" rx="30" ry="5" fill="#000" opacity=".3"/>
    <path d="M40 92h20l-3 14h-14Z" fill="#5a3a52"/><rect x="38" y="90" width="24" height="5" rx="2" fill="#7a5070"/>
    <path d="M50 20L76 54H64L84 78H62L88 92H12L38 78H16L36 54H24Z" fill="#244a38"/>
    <path d="M50 20L76 54H64L84 78H62L88 92H50Z" fill="#1c3a2c"/>
    <path d="M30 52q20 8 42 0M22 76q28 10 58 0" stroke="#d9b86a" stroke-width="1.4" fill="none" opacity=".8"/>
    ${[[36, 58], [58, 60], [46, 70], [30, 84], [70, 84], [52, 86], [62, 44], [42, 42]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2.6 : 3.4}" fill="${["#c43a4c", "#d9b86a", "#b79be6"][i % 3]}"/>`).join("")}
    ${[[40, 50], [64, 66], [34, 72], [56, 78], [74, 88], [26, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff6d8"/>`).join("")}
    <path d="M58 12a9 9 0 1 1-7-11a7 7 0 1 0 7 11Z" fill="#f6e2a8"/><circle cx="50" cy="12" r="12" fill="#f6e2a8" opacity=".18"/></svg>`
};
// 家具（イベント限定。ショップには出ない）
const CAMP_DECOR = [
  { id: "decor-xm-wreath",   name: "月夜のリース",         cost: 0, art: "frame", kind: "wall", ev: "xmas2026", img: svgUri(XMAS_ART.wreath()) },
  { id: "decor-xm-candles",  name: "聖夜のキャンドル",     cost: 0, art: "shelfx", kind: "shelf", ev: "xmas2026", img: svgUri(XMAS_ART.candles()) },
  { id: "decor-xm-stocking", name: "星のくつした",         cost: 0, art: "tapestry", kind: "wall", ev: "xmas2026", img: svgUri(XMAS_ART.stocking()) },
  { id: "decor-xm-tree",     name: "三日月のツリー",       cost: 0, art: "plant", kind: "floor", ev: "xmas2026", img: svgUri(XMAS_ART.tree()) }
];
if (typeof HOME_DECOR !== "undefined") HOME_DECOR.push(...CAMP_DECOR);
// しおり（イベント限定）
if (typeof BOOKMARKS !== "undefined") {
  BM_KIND.campaign = "イベント限定";
  BOOKMARKS.push(
    { id: "bm-xm-candle", name: "聖夜のキャンドル", bg: ["#3a1420", "#140810"], m: "candle", mc: "#ffd59a", kind: "campaign", how: "クリスマスキャンペーン（2026）" },
    { id: "bm-xm-holly",  name: "ヒイラギと雪",     bg: ["#1d3326", "#0b160f"], m: "snow",   mc: "#e8f2ff", kind: "campaign", how: "クリスマスキャンペーン（2026）" }
  );
}

/* ---------- キャンペーンの一覧 ---------- */
// 衣装: ready が false のあいだは「まだ秘密」。絵（img/bulan/<id>.webp と _happy/_wow）を置いたら ready: true にする
const CAMP_OUTFITS = [
  { id: "coord-xmas", name: "聖夜のサンタケープ", cost: 0, ev: "xmas2026", ready: true }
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
    ] }
];

/* ---------- 日付 ---------- */
const campDay = s => new Date(s + "T00:00");
const campToday = () => campDay(today());
const campDiff = (a, b) => Math.round((b - a) / 864e5);
// いま開催中のキャンペーン（最終日のあとも until までは受けとれる）
function campNow(){
  const t = campToday();
  return CAMPAIGNS.find(c => t >= campDay(c.start) && t <= campDay(c.until || c.day)) || null;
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
      ? `<div class="cr-ic cr-secret"><img src="img/bulan/coord-hoodie.webp?v=${IMG_VER}" alt=""><b>?</b></div>`
      : `<div class="cr-ic cr-coord"><img src="img/bulan/${o.id}.webp?v=${IMG_VER}" alt=""></div>`;
  }
  if (r.decor) { const d = HOME_DECOR.find(x => x.id === r.decor); return `<div class="cr-ic"><img src="${d.img}" alt=""></div>`; }
  if (r.bm) { const b = bmOf(r.bm); return `<div class="cr-ic cr-bm">${bmSvg(b)}</div>`; }
  return `<div class="cr-ic cr-drop">💧<b>${r.drops}</b></div>`;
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
  if (r.decor && !S.owned.includes(r.decor)) S.owned.push(r.decor);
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
  return left > 0 ? `${c.ic} 当日まで あと <b>${left}</b> 日` : left === 0 ? `${c.ic} 今日が当日！` : "受けとりは今月いっぱいまで";
}
function campBannerHtml(){
  const c = campNow(); if (!c) return "";
  const st = campState(c), can = campClaimable(c).length;
  const dots = c.rewards.map((r, i) => `<i class="${st.got.includes(i) ? "got" : i < campOpenN(c) ? "open" : ""} ${i === c.rewards.length - 1 ? "last" : ""}"></i>`).join("");
  return `<button class="camp-banner ${c.cls}" id="camp-open">
    <div class="cb-t"><span class="cb-n">${esc(c.name)}</span><span class="cb-en">${esc(c.en)}</span></div>
    <div class="cb-c">${campCountdown(c)}　・　${+c.start.slice(5, 7)}/${+c.start.slice(8)}〜${+c.day.slice(5, 7)}/${+c.day.slice(8)}</div>
    <div class="cb-dots">${dots}</div>
    ${can ? `<span class="cb-badge">受けとれる ${can}</span>` : `<span class="cb-badge ok">また明日</span>`}</button>`;
}
function campBindBanner(){ const b = document.getElementById("camp-open"); b && b.addEventListener("click", () => campShow()); }
// ホームにバナーを差しこむ（ホームの中身は learn.js / home.js）
if (typeof renderHome === "function") {
  const _renderHome = renderHome;
  renderHome = function(){
    _renderHome.apply(this, arguments);
    const html = campBannerHtml(); if (!html) return;
    const logoEl = app.querySelector(".logo");
    const box = document.createElement("div"); box.innerHTML = html;
    logoEl ? logoEl.after(box.firstElementChild) : app.prepend(box.firstElementChild);
    campBindBanner();
  };
}

/* ---------- スタンプカード ---------- */
function campShow(then){
  const c = campNow(); if (!c) return then && then();
  const st = campState(c), open = campOpenN(c), can = campClaimable(c);
  const cells = c.rewards.map((r, i) => {
    const got = st.got.includes(i), last = i === c.rewards.length - 1;
    const d = new Date(campDay(c.start).getTime() + i * 864e5);
    return `<div class="cr ${got ? "got" : i < open ? "open" : "lock"} ${last ? "last" : ""}">
      <div class="cr-d">${last ? `${d.getMonth() + 1}/${d.getDate()} 当日` : `${i + 1}日目`}</div>
      ${rewardIcon(r, campSecret(r))}
      <div class="cr-n">${campSecret(r) ? "まだ秘密<br>お楽しみに！" : esc(rewardName(r))}</div>
      ${got ? `<div class="cr-stamp">☾</div>` : ""}</div>`;
  }).join("");
  openModal(`<div class="camp-card ${c.cls}">
      <div class="sub">${c.ic} 特別ログインボーナス</div>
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
    openModal(`<div class="camp-card ${c.cls}"><div class="sub">${c.ic} ${esc(c.name)}</div>
      <div class="h2" style="margin:6px 0">受けとった！</div>
      <div class="crs got-list">${list.map(i => `<div class="cr got">${rewardIcon(c.rewards[i], false)}<div class="cr-n">${esc(rewardName(c.rewards[i]))}</div></div>`).join("")}</div>
      <div class="sub" style="font-size:12px;margin-top:6px">${list.some(i => c.rewards[i].decor) ? "家具は、ホームの「模様がえ」で置けるよ。" : ""}${list.some(i => c.rewards[i].bm) ? "しおりは「実績」のしおり帳に。" : ""}${finalGot ? (campOutfit("coord-xmas").ready ? "衣装は、きせかえに届いたよ。" : "衣装は、できあがったらきせかえに届くよ。") : ""}</div>
      <div class="bubble" style="margin:10px 0 0;text-align:left">${esc(Talk.say(finalGot ? "camp.final" : "camp.claim", "……どうぞ。"))}</div>
      <button class="btn" style="margin-top:12px" data-close>やった</button></div>`, () => {
        const got = checkBadges();
        showBadges(got, () => { if (CUR_VIEW === "home") renderHome(); then && then(); });
      });
    toast(names.length > 40 ? `${list.length}個のごほうびを受けとった` : names + " を受けとった");
  });
}
// 起動したときに、受けとれるものがあれば1日1回だけ見せる
function campAuto(then){
  const c = campNow(); if (!c) return then && then();
  const st = campState(c);
  if (!campClaimable(c).length || st.shown === today()) return then && then();
  st.shown = today(); save();
  campShow(then);
}

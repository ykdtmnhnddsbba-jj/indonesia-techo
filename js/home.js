/* 月下図書室 ホーム（Bulan の部屋）
   ・背景はテーマの色（CSS 変数）で変わる
   ・6か所の置き場所に、実績で届いた飾り（js/room.js）とショップで買ったインテリア（HOME_DECOR）を置ける
   ・置いたものは S.home = { h0: 飾りID, … }。インテリアは S.owned に "decor-…" で入る */
"use strict";
const HOME_DECOR = [
  { id: "decor-books",   name: "積みあげた本",         cost: 200,  art: "bookstack" },
  { id: "decor-cushion", name: "月のクッション",       cost: 300,  art: "cushion", o: { cloth: "plum", emblem: "moon" } },
  { id: "decor-vase",    name: "すみれの花びん",       cost: 400,  art: "vase", o: { cloth: "night", flower: "#d9c2ff" } },
  { id: "decor-tp-note", name: "音符のタペストリー",   cost: 500,  art: "tapestry", o: { cloth: "night", emblem: "note", pattern: "dots", metal: "silver" } },
  { id: "decor-lamp",    name: "フリンジのフロアランプ", cost: 600, art: "floorlamp", o: { cloth: "rose" } },
  { id: "decor-frame",   name: "満月の絵",             cost: 700,  art: "frame", o: { emblem: "full", cloth: "plum" } },
  { id: "decor-cushion2",name: "星のクッション",       cost: 700,  art: "cushion", o: { cloth: "night", emblem: "star" } },
  { id: "decor-vase2",   name: "夜桜の花びん",         cost: 900,  art: "vase", o: { cloth: "rose", flower: "#f2b8cf" } },
  { id: "decor-tp-planet", name: "土星のタペストリー", cost: 1000, art: "tapestry", o: { cloth: "sage", emblem: "planet", pattern: "stars" } },
  { id: "decor-mirror",  name: "月の姿見",             cost: 1400, art: "mirror", o: { metal: "gold" } },
  { id: "decor-tp-heart",name: "ハートのタペストリー", cost: 1600, art: "tapestry", o: { cloth: "rose", emblem: "heart", pattern: "stars", metal: "gold" } },
  { id: "decor-crystal", name: "すみれ色の水晶",       cost: 2000, art: "crystal" }
];
const HOME_SPOTS = { h0: [3, 6, 21, 25], h1: [76, 6, 21, 25], h2: [5, 40, 15, 17], h3: [80, 40, 15, 17], h4: [1, 70, 24, 26], h5: [75, 70, 24, 26] };
const HOME_SPOT_NAMES = { h0: "左のかべ", h1: "右のかべ", h2: "左のたな", h3: "右のたな", h4: "左のゆか", h5: "右のゆか" };
const decorOf = id => HOME_DECOR.find(d => d.id === id) || ROOM_ITEMS.find(i => i.id === id);
const decorOwned = id => HOME_DECOR.some(d => d.id === id) ? S.owned.includes(id) : !!(ROOM_ITEMS.find(i => i.id === id) && S.badges[ROOM_ITEMS.find(i => i.id === id).badge]);
const decorArt = d => d.img ? `<img src="${d.img}" alt="">` : roomArtSvg(Object.assign({}, d, { id: "h" + d.id }));
let HOME_EDIT = false;

const HOME_BG = `<svg class="home-bg" viewBox="0 0 100 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--bg)"/><stop offset="1" style="stop-color:var(--accent2)"/></linearGradient>
    <radialGradient id="hbGlow" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--moon)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--moon)" stop-opacity="0"/></radialGradient>
    <linearGradient id="hbFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--card2)"/><stop offset="1" style="stop-color:var(--bg)"/></linearGradient>
    <radialGradient id="hbLight" cx=".5" cy=".2" r=".7"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".18"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100" height="120" style="fill:var(--bg2)"/>
  <rect width="100" height="74" fill="url(#hbLight)"/>
  ${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 8}" y="0" width="4" height="74" style="fill:var(--card)" opacity=".35"/>`).join("")}
  <path d="M30 46V20a20 20 0 0 1 40 0V46Z" fill="url(#hbSky)" style="stroke:var(--line)" stroke-width="1.4"/>
  <circle cx="58" cy="16" r="11" fill="url(#hbGlow)"/><path d="M60 9a7 7 0 1 0 4 11a5.6 5.6 0 1 1 -4 -11Z" style="fill:var(--moon)"/>
  <circle cx="38" cy="16" r=".6" fill="#fff"/><circle cx="44" cy="32" r=".5" fill="#fff"/><circle cx="64" cy="36" r=".6" fill="#fff"/><circle cx="36" cy="38" r=".4" fill="#fff"/>
  <path d="M50 0V46M30 30H70" style="stroke:var(--line)" stroke-width="1"/>
  <path d="M27 2q-4 22 3 46M73 2q4 22 -3 46" style="stroke:var(--accent2)" stroke-width="4.5" fill="none" opacity=".85"/>
  <rect x="26" y="1" width="48" height="2" rx="1" style="fill:var(--moon)" opacity=".6"/>
  <rect x="3" y="57" width="19" height="1.8" rx=".5" style="fill:var(--line)"/><rect x="78" y="57" width="19" height="1.8" rx=".5" style="fill:var(--line)"/>
  <rect x="0" y="72" width="100" height="2" style="fill:var(--line)"/>
  <rect x="0" y="74" width="100" height="46" fill="url(#hbFloor)"/>
  <ellipse cx="50" cy="104" rx="38" ry="9" style="fill:var(--accent2)" opacity=".35"/>
  <ellipse cx="50" cy="104" rx="32" ry="6.5" fill="none" style="stroke:var(--moon)" stroke-width=".5" stroke-dasharray="1.5 1.5" opacity=".5"/>
</svg>`;

function renderHomeRoom(){
  S.home = S.home || {};
  const slots = Object.entries(HOME_SPOTS).map(([k, [x, y, w, h]]) => {
    const d = S.home[k] && decorOwned(S.home[k]) && decorOf(S.home[k]);
    if (!d && !HOME_EDIT) return "";
    return `<button class="hslot ${d ? "has" : ""} ${HOME_EDIT ? "edit" : ""}" data-hslot="${k}" style="left:${x}%;top:${y / 1.2}%;width:${w}%;height:${h / 1.2}%" ${HOME_EDIT ? "" : "tabindex=-1"} aria-label="${HOME_SPOT_NAMES[k]}">${d ? decorArt(d) : `<span>＋</span>`}</button>`;
  }).join("");
  return `<div class="home-room ${HOME_EDIT ? "editing" : ""}">${HOME_BG}${slots}
    <div id="h-bulan" class="who"></div>
    <div class="h-chip lv">Lv.${levelOf(S.exp)}</div><div class="h-chip drops">💧 ${S.drops}</div>
    <button class="h-chip edit-btn" id="h-edit">${HOME_EDIT ? "できた" : "模様がえ"}</button>
  </div>`;
}
function bindHomeRoom(rerender){
  $("#h-edit").addEventListener("click", () => { HOME_EDIT = !HOME_EDIT; rerender(); });
  app.querySelectorAll("[data-hslot]").forEach(b => b.addEventListener("click", () => { if (HOME_EDIT) pickDecor(b.dataset.hslot, rerender); }));
}
function pickDecor(slot, rerender){
  const earned = ROOM_ITEMS.filter(i => S.badges[i.badge]);
  const bought = HOME_DECOR.filter(d => S.owned.includes(d.id));
  const list = [...bought, ...earned];
  const used = Object.entries(S.home || {}).filter(([k]) => k !== slot).map(([, v]) => v);
  openModal(`<div class="h2" style="font-size:18px">${HOME_SPOT_NAMES[slot]}に置く</div>
    ${list.length ? `<div class="dpick">${list.map(d => `<button data-pick="${d.id}" class="${S.home[slot] === d.id ? "on" : ""}" ${used.includes(d.id) ? "disabled" : ""}><span>${decorArt(d)}</span>${esc(d.name)}${used.includes(d.id) ? "<small>ほかに置いてある</small>" : ""}</button>`).join("")}</div>`
      : `<p class="sub">まだ置ける飾りがないよ。実績をとると飾りが届くし、きせかえの「インテリア」でも買える。</p>`}
    <div class="row" style="margin-top:12px">${S.home[slot] ? `<button class="btn ghost" id="d-off">はずす</button>` : ""}<button class="btn ghost" data-close>とじる</button></div>`);
  document.querySelectorAll(".modal.show [data-pick]").forEach(b => b.addEventListener("click", () => {
    S.home[slot] = b.dataset.pick; save(); document.querySelector(".modal.show [data-close]").click(); rerender();
  }));
  const off = document.querySelector(".modal.show #d-off");
  off && off.addEventListener("click", () => { delete S.home[slot]; save(); document.querySelector(".modal.show [data-close]").click(); rerender(); });
}
/* ショップの「インテリア」タブ */
function shopDecorHtml(){
  const cards = HOME_DECOR.map(d => {
    const own = S.owned.includes(d.id);
    return `<button class="item" data-decor="${d.id}"><div class="thumb decor-thumb">${decorArt(d)}</div>${esc(d.name)}<div class="cost">${own ? "持っている" : `💧${d.cost}`}</div></button>`;
  }).join("");
  return `<div class="items">${cards}</div><p class="sub" style="font-size:12px;margin:10px 0 0">買ったインテリアと、実績で届いた飾りは、ホームの「模様がえ」で部屋に置けるよ。</p>`;
}
function bindShopDecor(rerender){
  app.querySelectorAll("[data-decor]").forEach(b => b.addEventListener("click", () => {
    const d = HOME_DECOR.find(x => x.id === b.dataset.decor);
    if (S.owned.includes(d.id)) { toast("ホームの「模様がえ」で置けるよ"); return; }
    if (S.drops < d.cost) { toast(`月のしずくがあと ${d.cost - S.drops} 足りない`); return; }
    openModal(`<div class="ritem-big">${decorArt(d)}</div><div class="h2" style="font-size:18px">${esc(d.name)}</div><div class="sub">💧${d.cost} で買う？（いま ${S.drops}）</div>
      <div class="row" style="margin-top:14px"><button class="btn ghost" data-close>やめる</button><button class="btn" id="decor-buy">買う</button></div>`);
    document.querySelector(".modal.show #decor-buy").addEventListener("click", () => {
      if (S.drops < d.cost || S.owned.includes(d.id)) return;
      S.drops -= d.cost; S.owned.push(d.id); save();
      document.querySelector(".modal.show [data-close]").click();
      toast(`「${d.name}」を買った。ホームの「模様がえ」で置けるよ`);
      const got = checkBadges(); rerender(); showBadges(got);
    });
  }));
}

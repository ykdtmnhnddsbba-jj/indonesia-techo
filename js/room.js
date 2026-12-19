/* 月下図書室 飾り部屋
   実績を解除すると、その実績に結びついた飾りが部屋に届く。
   ROOM_ITEMS の1つ: { id, name, badge(実績ID), spot(置き場所), art+o(js/room-art.js の絵), img(任意: 差しかえ画像のパス) }
   絵を差しかえるときは img/room/<id>.webp などを置いて img: "img/room/<id>.webp" を書く。 */
"use strict";
const ROOM_ITEMS = [
  // 壁（タペストリー・額・時計）
  { id: "tp-moon",   name: "満月のタペストリー",     badge: "words100",   spot: "w0", art: "tapestry", o: { cloth: "plum", emblem: "full", pattern: "stars" } },
  { id: "tp-book",   name: "書物のタペストリー",     badge: "words200",   spot: "w1", art: "tapestry", o: { cloth: "night", emblem: "book", pattern: "stripe" } },
  { id: "tp-flower", name: "夜咲く花のタペストリー", badge: "words300",   spot: "w2", art: "tapestry", o: { cloth: "rose", emblem: "flower", pattern: "dots" } },
  { id: "tp-star",   name: "一番星のタペストリー",   badge: "wordsAll",   spot: "w3", art: "tapestry", o: { cloth: "sage", emblem: "star", pattern: "stars" } },
  { id: "tp-cat",    name: "黒猫のタペストリー",     badge: "genreGold5", spot: "w4", art: "tapestry", o: { cloth: "ink", emblem: "cat", pattern: "stars" } },
  { id: "tp-crown",  name: "王冠のタペストリー",     badge: "genreGoldAll", spot: "w5", art: "tapestry", o: { cloth: "plum", emblem: "crown", pattern: "stripe", metal: "gold" } },
  { id: "fr-map",    name: "星図の額",               badge: "visit60",    spot: "w6", art: "frame", o: { emblem: "map" } },
  { id: "clock",     name: "月の振り子時計",         badge: "streak14",   spot: "w7", art: "clock" },
  // 棚（トロフィー）
  { id: "tr-first",  name: "はじまりの杯",           badge: "first",      spot: "s0", art: "trophy", o: { metal: "bronze", shape: "cup", emblem: "book" } },
  { id: "tr-10",     name: "十冊のトロフィー",       badge: "lessons10",  spot: "s1", art: "trophy", o: { metal: "bronze", shape: "tall", emblem: "10" } },
  { id: "tr-20",     name: "二十冊のトロフィー",     badge: "lessons20",  spot: "s2", art: "trophy", o: { metal: "silver", shape: "cup", emblem: "20" } },
  { id: "tr-30",     name: "三十冊のトロフィー",     badge: "lessons30",  spot: "s3", art: "trophy", o: { metal: "silver", shape: "tall", emblem: "30" } },
  { id: "tr-perfect",name: "満点の星",               badge: "perfect5",   spot: "s4", art: "trophy", o: { metal: "silver", shape: "star" } },
  { id: "tr-word",   name: "千のことばの杯",         badge: "correct1000",spot: "s5", art: "trophy", o: { metal: "gold", shape: "tall", emblem: "quill" } },
  { id: "tr-lv",     name: "Lv.20 の杯",             badge: "level20",    spot: "s6", art: "trophy", o: { metal: "gold", shape: "cup", emblem: "crown" } },
  { id: "tr-all",    name: "図書室の主の月",         badge: "lessonsAll", spot: "s7", art: "trophy", o: { metal: "gold", shape: "moon" } },
  { id: "tr-fullmoon",name: "満月の図書室の星",      badge: "chapterAll", spot: "s8", art: "trophy", o: { metal: "gold", shape: "star" } },
  // 棚（盾）
  { id: "sh-1", name: "第1章の盾", badge: "chapter1", spot: "s9",  art: "shield", o: { metal: "bronze", cloth: "plum",  shape: "heater", emblem: "moon" } },
  { id: "sh-2", name: "第2章の盾", badge: "chapter2", spot: "s10", art: "shield", o: { metal: "bronze", cloth: "night", shape: "round",  emblem: "star" } },
  { id: "sh-3", name: "第3章の盾", badge: "chapter3", spot: "s11", art: "shield", o: { metal: "silver", cloth: "sage",  shape: "arch",   emblem: "cat" } },
  { id: "sh-4", name: "第4章の盾", badge: "chapter4", spot: "s12", art: "shield", o: { metal: "silver", cloth: "rose",  shape: "heater", emblem: "key" } },
  { id: "sh-5", name: "第5章の盾", badge: "chapter5", spot: "s13", art: "shield", o: { metal: "gold",   cloth: "night", shape: "round",  emblem: "quill" } },
  { id: "sh-6", name: "第6章の盾", badge: "chapter6", spot: "s14", art: "shield", o: { metal: "gold",   cloth: "plum",  shape: "arch",   emblem: "full" } },
  { id: "sh-50",name: "五十夜の盾", badge: "streak50", spot: "s15", art: "shield", o: { metal: "violet", cloth: "ink",  shape: "heater", emblem: "spark" } },
  // 棚（アクセサリー）
  { id: "ac-brooch", name: "七夜のブローチ",         badge: "streak7",    spot: "s16", art: "brooch", o: { metal: "gold", emblem: "star" } },
  { id: "ac-ribbon", name: "衣装持ちのリボン",       badge: "dress3",     spot: "s17", art: "ribbon", o: { cloth: "rose" } },
  { id: "ac-key",    name: "常連さんの鍵",           badge: "visit30",    spot: "s18", art: "key", o: { metal: "gold" } },
  { id: "ac-hairpin",name: "夜ふかしの星かんざし",   badge: "owl",        spot: "s19", art: "hairpin", o: { metal: "gold" } },
  { id: "ac-pendant",name: "三日月のペンダント",     badge: "streak30",   spot: "s20", art: "pendant", o: { metal: "gold" } },
  { id: "ac-watch",  name: "百日の懐中時計",         badge: "visit100",   spot: "s21", art: "watch", o: { metal: "gold" } },
  { id: "ac-tiara",  name: "衣装部屋のティアラ",     badge: "dressAll",   spot: "s22", art: "tiara", o: { metal: "silver" } },
  { id: "ac-crown",  name: "百夜の王冠",             badge: "streak100",  spot: "s23", art: "crown", o: { metal: "gold" } },
  // 机
  { id: "candle",    name: "読書のろうそく",         badge: "three",      spot: "d0", art: "candle" },
  { id: "hourglass", name: "三夜の砂時計",           badge: "streak3",    spot: "d1", art: "hourglass" },
  { id: "quill",     name: "羽ペンとインク",         badge: "correct100", spot: "d2", art: "quill" },
  { id: "teacup",    name: "特訓のあとの紅茶",       badge: "drill1",     spot: "d3", art: "teacup" },
  { id: "musicbox",  name: "満月のオルゴール",       badge: "perfect",    spot: "d4", art: "musicbox" },
  { id: "crystal",   name: "単語帳の水晶玉",         badge: "book10",     spot: "d5", art: "crystal" },
  { id: "starjar",   name: "星のかけらのびん",       badge: "conquer10",  spot: "d6", art: "starjar" },
  { id: "moonlamp",  name: "月のランプ",             badge: "level10",    spot: "d7", art: "moonlamp" },
  { id: "globe",     name: "夜空の地球儀",           badge: "gen-place-gold", spot: "d8", art: "globe" },
  // 床
  { id: "plant",     name: "月見草の鉢",             badge: "visit10",    spot: "f0", art: "plant" },
  { id: "lantern",   name: "苦手ノートのランタン",   badge: "notebook",   spot: "f1", art: "lantern" },
  { id: "catbed",    name: "黒猫のクッション",       badge: "gen-animal-gold", spot: "f2", art: "catbed" },
  { id: "telescope", name: "星見の望遠鏡",           badge: "drops5000",  spot: "f3", art: "telescope" }
];
/* 置き場所（部屋の絵は 100×ROOM_H。x, y, 幅, 高さ） */
const ROOM_H = 214;
const ROOM_SPOTS = (() => {
  const s = {};
  [[3, 6], [18, 6], [69, 6], [84, 6], [3, 31], [18, 31], [69, 31], [84, 31]].forEach(([x, y], i) => s["w" + i] = [x, y, 13, 21]);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s["s" + (r * 6 + c)] = [7.5 + c * 14.4, 69 + r * 21.5, 13, 17];
  [[16, 155], [33, 155], [54, 155], [71, 155]].forEach(([x, y], i) => s["d" + i] = [x, y, 13, 13.5]);
  [[9, 172.5], [26.5, 172.5], [44, 172.5], [61.5, 172.5], [79, 172.5]].forEach(([x, y], i) => s["d" + (i + 4)] = [x, y, 13, 14]);
  [[2, 194], [20, 194], [64, 194], [82, 194]].forEach(([x, y], i) => s["f" + i] = [x, y, 16, 17]);
  return s;
})();
const roomItemOfBadge = id => ROOM_ITEMS.find(i => i.badge === id);
const roomBadge = it => BADGES.find(b => b.id === it.badge);
function roomArt(it){ return it.img ? `<img src="${it.img}" alt="">` : roomArtSvg(it); }

const ROOM_BG = `<svg class="room-bg" viewBox="0 0 100 214" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="rbWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1628"/><stop offset="1" stop-color="#2a1f38"/></linearGradient>
    <linearGradient id="rbWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3046"/><stop offset="1" stop-color="#2a1a28"/></linearGradient>
    <linearGradient id="rbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1430"/><stop offset="1" stop-color="#2b2350"/></linearGradient>
    <radialGradient id="rbGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient>
    <pattern id="rbPaper" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M4 0v8" stroke="#ffffff" stroke-opacity=".025" stroke-width="2"/></pattern>
  </defs>
  <rect width="100" height="214" fill="url(#rbWall)"/><rect width="100" height="60" fill="url(#rbPaper)"/>
  <path d="M35 40V18a15 15 0 0 1 30 0V40Z" fill="url(#rbSky)" stroke="#6e5a4a" stroke-width="1.2"/>
  <circle cx="56" cy="16" r="9" fill="url(#rbGlow)"/><path d="M58 10a6 6 0 1 0 3 9a4.8 4.8 0 1 1 -3 -9Z" fill="#f1e4b8"/>
  <circle cx="41" cy="14" r=".5" fill="#fff"/><circle cx="45" cy="28" r=".4" fill="#fff"/><circle cx="60" cy="31" r=".5" fill="#fff"/><circle cx="40" cy="34" r=".35" fill="#fff"/>
  <path d="M50 4V40M35 27H65" stroke="#6e5a4a" stroke-width=".8"/>
  <rect x="33" y="40" width="34" height="2.4" rx=".6" fill="#5a3d52"/>
  <path d="M33 4q-3 18 2 38M67 4q3 18 -2 38" stroke="#4b3260" stroke-width="3" fill="none"/>
  <rect x="0" y="55" width="100" height="8" fill="#241a30"/><rect x="0" y="54.4" width="100" height=".8" fill="#5a4560"/>
  <rect x="4" y="64" width="92" height="88" rx="1.5" fill="url(#rbWood)"/><rect x="6" y="66" width="88" height="84" fill="#1a1220"/>
  ${[0, 1, 2, 3].map(r => `<rect x="5" y="${85.5 + r * 21.5}" width="90" height="2.2" fill="#5a3d52"/>`).join("")}
  <path d="M4 64h92l-3-3h-86Z" fill="#5a3d52"/>
  <rect x="12" y="155" width="76" height="31" fill="#2a1d30"/><rect x="12" y="155" width="76" height="1.2" fill="#4a3046"/>
  <rect x="14" y="167.6" width="72" height="1.8" rx=".5" fill="#5a3d52"/><rect x="12" y="155" width="2" height="31" fill="#4a3046"/><rect x="86" y="155" width="2" height="31" fill="#4a3046"/>
  <rect x="5" y="185.5" width="90" height="2.8" rx=".8" fill="#5a3d52"/><rect x="7" y="188" width="86" height="9" fill="url(#rbWood)"/>
  <rect x="0" y="197" width="100" height="17" fill="#191220"/><path d="M0 197h100" stroke="#3a2a42" stroke-width=".6"/>
  <ellipse cx="50" cy="208" rx="30" ry="4" fill="#3b2758" opacity=".55"/>
</svg>`;

let ROOM_ZOOM = null;
function renderRoom(){
  const n = ROOM_ITEMS.filter(i => S.badges[i.badge]).length;
  return `<div class="card room-card"><div class="row" style="justify-content:space-between"><b>飾り部屋</b><span class="sub">${n} / ${ROOM_ITEMS.length}</span></div>
    <p class="sub" style="margin:4px 0 10px;font-size:13px">実績をとると飾りが届くよ。点線の飾りをタップすると、手に入れ方がわかる。</p>
    <div class="room">${ROOM_BG}${ROOM_ITEMS.map(it => {
      const [x, y, w, h] = ROOM_SPOTS[it.spot] || [0, 0, 10, 10];
      const got = S.badges[it.badge];
      return `<button class="rslot ${got ? "got" : ""}" data-ritem="${it.id}" style="left:${x}%;top:${y / ROOM_H * 100}%;width:${w}%;height:${h / ROOM_H * 100}%" aria-label="${esc(it.name)}"><span class="${got ? "" : "ghost"}">${roomArt(it)}</span></button>`;
    }).join("")}</div></div>`;
}
function bindRoom(){
  app.querySelectorAll("[data-ritem]").forEach(b => b.addEventListener("click", () => openRoomItem(b.dataset.ritem)));
}
function openRoomItem(id){
  const it = ROOM_ITEMS.find(i => i.id === id), b = roomBadge(it);
  const got = S.badges[it.badge];
  const pr = b && b.p ? b.p(S) : [got ? 1 : 0, 1];
  const pct = Math.min(100, Math.round(pr[0] / pr[1] * 100));
  openModal(`<div class="sub">${got ? "飾り部屋" : "まだ届いていない飾り"}</div>
    <div class="ritem-big ${got ? "" : "ghost"}">${roomArt(it)}</div>
    <div class="h2">${got ? esc(it.name) : "？？？"}</div>
    <div class="sub">${got ? `${esc(got)} に届いた` : "手に入れ方"}：実績「${esc(b ? b.n : it.badge)}」 ${b ? esc(b.d) : ""}</div>
    ${got ? "" : `<div class="tbar" style="height:8px;margin:12px 8px 4px"><i style="width:${pct}%"></i></div><div class="sub">${Math.min(pr[0], pr[1])} / ${pr[1]}（${pct}%）</div>`}
    <button class="btn" style="margin-top:16px" data-close>${got ? "とじる" : "がんばる"}</button>`);
}

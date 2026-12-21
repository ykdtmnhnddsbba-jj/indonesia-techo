/* 月下図書室 飾り部屋
   実績を解除すると、その実績に結びついた飾りが部屋に届く。
   ROOM_ITEMS の1つ: { id, name, badge(実績ID), spot(置き場所) }
   絵は img/room/<id>.webp と、一覧用の小さい img/room/t/<id>.webp（作り方は tools/room-art/） */
"use strict";
const ROOM_ITEMS = [
  // 壁（タペストリー・額・時計）
  { id: "tp-moon",   name: "満月のタペストリー",     badge: "words100",   spot: "w0" },
  { id: "tp-book",   name: "書物のタペストリー",     badge: "words200",   spot: "w1" },
  { id: "tp-flower", name: "夜咲く花のタペストリー", badge: "words300",   spot: "w2" },
  { id: "tp-star",   name: "一番星のタペストリー",   badge: "wordsAll",   spot: "w3" },
  { id: "tp-cat",    name: "黒猫のタペストリー",     badge: "genreGold5", spot: "w4" },
  { id: "tp-crown",  name: "王冠のタペストリー",     badge: "genreGoldAll", spot: "w5" },
  { id: "fr-map",    name: "星図の額",               badge: "visit60",    spot: "w6" },
  { id: "clock",     name: "月の振り子時計",         badge: "streak14",   spot: "w7" },
  // 棚（トロフィー）
  { id: "tr-first",  name: "はじまりの杯",           badge: "first",      spot: "s0" },
  { id: "tr-10",     name: "十冊のトロフィー",       badge: "lessons10",  spot: "s1" },
  { id: "tr-20",     name: "二十冊のトロフィー",     badge: "lessons20",  spot: "s2" },
  { id: "tr-30",     name: "三十冊のトロフィー",     badge: "lessons30",  spot: "s3" },
  { id: "tr-perfect",name: "満点の星",               badge: "perfect5",   spot: "s4" },
  { id: "tr-word",   name: "千のことばの杯",         badge: "correct1000",spot: "s5" },
  { id: "tr-lv",     name: "Lv.20 の杯",             badge: "level20",    spot: "s6" },
  { id: "tr-all",    name: "図書室の主の月",         badge: "lessonsAll", spot: "s7" },
  { id: "tr-fullmoon",name: "満月の図書室の星",      badge: "chapterAll", spot: "s8" },
  // 棚（盾）
  { id: "sh-1", name: "第1章の盾", badge: "chapter1", spot: "s9",  art: "shield", o: { metal: "bronze", cloth: "plum",  shape: "heater", emblem: "moon" } },
  { id: "sh-2", name: "第2章の盾", badge: "chapter2", spot: "s10" },
  { id: "sh-3", name: "第3章の盾", badge: "chapter3", spot: "s11" },
  { id: "sh-4", name: "第4章の盾", badge: "chapter4", spot: "s12" },
  { id: "sh-5", name: "第5章の盾", badge: "chapter5", spot: "s13" },
  { id: "sh-6", name: "第6章の盾", badge: "chapter6", spot: "s14" },
  { id: "sh-50",name: "五十夜の盾", badge: "streak50", spot: "s15" },
  // 棚（アクセサリー）
  { id: "ac-brooch", name: "七夜のブローチ",         badge: "streak7",    spot: "s16" },
  { id: "ac-ribbon", name: "衣装持ちのリボン",       badge: "dress3",     spot: "s17" },
  { id: "ac-key",    name: "常連さんの鍵",           badge: "visit30",    spot: "s18" },
  { id: "ac-hairpin",name: "夜ふかしの星かんざし",   badge: "owl",        spot: "s19" },
  { id: "ac-pendant",name: "三日月のペンダント",     badge: "streak30",   spot: "s20" },
  { id: "ac-watch",  name: "百日の懐中時計",         badge: "visit100",   spot: "s21" },
  { id: "ac-tiara",  name: "衣装部屋のティアラ",     badge: "dressAll",   spot: "s22" },
  { id: "ac-crown",  name: "百夜の王冠",             badge: "streak100",  spot: "s23" },
  // 机
  { id: "candle",    name: "読書のろうそく",         badge: "three",      spot: "d0" },
  { id: "hourglass", name: "三夜の砂時計",           badge: "streak3",    spot: "d1" },
  { id: "quill",     name: "羽ペンとインク",         badge: "correct100", spot: "d2" },
  { id: "teacup",    name: "特訓のあとの紅茶",       badge: "drill1",     spot: "d3" },
  { id: "musicbox",  name: "満月のオルゴール",       badge: "perfect",    spot: "d4" },
  { id: "crystal",   name: "単語帳の水晶玉",         badge: "book10",     spot: "d5" },
  { id: "starjar",   name: "星のかけらのびん",       badge: "conquer10",  spot: "d6" },
  { id: "moonlamp",  name: "月のランプ",             badge: "level10",    spot: "d7" },
  { id: "globe",     name: "夜空の地球儀",           badge: "gen-place-gold", spot: "d8" },
  // 床
  { id: "plant",     name: "月見草の鉢",             badge: "visit10",    spot: "f0" },
  { id: "lantern",   name: "苦手ノートのランタン",   badge: "notebook",   spot: "f1" },
  { id: "catbed",    name: "黒猫のクッション",       badge: "gen-animal-gold", spot: "f2" },
  { id: "telescope", name: "星見の望遠鏡",           badge: "drops5000",  spot: "f3" }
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
const roomArt = (it, big) => decorArt(it, big);

const roomBg = () => `<img class="room-bg" src="${roomPic("trophy-room")}" alt="" decoding="async">`;

let ROOM_ZOOM = null;
function renderRoom(){
  const n = ROOM_ITEMS.filter(i => S.badges[i.badge]).length;
  return `<div class="card room-card"><div class="row" style="justify-content:space-between"><b>飾り部屋</b><span class="sub">${n} / ${ROOM_ITEMS.length}</span></div>
    <p class="sub" style="margin:4px 0 10px;font-size:13px">実績をとると飾りが届くよ。影になっている飾りをタップすると、手に入れ方がわかる。</p>
    <div class="room">${roomBg()}${ROOM_ITEMS.map(it => {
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
    <div class="ritem-big ${got ? "" : "ghost"}">${roomArt(it, true)}</div>
    <div class="h2">${got ? esc(it.name) : "？？？"}</div>
    <div class="sub">${got ? `${esc(got)} に届いた` : "手に入れ方"}：実績「${esc(b ? b.n : it.badge)}」 ${b ? esc(b.d) : ""}</div>
    ${got ? "" : `<div class="tbar" style="height:8px;margin:12px 8px 4px"><i style="width:${pct}%"></i></div><div class="sub">${Math.min(pr[0], pr[1])} / ${pr[1]}（${pct}%）</div>`}
    <button class="btn" style="margin-top:16px" data-close>${got ? "とじる" : "がんばる"}</button>`);
}

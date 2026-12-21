/* 月下図書室 ホーム（Bulan の家）
   ・部屋は4つ（HOME_ROOMS）。レベルでひらく。部屋ごとに雰囲気がちがい、テーマの色（CSS 変数）でも変わる
   ・部屋の作り（天井・壁紙・床・カーテン・窓枠・照明・ラグ・棚）は HOME_LAYERS から1つずつ選ぶ
   ・置き場所（天井2・壁2・3段棚の上中下・床2・ペット）には、その場所に合う飾りだけ置ける
     場所の種類は decorKind(d)：d.kind があればそれ、なければ art で決める（HANG_ART は天井）
     飾り = 実績で届いた飾り（js/room.js）＋ ショップで買ったインテリア（HOME_DECOR）
   ・保存: S.home = { cur: 部屋ID, rooms: { 部屋ID: { layers: { wall: ID, … }, slots: { w0: 飾りID, … } } } }
     買ったものは S.owned に "decor-…" / "hl-…" で入る */
"use strict";
const HOME_ROOMS = [
  { id: "study",  name: "月の書斎",       lv: 1,  d: "Bulan のいつもの部屋",
    def: { ceiling: "hl-ceil-plain", shelf: "hl-shelf-wood", wall: "hl-wall-stripe", floor: "hl-floor-plank", curtain: "hl-cur-drape", window: "hl-win-arch", light: "hl-light-none", rug: "hl-rug-persia" }, tint: null },
  { id: "nook",   name: "陽だまりの読書室", lv: 4,  d: "本に囲まれた、あたたかい小部屋",
    def: { ceiling: "hl-ceil-beam", shelf: "hl-shelf-wood", wall: "hl-wall-books", floor: "hl-floor-plank", curtain: "hl-cur-drape", window: "hl-win-square", light: "hl-light-pendant0", rug: "hl-rug-geo" }, tint: ["#ffb060", .10] },
  { id: "attic",  name: "星見の屋根裏",   lv: 7,  d: "天窓から星が見える2階",
    def: { ceiling: "hl-ceil-beam", shelf: "hl-shelf-wood", wall: "hl-wall-wood", floor: "hl-floor-plank", curtain: "hl-cur-none", window: "hl-win-round", light: "hl-light-none", rug: "hl-rug-none" }, tint: ["#5a7cff", .12], roof: true },
  { id: "vault",  name: "ろうそくの地下書庫", lv: 10, d: "古い本が眠る、ひんやりした地下",
    def: { ceiling: "hl-ceil-vault", shelf: "hl-shelf-wood", wall: "hl-wall-brick", floor: "hl-floor-stone", curtain: "hl-cur-none", window: "hl-win-small", light: "hl-light-lantern0", rug: "hl-rug-none" }, tint: ["#ff8a3a", .08], dark: true }
];
/* 部屋の作り。cost 0 ははじめから持っている */
const HOME_LAYERS = [
  // 天井
  { id: "hl-ceil-plain", cat: "ceiling", name: "しっくいの天井", cost: 0 },
  { id: "hl-ceil-beam",  cat: "ceiling", name: "木の梁の天井", cost: 0 },
  { id: "hl-ceil-vault", cat: "ceiling", name: "石のアーチ天井", cost: 0 },
  { id: "hl-ceil-coffer",cat: "ceiling", name: "金ぶちの格天井", cost: 600 },
  { id: "hl-ceil-stars", cat: "ceiling", name: "星空の天井", cost: 900 },
  { id: "hl-ceil-fresco",cat: "ceiling", name: "月と雲の天井画", cost: 1500 },
  // 棚
  { id: "hl-shelf-wood",   cat: "shelf", name: "木の3段棚", cost: 0 },
  { id: "hl-shelf-white",  cat: "shelf", name: "白い3段棚", cost: 500 },
  { id: "hl-shelf-gothic", cat: "shelf", name: "金ぶちのアーチ棚", cost: 1000 },
  // 壁紙
  { id: "hl-wall-stripe", cat: "wall", name: "しずかな縦じま", cost: 0 },
  { id: "hl-wall-books",  cat: "wall", name: "本棚の壁", cost: 0 },
  { id: "hl-wall-wood",   cat: "wall", name: "板張りの壁", cost: 0 },
  { id: "hl-wall-brick",  cat: "wall", name: "レンガの壁", cost: 0 },
  { id: "hl-wall-stars",  cat: "wall", name: "星くずの壁紙", cost: 400 },
  { id: "hl-wall-rose",   cat: "wall", name: "ばら色ストライプ", cost: 500 },
  { id: "hl-wall-damask", cat: "wall", name: "金のダマスク", cost: 800 },
  { id: "hl-wall-moon",   cat: "wall", name: "月の満ち欠けの壁紙", cost: 1200 },
  // 床
  { id: "hl-floor-plank", cat: "floor", name: "木の床", cost: 0 },
  { id: "hl-floor-stone", cat: "floor", name: "石だたみ", cost: 0 },
  { id: "hl-floor-check", cat: "floor", name: "市松もようの床", cost: 400 },
  { id: "hl-floor-herring", cat: "floor", name: "ヘリンボーンの床", cost: 700 },
  { id: "hl-floor-carpet", cat: "floor", name: "すみれ色のじゅうたん", cost: 1000 },
  // カーテン
  { id: "hl-cur-drape",  cat: "curtain", name: "いつものカーテン", cost: 0 },
  { id: "hl-cur-none",   cat: "curtain", name: "カーテンなし", cost: 0 },
  { id: "hl-cur-lace",   cat: "curtain", name: "レースのカーテン", cost: 400 },
  { id: "hl-cur-stars",  cat: "curtain", name: "星空のカーテン", cost: 800 },
  { id: "hl-cur-velvet", cat: "curtain", name: "ベルベットのカーテン", cost: 1200 },
  // 窓枠
  { id: "hl-win-arch",   cat: "window", name: "アーチの窓", cost: 0 },
  { id: "hl-win-square", cat: "window", name: "四角い格子窓", cost: 0 },
  { id: "hl-win-round",  cat: "window", name: "まるい天窓", cost: 0 },
  { id: "hl-win-small",  cat: "window", name: "明かり取りの小窓", cost: 0 },
  { id: "hl-win-gothic", cat: "window", name: "三つ並びの尖塔窓", cost: 1000 },
  { id: "hl-win-stained",cat: "window", name: "月のステンドグラス", cost: 2000 },
  // 照明・天井
  { id: "hl-light-none",     cat: "light", name: "照明なし", cost: 0 },
  { id: "hl-light-pendant0", cat: "light", name: "ちいさなペンダントライト", cost: 0 },
  { id: "hl-light-lantern0", cat: "light", name: "つり下げランタン", cost: 0 },
  { id: "hl-light-garland",  cat: "light", name: "星のガーランド", cost: 600 },
  { id: "hl-light-moon",     cat: "light", name: "三日月のつりランプ", cost: 1200 },
  { id: "hl-light-chandelier", cat: "light", name: "ろうそくのシャンデリア", cost: 2200 },
  // ラグ
  { id: "hl-rug-none",     cat: "rug", name: "ラグなし", cost: 0 },
  { id: "hl-rug-persia",   cat: "rug", name: "ペルシャ風のすみれ紋ラグ", cost: 0 },
  { id: "hl-rug-geo",      cat: "rug", name: "金ふちの幾何学ラグ", cost: 0 },
  { id: "hl-rug-moonstar", cat: "rug", name: "月と星の円形ラグ", cost: 600 },
  { id: "hl-rug-phases",   cat: "rug", name: "月の満ち欠けラグ", cost: 900 },
  { id: "hl-rug-chart",    cat: "rug", name: "星座の天球儀ラグ", cost: 1200 }
];
const LAYER_CATS = [["ceiling", "天井"], ["wall", "壁紙"], ["floor", "床"], ["curtain", "カーテン"], ["window", "窓枠"], ["light", "照明"], ["rug", "ラグ"], ["shelf", "棚"]];
/* 置き物（ショップ） */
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
  { id: "decor-crystal", name: "すみれ色の水晶",       cost: 2000, art: "crystal" },
  { id: "decor-lamp2",   name: "星のフロアランプ",     cost: 900,  art: "floorlamp", o: { cloth: "night" } },
  { id: "decor-map",     name: "星図の額（小）",       cost: 600,  art: "frame", o: { emblem: "map", cloth: "ink" } },
  { id: "decor-books2",  name: "古い魔導書の山",       cost: 500,  art: "bookstack" },
  // 天井から吊るすもの
  { id: "decor-h-plant",  name: "つり下げのアイビー",   cost: 400,  art: "h-plant", kind: "ceiling" },
  { id: "decor-h-mobile", name: "三日月のモビール",     cost: 500,  art: "h-mobile", kind: "ceiling" },
  { id: "decor-h-chime",  name: "星のウィンドチャイム", cost: 600,  art: "h-chime", kind: "ceiling" },
  { id: "decor-h-dream",  name: "ドリームキャッチャー", cost: 700,  art: "h-dream", kind: "ceiling" },
  { id: "decor-h-lantern",name: "星のランタン",         cost: 800,  art: "h-lantern", kind: "ceiling" },
  { id: "decor-h-cage",   name: "鳥かごのランプ",       cost: 1100, art: "h-cage", kind: "ceiling" },
  // 棚の小物
  { id: "decor-teacup",   name: "月のティーカップ",     cost: 300,  art: "teacup", kind: "shelf" },
  { id: "decor-candle",   name: "金の燭台",             cost: 400,  art: "candle", kind: "shelf" },
  { id: "decor-hourglass",name: "星の砂時計",           cost: 600,  art: "hourglass", kind: "shelf" },
  { id: "decor-starjar",  name: "星くずのびん",         cost: 700,  art: "starjar", kind: "shelf" },
  { id: "decor-musicbox", name: "ばら色のオルゴール",   cost: 1000, art: "musicbox", kind: "shelf" }
];
/* 天井から吊るすものの絵（上から糸で下がる。viewBox 60×100） */
const HANG_ART = {
  "h-plant": () => `<path d="M30 0V30" stroke="#8a7a6a" stroke-width="1"/><path d="M30 30L16 42M30 30L44 42M30 30V42" stroke="#8a7a6a" stroke-width=".8"/><path d="M14 42h32l-4 14h-24Z" fill="#5b3d82"/><rect x="13" y="41" width="34" height="3" rx="1" style="fill:var(--moon)" opacity=".8"/>${[[18, 58, 74], [24, 60, 88], [36, 60, 92], [43, 57, 70], [30, 58, 82]].map(([x, y, l]) => `<path d="M${x} ${y}q${x < 30 ? -6 : 6} ${(l - y) / 2} 0 ${l - y}" stroke="#4d6b66" stroke-width="1.4" fill="none"/>${[0, 1, 2, 3].map(i => `<ellipse cx="${x + (x < 30 ? -3 : 3) * Math.sin(i)}" cy="${y + (l - y) * (i + 1) / 4.2}" rx="3" ry="2" fill="#6f9089" transform="rotate(${i * 40} ${x} ${y + (l - y) * (i + 1) / 4.2})"/>`).join("")}`).join("")}`,
  "h-mobile": () => `<path d="M30 0V22" stroke="#cbbde0" stroke-width=".8"/><path d="M8 24Q30 18 52 24" stroke="url(#hgm)" stroke-width="1.6" fill="none"/><path d="M8 24V50M30 21V64M52 24V44" stroke="#cbbde0" stroke-width=".6"/><path d="M33 60a8 8 0 1 0 5 13a6.4 6.4 0 1 1 -5 -13Z" fill="url(#hgm)"/>${[[8, 54], [52, 48]].map(([x, y]) => `<path d="M${x} ${y - 5}L${x + 1.5} ${y - 1.5}L${x + 5} ${y - 1}L${x + 2.3} ${y + 1.3}L${x + 3} ${y + 5}L${x} ${y + 3}L${x - 3} ${y + 5}L${x - 2.3} ${y + 1.3}L${x - 5} ${y - 1}L${x - 1.5} ${y - 1.5}Z" fill="#f1e4b8"/>`).join("")}<circle cx="18" cy="40" r="2" fill="#b190e0"/><path d="M18 23V38" stroke="#cbbde0" stroke-width=".5"/><circle cx="42" cy="36" r="1.6" fill="#f1e4b8"/><path d="M42 22V34" stroke="#cbbde0" stroke-width=".5"/>`,
  "h-chime": () => `<path d="M30 0V16" stroke="#cbbde0" stroke-width=".8"/><path d="M14 22q16-10 32 0Z" fill="url(#hgm)"/>${[16, 23, 30, 37, 44].map((x, i) => `<path d="M${x} 22V${30 + i % 2 * 4}" stroke="#cbbde0" stroke-width=".5"/><rect x="${x - 1.2}" y="${30 + i % 2 * 4}" width="2.4" height="${20 + (i === 2 ? 8 : i % 2 * 4)}" rx="1.2" fill="#d3d3e2"/>`).join("")}<path d="M30 22V66" stroke="#cbbde0" stroke-width=".5"/><path d="M30 66L32 71L37 71.5L33 74.5L34.5 80L30 77L25.5 80L27 74.5L23 71.5L28 71Z" fill="#f1e4b8"/><path d="M30 80V90" stroke="#cbbde0" stroke-width=".5"/><path d="M26 90h8l-2 6h-4Z" fill="#b190e0"/>`,
  "h-dream": () => `<path d="M30 0V12" stroke="#cbbde0" stroke-width=".8"/><circle cx="30" cy="30" r="17" fill="none" stroke="url(#hgm)" stroke-width="2.4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4, b = (i + 3) * Math.PI / 4; return `<path d="M${30 + 17 * Math.cos(a)} ${30 + 17 * Math.sin(a)}L${30 + 17 * Math.cos(b)} ${30 + 17 * Math.sin(b)}" stroke="#cbbde0" stroke-width=".4"/>`; }).join("")}<circle cx="30" cy="30" r="3" fill="#b190e0"/>${[[16, 78], [30, 90], [44, 78]].map(([x, l]) => `<path d="M${x} ${x === 30 ? 47 : 42}V${l - 12}" stroke="#cbbde0" stroke-width=".5"/><circle cx="${x}" cy="${l - 13}" r="1.5" fill="#b190e0"/><path d="M${x} ${l - 11}q-4 6 0 12q4-6 0-12Z" fill="#efe6d8"/>`).join("")}`,
  "h-lantern": () => `<path d="M30 0V18" stroke="#8a7a6a" stroke-width="1"/><circle cx="30" cy="44" r="22" fill="#ffd77a" opacity=".16"/><path d="M22 22h16l-2-4h-12Z" fill="url(#hgm)"/><path d="M30 22L14 40L30 64L46 40Z" fill="#2b2238" stroke="url(#hgm)" stroke-width="1.4"/><path d="M30 28L20 40L30 56L40 40Z" fill="#ffd77a" opacity=".85"/><path d="M30 32L31.6 37.4L37 38L32.6 41L34 46.6L30 43.4L26 46.6L27.4 41L23 38L28.4 37.4Z" fill="#fff6d6"/><path d="M30 64V72" stroke="url(#hgm)" stroke-width="1.4"/><path d="M27 72h6l-3 6Z" fill="url(#hgm)"/>`,
  "h-cage": () => `<path d="M30 0V12" stroke="url(#hgm)" stroke-width="1"/><circle cx="30" cy="15" r="3" fill="none" stroke="url(#hgm)" stroke-width="1.2"/><circle cx="30" cy="48" r="24" fill="#ffd77a" opacity=".14"/><path d="M12 70V40q0-22 18-22q18 0 18 22V70Z" fill="none" stroke="url(#hgm)" stroke-width="1.4"/>${[18, 24, 30, 36, 42].map(x => `<path d="M${x} ${x === 30 ? 18 : 22 + Math.abs(30 - x) / 2}V70" stroke="url(#hgm)" stroke-width=".6"/>`).join("")}<path d="M12 44H48" stroke="url(#hgm)" stroke-width=".8"/><rect x="10" y="68" width="40" height="4" rx="1" fill="url(#hgm)"/><rect x="26" y="52" width="8" height="15" rx="1" fill="#efe6d8"/><path d="M30 52q4-6 0-11q-4 5 0 11Z" fill="#ffd77a"/><path d="M24 72l-4 6h20l-4-6" fill="url(#hgm)" opacity=".7"/>`
};
const hangSvg = (d) => `<svg viewBox="0 0 60 100" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hgm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4cc"/><stop offset=".5" stop-color="#e6c274"/><stop offset="1" stop-color="#a47a30"/></linearGradient></defs>${HANG_ART[d.art]()}</svg>`;
/* 置き場所の種類 */
const WALL_ARTS = ["tapestry", "frame", "clock", "mirror"];
const FLOOR_ARTS = ["plant", "catbed", "telescope", "lantern", "floorlamp", "cushion", "globe"];
const decorKind = d => d.kind || (HANG_ART[d.art] ? "ceiling" : WALL_ARTS.includes(d.art) ? "wall" : FLOOR_ARTS.includes(d.art) ? "floor" : "shelf");
const KIND_NAMES = { ceiling: "天井から吊るす", wall: "壁にかける", shelf: "棚に置く", floor: "床に置く", pet: "ペット" };
/* 置き場所。at = [左, 上, 幅, 高さ]（部屋の絵の 100×120 の座標） */
const HOME_SPOTS = {
  c0: { k: "ceiling", at: [23, 9, 15, 24], n: "天井（左）" }, c1: { k: "ceiling", at: [62, 9, 15, 24], n: "天井（右）" },
  w0: { k: "wall", at: [78, 13, 19, 22], n: "かべ（上）" }, w1: { k: "wall", at: [79, 39, 17, 19], n: "かべ（下）" },
  s0: { k: "shelf", at: [4, 26, 18, 12], n: "棚の上段" }, s1: { k: "shelf", at: [4, 42, 18, 12], n: "棚の中段" }, s2: { k: "shelf", at: [4, 58, 18, 13], n: "棚の下段" },
  f0: { k: "floor", at: [1, 77, 22, 24], n: "左のゆか" }, f1: { k: "floor", at: [76, 70, 23, 27], n: "右のゆか" },
  p0: { k: "pet", at: [21, 94, 18, 18], n: "ペットの場所" }
};
const layerOf = id => HOME_LAYERS.find(l => l.id === id);
const decorOf = id => HOME_DECOR.find(d => d.id === id) || ROOM_ITEMS.find(i => i.id === id);
const decorOwned = id => HOME_DECOR.some(d => d.id === id) ? S.owned.includes(id) : !!(ROOM_ITEMS.find(i => i.id === id) && S.badges[ROOM_ITEMS.find(i => i.id === id).badge]);
const layerOwned = id => { const l = layerOf(id); return !!l && (l.cost === 0 || S.owned.includes(id)); };
const decorArt = (d, k) => {
  if (d.img) return `<img src="${d.img}" alt="">`;
  if (HANG_ART[d.art]) return hangSvg(d);
  const svg = roomArtSvg(Object.assign({}, d, { id: "h" + d.id }));
  return k === "shelf" || k === "floor" ? svg.replace("<svg ", '<svg preserveAspectRatio="xMidYMax meet" ') : svg;
};
const roomOpen = r => levelOf(S.exp) >= r.lv;
let HOME_EDIT = false;

/* 前の版のラグ（まるい・四角い・星・三日月）は新しいラグにかえた。
   買っていた分は値段ぶんのしずくを返す（S.twin["rug:ID"] が返金ずみの印。端末どうしの同期でも二重に返さない）。
   置いていたラグは、その部屋のはじめのラグにもどる */
const OLD_RUGS = { "hl-rug-oval": 0, "hl-rug-rect0": 0, "hl-rug-star": 500, "hl-rug-moon": 1000 };
function rugMigrate(){
  let back = 0, changed = false;
  S.twin = S.twin || {};
  for (const [id, cost] of Object.entries(OLD_RUGS)) {
    const i = S.owned.indexOf(id);
    if (i >= 0) { S.owned.splice(i, 1); changed = true; if (cost && !S.twin["rug:" + id]) { S.drops += cost; back += cost; } }
    if (cost && i >= 0) S.twin["rug:" + id] = "refund";
  }
  const rooms = (S.home && S.home.rooms) || {};
  for (const r of Object.values(rooms)) if (r.layers && OLD_RUGS[r.layers.rug] != null) { delete r.layers.rug; changed = true; }
  if (changed && typeof save === "function") save();
  if (back && typeof toast === "function") setTimeout(() => toast(`ラグが新しくなったよ。買っていた分のしずく ${back} を返したよ`), 800);
}
function homeState(){
  rugMigrate();
  let h = S.home || {};
  if (!h.rooms) { const old = h; h = { cur: "study", rooms: { study: { layers: {}, slots: {} } } }; // 前の版（h0〜h5）を直す
    const map = { h0: "w0", h1: "w1", h2: "s0", h3: "s1", h4: "f0", h5: "f1" };
    for (const [k, v] of Object.entries(old)) if (map[k] && typeof v === "string") h.rooms.study.slots[map[k]] = v; }
  for (const r of HOME_ROOMS) h.rooms[r.id] = h.rooms[r.id] || { layers: {}, slots: {} };
  if (!HOME_ROOMS.some(r => r.id === h.cur) || !roomOpen(HOME_ROOMS.find(r => r.id === h.cur))) h.cur = "study";
  S.home = h;
  return h;
}
const roomDef = id => HOME_ROOMS.find(r => r.id === id);
function roomLayers(rid){
  const r = roomDef(rid), st = homeState().rooms[rid];
  const out = {};
  for (const [c] of LAYER_CATS) { const v = st.layers[c]; out[c] = v && layerOwned(v) ? v : r.def[c]; }
  return out;
}

/* ---------- 部屋の絵 ---------- */
const WINDOWS = {
  "hl-win-arch":   { box: [32, 10, 68, 50], d: "M32 50V28a18 18 0 0 1 36 0V50Z", bars: "M50 10V50M32 34H68" },
  "hl-win-square": { box: [31, 13, 69, 49], d: "M31 13H69V49H31Z", bars: "M50 13V49M31 31H69M40.5 13V49M59.5 13V49" },
  "hl-win-round":  { box: [33, 12, 67, 46], d: "M67 29a17 17 0 1 1 -34 0a17 17 0 1 1 34 0Z", bars: "M50 12V46M33 29H67" },
  "hl-win-small":  { box: [36, 11, 64, 25], d: "M36 11H64V25H36Z", bars: "M43 11V25M50 11V25M57 11V25" },
  "hl-win-gothic": { box: [27, 12, 73, 50], d: "M27 50V26q0-10 7.5-14q7.5 4 7.5 14V50ZM42.5 50V22q0-10 7.5-14q7.5 4 7.5 14V50ZM58 50V26q0-10 7.5-14q7.5 4 7.5 14V50Z", bars: "M27 36H42M42.5 33H57.5M58 36H73" },
  "hl-win-stained":{ box: [32, 10, 68, 50], d: "M32 50V28a18 18 0 0 1 36 0V50Z", bars: "M50 10V50M32 34H68M32 42H68M36 18L64 46M64 18L36 46", stained: true }
};
function wallPattern(id){
  switch (id) {
    case "hl-wall-books": return `<pattern id="pw-books" width="24" height="15" patternUnits="userSpaceOnUse"><rect width="24" height="15" style="fill:var(--card)"/>${[[0, 3, "#5b4a82"], [3, 2.4, "#2f4a6e"], [5.4, 3, "#6a3048"], [8.4, 2, "#3f5a4c"], [10.4, 3.2, "#7a5a36"], [13.6, 2.4, "#5b4a82"], [16, 3, "#2f5f63"], [19, 2.2, "#6a3048"], [21.2, 2.8, "#3f5a4c"]].map(([x, w, c], i) => `<rect x="${x + .2}" y="${3 + (i % 3)}" width="${w - .4}" height="${11 - (i % 3)}" fill="${c}" opacity=".75"/>`).join("")}<rect y="14" width="24" height="1" style="fill:var(--line)"/></pattern>`;
    case "hl-wall-wood": return `<pattern id="pw-wood" width="7" height="40" patternUnits="userSpaceOnUse"><rect width="7" height="40" style="fill:var(--card)"/><rect width=".5" height="40" style="fill:var(--line)"/><circle cx="4" cy="12" r=".5" style="fill:var(--line)"/></pattern>`;
    case "hl-wall-brick": return `<pattern id="pw-brick" width="12" height="6" patternUnits="userSpaceOnUse"><rect width="12" height="6" style="fill:var(--card)"/><path d="M0 .3H12M0 3.3H12M6 .3V3.3M0 3.3V6M12 3.3V6" style="stroke:var(--bg)" stroke-width=".6"/></pattern>`;
    case "hl-wall-stars": return `<pattern id="pw-stars" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" style="fill:var(--bg2)"/><path d="M3 1.5L3.4 2.6L4.5 3L3.4 3.4L3 4.5L2.6 3.4L1.5 3L2.6 2.6Z" style="fill:var(--moon)" opacity=".35"/><circle cx="9" cy="8.5" r=".5" style="fill:var(--moon)" opacity=".35"/><circle cx="7" cy="3" r=".3" style="fill:var(--moon)" opacity=".3"/></pattern>`;
    case "hl-wall-rose": return `<pattern id="pw-rose" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" style="fill:var(--bg2)"/><rect width="5" height="10" style="fill:var(--accent)" opacity=".16"/><rect x="7.2" width=".35" height="10" style="fill:var(--moon)" opacity=".4"/></pattern>`;
    case "hl-wall-damask": return `<pattern id="pw-damask" width="12" height="14" patternUnits="userSpaceOnUse"><rect width="12" height="14" style="fill:var(--bg2)"/><path d="M6 1Q9 5 6 7Q3 5 6 1ZM6 13Q9 9 6 7Q3 9 6 13ZM0 7Q3 11 0 14M12 7Q9 11 12 14M0 7Q3 3 0 0M12 7Q9 3 12 0" fill="none" style="stroke:var(--moon)" stroke-width=".45" opacity=".35"/><circle cx="6" cy="7" r=".7" style="fill:var(--moon)" opacity=".4"/></pattern>`;
    case "hl-wall-moon": return `<pattern id="pw-moon" width="14" height="13" patternUnits="userSpaceOnUse"><rect width="14" height="13" style="fill:var(--bg2)"/><path d="M4.5 2.5a2.4 2.4 0 1 0 1.8 4a1.9 1.9 0 1 1 -1.8 -4Z" style="fill:var(--moon)" opacity=".3"/><circle cx="11" cy="9.5" r="1.4" style="fill:var(--moon)" opacity=".22"/><circle cx="11" cy="3" r=".35" style="fill:var(--moon)" opacity=".4"/></pattern>`;
    default: return `<pattern id="pw-stripe" width="8" height="10" patternUnits="userSpaceOnUse"><rect width="8" height="10" style="fill:var(--bg2)"/><rect width="4" height="10" style="fill:var(--card)" opacity=".35"/></pattern>`;
  }
}
const WALL_PID = { "hl-wall-books": "pw-books", "hl-wall-wood": "pw-wood", "hl-wall-brick": "pw-brick", "hl-wall-stars": "pw-stars", "hl-wall-rose": "pw-rose", "hl-wall-damask": "pw-damask", "hl-wall-moon": "pw-moon" };
function floorPattern(id){
  switch (id) {
    case "hl-floor-stone": return `<pattern id="pf-stone" width="14" height="8" patternUnits="userSpaceOnUse"><rect width="14" height="8" style="fill:var(--card2)"/><path d="M0 .3H14M0 4.3H14M5 .3V4.3M11 4.3V8M2 4.3V8" style="stroke:var(--bg)" stroke-width=".7"/></pattern>`;
    case "hl-floor-check": return `<pattern id="pf-check" width="10" height="8" patternUnits="userSpaceOnUse"><rect width="10" height="8" style="fill:var(--card2)"/><rect width="5" height="4" style="fill:var(--bg)" opacity=".8"/><rect x="5" y="4" width="5" height="4" style="fill:var(--bg)" opacity=".8"/></pattern>`;
    case "hl-floor-herring": return `<pattern id="pf-herring" width="8" height="6" patternUnits="userSpaceOnUse"><rect width="8" height="6" style="fill:var(--card2)"/><path d="M0 6L4 0L8 6M0 3L2 0M6 0L8 3" fill="none" style="stroke:var(--bg)" stroke-width=".6"/></pattern>`;
    case "hl-floor-carpet": return `<pattern id="pf-carpet" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" style="fill:var(--accent2)" opacity=".75"/><circle cx="3" cy="3" r=".4" style="fill:var(--moon)" opacity=".35"/></pattern>`;
    default: return `<pattern id="pf-plank" width="20" height="5" patternUnits="userSpaceOnUse"><rect width="20" height="5" style="fill:var(--card2)"/><path d="M0 .3H20M13 .3V5M4 .3V2" style="stroke:var(--bg)" stroke-width=".5"/></pattern>`;
  }
}
const FLOOR_PID = { "hl-floor-stone": "pf-stone", "hl-floor-check": "pf-check", "hl-floor-herring": "pf-herring", "hl-floor-carpet": "pf-carpet" };
function curtainSvg(id, box){
  const [x0, y0, x1, y1] = box, l = x0 - 2, r = x1 + 2, top = Math.max(2, y0 - 6), bot = y1 + 3;
  const rod = `<rect x="${l - 4}" y="${top - 1}" width="${r - l + 8}" height="1.6" rx=".8" style="fill:var(--moon)" opacity=".7"/>`;
  switch (id) {
    case "hl-cur-none": return "";
    case "hl-cur-lace": return rod + [[l - 4, 1], [r + 4, -1]].map(([x, s]) => `<path d="M${x} ${top}h${9 * s}q${-2 * s} ${(bot - top) / 2} ${2 * s} ${bot - top}${Array.from({ length: 4 }, (_, i) => `q${-1.2 * s} 1.6 ${-2.4 * s} 0`).join("")}h${-1.4 * s}Z" fill="#f4eef8" opacity=".35"/>`).join("");
    case "hl-cur-stars": return rod + [[l - 4, 1], [r + 4, -1]].map(([x, s]) => `<path d="M${x} ${top}h${10 * s}q${-4 * s} ${(bot - top) * .6} ${-1 * s} ${bot - top + 4}h${-9 * s}Z" fill="#1e2548"/>${[0, 1, 2, 3].map(i => `<circle cx="${x + s * (3 + (i % 2) * 3)}" cy="${top + 6 + i * 9}" r=".7" style="fill:var(--moon)"/>`).join("")}`).join("");
    case "hl-cur-velvet": return rod + [[l - 4, 1], [r + 4, -1]].map(([x, s]) => `<path d="M${x} ${top}h${11 * s}q${-6 * s} ${(bot - top) * .45} ${-3 * s} ${(bot - top) * .55}q${2 * s} ${(bot - top) * .3} ${-2 * s} ${(bot - top) * .5}h${-6 * s}Z" fill="#6e2f4a"/><path d="M${x + 2 * s} ${top}v${bot - top + 6}" stroke="#4a1d31" stroke-width="1.4"/><circle cx="${x + 7 * s}" cy="${top + (bot - top) * .55}" r="1.4" style="fill:var(--moon)"/>`).join("");
    default: return rod + `<path d="M${l} ${top}q-4 ${(bot - top) / 2} 2 ${bot - top + 2}M${r} ${top}q4 ${(bot - top) / 2} -2 ${bot - top + 2}" style="stroke:var(--accent2)" stroke-width="4.5" fill="none" opacity=".85"/>`;
  }
}
function lightSvg(id){
  switch (id) {
    case "hl-light-pendant0": return `<path d="M50 0V9" style="stroke:var(--line)" stroke-width=".6"/><circle cx="50" cy="13" r="9" style="fill:var(--moon)" opacity=".12"/><path d="M45 13h10l-2-4h-6Z" style="fill:var(--accent2)"/><circle cx="50" cy="13.6" r="1.4" style="fill:var(--moon)"/>`;
    case "hl-light-lantern0": return [26, 50, 74].map((x, i) => `<path d="M${x} 0V${5 + i % 2 * 3}" style="stroke:var(--line)" stroke-width=".5"/><circle cx="${x}" cy="${9 + i % 2 * 3}" r="6" fill="#ffb060" opacity=".14"/><rect x="${x - 2}" y="${6 + i % 2 * 3}" width="4" height="6" rx=".6" fill="#3a2a20"/><rect x="${x - 1.3}" y="${7 + i % 2 * 3}" width="2.6" height="4" fill="#ffd77a"/>`).join("");
    case "hl-light-garland": return `<path d="M0 3Q25 12 50 5Q75 12 100 3" fill="none" style="stroke:var(--line)" stroke-width=".5"/>${[8, 18, 29, 40, 60, 71, 82, 92].map((x, i) => { const y = 5.5 + Math.sin(i * 1.3) * 1.5 + (x < 50 ? (x / 50) * 3 : ((100 - x) / 50) * 3); return `<circle cx="${x}" cy="${y + 1}" r="2.4" style="fill:var(--moon)" opacity=".18"/><path d="M${x} ${y - 1.4}L${x + .5} ${y + .5}L${x + 1.4} ${y + .6}L${x + .6} ${y + 1.2}L${x + .9} ${y + 2.4}L${x} ${y + 1.6}L${x - .9} ${y + 2.4}L${x - .6} ${y + 1.2}L${x - 1.4} ${y + .6}L${x - .5} ${y + .5}Z" style="fill:var(--moon)"/>`; }).join("")}`;
    case "hl-light-moon": return [[46, 19]].map(([x, y]) => `<path d="M${x} 0V${y - 6}" style="stroke:var(--line)" stroke-width=".5"/><circle cx="${x}" cy="${y}" r="8" style="fill:var(--moon)" opacity=".15"/><path d="M${x + 1.5} ${y - 5}a5 5 0 1 0 3.3 8.3a4 4 0 1 1 -3.3 -8.3Z" style="fill:var(--moon)"/><circle cx="${x - 4}" cy="${y + 3}" r=".6" fill="#fff"/>`).join("");
    case "hl-light-chandelier": return `<path d="M50 0V6" style="stroke:var(--moon)" stroke-width=".6"/><ellipse cx="50" cy="12" rx="18" ry="8" fill="#ffd77a" opacity=".12"/><path d="M38 10q12 6 24 0" fill="none" style="stroke:var(--moon)" stroke-width=".9"/><path d="M50 6v8" style="stroke:var(--moon)" stroke-width="1"/>${[38, 44, 50, 56, 62].map(x => `<rect x="${x - .6}" y="${x === 50 ? 5.5 : 7.5}" width="1.2" height="3" fill="#efe6d8"/><circle cx="${x}" cy="${x === 50 ? 4.6 : 6.6}" r=".8" fill="#ffd77a"/>`).join("")}<circle cx="50" cy="15" r="1.2" style="fill:var(--moon)"/>`;
    default: return "";
  }
}
/* ラグ（床のじゅうたん）。床の上にななめから見た形で、ゆがませて描く（横はそのまま、たては SY ばい）。
   色は「月下図書室」の黒×くすんだ紫×金で固定（テーマを変えても模様がくずれない） */
const RUG_SY = .29, RUG_GOLD = "#e6c274", RUG_CREAM = "#efe6d8";
function rugSvg(id){
  const SY = RUG_SY, X = x => +(50 + x).toFixed(2), Y = y => +(104 + y * SY).toFixed(2), n = v => +v.toFixed(2);
  const rc = (x0, y0, x1, y1, a) => `<rect x="${X(x0)}" y="${Y(y0)}" width="${n(x1 - x0)}" height="${n((y1 - y0) * SY)}" ${a}/>`;
  const el = (cx, cy, rx, ry, a) => `<ellipse cx="${X(cx)}" cy="${Y(cy)}" rx="${n(rx)}" ry="${n(ry * SY)}" ${a}/>`;
  const pg = (pts, a) => `<polygon points="${pts.map(([x, y]) => X(x) + "," + Y(y)).join(" ")}" ${a}/>`;
  const star4 = (x, y, r, a) => pg([[x, y - r * 1.5], [x + r * .35, y - r * .35], [x + r, y], [x + r * .35, y + r * .35], [x, y + r * 1.5], [x - r * .35, y + r * .35], [x - r, y], [x - r * .35, y - r * .35]].map(([a1, b1]) => [a1, b1]), a);
  const fringe = (w, h) => Array.from({ length: 11 }, (_, i) => { const y = Y(-h + 1.5 + i * (2 * h - 3) / 10); return `<path d="M${X(-w)} ${y}h-1.8M${X(w)} ${y}h1.8" stroke="${RUG_CREAM}" stroke-width=".4" opacity=".7"/>`; }).join("");
  const G = `fill="${RUG_GOLD}"`, GS = `fill="none" stroke="${RUG_GOLD}"`;
  switch (id) {
    case "hl-rug-none": return "";
    case "hl-rug-persia": // ペルシャ風（すみれの紋）
      return rc(-38.5, -34, 39.5, 36, `fill="#000" opacity=".35"`) + fringe(38, 34)
        + rc(-38, -34, 38, 34, G) + rc(-36.6, -32.6, 36.6, 32.6, `fill="#2a1a48"`)
        + rc(-34.6, -30.6, 34.6, 30.6, `${GS} stroke-width=".4"`)
        + rc(-33, -29, 33, 29, `fill="#4a2f78"`)
        + [-30, -20, -10, 0, 10, 20, 30].flatMap(x => [el(x, -31.6, 1, 1, G), el(x, 31.6, 1, 1, G)]).join("")
        + pg([[0, -25], [27, 0], [0, 25], [-27, 0]], `fill="#2a1a48" stroke="${RUG_GOLD}" stroke-width=".6"`)
        + pg([[0, -17], [18, 0], [0, 17], [-18, 0]], `fill="#7a58b0" stroke="${RUG_GOLD}" stroke-width=".4"`)
        + pg([[0, -9], [9, 0], [0, 9], [-9, 0]], `fill="#2a1a48"`) + el(0, 0, 4, 4, G)
        + [[-27, -20], [27, -20], [-27, 20], [27, 20]].map(([x, y]) => pg([[x, y - 5], [x + 4.5, y], [x, y + 5], [x - 4.5, y]], `fill="#7a58b0" stroke="${RUG_GOLD}" stroke-width=".4"`)).join("")
        + [[-27, 0], [27, 0]].map(([x]) => star4(x * .93, 0, 1.6, G)).join("");
    case "hl-rug-geo": // 金ふちの幾何学（黒×紫×金）
      return rc(-38.5, -34, 39.5, 36, `fill="#000" opacity=".35"`) + fringe(38, 34)
        + rc(-38, -34, 38, 34, `fill="#0d0919"`) + rc(-38, -34, 38, 34, `${GS} stroke-width=".8"`)
        + rc(-35, -31, 35, 31, `${GS} stroke-width=".35"`)
        + rc(-33, -29, 33, 29, `fill="#1d1436"`)
        + [-24, 0, 24].map(x => pg([[x, -26], [x + 12, 0], [x, 26], [x - 12, 0]], `fill="#3b2562" stroke="${RUG_GOLD}" stroke-width=".55"`)
          + pg([[x, -17], [x + 8, 0], [x, 17], [x - 8, 0]], `fill="#1d1436" stroke="#7a58b0" stroke-width=".4"`)
          + pg([[x, -8], [x + 4, 0], [x, 8], [x - 4, 0]], G)).join("")
        + [-12, 12].map(x => pg([[x, -10], [x + 6, 0], [x, 10], [x - 6, 0]], `fill="#7a58b0" opacity=".85"`) + el(x, 0, 1.2, 1.2, `fill="${RUG_CREAM}"`)).join("")
        + [-30, 30].map(x => pg([[x, -6], [x + 2.5, 0], [x, 6], [x - 2.5, 0]], G)).join("");
    case "hl-rug-moonstar": { // 月と星の円形ラグ
      const ring = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6 + .26; return star4(Math.cos(a) * 29.5, Math.sin(a) * 29.5, 1.5, `fill="${RUG_CREAM}"`); }).join("");
      const dots = Array.from({ length: 36 }, (_, i) => { const a = i * Math.PI / 18; return el(Math.cos(a) * 34.8, Math.sin(a) * 34.8, .5, .5, G); }).join("");
      return el(.5, 1.8, 38.5, 36, `fill="#000" opacity=".35"`) + el(0, 0, 38, 36, G) + el(0, 0, 36.6, 34.6, `fill="#2d2050"`)
        + dots + el(0, 0, 25, 23.5, `fill="#3b2562" stroke="#7a58b0" stroke-width=".5"`) + ring
        + `<path d="M${X(4)} ${Y(-16.5)}A${n(17)} ${n(17 * SY)} 0 1 0 ${X(4)} ${Y(16.5)}A${n(17.55)} ${n(17.55 * SY)} 0 0 1 ${X(4)} ${Y(-16.5)}Z" ${G}/>`
        + star4(13, -6, 1.4, `fill="${RUG_CREAM}"`) + star4(16, 7, 1, `fill="${RUG_CREAM}"`) + star4(-14, -9, .9, `fill="${RUG_CREAM}"`);
    }
    case "hl-rug-phases": { // 月の満ち欠けラグ（細長いだ円）
      const R = 5.2;
      const phase = (x, k) => { // k: 0=新月 1=満月（右から満ちる）
        const base = el(x, 0, R, R * 1.3, `fill="#1d1436" stroke="${RUG_GOLD}" stroke-width=".35"`);
        if (k <= 0) return base;
        if (k >= 1) return base + el(x, 0, R - .6, R * 1.3 - .6, `fill="${RUG_CREAM}"`);
        const rx = Math.abs(1 - 2 * k) * (R - .6), top = [X(x), Y(-(R * 1.3 - .6))], bot = [X(x), Y(R * 1.3 - .6)], ry = n((R * 1.3 - .6) * SY), r0 = n(R - .6);
        return base + `<path d="M${top}A${r0} ${ry} 0 0 1 ${bot}A${n(rx)} ${ry} 0 0 ${k < .5 ? 1 : 0} ${top}Z" fill="${RUG_CREAM}"/>`;
      };
      return el(.5, 1.8, 38.5, 36, `fill="#000" opacity=".35"`).replace(/rx="[\d.]+" ry="[\d.]+"/, `rx="38.5" ry="${n(11.2)}"`)
        + `<ellipse cx="50" cy="${Y(0)}" rx="38" ry="10.4" ${G}/><ellipse cx="50" cy="${Y(0)}" rx="36.7" ry="9.5" fill="#2d2050"/>`
        + `<ellipse cx="50" cy="${Y(0)}" rx="34.5" ry="8.6" ${GS} stroke-width=".35" stroke-dasharray="1 1.2"/>`
        + [[-24, 0], [-12, .25], [0, .5], [12, .75], [24, 1]].map(([x, k]) => phase(x, k)).join("")
        + star4(-31.5, 0, 1.2, `fill="${RUG_CREAM}"`) + star4(31.5, 0, 1.2, `fill="${RUG_CREAM}"`);
    }
    case "hl-rug-chart": { // 星座の天球儀ラグ
      const ticks = Array.from({ length: 48 }, (_, i) => { const a = i * Math.PI / 24, r1 = i % 4 ? 32.5 : 31, r2 = 34; return `<path d="M${X(Math.cos(a) * r1)} ${Y(Math.sin(a) * r1)}L${X(Math.cos(a) * r2)} ${Y(Math.sin(a) * r2)}" stroke="${RUG_GOLD}" stroke-width=".35"/>`; }).join("");
      const pts = [[-26, -4], [-20, 5], [-12, 3], [-7, 12], [-2, 17]], pts2 = [[8, -17], [15, -10], [20, -12], [24, -4], [18, 4], [13, 2]];
      const line = p => `<path d="M${p.map(([x, y]) => X(x) + " " + Y(y)).join("L")}" fill="none" stroke="#9a7fd0" stroke-width=".4"/>` + p.map(([x, y]) => el(x, y, 1, 1, `fill="${RUG_CREAM}"`)).join("");
      return el(.5, 1.8, 38.5, 36, `fill="#000" opacity=".35"`) + el(0, 0, 38, 36, `fill="#14102a" stroke="${RUG_GOLD}" stroke-width=".9"`)
        + el(0, 0, 35.4, 33.4, `${GS} stroke-width=".4"`) + ticks + el(0, 0, 29, 27, `fill="#1d1436" stroke="#7a58b0" stroke-width=".5"`)
        + el(0, 0, 19, 17.5, `fill="none" stroke="#7a58b0" stroke-width=".4" stroke-dasharray="1.5 1.5"`)
        + line(pts) + line(pts2)
        + pg([[0, -27], [3, 0], [0, 27], [-3, 0]], `fill="${RUG_GOLD}" opacity=".9"`) + pg([[-29, 0], [0, -3.4], [29, 0], [0, 3.4]], `fill="${RUG_GOLD}" opacity=".9"`)
        + pg([[0, -9], [2, 0], [0, 9], [-2, 0]], `fill="${RUG_CREAM}"`) + el(0, 0, 3, 3, `fill="#14102a" stroke="${RUG_GOLD}" stroke-width=".5"`) + el(0, 0, 1, 1, G);
    }
    default: return ""; // 前の版のラグは rugMigrate で新しいものに置きかえる
  }
}
function ceilPattern(id){
  const k = (id || "hl-ceil-plain").slice(8), pid = "pc-" + k;
  switch (k) {
    case "beam": return `<pattern id="${pid}" width="12" height="9" patternUnits="userSpaceOnUse"><rect width="12" height="9" style="fill:var(--bg)"/><rect width="12" height="9" style="fill:var(--card)" opacity=".5"/><rect x="0" width="4" height="9" fill="#3a2a20"/><rect x="0" width="1" height="9" fill="#000" opacity=".3"/><path d="M0 9L4 7.6V0" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".4"/></pattern>`;
    case "vault": return `<pattern id="${pid}" width="25" height="9" patternUnits="userSpaceOnUse"><rect width="25" height="9" style="fill:var(--card2)"/><path d="M0 9Q12.5 -2 25 9V0H0Z" style="fill:var(--bg)" opacity=".85"/><path d="M0 9Q12.5 -2 25 9" fill="none" style="stroke:var(--line)" stroke-width="1"/><path d="M0 6H25" style="stroke:var(--bg)" stroke-width=".3" opacity=".5"/></pattern>`;
    case "coffer": return `<pattern id="${pid}" width="10" height="9" patternUnits="userSpaceOnUse"><rect width="10" height="9" style="fill:var(--card)"/><rect x="1.2" y="1.2" width="7.6" height="6.6" style="fill:var(--bg)" opacity=".8"/><rect x="2.2" y="2.2" width="5.6" height="4.6" fill="none" style="stroke:var(--moon)" stroke-width=".35" opacity=".7"/><circle cx="5" cy="4.5" r=".5" style="fill:var(--moon)" opacity=".7"/></pattern>`;
    case "stars": return `<pattern id="${pid}" width="16" height="12" patternUnits="userSpaceOnUse"><rect width="16" height="12" fill="#141a38"/><circle cx="3" cy="3" r=".45" fill="#fff" opacity=".8"/><circle cx="11" cy="6" r=".35" fill="#fff" opacity=".6"/><circle cx="7" cy="9.5" r=".3" fill="#fff" opacity=".7"/><path d="M13 1.5L13.4 2.6L14.5 3L13.4 3.4L13 4.5L12.6 3.4L11.5 3L12.6 2.6Z" style="fill:var(--moon)" opacity=".8"/></pattern>`;
    case "fresco": return `<pattern id="${pid}" width="50" height="34" patternUnits="userSpaceOnUse"><rect width="50" height="34" fill="#2a2450"/><rect width="50" height="34" style="fill:var(--accent2)" opacity=".35"/><path d="M0 7q6-4 12 0q5-3 10 0h-22ZM28 4q5-3 10 0q4-2 8 0h-18Z" fill="#efe6f8" opacity=".35"/><path d="M26 0.8a3.2 3.2 0 1 0 2.4 5.3a2.6 2.6 0 1 1 -2.4 -5.3Z" style="fill:var(--moon)"/><circle cx="8" cy="2.5" r=".4" fill="#fff"/><circle cx="42" cy="7.5" r=".4" fill="#fff"/><circle cx="17" cy="20" r=".5" fill="#fff" opacity=".7"/><path d="M5 22q6-4 12 0h-12ZM33 26q5-3 10 0h-10Z" fill="#efe6f8" opacity=".3"/></pattern>`;
    default: return `<pattern id="${pid}" width="20" height="9" patternUnits="userSpaceOnUse"><rect width="20" height="9" style="fill:var(--bg)"/><rect width="20" height="9" style="fill:var(--card)" opacity=".25"/><path d="M0 7.6H20" style="stroke:var(--line)" stroke-width=".5" opacity=".7"/></pattern>`;
  }
}
/* 左の3段棚（板の高さ: 上 38・中 54・下 72） */
function shelfSvg(id){
  const k = (id || "hl-shelf-wood").slice(9);
  const c = { wood: ["#4a3426", "#2a1d16", "#5e4432"], white: ["#e6dfe9", "#b9afc4", "#f4eff6"], gothic: ["#2a2030", "#17111c", "#3a2c42"] }[k] || ["#4a3426", "#2a1d16", "#5e4432"];
  const trim = k === "gothic" ? `style="fill:var(--moon)"` : `fill="${c[2]}"`;
  const top = k === "gothic" ? `<path d="M2 23Q2 14 13 11Q24 14 24 23Z" fill="${c[0]}"/><path d="M4 23Q4 16 13 13Q22 16 22 23" fill="none" style="stroke:var(--moon)" stroke-width=".5"/><circle cx="13" cy="18.5" r="1.6" style="fill:var(--moon)"/>` : `<rect x="1.2" y="21.6" width="23.6" height="1.8" rx=".5" ${trim}/>`;
  return `<g class="shelf">${top}
    <rect x="2" y="23" width="22" height="50" fill="${c[0]}"/>
    ${[[23.6, 38], [39.6, 54], [55.6, 71]].map(([a, b]) => `<rect x="3.6" y="${a}" width="18.8" height="${b - a}" fill="${c[1]}"/><rect x="3.6" y="${a}" width="18.8" height="${b - a}" fill="url(#hbShade)" opacity=".7" transform="rotate(180 13 ${(a + b) / 2})"/>`).join("")}
    ${[38, 54, 71].map(y => `<rect x="2" y="${y}" width="22" height="1.6" ${trim}/>`).join("")}
    ${k === "gothic" ? `<path d="M2 23V73M24 23V73" style="stroke:var(--moon)" stroke-width=".5"/>` : ""}
    <rect x="2" y="72.6" width="22" height="1.4" fill="#000" opacity=".3"/></g>`;
}
function homeBg(rid, L){
  const r = roomDef(rid) || HOME_ROOMS[0], W = WINDOWS[L.window] || WINDOWS["hl-win-arch"], [x0, y0, x1, y1] = W.box;
  const wpid = WALL_PID[L.wall] || "pw-stripe", fpid = FLOOR_PID[L.floor] || "pf-plank", cpid = "pc-" + (L.ceiling || "hl-ceil-plain").slice(8);
  const cid = "hc" + rid + L.window.replace(/\W/g, "");
  const sky = W.stained
    ? `<g clip-path="url(#${cid})"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#2b2350"/>${[["#6b4f8f", 0], ["#2f4a6e", 1], ["#8a4a6e", 2], ["#3f5a4c", 3]].map(([c, i]) => `<path d="M50 30L${i % 2 ? x1 : x0} ${i < 2 ? y0 : y1}L${i % 2 ? x1 : x0} 30Z" fill="${c}" opacity=".85"/>`).join("")}<circle cx="50" cy="28" r="7" style="fill:var(--moon)"/></g>`
    : `<g clip-path="url(#${cid})"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="url(#hbSky)"/><circle cx="${x1 - 9}" cy="${y0 + 8}" r="10" fill="url(#hbGlow)"/><path d="M${x1 - 7} ${y0 + 2}a6 6 0 1 0 3.6 9.5a4.8 4.8 0 1 1 -3.6 -9.5Z" style="fill:var(--moon)"/>${[[.2, .25], [.4, .7], [.75, .8], [.15, .8], [.55, .35]].map(([a, b]) => `<circle cx="${x0 + (x1 - x0) * a}" cy="${y0 + (y1 - y0) * b}" r=".5" fill="#fff"/>`).join("")}</g>`;
  return `<svg class="home-bg" viewBox="0 0 100 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--bg)"/><stop offset="1" style="stop-color:var(--accent2)"/></linearGradient>
    <radialGradient id="hbGlow" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--moon)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--moon)" stop-opacity="0"/></radialGradient>
    <linearGradient id="hbShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <radialGradient id="hbLight" cx=".5" cy=".15" r=".75"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".2"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></radialGradient>
    ${wallPattern(L.wall)}${floorPattern(L.floor)}${ceilPattern(L.ceiling)}
    <clipPath id="${cid}"><path d="${W.d}"/></clipPath>
  </defs>
  <rect width="100" height="74" fill="url(#${wpid})"/>
  <rect width="100" height="74" fill="url(#hbLight)"/>
  <rect width="100" height="74" fill="url(#hbShade)" opacity=".6"/>
  ${r.roof ? `<path d="M0 0H34L0 34Z" fill="url(#${cpid})"/><path d="M100 0H66L100 34Z" fill="url(#${cpid})"/><path d="M0 0H34L0 34ZM100 0H66L100 34Z" fill="#000" opacity=".25"/><path d="M0 34L34 0M100 34L66 0" style="stroke:var(--line)" stroke-width="1.6"/><path d="M0 22L22 0M100 22L78 0" style="stroke:var(--line)" stroke-width=".7" opacity=".7"/>` : `<rect width="100" height="9" fill="url(#${cpid})"/><rect width="100" height="9" fill="url(#hbShade)" opacity=".5" transform="rotate(180 50 4.5)"/><rect y="8.4" width="100" height="1.2" style="fill:var(--line)"/><rect y="9.6" width="100" height=".5" style="fill:var(--moon)" opacity=".18"/>`}
  ${sky}
  <path d="${W.d}" fill="none" style="stroke:${W.stained ? "var(--moon)" : "var(--line)"}" stroke-width="1.4"/>
  <path d="${W.bars}" fill="none" style="stroke:${W.stained ? "var(--moon)" : "var(--line)"}" stroke-width=".8" clip-path="url(#${cid})"/>
  <rect x="${x0 - 2}" y="${y1}" width="${x1 - x0 + 4}" height="2" rx=".6" style="fill:var(--line)"/>
  ${curtainSvg(L.curtain, W.box)}
  ${r.dark ? `<path d="M0 74V18q0-6 6-6V74ZM100 74V18q0-6 -6-6V74Z" style="fill:var(--bg)" opacity=".75"/>` : ""}
  ${shelfSvg(L.shelf)}
  <rect x="0" y="72" width="100" height="2" style="fill:var(--line)"/>
  <rect x="0" y="74" width="100" height="46" fill="url(#${fpid})"/>
  <rect x="0" y="74" width="100" height="46" fill="url(#hbShade)" opacity=".5"/>
  ${rugSvg(L.rug)}
  ${lightSvg(L.light)}
  ${r.tint ? `<rect width="100" height="120" fill="${r.tint[0]}" opacity="${r.tint[1]}" style="mix-blend-mode:soft-light"/>` : ""}
  ${r.dark ? `<radialGradient id="hbVig${rid}" cx=".5" cy=".55" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient><rect width="100" height="120" fill="url(#hbVig${rid})"/>` : ""}
</svg>`;
}

/* ---------- 画面 ---------- */
function renderHomeRoom(){
  const h = homeState(), rid = h.cur, st = h.rooms[rid], L = roomLayers(rid);
  const lv = levelOf(S.exp);
  const tabs = `<div class="room-tabs">${HOME_ROOMS.map(r => `<button data-room="${r.id}" class="${r.id === rid ? "on" : ""} ${roomOpen(r) ? "" : "lock"}">${roomOpen(r) ? "" : ic("lock")}${esc(r.name)}${roomOpen(r) ? "" : `<small>Lv.${r.lv}</small>`}</button>`).join("")}</div>`;
  const slots = Object.entries(HOME_SPOTS).map(([k, sp]) => {
    const [x, y, w, hh] = sp.at;
    const v = st.slots[k];
    let inner = "";
    if (sp.k === "pet") { if (v && typeof petOf === "function" && petOf(v) && S.owned.includes(v)) inner = `<img class="hpet" src="${petImg(v)[0]}" alt="" decoding="async">`; }
    else { const d = v && decorOwned(v) && decorOf(v); if (d) inner = decorArt(d, sp.k); }
    if (!inner && !HOME_EDIT) return "";
    return `<button class="hslot ${inner ? "has" : ""} ${HOME_EDIT ? "edit" : ""} k-${sp.k}" data-hslot="${k}" style="left:${x}%;top:${y / 1.2}%;width:${w}%;height:${hh / 1.2}%" aria-label="${sp.n}">${inner || `<span>${sp.k === "pet" ? ic("paw") : "＋"}</span>`}</button>`;
  }).join("");
  return `${tabs}<div class="home-room room-${rid} ${HOME_EDIT ? "editing" : ""}">${homeBg(rid, L)}${slots}
    <div id="h-bulan" class="who"></div>
    <div class="h-chip lv">Lv.${lv}</div><div class="h-chip drops">${ic("drop")}${S.drops}</div>
    <button class="h-chip edit-btn" id="h-edit">${HOME_EDIT ? "できた" : "模様がえ"}</button>
  </div>${HOME_EDIT ? `<div class="row" style="margin-top:8px"><button class="btn ghost" id="h-layers" style="flex:1">${ic("window")}部屋の作りをかえる<small style="display:block;font-weight:400;font-size:11px;opacity:.8">天井・壁紙・床・カーテン・窓枠・照明・ラグ・棚</small></button></div><div class="sub" style="text-align:center;margin-top:4px">点線の場所をタップすると、そこに置けるものだけ出てくるよ</div>` : ""}`;
}
function drawHomeBulan(mood){
  const el = $("#h-bulan"); if (!el) return;
  migrateOutfit(S); drawBulan(el, S.outfit.coord, mood, "full");
}
function bindHomeRoom(rerender){
  drawHomeBulan("sleepy");
  $("#h-edit").addEventListener("click", () => { HOME_EDIT = !HOME_EDIT; rerender(); });
  $("#h-layers") && $("#h-layers").addEventListener("click", () => pickLayer(rerender));
  app.querySelectorAll("[data-room]").forEach(b => b.addEventListener("click", () => {
    const r = roomDef(b.dataset.room);
    if (!roomOpen(r)) {
      const exp = S.exp, need = expFor(r.lv), pct = Math.min(100, Math.round(exp / need * 100));
      openModal(`<div class="sub">まだひらいていない部屋</div><div class="h2">${esc(r.name)}</div><div class="sub">${esc(r.d)}</div>
        <div class="sub" style="margin-top:10px">Bulan が Lv.${r.lv} になるとひらくよ（いま Lv.${levelOf(S.exp)}）</div>
        <div class="tbar" style="height:8px;margin:10px 8px 4px"><i style="width:${pct}%"></i></div><div class="sub">経験値 ${exp} / ${need}</div>
        <button class="btn" style="margin-top:14px" data-close>がんばる</button>`);
      return;
    }
    homeState().cur = r.id; save(); rerender();
  }));
  app.querySelectorAll("[data-hslot]").forEach(b => b.addEventListener("click", () => { if (HOME_EDIT) pickDecor(b.dataset.hslot, rerender); }));
}
function closeModal(){ const c = document.querySelector(".modal.show [data-close]"); c && c.click(); }
function pickDecor(slot, rerender){
  const h = homeState(), rid = h.cur, st = h.rooms[rid], sp = HOME_SPOTS[slot];
  let list, empty;
  if (sp.k === "pet") {
    list = (typeof PETS !== "undefined" ? PETS : []).filter(p => S.owned.includes(p.id)).map(p => ({ id: p.id, name: p.name, pet: true, html: petNameHtml(p) }));
    empty = (typeof PETS !== "undefined" && PETS.length) ? "まだペットがいないよ。きせかえの「ペット」でお迎えできる。" : "ペットは準備中。お迎えできるようになったら、ここに置けるよ。";
  } else {
    list = [...HOME_DECOR.filter(d => S.owned.includes(d.id) && !(S.twin && S.twin[d.id])), ...ROOM_ITEMS.filter(i => S.badges[i.badge])].filter(d => decorKind(d) === sp.k);
    empty = `まだ${KIND_NAMES[sp.k]}ものがないよ。実績をとると飾りが届くし、きせかえの「インテリア」でも買える。`;
  }
  const used = Object.values(h.rooms).flatMap(r => Object.entries(r.slots).filter(([k]) => !(r === st && k === slot)).map(([, v]) => v));
  openModal(`<div class="h2" style="font-size:18px">${esc(roomDef(rid).name)}・${sp.n}</div><div class="sub">${sp.k === "pet" ? "ペットの場所だよ" : KIND_NAMES[sp.k] + "ものだけ置けるよ"}</div>
    ${list.length ? `<div class="dpick">${list.map(d => `<button data-pick="${d.id}" class="${st.slots[slot] === d.id ? "on" : ""}" ${used.includes(d.id) ? "disabled" : ""}><span>${d.pet ? `<img src="${petThumb(d.id)}" alt="" loading="lazy" decoding="async">` : decorArt(d)}</span>${d.html || esc(d.name)}${used.includes(d.id) ? "<small>ほかに置いてある</small>" : ""}</button>`).join("")}</div>`
      : `<p class="sub">${empty}</p>`}
    <div class="row" style="margin-top:12px">${st.slots[slot] ? `<button class="btn ghost" id="d-off">はずす</button>` : ""}<button class="btn ghost" data-close>とじる</button></div>`);
  document.querySelectorAll(".modal.show [data-pick]").forEach(b => b.addEventListener("click", () => { st.slots[slot] = b.dataset.pick; save(); closeModal(); rerender(); }));
  const off = document.querySelector(".modal.show #d-off");
  off && off.addEventListener("click", () => { delete st.slots[slot]; save(); closeModal(); rerender(); });
}
/* 部屋の作り（壁紙・床など）を選ぶ */
let LAYER_CAT = "wall";
function layerThumb(rid, cat, id){
  const L = Object.assign(roomLayers(rid), { [cat]: id }, cat === "ceiling" ? { light: "hl-light-none", curtain: "hl-cur-none" } : {});
  const vb = { ceiling: "0 0 100 16", shelf: "0 10 30 64", wall: "0 6 100 66", floor: "0 74 100 46", curtain: "14 0 72 58", window: "18 4 64 52", light: "14 0 72 30", rug: "10 92 80 24" }[cat];
  return homeBg(rid, L).replace('viewBox="0 0 100 120" preserveAspectRatio="none"', `viewBox="${vb}" preserveAspectRatio="xMidYMid slice"`);
}
function pickLayer(rerender){
  const h = homeState(), rid = h.cur, st = h.rooms[rid], L = roomLayers(rid);
  const draw = () => {
    const items = HOME_LAYERS.filter(l => l.cat === LAYER_CAT && layerOwned(l.id));
    const notOwned = HOME_LAYERS.filter(l => l.cat === LAYER_CAT && !layerOwned(l.id)).length;
    openModal(`<div class="h2" style="font-size:18px">${esc(roomDef(rid).name)}の作り</div>
      <div class="chips" style="margin-top:8px">${LAYER_CATS.map(([c, n]) => `<button data-lcat="${c}" class="${LAYER_CAT === c ? "on" : ""}">${n}</button>`).join("")}</div>
      <div class="dpick">${items.map(l => `<button data-layer="${l.id}" class="${L[LAYER_CAT] === l.id ? "on" : ""}"><span class="lthumb">${layerThumb(rid, LAYER_CAT, l.id)}</span>${esc(l.name)}</button>`).join("")}</div>
      ${notOwned ? `<p class="sub" style="font-size:12px;margin:8px 0 0">ほかに ${notOwned} 種類、きせかえの「インテリア」で買えるよ</p>` : ""}
      <button class="btn ghost" style="margin-top:12px" data-close>とじる</button>`);
    document.querySelectorAll(".modal.show [data-lcat]").forEach(b => b.addEventListener("click", () => { LAYER_CAT = b.dataset.lcat; draw(); }));
    document.querySelectorAll(".modal.show [data-layer]").forEach(b => b.addEventListener("click", () => { st.layers[LAYER_CAT] = b.dataset.layer; L[LAYER_CAT] = b.dataset.layer; save(); rerender(); draw(); }));
  };
  draw();
}

/* ---------- ショップの「インテリア」タブ ---------- */
let DECOR_CAT = "wall";
const DECOR_TABS = [...LAYER_CATS, ["o-ceiling", "吊るすもの"], ["o-wall", "壁かざり"], ["o-shelf", "棚の小物"], ["o-floor", "床の置き物"]];
function shopDecorHtml(){
  const cat = DECOR_CAT;
  let cards;
  if (cat.startsWith("o-")) {
    const k = cat.slice(2);
    cards = HOME_DECOR.filter(d => decorKind(d) === k && (!d.ev || S.owned.includes(d.id))).map(d => `<button class="item" data-decor="${d.id}"><div class="thumb decor-thumb">${decorArt(d)}</div>${esc(d.name)}<div class="cost">${S.twin && S.twin[d.id] ? "実績でもらった" : S.owned.includes(d.id) ? "持っている" : `${ic("drop")}${d.cost}`}</div></button>`).join("");
  } else {
    const rid = homeState().cur;
    cards = HOME_LAYERS.filter(l => l.cat === cat && l.cost > 0).map(l => `<button class="item" data-hlayer="${l.id}"><div class="thumb decor-thumb lthumb">${layerThumb(rid, cat, l.id)}</div>${esc(l.name)}<div class="cost">${S.owned.includes(l.id) ? "持っている" : `${ic("drop")}${l.cost}`}</div></button>`).join("");
  }
  return `<div class="chips" style="margin-bottom:10px">${DECOR_TABS.map(([c, n]) => `<button data-dcat="${c}" class="${cat === c ? "on" : ""}">${n}</button>`).join("")}</div>
    <div class="items">${cards || `<p class="sub">準備中</p>`}</div>
    <p class="sub" style="font-size:12px;margin:10px 0 0">買ったものは、ホームの「模様がえ」で置けるよ。壁紙や床は「部屋の作り」から、部屋ごとに選べる。</p>`;
}
function bindShopDecor(rerender){
  app.querySelectorAll("[data-dcat]").forEach(b => b.addEventListener("click", () => { DECOR_CAT = b.dataset.dcat; rerender(); }));
  const buy = (it, art) => {
    if (S.owned.includes(it.id)) { toast(S.twin && S.twin[it.id] ? "実績でもらった飾りと同じだよ。ホームの「模様がえ」で使えるよ" : "ホームの「模様がえ」で使えるよ"); return; }
    if (S.drops < it.cost) { toast(`月のしずくがあと ${it.cost - S.drops} 足りない`); return; }
    openModal(`<div class="ritem-big ${art.layer ? "lthumb" : ""}">${art.html}</div><div class="h2" style="font-size:18px">${esc(it.name)}</div><div class="sub">${ic("drop")}${it.cost} で買う？（いま ${S.drops}）</div>
      <div class="row" style="margin-top:14px"><button class="btn ghost" data-close>やめる</button><button class="btn" id="decor-buy">買う</button></div>`);
    document.querySelector(".modal.show #decor-buy").addEventListener("click", () => {
      if (S.drops < it.cost || S.owned.includes(it.id)) return;
      S.drops -= it.cost; S.owned.push(it.id); save(); closeModal();
      toast(`「${it.name}」を買った。ホームの「模様がえ」で使えるよ`);
      const got = checkBadges(); rerender(); showBadges(got);
    });
  };
  app.querySelectorAll("[data-decor]").forEach(b => b.addEventListener("click", () => { const d = HOME_DECOR.find(x => x.id === b.dataset.decor); buy(d, { html: decorArt(d) }); }));
  app.querySelectorAll("[data-hlayer]").forEach(b => b.addEventListener("click", () => { const l = layerOf(b.dataset.hlayer); buy(l, { html: layerThumb(homeState().cur, l.cat, l.id), layer: true }); }));
}

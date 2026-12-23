/* 月下図書室 ホーム（Bulan の家）
   ・部屋は4つ（HOME_ROOMS）。レベルでひらく。部屋ごとに雰囲気がちがい、テーマの色（CSS 変数）でも変わる
   ・部屋の作り（天井・壁紙・床・カーテン・窓枠・照明・ラグ・棚）は HOME_LAYERS から1つずつ選ぶ
   ・部屋は横に2画面分ある。左（HOME_SPOTS の side なし）はもとからの部屋、右（side: 1）は大きい棚と飾りの場所
   ・置き場所（左: 天井2・壁2・3段棚・床2・ペット／右: 天井1・壁4・棚7・床2）には、その場所に合う飾りだけ置ける
     場所の種類は decorKind(d)：d.kind があればそれ、なければ art で決める（HANG_ART は天井）
     飾り = 実績で届いた飾り（js/room.js）＋ ショップで買ったインテリア（HOME_DECOR）
   ・保存: S.home = { cur: 部屋ID, rooms: { 部屋ID: { layers: { wall: ID, … }, slots: { w0: 飾りID, … } } } }
     買ったものは S.owned に "decor-…" / "hl-…" で入る */
"use strict";
const HOME_ROOMS = [
  { id: "study",  name: "月の書斎",       lv: 1,  d: "Bulan のいつもの部屋",
    def: { ceiling: "hl-ceil-plain", shelf: "hl-shelf-wood", wall: "hl-wall-stripe", floor: "hl-floor-plank", curtain: "hl-cur-drape", window: "hl-win-arch", light: "hl-light-none", rug: "hl-rug-persia", shelf2: "hl-shelf2-wood", rug2: "hl-rug-geo" }, tint: null },
  { id: "nook",   name: "陽だまりの読書室", lv: 4,  d: "本に囲まれた、あたたかい小部屋",
    def: { ceiling: "hl-ceil-beam", shelf: "hl-shelf-wood", wall: "hl-wall-books", floor: "hl-floor-plank", curtain: "hl-cur-drape", window: "hl-win-square", light: "hl-light-pendant0", rug: "hl-rug-geo", shelf2: "hl-shelf2-wood", rug2: "hl-rug-persia" }, tint: ["#ffb060", .10] },
  { id: "attic",  name: "星見の屋根裏",   lv: 7,  d: "天窓から星が見える2階",
    def: { ceiling: "hl-ceil-beam", shelf: "hl-shelf-wood", wall: "hl-wall-wood", floor: "hl-floor-plank", curtain: "hl-cur-none", window: "hl-win-round", light: "hl-light-none", rug: "hl-rug-none", shelf2: "hl-shelf2-wood", rug2: "hl-rug-none" }, tint: ["#5a7cff", .12], roof: true },
  { id: "vault",  name: "ろうそくの地下書庫", lv: 10, d: "古い本が眠る、ひんやりした地下",
    def: { ceiling: "hl-ceil-vault", shelf: "hl-shelf-wood", wall: "hl-wall-brick", floor: "hl-floor-stone", curtain: "hl-cur-none", window: "hl-win-small", light: "hl-light-lantern0", rug: "hl-rug-none", shelf2: "hl-shelf2-wood", rug2: "hl-rug-none" }, tint: ["#ff8a3a", .08], dark: true }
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
  // 右側の大きい棚（置き場所は SHELF2_AT）
  { id: "hl-shelf2-wood",   cat: "shelf2", name: "大きい木の本棚", cost: 0 },
  { id: "hl-shelf2-white",  cat: "shelf2", name: "白い大きな本棚", cost: 700 },
  { id: "hl-shelf2-glass",  cat: "shelf2", name: "ガラス扉の飾り棚", cost: 1200 },
  { id: "hl-shelf2-gothic", cat: "shelf2", name: "星空アーチの本棚", cost: 1400 },
  { id: "hl-shelf2-ladder", cat: "shelf2", name: "はしごつきの高い本棚", cost: 1600 },
  { id: "hl-shelf2-moon",   cat: "shelf2", name: "丸い月の本棚", cost: 1800 },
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
  { id: "hl-floor-amber", cat: "floor", name: "あめ色の木の床", cost: 500 },
  { id: "hl-floor-marble", cat: "floor", name: "白い大理石と金の目地", cost: 900 },
  { id: "hl-floor-carpet", cat: "floor", name: "すみれ色のじゅうたん", cost: 1000 },
  { id: "hl-floor-parquet", cat: "floor", name: "石とすみれの寄せ木", cost: 1100 },
  { id: "hl-floor-startile", cat: "floor", name: "星空のタイル", cost: 1400 },
  // カーテン
  { id: "hl-cur-drape",  cat: "curtain", name: "いつものカーテン", cost: 0 },
  { id: "hl-cur-none",   cat: "curtain", name: "カーテンなし", cost: 0 },
  { id: "hl-cur-lace",   cat: "curtain", name: "レースのカーテン", cost: 400 },
  { id: "hl-cur-stars",  cat: "curtain", name: "星空のカーテン", cost: 800 },
  { id: "hl-cur-velvet", cat: "curtain", name: "ベルベットのカーテン", cost: 1200 },
  // 窓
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
const LAYER_CATS = [["floor", "床"], ["wall", "壁紙"], ["window", "窓"], ["curtain", "カーテン"], ["rug", "左のラグ"], ["rug2", "右のラグ"], ["shelf", "左の棚"], ["shelf2", "右の棚"], ["light", "照明"], ["ceiling", "天井"]];
const catItems = c => HOME_LAYERS.filter(l => l.cat === (c === "rug2" ? "rug" : c));   // 左右のラグは、同じ中からえらぶ
const RIGHT_CATS = ["shelf2", "rug2"], LEFT_CATS = ["shelf", "rug"];
/* 置き物（ショップ） */
const HOME_DECOR = [
  { id: "decor-books",   name: "積みあげた本",         cost: 200,  art: "bookstack" },
  { id: "decor-cushion", name: "月のクッション",       cost: 300,  art: "cushion" },
  { id: "decor-vase",    name: "すみれの花びん",       cost: 400,  art: "vase" },
  { id: "decor-tp-note", name: "音符のタペストリー",   cost: 500,  art: "tapestry" },
  { id: "decor-lamp",    name: "フリンジのフロアランプ", cost: 600, art: "floorlamp" },
  { id: "decor-frame",   name: "満月の絵",             cost: 700,  art: "frame" },
  { id: "decor-cushion2",name: "星のクッション",       cost: 700,  art: "cushion" },
  { id: "decor-vase2",   name: "夜桜の花びん",         cost: 900,  art: "vase" },
  { id: "decor-tp-planet", name: "土星のタペストリー", cost: 1000, art: "tapestry" },
  { id: "decor-mirror",  name: "月の姿見",             cost: 1400, art: "mirror" },
  { id: "decor-tp-heart",name: "ハートのタペストリー", cost: 1600, art: "tapestry" },
  { id: "decor-crystal", name: "すみれ色の水晶",       cost: 2000, art: "crystal" },
  { id: "decor-lamp2",   name: "星のフロアランプ",     cost: 900,  art: "floorlamp" },
  { id: "decor-map",     name: "星図の額（小）",       cost: 600,  art: "frame" },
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
/* 絵は img/room/<ID>.webp（部屋の作りは ID から hl- をとった名前）。小さい一覧用は img/room/t/。
   どれも tools/room-art/ の Blender の台本で作った。絵を作り直したら ROOM_VER を上げる */
const ROOM_VER = "2";
const roomPic = (id, small) => `img/room/${small ? "t/" : ""}${id.replace(/^hl-/, "")}.webp?v=${ROOM_VER}`;
// 実績の飾りとおなじ絵を使うもの（js/twins.js のそっくりさん）
const SAME_ART = { "decor-candle": "candle", "decor-hourglass": "hourglass", "decor-teacup": "teacup", "decor-musicbox": "musicbox", "decor-crystal": "crystal", "decor-starjar": "starjar" };
/* 置き場所の種類 */
const WALL_ARTS = ["tapestry", "frame", "clock", "mirror"];
const FLOOR_ARTS = ["plant", "catbed", "telescope", "lantern", "floorlamp", "cushion", "globe"];
const decorKind = d => d.kind || (WALL_ARTS.includes(d.art) ? "wall" : FLOOR_ARTS.includes(d.art) ? "floor" : "shelf");
const KIND_NAMES = { ceiling: "天井から吊るす", wall: "壁にかける", shelf: "棚に置く", floor: "床に置く", pet: "ペット" };
/* 置き場所。at = [左, 上, 幅, 高さ]（部屋の絵の 100×120 の座標）。
   side: 1 は右側で、右はしまで動かしたときの画面での座標。前からある場所の名前（c0〜p0）は、保存に使っているので変えない */
const HOME_SPOTS = {
  c0: { k: "ceiling", at: [23, 4, 16, 27], n: "天井（左）" }, c1: { k: "ceiling", at: [62, 4, 16, 27], n: "天井（右）" },
  w0: { k: "wall", at: [78, 13, 19, 22], n: "かべ（上）" }, w1: { k: "wall", at: [79, 39, 17, 19], n: "かべ（下）" },
  s0: { k: "shelf", at: [4, 26, 18, 12], n: "棚の上段" }, s1: { k: "shelf", at: [4, 42, 18, 12], n: "棚の中段" }, s2: { k: "shelf", at: [4, 58, 18, 13], n: "棚の下段" },
  f0: { k: "floor", at: [1, 77, 22, 24], n: "左のゆか" }, f1: { k: "floor", at: [76, 70, 23, 27], n: "右のゆか" },
  c2: { k: "ceiling", at: [23.5, 4, 13, 24], n: "右側の天井", side: 1 },
  w2: { k: "wall", at: [2, 10, 20, 22], n: "右側のかべ（左上）", side: 1 }, w3: { k: "wall", at: [3, 38, 16, 21], n: "右側のかべ（左下）", side: 1 },
  w4: { k: "wall", at: [38, 9, 24, 24], n: "右側のかべ（まん中）", side: 1 }, w5: { k: "wall", at: [21.5, 35, 12, 14], n: "右側のかべ（小さい場所）", side: 1 },
  s3: { k: "shelf", at: null, n: "右の棚のいちばん上", side: 1 },
  s4: { k: "shelf", at: null, n: "右の棚の上段（左）", side: 1 }, s5: { k: "shelf", at: null, n: "右の棚の上段（右）", side: 1 },
  s6: { k: "shelf", at: null, n: "右の棚の中段（左）", side: 1 }, s7: { k: "shelf", at: null, n: "右の棚の中段（右）", side: 1 },
  s8: { k: "shelf", at: null, n: "右の棚の下段（左）", side: 1 }, s9: { k: "shelf", at: null, n: "右の棚の下段（右）", side: 1 },
  f2: { k: "floor", at: [1, 73, 24, 27], n: "右側の左のゆか", side: 1 }, f3: { k: "floor", at: [77, 80, 22, 22], n: "右側の右のゆか", side: 1 },
  p0: { k: "pet", at: [21, 94, 18, 18], n: "ペットの場所" }
};
// 右の棚の置き場所（s3〜s9）は、棚の形でちがう
const SHELF2_BOX = [[75, 9.5, 14, 12.8], [66.5, 24.8, 15, 12.8], [83, 24.8, 15, 12.8], [66.5, 41, 15, 12.8], [83, 41, 15, 12.8], [66.5, 57.5, 15, 13], [83, 57.5, 15, 13]];
const SHELF2_AT = {
  "hl-shelf2-moon": [[75, 21.5, 14, 13], [70.5, 36.2, 10.5, 10.7], [83.3, 36.2, 10.5, 10.7], [66.5, 53.2, 15, 11.3], [83, 53.2, 15, 11.3], [66.5, 66.2, 15, 8.6], [83, 66.2, 15, 8.6]],
  "hl-shelf2-ladder": [[76, 10.6, 13.5, 12.4], [70.3, 25, 13.3, 12.6], [84.2, 25, 13.3, 12.6], [70.3, 41, 13.3, 12.8], [84.2, 41, 13.3, 12.8], [70.3, 57.5, 13.3, 13], [84.2, 57.5, 13.3, 13]]
};
const spotAt = (k, L) => HOME_SPOTS[k].at || (SHELF2_AT[L.shelf2] || SHELF2_BOX)[k.slice(1) - 3];
// 部屋のペットは、置き場所の箱（18cqw）を PET_ROOM 倍 × 種類ごとの倍率 sz で大きくする。足もとはそろえて、大きい子が Bulan に重ならないように少し左に置く
const PET_ROOM = 1.6;
function petBox(id){
  const [, y, w, h] = HOME_SPOTS.p0.at, p = id && typeof petOf === "function" && petOf(id), k = PET_ROOM * ((p && p.sz) || 1);
  return [25 - w * k / 2, y + h - h * k, w * k, h * k];
}
const layerOf = id => HOME_LAYERS.find(l => l.id === id);
const decorOf = id => HOME_DECOR.find(d => d.id === id) || ROOM_ITEMS.find(i => i.id === id);
const decorOwned = id => HOME_DECOR.some(d => d.id === id) ? S.owned.includes(id) : !!(ROOM_ITEMS.find(i => i.id === id) && S.badges[ROOM_ITEMS.find(i => i.id === id).badge]);
const layerOwned = id => { const l = layerOf(id); return !!l && (l.cost === 0 || S.owned.includes(id)); };
// 飾りの絵。big なら大きい絵、なければ一覧用の小さい絵
const decorArt = (d, big) => `<img src="${roomPic(SAME_ART[d.id] || d.id, !big)}" alt="" ${big ? "" : 'loading="lazy" '}decoding="async">`;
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

/* ---------- 部屋の絵 ----------
   座標は1画面が 横100×縦120。部屋は横に2画面分あり、カメラが 0（左はし）〜100（右はし）を動く。
   絵を奥から順に重ねた板（.ly）を、奥行きに合わせて動かす。壁は1倍、手前の物ほど大きく動く。
   床と天井は面なので、「横ずらし＋かたむけ」だけで正しい遠近になる（絵は tools/room-art/wide.py）。
   カメラが 0 のときは、1画面だったころの部屋と同じ見え方 */
const WINDOWS = { // d = 外の景色が見える形、box = そのはんい
  "hl-win-arch":   { box: [32, 10, 68, 50], d: "M32 50V28a18 18 0 0 1 36 0V50Z" },
  "hl-win-square": { box: [31, 13, 69, 49], d: "M31 13H69V49H31Z" },
  "hl-win-round":  { box: [33, 12, 67, 46], d: "M67 29a17 17 0 1 1 -34 0a17 17 0 1 1 34 0Z" },
  "hl-win-small":  { box: [36, 11, 64, 25], d: "M36 11H64V25H36Z", low: true },
  "hl-win-gothic": { box: [27, 8, 73, 50], d: "M27 50V26Q27 13 34.5 12Q42 13 42 26V50ZM42.5 50V22Q42.5 9 50 8Q57.5 9 57.5 22V50ZM58 50V26Q58 13 65.5 12Q73 13 73 26V50Z" },
  "hl-win-stained":{ box: [32, 10, 68, 50] } // ガラスに色があるので、景色はいらない
};
const WIN_DY = 2.5; // 窓とカーテンを、天井のかざりの下まで下げる
const skyPic = rid => roomPic(`sky-${rid}-${document.documentElement.dataset.time || "yoru"}`);
/* テーマで変わる窓の外（雨・花びら・流れ星など）。動かさないので重くならない */
function windowWeather(W){
  const [x0, y0, x1, y1] = W.box, w = x1 - x0, h = y1 - y0, t = document.documentElement.dataset.theme;
  const at = (i, a, b) => [x0 + (i * a % 100) / 100 * w, y0 + (i * b % 100) / 100 * h].map(v => v.toFixed(1));
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const wash = (c, o) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`;
  const art = {
    stars: () => many(34, i => { const [x, y] = at(i + 1, 61.8, 37.3); return `<circle cx="${x}" cy="${y}" r="${(.12 + i % 3 * .08).toFixed(2)}" fill="#fff" opacity="${(.6 + i % 3 * .2).toFixed(1)}"/>`; }) + `<path d="M${x0 + w * .16} ${y0 + h * .42}l8-3.600" stroke="#fff" stroke-width=".35" stroke-linecap="round" opacity=".85"/>`,
    rain: () => wash("#2c4a5c", .42) + `<path d="${many(46, i => { const [x, y] = at(i + 1, 61.8, 23.7); return `M${x} ${y}l-.500 ${(2.4 + i % 4 * .7).toFixed(1)}`; })}" stroke="#cfe6f2" stroke-width=".16" opacity=".6"/>` + many(16, i => { const [x, y] = at(i + 2, 38.2, 71.3); return `<circle cx="${x}" cy="${y}" r="${(.2 + i % 3 * .1).toFixed(1)}" fill="#dff0f8" opacity=".55"/>`; }),
    candle: () => wash("#c8641e", .16),
    silver: () => wash("#dfe6ff", .2),
    sakura: () => wash("#e080b0", .14) + many(24, i => { const [x, y] = at(i + 1, 61.8, 41.7); return `<ellipse cx="${x}" cy="${y}" rx=".8" ry=".45" fill="${i % 3 ? "#f9c6d8" : "#fff0f5"}" opacity=".9" transform="rotate(${i * 47 % 180} ${x} ${y})"/>`; }),
    dawn: () => `<linearGradient id="hbDawn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb27a" stop-opacity=".75"/><stop offset=".6" stop-color="#d87aa0" stop-opacity=".35"/><stop offset="1" stop-color="#7a4a96" stop-opacity="0"/></linearGradient>${`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#hbDawn)"/>`}`
  }[t];
  return art ? `<g clip-path="url(#hbWin)">${art()}</g>` : "";
}
function curtainSvg(id, W){
  if (id === "hl-cur-none") return "";
  const [x0, y0, , y1] = W.box, x = x0 - 9, y = y0 - 4.2, h = y1 + 3 - y, w = Math.max(30, 50.2 - x);
  const half = `<svg x="${x}" y="${y}" width="${50.1 - x}" height="${h}" overflow="hidden"><image href="${roomPic(id + (W.low ? "-s" : ""))}" width="${w}" height="${h}" preserveAspectRatio="none"/></svg>`;
  return half + `<g transform="matrix(-1 0 0 1 100 0)">${half}</g>`;
}
/* 部屋の絵の座標は 横100×縦120。その上に HOME_TOP だけのばして、天井を見せる（index.html の .home-room の縦横比と、
   tools/room-art/layers.py の TOP も同じ数） */
const HOME_TOP = 18, HOME_H = 120 + HOME_TOP;
const ROOF_K = 67;   // 屋根裏のななめの天井（x+y=28 の線）までの長さ
const FLOOR_P = { hz: 12.7, k: 61.3 }, CEIL_P = { hz: 45, k: -39.8 }, FLAT_P = { hz: 45, k: -45 };   // hz = 地平線の高さ、k = 壁ぎわまでの長さ
/* 動かし方 [横のび, かたむけ, ずらし] を、それぞれ [カメラ0のとき, カメラ1あたり] で持つ（ずらしは部屋のはばの 1/100） */
const MOVE = {
  slide: (f, at = 0) => [1, 0, 0, 0, at * f, -f],
  plane: (g, at) => [1, 0, at / g.k, -1 / g.k, -at / g.k * (g.hz + HOME_TOP), (g.hz + HOME_TOP) / g.k],
  roofL: () => [1, 1 / ROOF_K, 0, 1 / ROOF_K, 0, -(95 + HOME_TOP) / ROOF_K],
  roofR: () => [1 + 100 / ROOF_K, -1 / ROOF_K, -100 / ROOF_K, 1 / ROOF_K, 1300 / ROOF_K, -13 / ROOF_K]
};
const cq = v => `${+(+v).toFixed(2)}cqw`;
const boxAt = (x, y, w, h) => `left:${cq(x)};top:${cq(y + HOME_TOP)};width:${cq(w)};height:${cq(h)}`;
const roomLy = (move, html, cls = "") => `<div class="ly ${cls}" data-mv="${move.map(v => +v.toFixed(6)).join()}">${html}</div>`;
const roomImg = (id, x, y, w, h, css = "") => `<img src="${roomPic(id)}" alt="" draggable="false" decoding="async" style="${boxAt(x, y, w, h)};${css}">`;
const poly = pts => `clip-path:polygon(${pts.map(([x, y]) => `${cq(x)} ${cq(y + HOME_TOP)}`).join()})`;
function wallSvg(rid, L){
  const win = WINDOWS[L.window] ? L.window : "hl-win-arch", W = WINDOWS[win], [x0, y0, x1, y1] = W.box;
  const pic = (id, x, y, w, h, a = "") => `<image href="${roomPic(id)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${a}/>`;
  // 右半分は、壁紙をうら返してつなぐ
  return `<svg class="home-bg" viewBox="0 ${-HOME_TOP} 200 ${HOME_H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <defs><clipPath id="hbWin"><path d="${W.d || "M0 0"}"/></clipPath></defs>
  <rect y="${-HOME_TOP}" width="200" height="${74 + HOME_TOP}" fill="#1d1430"/>
  ${pic(L.wall, 0, 0, 100.2, 74)}${pic(L.wall, 0, 0, 100.2, 74, 'transform="matrix(-1 0 0 1 200 0)"')}
  <g transform="translate(0 ${WIN_DY})">
    ${W.d ? `<g clip-path="url(#hbWin)"><image class="home-sky" href="${skyPic(rid)}" x="${x0 - 2.4}" y="${y0}" width="${x1 - x0 + 2.4}" height="${y1 - y0}" preserveAspectRatio="xMidYMid slice"/></g>${windowWeather(W)}` : ""}
    ${pic(win, 20, 2, 60, 56)}
    ${curtainSvg(L.curtain, W)}
  </g></svg>`;
}
function ceilHtml(r, ceil){
  const n = ceil.slice(8), tall = n === "vault" || n === "beam", H = HOME_TOP + (tall ? 17 : 13.5), wide = "hl-wceil-" + n;
  // 模様の面はかたむけ、壁ぎわのかざりはまっすぐ動かす（1枚の絵を、面と壁の境目で切って使う）
  const cut = (y0, y1, x, y, w, h) => `<div class="cut" style="${boxAt(-100, y0, 300, y1 - y0)}"><img src="${roomPic(wide)}" alt="" draggable="false" decoding="async" style="left:${cq(x + 100)};top:${cq(y - y0)};width:${cq(w)};height:${cq(h)}"></div>`;
  if (!r.roof) return roomLy(MOVE.plane(CEIL_P, 50), cut(-HOME_TOP, 5.3, -80, -HOME_TOP, 260, H)) + roomLy(MOVE.slide(1, 50), cut(5.2, H - HOME_TOP, -80, -HOME_TOP, 260, H));
  // 屋根裏: まん中のたいらな天井（高さ0）と、左右のななめの天井（前からある1画面の絵の、左と右のはしを使う）
  const k = 45 / 39.8, flat = cut(-HOME_TOP, .1, 50 - 130 * k, 45 - 63 * k, 260 * k, H * k);
  const m = pts => pts.map(([x, y]) => [100 - x, y]), slope = [[-1, -18], [19.2, -18], [28, 0], [-1, 29]], band = [[28.1, -.1], [34, 14.2], [34, 42], [-1, 42], [-1, 28.9]];
  const side = (f, move, pts) => roomLy(move, roomImg(ceil + "-r", 0, -HOME_TOP, 100, 42 + HOME_TOP, poly(f(pts))));
  const same = p => p;
  return roomLy(MOVE.plane(FLAT_P, 50), flat) + roomLy(MOVE.slide(1, 50), `<div class="cut" style="${boxAt(-22, 0, 144, 14.2)};clip-path:polygon(0 0,100% 0,calc(100% - 6cqw) 100%,6cqw 100%)"><img src="${roomPic(wide)}" alt="" draggable="false" decoding="async" style="left:-58cqw;top:${cq(-HOME_TOP - 5.2)};width:260cqw;height:${cq(H)}"></div>`)
    + side(same, MOVE.slide(1, 0), band) + side(m, MOVE.slide(1, 100), band) + side(same, MOVE.roofL(), slope) + side(m, MOVE.roofR(), slope);
}
function homeBg(rid, L){
  const r = roomDef(rid) || HOME_ROOMS[0], none = id => /-none$/.test(id), edge = `<div style="${boxAt(-90, 74, 280, 5)};background:linear-gradient(rgba(0,0,0,.5),transparent)"></div>`;
  return roomLy(MOVE.slide(1), wallSvg(rid, L))
    + ceilHtml(r, L.ceiling || "hl-ceil-plain")
    + roomLy(MOVE.plane(FLOOR_P, 50), roomImg(L.floor.replace("hl-", "hl-w"), -88, 74, 276, 46) + edge)
    + (none(L.rug) ? "" : roomLy(MOVE.plane(FLOOR_P, 0), roomImg(L.rug, 0, 74, 100, 46)))
    + (none(L.rug2) ? "" : roomLy(MOVE.plane(FLOOR_P, 100), roomImg(L.rug2, 0, 74, 100, 46)))
    + roomLy(MOVE.slide(1.09), roomImg(L.shelf, 0, 4, 36, 74)) + roomLy(MOVE.slide(1.09, 100), roomImg(L.shelf2, 60, 4, 40, 74))
    + (none(L.light) ? "" : [0, 100].map(at => roomLy(MOVE.slide(1, at), roomImg(L.light, 0, 0, 100, 30))).join(""))
    + (r.tint ? `<div class="room-tint" style="background:${r.tint[0]};opacity:${r.tint[1] / 2}"></div>` : "")
    + (r.dark ? `<div class="room-tint" style="background:radial-gradient(ellipse 75% 75%,transparent 50%,rgba(0,0,0,.4))"></div>` : "");
}

/* ---------- 画面 ---------- */
// 飾りの置き場所ぜんぶ。edit(k, sp) が true の場所は、点線をつけてタップできるようにする
function slotsHtml(L, slots, edit, on){
  const one = k => {
    const sp = HOME_SPOTS[k], v = slots[k], ed = !!(edit && edit(k, sp));
    let inner = "";
    if (sp.k === "pet") { if (v && typeof petOf === "function" && petOf(v) && S.owned.includes(v)) inner = `<img class="hpet" data-pet="${v}" src="${petImg(v)[0]}" alt="" decoding="async">`; }
    else { const d = v && decorOf(v); if (d && (decorOwned(v) || k === on)) inner = decorArt(d, true); }
    if (!inner && !ed) return "";
    return `<button class="hslot ${inner ? "has" : ""} ${ed ? "edit" : ""} ${k === on ? "now" : ""} k-${sp.k}" data-hslot="${k}" style="${boxAt(...(sp.k === "pet" ? petBox(v) : spotAt(k, L)))}" aria-label="${sp.n}">${inner || `<span>${sp.k === "pet" ? ic("paw") : "＋"}</span>`}</button>`;
  };
  // 同じ動きをする場所は、1枚の板にまとめる
  const kinds = [["wall", 1], ["shelf", 1.09], ["ceiling", 1.04]], ks = Object.keys(HOME_SPOTS);
  let out = "";
  const put = (list, f, right, more = "") => { const html = list.map(one).join("") + more; if (html) out += roomLy(MOVE.slide(f, right ? 100 : 0), html, "sl"); };
  for (const [kind, f] of kinds) for (const right of [0, 1]) put(ks.filter(k => HOME_SPOTS[k].k === kind && (HOME_SPOTS[k].side || 0) === right), f, right,
    kind === "shelf" && right && L.shelf2 === "hl-shelf2-glass" ? roomImg("hl-shelf2-glassf", 60, 4, 40, 74, "pointer-events:none") : "");   // ガラス扉は、飾りの手前
  for (const k of ks) if (HOME_SPOTS[k].k === "floor") { const at = HOME_SPOTS[k].at; put([k], (at[1] + at[3] - FLOOR_P.hz) / FLOOR_P.k, HOME_SPOTS[k].side); }
  return { items: out, pet: one("p0") };
}
/* 部屋まるごと。チップやボタンは over に入れる（部屋といっしょに動かない） */
function roomHtml(rid, L, slots, edit, on, cls, over){
  const s = slotsHtml(L, slots, edit, on), arrow = d => `<svg viewBox="0 0 16 16"><path d="${d}"/></svg>`;
  return `<div class="home-room room-${rid} ${cls}"><div class="hr-scr"><div class="hr-track"><i></i><i></i><div class="hr-stage">${homeBg(rid, L)}${s.items}
    <div class="hr-who"><div id="h-bulan" class="who"></div></div><div class="hr-pet">${s.pet}</div></div></div></div>
    <button class="hr-go l" aria-label="部屋の左側を見る"><span>${arrow("M10.5 3 5.5 8l5 5")}</span></button><button class="hr-go r" aria-label="部屋の右側を見る"><span>${arrow("m5.5 3 5 5-5 5")}</span></button><div class="hr-dots"><i></i></div>
    ${over}</div>`;
}
/* ---------- 横に動かす ----------
   指の動きはブラウザの横スクロールにまかせる（縦に動かせば、ページが動く）。止まっている間は何も計算しない。
   Bulan とペットは歩かず、少しおくれてついてくる */
const ROOM = { cam: 0, goal: null, el: null };   // cam: いま見ている所。画面を描き直しても、同じ所を見せる
function roomMotion(el){
  const q = s => el.querySelector(s), scr = q(".hr-scr"), who = q(".hr-who"), pet = q(".hr-pet"), dot = q(".hr-dots i"), sky = q(".home-sky"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const lys = [...el.querySelectorAll(".ly")].map(e => [e, e.dataset.mv.split(",").map(Number)]);
  let U = scr.clientWidth / 100 || 1, drawn = -1, whoX = ROOM.cam, petX = ROOM.cam, last = 0, raf = 0, hop = 0;
  const cam = () => Math.max(0, Math.min(100, scr.scrollLeft / U));
  const lag = (a, c, max) => Math.max(-max, Math.min(max, (a - c) * .9));
  function tick(now){
    raf = 0;
    const c = cam(), dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    if (c !== drawn) {
      for (const [e, m] of lys) e.style.transform = `matrix(${(m[0] + m[1] * c).toFixed(5)},0,${(m[2] + m[3] * c).toFixed(5)},1,${((m[4] + m[5] * c) * U).toFixed(2)},0)`;
      if (sky) sky.setAttribute("transform", `translate(${(Math.min(c, 60) * .04).toFixed(2)} 0)`);
      dot.style.transform = `translateX(${c}%)`;
      q(".hr-go.r").classList.toggle("on", c < 50); q(".hr-go.l").classList.toggle("on", c >= 50);
      drawn = c;
      if (ROOM.el === el) { ROOM.cam = c; if (ROOM.goal != null && Math.abs(c - ROOM.goal) < .5) ROOM.goal = null; }
    }
    if (calm) { whoX = petX = c; return; }
    whoX += (c - whoX) * (1 - Math.exp(-dt * 7)); petX += (c - petX) * (1 - Math.exp(-dt * 4.5));
    const a = lag(whoX, c, 16), b = lag(petX, c, 24), moving = Math.abs(c - petX) > .15 || Math.abs(c - whoX) > .15;
    hop = moving ? hop + dt * 13 : 0;
    who.style.transform = moving ? `translateX(${(a * U).toFixed(2)}px)` : "";
    pet.style.transform = moving ? `translate(${(b * U).toFixed(2)}px,${(-Math.abs(Math.sin(hop)) * Math.min(1, Math.abs(b) / 4) * 1.6 * U).toFixed(2)}px)` : "";
    if (moving) wake(); else whoX = petX = c;
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const go = c => { ROOM.goal = c; scr.scrollTo({ left: c * U, behavior: calm ? "auto" : "smooth" }); };
  scr.addEventListener("scroll", wake, { passive: true });
  scr.addEventListener("pointerdown", () => { ROOM.goal = null; }, { passive: true });
  q(".hr-go.r").addEventListener("click", () => go(100)); q(".hr-go.l").addEventListener("click", () => go(0));
  new ResizeObserver(() => { const w = scr.clientWidth / 100; if (!w || w === U) return; const c = ROOM.el === el ? ROOM.cam : cam(); U = w; scr.scrollLeft = c * U; drawn = -1; wake(); }).observe(scr);
  ROOM.el = el; el.roomGo = go;
  const goal = ROOM.goal;
  scr.scrollLeft = ROOM.cam * U; tick(performance.now());
  if (goal != null) go(goal);
}
const roomLook = c => { if (c != null && ROOM.el && ROOM.el.isConnected) ROOM.el.roomGo(c); };
// はじめて見る人に、少しだけ右を見せて、となりがあることを知らせる（一度でも右へ動かしたら、もうしない）
const WIDE_KEY = "indonesia.wide";
function roomPeek(el){
  let seen = true;
  try { seen = !!localStorage.getItem(WIDE_KEY); } catch (e) {}
  if (seen || roomPeek.on) return;
  const scr = el.querySelector(".hr-scr"), until = Date.now() + 90000;
  let touched = false;
  scr.addEventListener("pointerdown", () => { touched = true; }, { passive: true });
  scr.addEventListener("scroll", () => { if (ROOM.cam > 60) try { localStorage.setItem(WIDE_KEY, "1"); } catch (e) {} }, { passive: true });
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  roomPeek.on = true;
  const end = () => { clearInterval(timer); roomPeek.on = false; };
  const timer = setInterval(() => {
    if (!el.isConnected || touched || ROOM.cam > 2 || Date.now() > until) return end();
    if (document.querySelector("#modal.show") || document.hidden) return;
    end();
    scr.style.scrollSnapType = "none";
    const t0 = performance.now(), U = scr.clientWidth / 100;
    requestAnimationFrame(function f(t){
      const k = Math.max(0, Math.min(1, (t - t0) / 1700));
      if (!touched && el.isConnected) scr.scrollLeft = Math.sin(k * Math.PI) ** 2 * 26 * U;
      if (k < 1 && !touched && el.isConnected) requestAnimationFrame(f); else scr.style.scrollSnapType = "";
    });
  }, 1200);
}
const roomTabs = rid => `<div class="room-tabs">${HOME_ROOMS.map(r => `<button data-room="${r.id}" class="${r.id === rid ? "on" : ""} ${roomOpen(r) ? "" : "lock"}">${roomOpen(r) ? "" : ic("lock")}${esc(r.name)}${roomOpen(r) ? "" : `<small>Lv.${r.lv}</small>`}</button>`).join("")}</div>`;
function renderHomeRoom(){
  const h = homeState(), rid = h.cur;
  // 模様がえ中は、部屋と選ぶところを js/studio.js が描く
  if (HOME_EDIT) return `${roomTabs(rid)}<div id="studio"></div>`;
  return `${roomTabs(rid)}${roomHtml(rid, roomLayers(rid), h.rooms[rid].slots, null, null, "", `<div class="h-chip lv">Lv.${levelOf(S.exp)}</div><div class="h-chip drops">${ic("drop")}${S.drops}</div>
    <button class="h-chip edit-btn" id="h-edit">模様がえ</button>`)}`;
}
function drawHomeBulan(mood){
  const el = $("#h-bulan"); if (!el) return;
  migrateOutfit(S); drawBulan(el, S.outfit.coord, mood, "full");
}
// ペットの場所の子を動かす
function liveSlots(root){ const im = root && root.querySelector("img.hpet"); if (im && typeof livePetOn === "function") livePetOn(im, im.dataset.pet); }
function bindHomeRoom(rerender){
  if (HOME_EDIT) mountStudio("home", () => { HOME_EDIT = false; rerender(); });
  else {
    const el = app.querySelector(".home-room");
    roomMotion(el); drawHomeBulan("sleepy"); liveSlots(app); roomPeek(el);
    $("#h-edit").addEventListener("click", () => {
      HOME_EDIT = true; rerender();
      scrollTo({ top: $("#studio").getBoundingClientRect().top + scrollY - 52 });   // 部屋と切りかえのボタンが1画面に入る所へ
    });
  }
  bindRoomTabs(rerender);
}
function bindRoomTabs(rerender){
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
}
const layerThumb = id => /-none$/.test(id) ? `<i class="nolayer">なし</i>` : `<img src="${roomPic(id, true)}" alt="" loading="lazy" decoding="async">`;

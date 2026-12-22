/* =========================================================
   キャンペーン（行事の特別ログインボーナス）
   - 行事のだいたい1週間前から開催。1日1つ、スタンプカードのごほうびがもらえる
   - あとから来ても大丈夫: 「開催してから今日までの日数」ぶん、まだのスタンプをまとめて受けとれる
   - 最終日（行事の当日）のスタンプが目玉（衣装）。当日にならないと受けとれない
   - 受けとった記録: S.camp[キャンペーンID] = { got: [番号…] }（クラウド同期は和集合）
   - ごほうび: { drops } / { bm: しおりID } / { decor: 家具ID } / { coord: 衣装ID } / { pet: ペットID }（いくつか同時も可）
   新しい行事は CAMPAIGNS に足すだけ。ペットは shop.js の PETS に ev つきで足す。家具は HOME_DECOR、しおりは BOOKMARKS に ev つきで足す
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
/* ---------- 季節の行事の家具（お花見〜ハロウィン） ---------- */
CAMP_DECOR.push(
  { id: "decor-ev-sakura",  name: "桜のひと枝",       cost: 0, kind: "shelf", ev: "hanami2027" },
  { id: "decor-ev-sasa",    name: "七夕の笹かざり",   cost: 0, kind: "floor", ev: "tanabata2027" },
  { id: "decor-ev-flag",    name: "紅白の旗かざり",   cost: 0, kind: "wall",  ev: "merdeka2027" },
  { id: "decor-ev-dango",   name: "お月見だんご",     cost: 0, kind: "shelf", ev: "tsukimi2027" },
  { id: "decor-ev-batik",   name: "バティックの布",   cost: 0, kind: "wall", ev: "batik2027" },
  { id: "decor-ev-lantern", name: "かぼちゃのランタン", cost: 0, kind: "floor", ev: "halloween2027" }
);
/* ---------- ひな祭り・梅雨・夏祭り・特別な日の家具 ---------- */
CAMP_DECOR.push(
  { id: "decor-ev-hina",    name: "ひな人形",         cost: 0, kind: "shelf", ev: "hina2027" },
  { id: "decor-ev-ajisai",  name: "あじさいの鉢",     cost: 0, kind: "floor", ev: "tsuyu2027" },
  { id: "decor-ev-chochin", name: "夏祭りのちょうちん", cost: 0, kind: "wall", ev: "matsuri2027" },
  { id: "decor-ev-cake",    name: "月夜のケーキ",     cost: 0, kind: "shelf", ev: "special2027" }
);
/* ---------- 行事ごとの追加（どの行事にも2つずつ） ---------- */
CAMP_DECOR.push(
  { id: "decor-xm-snowman", name: "雪だるまの読書家", cost: 0, kind: "floor", ev: "xmas2026" },
  { id: "decor-xm-dome", name: "聖夜のスノードーム", cost: 0, kind: "shelf", ev: "xmas2026" },
  { id: "decor-ny-hagoita", name: "梅と月の羽子板", cost: 0, kind: "wall", ev: "ny2027" },
  { id: "decor-ny-daruma", name: "福だるま", cost: 0, kind: "shelf", ev: "ny2027" },
  { id: "decor-vd-cushion", name: "ハートのクッション", cost: 0, kind: "floor", ev: "vd2027" },
  { id: "decor-h-vd-mobile", name: "ハートのモビール", cost: 0, kind: "ceiling", ev: "vd2027" },
  { id: "decor-h-tsurushi", name: "ひなのつるし飾り", cost: 0, kind: "ceiling", ev: "hina2027" },
  { id: "decor-ev-bonbori", name: "桃の花のぼんぼり", cost: 0, kind: "floor", ev: "hina2027" },
  { id: "decor-h-sakura", name: "桜の花かご", cost: 0, kind: "ceiling", ev: "hanami2027" },
  { id: "decor-ev-sanshoku", name: "三色だんご", cost: 0, kind: "shelf", ev: "hanami2027" },
  { id: "decor-h-teru", name: "てるてるぼうず", cost: 0, kind: "ceiling", ev: "tsuyu2027" },
  { id: "decor-ev-kaeru", name: "かさをさすカエル", cost: 0, kind: "shelf", ev: "tsuyu2027" },
  { id: "decor-h-fuki", name: "七夕の吹き流し", cost: 0, kind: "ceiling", ev: "tanabata2027" },
  { id: "decor-ev-milkyway", name: "天の川のびん", cost: 0, kind: "shelf", ev: "tanabata2027" },
  { id: "decor-h-furin", name: "金魚の風鈴", cost: 0, kind: "ceiling", ev: "matsuri2027" },
  { id: "decor-ev-kingyo", name: "金魚ばち", cost: 0, kind: "shelf", ev: "matsuri2027" },
  { id: "decor-ev-tumpeng", name: "ナシ・トゥンペン", cost: 0, kind: "shelf", ev: "merdeka2027", d: "nasi tumpeng。お祝いのときに食べる、山の形の黄色いごはん" },
  { id: "decor-ev-angklung", name: "アンクルン", cost: 0, kind: "floor", ev: "merdeka2027", d: "angklung。ゆらして音を出す、竹の楽器" },
  { id: "decor-ev-usagi", name: "月見うさぎ", cost: 0, kind: "floor", ev: "tsukimi2027" },
  { id: "decor-ev-tsukimado", name: "月見の丸窓", cost: 0, kind: "wall", ev: "tsukimi2027" },
  { id: "decor-ev-gunungan", name: "グヌンガン", cost: 0, kind: "floor", ev: "batik2027", d: "gunungan。影絵しばい（wayang）で使う、山の形のかざり" },
  { id: "decor-ev-canting", name: "チャンティンとろう", cost: 0, kind: "shelf", ev: "batik2027", d: "canting。バティックの模様を、ろうで描く道具" },
  { id: "decor-h-bats", name: "コウモリのモビール", cost: 0, kind: "ceiling", ev: "halloween2027" },
  { id: "decor-ev-cauldron", name: "魔女の大なべ", cost: 0, kind: "floor", ev: "halloween2027" },
  { id: "decor-ev-balloon", name: "月夜の風船", cost: 0, kind: "floor", ev: "special2027" },
  { id: "decor-ev-gifts", name: "プレゼントの山", cost: 0, kind: "shelf", ev: "special2027" }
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
    { id: "bm-vd-choco",  name: "いちごショコラ",   bg: ["#4a2418", "#1e0e08"], m: "ribbon",  mc: "#f0a0b4", kind: "campaign", how: "バレンタインキャンペーン（2027）" },
    { id: "bm-ev-sakura",   name: "夜桜",             bg: ["#3a2340", "#140a18"], m: "sakura",   mc: "#f6c6d6", kind: "campaign", how: "お花見キャンペーン（2027）" },
    { id: "bm-ev-tanabata", name: "天の川の短冊",     bg: ["#1a2450", "#0a0e22"], m: "tanabata", mc: "#b8d8ff", kind: "campaign", how: "七夕キャンペーン（2027）" },
    { id: "bm-ev-merdeka",  name: "Merah Putih",      bg: ["#5a1418", "#24080a"], m: "flag",     mc: "#f4f1ec", kind: "campaign", how: "独立記念日キャンペーン（2027）" },
    { id: "bm-ev-tsukimi",  name: "すすきと満月",     bg: ["#2a2340", "#0e0a18"], m: "tsukimi",  mc: "#f6e2a8", kind: "campaign", how: "お月見キャンペーン（2027）" },
    { id: "bm-ev-batik",    name: "藍のバティック",   bg: ["#1e3458", "#0a1424"], m: "batik",    mc: "#f1e6cc", kind: "campaign", how: "バティックの日キャンペーン（2027）" },
    { id: "bm-ev-pumpkin",  name: "月夜のかぼちゃ",   bg: ["#2a1438", "#100616"], m: "pumpkin",  mc: "#f08a32", kind: "campaign", how: "ハロウィンキャンペーン（2027）" },
    { id: "bm-ev-hina",     name: "桃の花",           bg: ["#5a2a3a", "#200a14"], m: "flower",   mc: "#f6c6d6", kind: "campaign", how: "ひな祭りキャンペーン（2027）" },
    { id: "bm-ev-tsuyu",    name: "あじさいの雨",     bg: ["#2a2a5a", "#0e0e24"], m: "rain",     mc: "#b8b0f0", kind: "campaign", how: "梅雨キャンペーン（2027）" },
    { id: "bm-ev-matsuri",  name: "夏祭りの夜",       bg: ["#1a2440", "#0a0e1c"], m: "lamp",     mc: "#f0a032", kind: "campaign", how: "夏祭りキャンペーン（2027）" },
    { id: "bm-ev-special",  name: "月夜のリボン",     bg: ["#3a2a5a", "#140e24"], m: "ribbon",   mc: "#e0c8ff", kind: "campaign", how: "特別な日キャンペーン（2027）" }
  );
}

/* ---------- キャンペーンの一覧 ---------- */
// 衣装: ready が false のあいだは「まだ秘密」。絵（img/bulan/<id>.webp と _happy/_wow）を置いたら ready: true にする
const CAMP_OUTFITS = [
  { id: "coord-xmas", name: "聖夜のサンタケープ", cost: 0, ev: "xmas2026", ready: true },
  { id: "coord-newyear", name: "月夜の晴れ着", cost: 0, ev: "ny2027", ready: true },
  { id: "coord-valentine", name: "ショコラのワンピース", cost: 0, ev: "vd2027", ready: true },
  { id: "coord-hanami",    name: "桜の羽織とベレー帽", cost: 0, ev: "hanami2027", ready: true },
  { id: "coord-tanabata",  name: "織姫の羽衣",         cost: 0, ev: "tanabata2027", ready: true },
  { id: "coord-merdeka",   name: "紅白のクバヤ",       cost: 0, ev: "merdeka2027", ready: true },
  { id: "coord-otsukimi",  name: "うさぎ耳のお月見ケープ", cost: 0, ev: "tsukimi2027", ready: true },
  { id: "coord-batik",     name: "バティックのワンピース", cost: 0, ev: "batik2027", ready: true },
  { id: "coord-halloween", name: "黒猫の魔女",         cost: 0, ev: "halloween2027", ready: true },
  { id: "coord-hinamatsuri",  name: "ひな祭りの十二単",   cost: 0, ev: "hina2027", ready: true },
  { id: "coord-tsuyu",        name: "あじさいのレインコート", cost: 0, ev: "tsuyu2027", ready: true },
  { id: "coord-natsumatsuri", name: "夏祭りの法被",       cost: 0, ev: "matsuri2027", ready: true },
  { id: "coord-specialday",   name: "ラベンダーのお祝いドレス", cost: 0, ev: "special2027", ready: true }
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
      { pet: "pet-kado", decor: "decor-xm-stocking", bm: "bm-xm-holly" },
      { pet: "pet-bintang", decor: ["decor-xm-tree", "decor-xm-snowman"] },
      { decor: "decor-xm-dome", coord: "coord-xmas", drops: 300 }
    ] },
  { id: "ny2027", name: "月夜のお正月", en: "Selamat Tahun Baru", start: "2026-12-26", day: "2027-01-01", until: "2027-01-07",
    ic: "🎍", cls: "ny", talk: "camp.ny", claimTalk: "camp.nyclaim", finalTalk: "camp.nyfinal",
    rewards: [
      { decor: "decor-ny-hagoita", drops: 100, label: "月のしずく" },
      { bm: "bm-ny-ume" },
      { decor: "decor-ny-shime" },
      { decor: "decor-ny-daruma", drops: 200, label: "月のしずく" },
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
      { decor: "decor-vd-cushion", drops: 200, label: "月のしずく" },
      { decor: "decor-vd-choco" },
      { decor: "decor-h-vd-mobile", bm: "bm-vd-choco" },
      { decor: "decor-vd-roses" },
      { coord: "coord-valentine", drops: 300 }
    ] },
  { id: "hanami2027", name: "月夜のお花見", en: "Bunga Sakura", start: "2027-03-25", day: "2027-04-01", until: "2027-04-08",
    ic: "🌸", cls: "hanami", talk: "camp.hanami", claimTalk: "camp.evclaim", finalTalk: "camp.hanamifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-sakura" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-sakura" },
      { decor: "decor-h-sakura", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-sanshoku", drops: 250, label: "月のしずく" },
      { coord: "coord-hanami", drops: 300 }
    ] },
  { id: "tanabata2027", name: "月夜の七夕", en: "Malam Bintang", start: "2027-06-30", day: "2027-07-07", until: "2027-07-14",
    ic: "🎋", cls: "tanabata", talk: "camp.tanabata", claimTalk: "camp.evclaim", finalTalk: "camp.tanabatafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tanabata" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-sasa" },
      { decor: "decor-h-fuki", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-milkyway", drops: 250, label: "月のしずく" },
      { coord: "coord-tanabata", drops: 300 }
    ] },
  { id: "merdeka2027", name: "インドネシア独立記念日", en: "Dirgahayu Republik Indonesia", start: "2027-08-10", day: "2027-08-17", until: "2027-08-24",
    ic: "🇮🇩", cls: "merdeka", talk: "camp.merdeka", claimTalk: "camp.evclaim", finalTalk: "camp.merdekafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-merdeka" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-flag" },
      { decor: "decor-ev-tumpeng", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-angklung", drops: 250, label: "月のしずく" },
      { coord: "coord-merdeka", drops: 300 }
    ] },
  { id: "tsukimi2027", name: "十五夜のお月見", en: "Bulan Purnama", start: "2027-09-08", day: "2027-09-15", until: "2027-09-22",
    ic: "🎑", cls: "tsukimi", talk: "camp.tsukimi", claimTalk: "camp.evclaim", finalTalk: "camp.tsukimifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tsukimi" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-dango" },
      { decor: "decor-ev-usagi", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-tsukimado", drops: 250, label: "月のしずく" },
      { coord: "coord-otsukimi", drops: 300 }
    ] },
  { id: "batik2027", name: "バティックの日", en: "Hari Batik Nasional", start: "2027-09-25", day: "2027-10-02", until: "2027-10-09",
    ic: "🧵", cls: "batik", talk: "camp.batik", claimTalk: "camp.evclaim", finalTalk: "camp.batikfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-batik" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-batik" },
      { decor: "decor-ev-gunungan", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-canting", drops: 250, label: "月のしずく" },
      { coord: "coord-batik", drops: 300 }
    ] },
  { id: "halloween2027", name: "月夜のハロウィン", en: "Halloween", start: "2027-10-24", day: "2027-10-31", until: "2027-11-07",
    ic: "🎃", cls: "halloween", talk: "camp.halloween", claimTalk: "camp.evclaim", finalTalk: "camp.halloweenfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-pumpkin" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-lantern" },
      { decor: "decor-h-bats", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-cauldron", drops: 250, label: "月のしずく" },
      { coord: "coord-halloween", drops: 300 }
    ] },
  { id: "hina2027", name: "月夜のひな祭り", en: "Festival Boneka", start: "2027-02-24", day: "2027-03-03", until: "2027-03-10",
    ic: "🎎", cls: "hina", talk: "camp.hina", claimTalk: "camp.evclaim", finalTalk: "camp.hinafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-hina" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-hina" },
      { decor: "decor-h-tsurushi", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-bonbori", drops: 250, label: "月のしずく" },
      { coord: "coord-hinamatsuri", drops: 300 }
    ] },
  { id: "tsuyu2027", name: "雨の図書室", en: "Musim Hujan", start: "2027-06-09", day: "2027-06-16", until: "2027-06-23",
    ic: "☔", cls: "tsuyu", talk: "camp.tsuyu", claimTalk: "camp.evclaim", finalTalk: "camp.tsuyufinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tsuyu" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-ajisai" },
      { decor: "decor-h-teru", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-kaeru", drops: 250, label: "月のしずく" },
      { coord: "coord-tsuyu", drops: 300 }
    ] },
  { id: "matsuri2027", name: "月夜の夏祭り", en: "Festival Musim Panas", start: "2027-07-26", day: "2027-08-02", until: "2027-08-09",
    ic: "🏮", cls: "matsuri", talk: "camp.matsuri", claimTalk: "camp.evclaim", finalTalk: "camp.matsurifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-matsuri" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-chochin" },
      { decor: "decor-h-furin", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-kingyo", drops: 250, label: "月のしずく" },
      { coord: "coord-natsumatsuri", drops: 300 }
    ] },
  { id: "special2027", name: "Bulan からの特別な日", en: "Hari Istimewa", start: "2027-11-03", day: "2027-11-10", until: "2027-11-17",
    ic: "🎀", cls: "special", talk: "camp.special", claimTalk: "camp.evclaim", finalTalk: "camp.specialfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-special" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-cake" },
      { decor: "decor-ev-balloon", drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ev-gifts", drops: 250, label: "月のしずく" },
      { coord: "coord-specialday", drops: 300 }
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
// ごほうびの家具（2つの日は decor を配列で書く）
const rewardDecors = r => [].concat(r.decor || []).map(id => HOME_DECOR.find(d => d.id === id));
function rewardIcon(r, secret){
  if (r.coord) {
    const o = campOutfit(r.coord);
    return secret || !o.ready
      ? `<div class="cr-ic cr-secret"><img src="img/bulan/m/coord-hoodie.webp?v=${IMG_VER}" alt=""><b>?</b></div>`
      : `<div class="cr-ic cr-coord"><img src="img/bulan/m/${o.id}.webp?v=${IMG_VER}" alt=""></div>`;
  }
  if (r.pet) return `<div class="cr-ic cr-pet"><img src="${petThumb(r.pet)}" alt=""></div>`;
  if (r.decor) return `<div class="cr-ic">${rewardDecors(r).map(d => decorArt(d)).join("")}</div>`;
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
  if (r.pet) { const p = petOf(r.pet); parts.push(`ペット「${p.name}」（${p.kind}）`); }
  for (const d of rewardDecors(r)) parts.push(`家具「${d.name}」`);
  if (r.bm) parts.push(`しおり「${bmOf(r.bm).name}」`);
  if (r.drops) parts.push(`しずく ${r.drops}`);
  return parts.join("＋");
}
function giveReward(c, r){
  if (r.drops) S.drops += r.drops;
  for (const d of rewardDecors(r)) {
    if (!S.owned.includes(d.id)) S.owned.push(d.id);
    else if (d.cost) S.drops += d.cost;   // ショップで買っていたら、値段ぶんのしずくを返す
  }
  if (r.bm) { ensureCollect(); if (!S.bm[r.bm]) S.bm[r.bm] = today(); }
  if (r.pet) {
    if (!S.owned.includes(r.pet)) S.owned.push(r.pet);
    if (!S.pet) S.pet = r.pet;   // だれも連れていないときは、そのままいっしょに来る
    const h = homeState(), slots = h.rooms[h.cur].slots;
    if (!slots.p0) slots.p0 = r.pet;   // ホームの「ペットの場所」があいていれば、そこにいる
  }
  // 衣装はキャンペーンの記録で持つ（絵ができたら ITEMS に入り、きせかえに出る）
}
// 受けとった記録から持ち物をそろえる。衣装は、絵ができたらきせかえに出す
function campOutfitsSync(){
  // ペット: 受けとった記録があれば必ず持っている（ペットが足される前の版で受けとった日があっても、もらい損ねない）
  for (const c of CAMPAIGNS) {
    const got = (S.camp && S.camp[c.id] && S.camp[c.id].got) || [];
    c.rewards.forEach((r, i) => { if (r.pet && got.includes(i) && !S.owned.includes(r.pet)) S.owned.push(r.pet); });
  }
  for (const o of CAMP_OUTFITS) {
    if (!o.ready) continue;
    const c = CAMPAIGNS.find(x => x.id === o.ev), st = c && S.camp && S.camp[c.id];
    const idx = c ? c.rewards.findIndex(r => r.coord === o.id) : -1;
    if (!(st && st.got && st.got.includes(idx))) continue;   // 受けとった人のきせかえにだけ出る
    if (!ITEMS.some(i => i.id === o.id)) ITEMS.push({ id: o.id, name: o.name, cost: 0, ev: o.ev });
    if (!S.owned.includes(o.id)) S.owned.push(o.id);
  }
}

/* ---------- きせかえの「季節限定」の枠 ---------- */
// 季節限定の服の一覧（キャンペーンの開催順）。開催中で当日まえの服はひみつ
function seasonOutfits(){
  const t = campToday();
  return CAMP_OUTFITS.filter(o => o.ready).map(o => {
    const c = CAMPAIGNS.find(x => x.id === o.ev);
    const running = c && t >= campDay(c.start) && t < campDay(c.day);
    return { id: o.id, name: o.name, cost: 0, ev: o.ev, c, own: S.owned.includes(o.id), secret: running && !S.owned.includes(o.id), over: c && t > campDay(c.until || c.day) };
  }).filter(x => x.c).sort((a, b) => a.c.start < b.c.start ? -1 : 1);
}
const seasonOf = id => seasonOutfits().find(x => x.id === id);
// 「2027/3/25〜4/1」
function campRange(c){
  const f = s => `${+s.slice(5, 7)}/${+s.slice(8)}`;
  return `${c.start.slice(0, 4)}/${f(c.start)}〜${f(c.day)}`;
}
function seasonWhy(x){
  const where = `${x.c.name}（${campRange(x.c)}）`;
  return x.over ? `${where}でもらえた服。このキャンペーンは終わったよ` : `${where}のキャンペーンで、当日にもらえるよ`;
}

/* ---------- 季節限定のペット（きせかえの「ペット」で使う） ---------- */
// もらえる日（from）と受けとりの終わり（to）
function petSeason(p){
  const c = CAMPAIGNS.find(x => x.id === p.ev), i = c.rewards.findIndex(r => r.pet === p.id), md = d => `${d.getMonth() + 1}/${d.getDate()}`;
  const from = campDay(c.start), to = campDay(c.until || c.day);
  from.setDate(from.getDate() + i);
  return { c, from: md(from), to: md(to), open: campToday() >= from, over: campToday() > to };
}
function petSeasonWhy(p){
  const x = petSeason(p);
  return x.over ? `${x.c.name}でもらえた子。このキャンペーンは終わったよ` : x.open ? `${x.c.name}のスタンプで、いまもらえるよ（${x.to}まで）` : `${x.c.name}のスタンプで、${x.from}からもらえるよ（${x.to}まで）`;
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
      <div class="bubble" style="margin:10px 0 0;text-align:left">${esc(Talk.say(campToday() >= campDay(c.day) ? (c.finalTalk || "camp.final") : can.length ? c.talk : "camp.wait", "……楽しみだね。"))}</div>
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
      <div class="sub" style="font-size:12px;margin-top:6px">${list.some(i => c.rewards[i].pet) ? "ペットは、きせかえの「ペット」やホームの「模様がえ」で選べるよ。" : ""}${list.some(i => c.rewards[i].decor) ? "家具は、ホームの「模様がえ」で置けるよ。" : ""}${list.some(i => c.rewards[i].bm) ? "しおりは「実績」のしおり帳に。" : ""}${finalGot ? ((campOutfit(c.rewards[c.rewards.length - 1].coord) || {}).ready ? "衣装は、きせかえに届いたよ。" : "衣装は、できあがったらきせかえに届くよ。") : ""}</div>
      <div class="bubble" style="margin:10px 0 0;text-align:left">${esc(Talk.say(finalGot ? (c.finalTalk || "camp.final") : list.some(i => c.rewards[i].pet) ? "shop.petbuy" : (c.claimTalk || "camp.claim"), "……どうぞ。"))}</div>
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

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
// 仮の絵（SVG）。部屋の画風の絵 img/room/<id>.webp ができたら img を消す
const svgUri2 = s => "data:image/svg+xml;utf8," + encodeURIComponent(s);
const SEASON_ART2 = {
  hina: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <rect x="14" y="64" width="72" height="12" rx="2" fill="#c43a4c"/><rect x="14" y="62" width="72" height="4" fill="#e05a6a"/>
    ${[[36, "#3a3a6a", "#d9b86a"], [64, "#c43a4c", "#f6e2a8"]].map(([x, kim, obi]) => `<path d="M${x - 14} 62q14-30 28 0Z" fill="${kim}"/><path d="M${x - 10} 62q10-20 20 0" fill="${obi}" opacity=".7"/><circle cx="${x}" cy="30" r="8" fill="#fbf1e6"/><path d="M${x - 8} 28q8-12 16 0" fill="#2a2030"/>`).join("")}
    <path d="M32 19l4-6 4 6ZM58 20h12l-2-5h-8Z" fill="#d9b86a"/>
    <path d="M82 40l6-10 6 10ZM6 40l6-10 6 10Z" fill="#f6c6d6"/><path d="M88 40v22M12 40v22" stroke="#8a6a4a" stroke-width="2"/></svg>`,
  ajisai: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
    <ellipse cx="50" cy="104" rx="24" ry="4" fill="#000" opacity=".3"/><path d="M34 76h32l-4 28H38Z" fill="#6a5a8a"/><path d="M32 72h36v6H32Z" fill="#7a6a9a"/>
    ${[[50, 42, "#8a9ae8"], [34, 52, "#b38ae0"], [66, 52, "#7ab0e8"], [50, 60, "#c8a0e8"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="15" fill="${c}"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${(x + Math.cos(a * Math.PI / 180) * 8).toFixed(1)}" cy="${(y + Math.sin(a * Math.PI / 180) * 8).toFixed(1)}" r="3" fill="#fff" opacity=".35"/>`).join("")}`).join("")}
    <path d="M24 66q-8-2-10 6q8 2 10-6ZM76 66q8-2 10 6q-8 2-10-6Z" fill="#3a6b50"/>
    <path d="M72 14q2 6 0 8M80 8q2 6 0 8M86 18q2 6 0 8" stroke="#b8d8ff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  chochin: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60">
    <path d="M4 6q46 16 92 0" stroke="#5a3a3a" stroke-width="1.4" fill="none"/>
    ${[16, 38, 62, 84].map((x, i) => { const y = 6 + Math.sin((x - 4) / 92 * Math.PI) * 8; return `<path d="M${x} ${y}v4" stroke="#5a3a3a" stroke-width="1.4"/><rect x="${x - 5}" y="${y + 4}" width="10" height="3" fill="#2a2030"/><ellipse cx="${x}" cy="${y + 17}" rx="9" ry="11" fill="${["#e0503a", "#f6e2a8", "#e0503a", "#f6e2a8"][i]}"/><path d="M${x - 9} ${y + 14}h18M${x - 9} ${y + 20}h18" stroke="#000" stroke-opacity=".15"/><rect x="${x - 5}" y="${y + 27}" width="10" height="3" fill="#2a2030"/>`; }).join("")}</svg>`,
  cake: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <radialGradient id="g" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffd59a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
    <ellipse cx="50" cy="40" rx="48" ry="34" fill="url(#g)"/>
    <ellipse cx="50" cy="72" rx="34" ry="6" fill="#d9b86a"/>
    <path d="M24 46h52v24H24Z" fill="#fbf1f4"/><path d="M24 46q6 6 13 0t13 0 13 0 13 0" fill="#f6c6d6"/>
    <ellipse cx="50" cy="46" rx="26" ry="5" fill="#fff"/>
    ${[36, 50, 64].map(x => `<circle cx="${x}" cy="44" r="3.4" fill="#d8343c"/>`).join("")}
    ${[42, 58].map(x => `<rect x="${x - 1.5}" y="28" width="3" height="14" fill="#b8a0e0"/><path d="M${x} 20q3 4 0 7q-3-3 0-7Z" fill="#ffc46a"/>`).join("")}</svg>`
};
CAMP_DECOR.push(
  { id: "decor-ev-hina",    name: "ひな人形",         cost: 0, art: "shelfx", kind: "shelf", ev: "hina2027",    img: svgUri2(SEASON_ART2.hina()) },
  { id: "decor-ev-ajisai",  name: "あじさいの鉢",     cost: 0, art: "plant",  kind: "floor", ev: "tsuyu2027",   img: svgUri2(SEASON_ART2.ajisai()) },
  { id: "decor-ev-chochin", name: "夏祭りのちょうちん", cost: 0, art: "frame", kind: "wall", ev: "matsuri2027", img: svgUri2(SEASON_ART2.chochin()) },
  { id: "decor-ev-cake",    name: "月夜のケーキ",     cost: 0, art: "shelfx", kind: "shelf", ev: "special2027", img: svgUri2(SEASON_ART2.cake()) }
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
    ] },
  { id: "hanami2027", name: "月夜のお花見", en: "Bunga Sakura", start: "2027-03-25", day: "2027-04-01", until: "2027-04-08",
    ic: "🌸", cls: "hanami", talk: "camp.hanami", claimTalk: "camp.evclaim", finalTalk: "camp.hanamifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-sakura" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-sakura" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-hanami", drops: 300 }
    ] },
  { id: "tanabata2027", name: "月夜の七夕", en: "Malam Bintang", start: "2027-06-30", day: "2027-07-07", until: "2027-07-14",
    ic: "🎋", cls: "tanabata", talk: "camp.tanabata", claimTalk: "camp.evclaim", finalTalk: "camp.tanabatafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tanabata" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-sasa" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-tanabata", drops: 300 }
    ] },
  { id: "merdeka2027", name: "インドネシア独立記念日", en: "Dirgahayu Republik Indonesia", start: "2027-08-10", day: "2027-08-17", until: "2027-08-24",
    ic: "🇮🇩", cls: "merdeka", talk: "camp.merdeka", claimTalk: "camp.evclaim", finalTalk: "camp.merdekafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-merdeka" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-flag" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-merdeka", drops: 300 }
    ] },
  { id: "tsukimi2027", name: "十五夜のお月見", en: "Bulan Purnama", start: "2027-09-08", day: "2027-09-15", until: "2027-09-22",
    ic: "🎑", cls: "tsukimi", talk: "camp.tsukimi", claimTalk: "camp.evclaim", finalTalk: "camp.tsukimifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tsukimi" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-dango" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-otsukimi", drops: 300 }
    ] },
  { id: "batik2027", name: "バティックの日", en: "Hari Batik Nasional", start: "2027-09-25", day: "2027-10-02", until: "2027-10-09",
    ic: "🧵", cls: "batik", talk: "camp.batik", claimTalk: "camp.evclaim", finalTalk: "camp.batikfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-batik" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-batik" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-batik", drops: 300 }
    ] },
  { id: "halloween2027", name: "月夜のハロウィン", en: "Halloween", start: "2027-10-24", day: "2027-10-31", until: "2027-11-07",
    ic: "🎃", cls: "halloween", talk: "camp.halloween", claimTalk: "camp.evclaim", finalTalk: "camp.halloweenfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-pumpkin" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-lantern" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-halloween", drops: 300 }
    ] },
  { id: "hina2027", name: "月夜のひな祭り", en: "Festival Boneka", start: "2027-02-24", day: "2027-03-03", until: "2027-03-10",
    ic: "🎎", cls: "hina", talk: "camp.hina", claimTalk: "camp.evclaim", finalTalk: "camp.hinafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-hina" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-hina" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-hinamatsuri", drops: 300 }
    ] },
  { id: "tsuyu2027", name: "雨の図書室", en: "Musim Hujan", start: "2027-06-09", day: "2027-06-16", until: "2027-06-23",
    ic: "☔", cls: "tsuyu", talk: "camp.tsuyu", claimTalk: "camp.evclaim", finalTalk: "camp.tsuyufinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tsuyu" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-ajisai" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-tsuyu", drops: 300 }
    ] },
  { id: "matsuri2027", name: "月夜の夏祭り", en: "Festival Musim Panas", start: "2027-07-26", day: "2027-08-02", until: "2027-08-09",
    ic: "🏮", cls: "matsuri", talk: "camp.matsuri", claimTalk: "camp.evclaim", finalTalk: "camp.matsurifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-matsuri" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-chochin" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-natsumatsuri", drops: 300 }
    ] },
  { id: "special2027", name: "Bulan からの特別な日", en: "Hari Istimewa", start: "2027-11-03", day: "2027-11-10", until: "2027-11-17",
    ic: "🎀", cls: "special", talk: "camp.special", claimTalk: "camp.evclaim", finalTalk: "camp.specialfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-special" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-cake" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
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

/* =========================================================
   コレクション：単語カード図鑑 と しおり集め
   - 単語カード: 覚えた単語（S.learned）が1枚ずつカードになる。ジャンル（words[].gen）ごとに集める
     月光カード（金わく）: 正解5回の単語（全問正解のレッスンは1回分おまけ） → S.gold[単語] = 日付
     正解の回数は S.wc[単語]
   - しおり: S.bm[しおりID] = 日付
     ふつう … レッスンをクリアしたときにときどき（全問正解だと出やすい）。かぶったら しずく +10
     章 … 章末テストに合格／月 … その月にはじめてクリア（季節限定）／行事 … その日にクリア（行事限定）
     連続 … 7・30・100日
   実績は collectBadges()（index.html で BADGES に足す）
   ========================================================= */
"use strict";
const GOLD_AT = 5;          // この回数正解すると月光カード
const BM_DUP_DROPS = 10;    // かぶったしおりのしずく

/* ---------- しおりの図鑑 ---------- */
// bg: [上の色, 下の色], m: 模様, mc: 模様の色, kind: common/chapter/month/event/streak
const BOOKMARKS = [
  // ふつう（レッスンでときどき）
  { id: "bm-crescent", name: "三日月", bg: ["#2a2145", "#120e1c"], m: "crescent", mc: "#efdcae", kind: "common" },
  { id: "bm-full",     name: "満月",   bg: ["#1d2547", "#0c1022"], m: "full",     mc: "#f6ebc8", kind: "common" },
  { id: "bm-newmoon",  name: "新月",   bg: ["#17121f", "#08060d"], m: "newmoon",  mc: "#a68bd6", kind: "common" },
  { id: "bm-stars",    name: "星くず", bg: ["#1b2550", "#070b1e"], m: "stars",    mc: "#dfe6ff", kind: "common" },
  { id: "bm-feather",  name: "羽ペン", bg: ["#3a2f4a", "#1a1426"], m: "feather",  mc: "#e8dcff", kind: "common" },
  { id: "bm-book",     name: "古い本", bg: ["#4a3424", "#1d140d"], m: "book",     mc: "#e0b884", kind: "common" },
  { id: "bm-candle",   name: "ろうそく", bg: ["#33241a", "#140d08"], m: "candle", mc: "#ffd59a", kind: "common" },
  { id: "bm-key",      name: "図書室のかぎ", bg: ["#2e2844", "#120e1c"], m: "key", mc: "#d9b86a", kind: "common" },
  { id: "bm-cat",      name: "黒猫",   bg: ["#5d4b82", "#2a2136"], m: "cat",      mc: "#141018", kind: "common" },
  { id: "bm-rain",     name: "雨だれ", bg: ["#1c2a36", "#0b1118"], m: "rain",     mc: "#8fb3c9", kind: "common" },
  { id: "bm-wave",     name: "夜の波", bg: ["#1d2d4a", "#0b1424"], m: "wave",     mc: "#9cc0e8", kind: "common" },
  { id: "bm-violet",   name: "すみれ", bg: ["#3b2a52", "#1a1226"], m: "flower",   mc: "#b79be6", kind: "common" },
  { id: "bm-clover",   name: "よつば", bg: ["#22352c", "#0e1712"], m: "clover",   mc: "#9fd3b0", kind: "common" },
  { id: "bm-ribbon",   name: "すみれリボン", bg: ["#d8cfe6", "#a99bbd"], m: "ribbon", mc: "#5d4b82", kind: "common" },
  { id: "bm-lamp",     name: "月夜のランプ", bg: ["#2b2238", "#110c18"], m: "lamp", mc: "#f3c77a", kind: "common" },
  { id: "bm-owl",      name: "夜のふくろう", bg: ["#3a3024", "#16110b"], m: "owl", mc: "#e6cf9a", kind: "common" },
  // 章（章末テストに合格）
  ...[1, 2, 3, 4, 5, 6].map((n, i) => ({ id: "bm-ch" + n, name: `第${n}章の栞`, bg: [["#2a2145", "#3b2a52", "#2d3c63", "#4a3550", "#2b3350", "#33294a"][i], "#0e0b16"],
    m: "phase" + i, mc: "#efdcae", kind: "chapter", ch: n, how: `第${n}章の章末テストに合格` })),
  // 月（その月にはじめてレッスンをクリア）
  { id: "bm-m1",  name: "椿",       bg: ["#3a1420", "#160810"], m: "flower", mc: "#e0606f", kind: "month", mon: 1 },
  { id: "bm-m2",  name: "梅",       bg: ["#3a2033", "#170c14"], m: "flower", mc: "#f2a9c4", kind: "month", mon: 2 },
  { id: "bm-m3",  name: "菜の花",   bg: ["#2d3320", "#12160a"], m: "small",  mc: "#f2d860", kind: "month", mon: 3 },
  { id: "bm-m4",  name: "桜",       bg: ["#2c1a2a", "#120b14"], m: "sakura", mc: "#f6b8cf", kind: "month", mon: 4 },
  { id: "bm-m5",  name: "若葉",     bg: ["#1f3326", "#0b160f"], m: "leaf",   mc: "#8fd3a0", kind: "month", mon: 5 },
  { id: "bm-m6",  name: "あじさい", bg: ["#22284a", "#0d1022"], m: "hydra",  mc: "#9fb6ff", kind: "month", mon: 6 },
  { id: "bm-m7",  name: "天の川",   bg: ["#141b3a", "#05071a"], m: "milky",  mc: "#e8ecff", kind: "month", mon: 7 },
  { id: "bm-m8",  name: "ひまわり", bg: ["#2a3a5a", "#101a30"], m: "sun",    mc: "#f6c14a", kind: "month", mon: 8 },
  { id: "bm-m9",  name: "お月見",   bg: ["#1d2240", "#0a0c1c"], m: "tsukimi", mc: "#f6ebc8", kind: "month", mon: 9 },
  { id: "bm-m10", name: "紅葉",     bg: ["#3a1a14", "#160a07"], m: "maple",  mc: "#e8774a", kind: "month", mon: 10 },
  { id: "bm-m11", name: "いちょう", bg: ["#33301a", "#14120a"], m: "ginkgo", mc: "#f0cf5a", kind: "month", mon: 11 },
  { id: "bm-m12", name: "雪の結晶", bg: ["#1f2a40", "#0b101c"], m: "snow",   mc: "#e8f2ff", kind: "month", mon: 12 },
  // 行事（その日にレッスンをクリア）
  { id: "bm-e0101", name: "初日の出",         bg: ["#f3b38a", "#3a2446"], m: "sunrise", mc: "#fff0c8", kind: "event", day: "01-01" },
  { id: "bm-e0214", name: "バレンタイン",     bg: ["#4a2436", "#1c0b14"], m: "heart",   mc: "#f08aa8", kind: "event", day: "02-14" },
  { id: "bm-e0423", name: "世界本の日",       bg: ["#4a3424", "#1d140d"], m: "books",   mc: "#efdcae", kind: "event", day: "04-23" },
  { id: "bm-e0707", name: "七夕",             bg: ["#141b3a", "#05071a"], m: "tanabata", mc: "#f2e6b8", kind: "event", day: "07-07" },
  { id: "bm-e0817", name: "Merah Putih",      bg: ["#d8343c", "#f4f1ec"], m: "flag",    mc: "#ffffff", kind: "event", day: "08-17", note: "インドネシア独立記念日（赤と白の旗）" },
  { id: "bm-e1002", name: "バティック",       bg: ["#5a3a22", "#2a1a0e"], m: "batik",   mc: "#e8c48a", kind: "event", day: "10-02", note: "インドネシアのバティックの日" },
  { id: "bm-e1031", name: "ハロウィン",       bg: ["#3a2014", "#120a06"], m: "pumpkin", mc: "#f0903a", kind: "event", day: "10-31" },
  { id: "bm-e1225", name: "クリスマス",       bg: ["#1d3326", "#0b160f"], m: "tree",    mc: "#f6d36a", kind: "event", day: "12-25" },
  // 連続日数
  { id: "bm-s7",   name: "銀の栞",     bg: ["#c9cfdc", "#6f7790"], m: "crescent", mc: "#ffffff", kind: "streak", n: 7 },
  { id: "bm-s30",  name: "金の三日月", bg: ["#e2c27a", "#8a6a2a"], m: "crescent", mc: "#fff6dc", kind: "streak", n: 30 },
  { id: "bm-s100", name: "月光の栞",   bg: ["#f6ebc8", "#a68bd6"], m: "full",     mc: "#ffffff", kind: "streak", n: 100 }
];
const BM_KIND = { common: "ふつう", chapter: "章", month: "季節限定", event: "行事限定", streak: "連続" };
const bmOf = id => BOOKMARKS.find(b => b.id === id);
function bmHow(b){
  if (b.how) return b.how;
  if (b.kind === "common") return "レッスンをクリアすると、ときどき見つかる";
  if (b.kind === "month") return `${b.mon}月にレッスンをクリア（${b.mon}月だけ）`;
  if (b.kind === "event") return `${+b.day.slice(0, 2)}月${+b.day.slice(3)}日にレッスンをクリア（その日だけ）`;
  if (b.kind === "streak") return `${b.n}日つづけて来る`;
  return "";
}

/* ---------- しおりの絵（SVG） ---------- */
function bmMotif(m, c, big){
  const s = big ? 1 : .55;
  const g = (inner, x = 30, y = 110, k = 1) => `<g transform="translate(${x} ${y}) scale(${s * k})">${inner}</g>`;
  const petal5 = (r, pc, cc) => Array.from({ length: 5 }, (_, i) => `<ellipse cx="0" cy="${-r}" rx="${r * .62}" ry="${r}" fill="${pc}" transform="rotate(${i * 72})"/>`).join("") + `<circle r="${r * .45}" fill="${cc}"/>`;
  const moonC = `<path d="M6 -16a17 17 0 1 0 0 32a13 13 0 1 1 0 -32Z" fill="${c}"/>`;
  switch (m) {
    case "crescent": return g(moonC);
    case "full": return g(`<circle r="15" fill="${c}"/><circle cx="-5" cy="-3" r="3" fill="#000" opacity=".08"/><circle cx="5" cy="5" r="2.2" fill="#000" opacity=".08"/>`);
    case "newmoon": return g(`<circle r="15" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="2 3"/><circle r="11" fill="${c}" opacity=".12"/>`);
    case "stars": return g(`<path d="M0-16L4-4 16-4 6 3 10 15 0 8-10 15-6 3-16-4-4-4Z" fill="${c}"/>`) + `<circle cx="16" cy="70" r="1.4" fill="${c}"/><circle cx="44" cy="150" r="1.2" fill="${c}"/><circle cx="40" cy="62" r="1" fill="${c}"/>`;
    case "feather": return g(`<path d="M10-22C-8-14-12 6-6 22L8-18Z" fill="${c}" opacity=".9"/><path d="M8-18L-8 24" stroke="#00000055" stroke-width="1.2"/>`);
    case "book": return g(`<path d="M-16-12h14q2 0 2 2v22q0-2-2-2h-14Z M16-12h-14q-2 0-2 2v22q0-2 2-2h14Z" fill="${c}"/><path d="M0-10v22" stroke="#00000066"/>`);
    case "candle": return g(`<rect x="-5" y="-4" width="10" height="22" rx="2" fill="#f4ead8"/><path d="M0-18q6 7 0 12q-6-5 0-12Z" fill="${c}"/><circle cy="-10" r="10" fill="${c}" opacity=".18"/>`);
    case "key": return g(`<circle cy="-12" r="7" fill="none" stroke="${c}" stroke-width="3"/><path d="M0-5v26M0 12h6M0 18h5" stroke="${c}" stroke-width="3"/>`);
    case "cat": return g(`<path d="M-12 16q-4-16 2-24l2-8 5 6h6l5-6 2 8q6 8 2 24Z" fill="${c}"/><circle cx="-4" cy="-6" r="1.6" fill="#efdcae"/><circle cx="4" cy="-6" r="1.6" fill="#efdcae"/>`);
    case "rain": return Array.from({ length: 9 }, (_, i) => `<path d="M${10 + (i * 17) % 42} ${44 + i * 15}q3 5 0 8q-3-3 0-8Z" fill="${c}" opacity=".8"/>`).join("");
    case "wave": return Array.from({ length: 5 }, (_, i) => `<path d="M6 ${70 + i * 22}q6-6 12 0t12 0t12 0t12 0" fill="none" stroke="${c}" stroke-width="1.6" opacity="${.9 - i * .12}"/>`).join("");
    case "flower": return g(petal5(8, c, "#f6e9a8"));
    case "sakura": return g(Array.from({ length: 5 }, (_, i) => `<path d="M0 0C-7-6-6-14 0-16C6-14 7-6 0 0Z" fill="${c}" transform="rotate(${i * 72})"/>`).join("") + `<circle r="2.4" fill="#e0607f"/>`) + `<ellipse cx="14" cy="60" rx="3" ry="2" fill="${c}" transform="rotate(30 14 60)"/><ellipse cx="46" cy="160" rx="3" ry="2" fill="${c}"/>`;
    case "small": return [[22, 80], [38, 96], [24, 118], [40, 136], [28, 154]].map(([x, y]) => g(petal5(3.2, c, "#8a7a2a"), x, y, 1.6)).join("");
    case "leaf": return g(`<path d="M0 18C-14 6-12-12 0-20C12-12 14 6 0 18Z" fill="${c}"/><path d="M0 16V-16" stroke="#00000044" stroke-width="1.2"/>`);
    case "hydra": return g([[-7, -6], [6, -7], [0, 4], [-9, 6], [9, 5], [0, -14]].map(([x, y]) => `<g transform="translate(${x} ${y})">${Array.from({ length: 4 }, (_, i) => `<ellipse cy="-3" rx="2.6" ry="3.4" fill="${c}" transform="rotate(${i * 90})"/>`).join("")}</g>`).join(""));
    case "milky": return `<path d="M-6 190C20 130 40 80 66 10" stroke="${c}" stroke-width="16" opacity=".14" fill="none"/>` + Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 37) % 56 + 2}" cy="${30 + (i * 53) % 150}" r="${(i % 3) * .4 + .6}" fill="${c}"/>`).join("");
    case "sun": return g(Array.from({ length: 12 }, (_, i) => `<ellipse cy="-11" rx="3" ry="7" fill="${c}" transform="rotate(${i * 30})"/>`).join("") + `<circle r="7" fill="#6a4a1a"/>`);
    case "tsukimi": return g(`<circle cy="-8" r="13" fill="${c}"/><path d="M-16 24q4-20 8-34M-6 24q2-18 10-30M10 24q-2-16 6-26" stroke="#d9c79a" stroke-width="1.4" fill="none"/>`);
    case "maple": return g(`<path d="M0-18l4 8 8-4-2 9 8 2-7 5 3 6-8-2-1 10h-2l-1-10-8 2 3-6-7-5 8-2-2-9 8 4Z" fill="${c}"/>`);
    case "ginkgo": return g(`<path d="M0 16L0 2C-14 0-18-12-14-18C-6-12 6-12 14-18C18-12 14 0 0 2" fill="${c}"/>`);
    case "snow": return g(Array.from({ length: 6 }, (_, i) => `<g transform="rotate(${i * 60})"><path d="M0 0V-16M0-10l-4-4M0-10l4-4" stroke="${c}" stroke-width="1.8" fill="none"/></g>`).join(""));
    case "sunrise": return `<rect x="0" y="120" width="60" height="80" fill="#2a1a3a" opacity=".6"/>` + g(`<circle r="14" fill="${c}"/>`, 30, 122) + `<path d="M0 122h60" stroke="${c}" stroke-width="1"/>`;
    case "heart": return g(`<path d="M0 14C-18 2-14-14-4-12Q0-11 0-6Q0-11 4-12C14-14 18 2 0 14Z" fill="${c}"/>`);
    case "books": return g(`<rect x="-14" y="-16" width="8" height="32" fill="#5d4b82"/><rect x="-5" y="-12" width="8" height="28" fill="${c}"/><rect x="4" y="-18" width="9" height="34" fill="#2d3c63" transform="rotate(8 8 0)"/>`);
    case "tanabata": return Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 41) % 54 + 3}" cy="${36 + (i * 29) % 140}" r="${i % 4 ? .8 : 1.6}" fill="${c}"/>`).join("") + g(`<rect x="-4" y="-12" width="8" height="22" fill="#e48aa8"/><path d="M0-12v-8" stroke="${c}"/>`, 22, 100) + g(`<rect x="-4" y="-12" width="8" height="22" fill="#8ac4e4"/><path d="M0-12v-8" stroke="${c}"/>`, 40, 130);
    case "flag": return `<rect x="0" y="110" width="60" height="90" fill="#f4f1ec"/>` + g(`<path d="M0-18v36" stroke="#8a6a4a" stroke-width="1.6"/><rect x="1" y="-18" width="18" height="6" fill="#d8343c"/><rect x="1" y="-12" width="18" height="6" fill="#fff" stroke="#ddd" stroke-width=".4"/>`, 24, 110);
    case "batik": return Array.from({ length: 9 }, (_, i) => `<path d="M${-30 + i * 14} 200L${30 + i * 14} 30" stroke="${c}" stroke-width="4" opacity=".5"/><path d="M${-26 + i * 14} 200L${34 + i * 14} 30" stroke="${c}" stroke-width="1" stroke-dasharray="3 4" opacity=".7"/>`).join("");
    case "pumpkin": return g(`<ellipse cx="-6" rx="9" ry="11" fill="${c}"/><ellipse cx="6" rx="9" ry="11" fill="${c}"/><ellipse rx="8" ry="12" fill="${c}"/><path d="M0-11q2-6 6-7" stroke="#4a6a2a" stroke-width="2.4" fill="none"/><path d="M-6-2l3 3M6-2l-3 3M-5 5q5 4 10 0" stroke="#3a1a0a" stroke-width="1.6" fill="none"/>`);
    case "tree": return g(`<path d="M0-20L12 0H6L14 14H-14L-6 0H-12Z" fill="#3f8a5a"/><path d="M0-25l2 4 4 0-3 3 1 4-4-2-4 2 1-4-3-3 4 0Z" fill="${c}"/><circle cx="-5" cy="6" r="1.6" fill="#e0606f"/><circle cx="5" cy="-2" r="1.6" fill="${c}"/>`);
    case "ribbon": return g(`<path d="M0 0C-12-12-18-2-14 4C-10 8-4 4 0 0C4 4 10 8 14 4C18-2 12-12 0 0ZM0 0L-8 20M0 0L8 20" fill="${c}" stroke="${c}" stroke-width="2"/>`);
    case "lamp": return g(`<path d="M-8-10h16l-3 20h-10Z" fill="${c}" opacity=".9"/><path d="M-10-10h20M0-10v-8" stroke="#8a7a5a" stroke-width="1.6"/><circle r="14" fill="${c}" opacity=".15"/>`);
    case "owl": return g(`<ellipse rx="12" ry="15" fill="${c}"/><circle cx="-5" cy="-4" r="4.5" fill="#fff8e6"/><circle cx="5" cy="-4" r="4.5" fill="#fff8e6"/><circle cx="-5" cy="-4" r="2" fill="#2a1a0a"/><circle cx="5" cy="-4" r="2" fill="#2a1a0a"/><path d="M-2 1l2 3 2-3Z" fill="#c9862a"/><path d="M-11-12l4 4M11-12l-4 4" stroke="${c}" stroke-width="3"/>`);
    case "clover": return g(Array.from({ length: 4 }, (_, i) => `<path d="M0 0C-8-4-10-12-4-14C-1-15 0-12 0-10C0-12 1-15 4-14C10-12 8-4 0 0Z" fill="${c}" transform="rotate(${i * 90})"/>`).join("") + `<path d="M0 0q4 10 2 18" stroke="${c}" stroke-width="1.6" fill="none"/>`);
    default:
      if (m.startsWith("phase")) {
        const i = +m.slice(5), fr = [0, .25, .5, .75, 1, .75][i];
        return g(`<circle r="15" fill="#00000055" stroke="${c}" stroke-width="1"/><path d="M0-15a15 15 0 0 ${i < 5 ? 1 : 0} 0 30a${15 * Math.abs(1 - 2 * fr)} 15 0 0 ${fr > .5 ? 1 : 0} 0-30Z" fill="${c}"/>`) + `<text x="30" y="160" text-anchor="middle" font-size="11" fill="${c}" font-family="Shippori Mincho,serif">第${i + 1}章</text>`;
      }
      return "";
  }
}
function bmSvg(b, big){
  const id = "bmg-" + b.id + (big ? "-b" : "");
  const pat = ["rain", "wave", "milky", "tanabata", "batik", "flag", "sunrise"].includes(b.m);
  return `<svg viewBox="0 0 60 200" class="bm-svg" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b.bg[0]}"/><stop offset="1" stop-color="${b.bg[1]}"/></linearGradient>
    <clipPath id="${id}-c"><rect x="2" y="22" width="56" height="176" rx="6"/></clipPath></defs>
    <path d="M30 34C25 22 35 14 30 4" stroke="#a68bd6" stroke-width="1.8" fill="none"/><path d="M30 6l-4-5M30 6l4-5M30 6v-6" stroke="#a68bd6" stroke-width="1.2"/><circle cx="30" cy="6" r="2" fill="#efdcae"/>
    <rect x="2" y="22" width="56" height="176" rx="6" fill="url(#${id})"/>
    <g clip-path="url(#${id}-c)">${pat ? bmMotif(b.m, b.mc, true) : bmMotif(b.m, b.mc, true)}</g>
    <rect x="6" y="26" width="48" height="168" rx="4" fill="none" stroke="${b.mc}" stroke-opacity=".45" stroke-width="1"/>
    <circle cx="30" cy="34" r="3.2" fill="#0e0b16" stroke="${b.mc}" stroke-opacity=".6"/>
  </svg>`;
}

/* ---------- 保存データ ---------- */
function ensureCollect(){
  S.wc = S.wc || {}; S.gold = S.gold || {}; S.bm = S.bm || {};
}
const NEW = { gold: [], bm: [], dupDrops: 0 };
function collectCorrect(word){
  ensureCollect();
  S.wc[word] = (S.wc[word] || 0) + 1;
  if (S.wc[word] >= GOLD_AT && !S.gold[word] && S.learned[word]) { S.gold[word] = today(); NEW.gold.push(word); }
}
function giveBm(id){
  if (!bmOf(id)) return;
  if (S.bm[id]) return;
  S.bm[id] = today(); NEW.bm.push(id);
}
// レッスン・テスト・特訓の結果のあとに呼ぶ
function collectAfterResult(L, rate, pass){
  ensureCollect();
  const d = new Date(), md = String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  if (pass && L.mode === "lesson") {
    // 全問正解のレッスンは、その本の単語に「正解1回分」のおまけ
    if (rate === 1) for (const w of L.lesson.words) collectCorrect(w.w);
    const m = BOOKMARKS.find(b => b.kind === "month" && b.mon === d.getMonth() + 1); if (m) giveBm(m.id);
    const e = BOOKMARKS.find(b => b.kind === "event" && b.day === md); if (e) giveBm(e.id);
    // ふつうのしおり: 35%（全問正解 65%）
    if (Math.random() < (rate === 1 ? .65 : .35)) {
      const pool = BOOKMARKS.filter(b => b.kind === "common"), b = pool[Math.floor(Math.random() * pool.length)];
      if (S.bm[b.id]) { S.drops += BM_DUP_DROPS; NEW.dupDrops += BM_DUP_DROPS; } else giveBm(b.id);
    }
  }
  if (pass && L.mode === "test" && L.ch) giveBm("bm-ch" + L.ch.id);
  for (const b of BOOKMARKS) if (b.kind === "streak" && S.streak.best >= b.n) giveBm(b.id);
  save();
}
// 新しく集めたものを見せる（実績の表示のあと）
function collectShowNew(then){
  const bms = NEW.bm.splice(0), gold = NEW.gold.splice(0), dup = NEW.dupDrops; NEW.dupDrops = 0;
  const got = checkBadges();
  const next = () => showBadges(got, then);
  if (!bms.length && !gold.length && !dup) return next();
  const words = ALL_WORDS();
  openModal(`<div class="sub">コレクション</div>
    ${bms.length ? `<div class="h2" style="margin:6px 0 4px">しおりを見つけた</div><div class="bm-row">${bms.map(id => { const b = bmOf(id); return `<div class="bm ${b.kind}">${bmSvg(b, true)}<div class="n">${esc(b.name)}</div>${b.kind !== "common" ? `<div class="tag">${BM_KIND[b.kind]}</div>` : ""}</div>`; }).join("")}</div>` : ""}
    ${gold.length ? `<div class="h2" style="margin:10px 0 4px">月光カードになった</div><div class="gold-row">${gold.slice(0, 6).map(w => { const x = words.find(y => y.w === w); return x ? cardHtml(x, true) : ""; }).join("")}</div>${gold.length > 6 ? `<div class="sub">ほか ${gold.length - 6} 枚</div>` : ""}` : ""}
    ${dup ? `<div class="sub" style="margin-top:8px">持っているしおりは、しずく +${dup} に変えたよ</div>` : ""}
    <div class="sub" style="margin-top:8px;color:var(--text)">${esc(Talk.say(bms.length ? "collect.bm" : "collect.gold"))}</div>
    <button class="btn" style="margin-top:14px" data-close>しまっておく</button>`, next);
}

/* ---------- 単語カード ---------- */
const GENRE_COLOR = { greet: "#a68bd6", people: "#e0a3b8", num: "#8fb3c9", time: "#9fb6ff", food: "#e8b07a", color: "#e88aa8", animal: "#b8a07a",
  body: "#e89a9a", nature: "#7fc4c8", place: "#a0a8c8", things: "#c8b88a", school: "#8fd3b0", road: "#90b8e0", verb: "#b79be6",
  adj: "#f2a9c4", question: "#f0cf7a", grammar: "#a9a9c9", hobby: "#8fd3a0", casual: "#f0a985" };
const genreOf = id => (DATA.genres || []).find(g => g.id === id) || { id, name: "そのほか", ic: "📖" };
function cardHtml(w, big){
  const g = genreOf(w.gen), gold = S.gold && S.gold[w.w];
  return `<button class="wcard ${gold ? "gold" : ""} ${big ? "big" : ""}" data-card="${esc(w.w)}" style="--gc:${GENRE_COLOR[w.gen] || "#a68bd6"}">
    <span class="gi">${icOf(g.ic)}</span>${gold ? `<span class="gm">${ic("home")}</span>` : ""}
    <b>${esc(w.w)}</b><i>${esc(w.ja)}</i></button>`;
}
let CARD_GENRE = "all";
function collectCardsHtml(){
  ensureCollect();
  const all = ALL_WORDS(), got = all.filter(w => S.learned[w.w]), goldN = got.filter(w => S.gold[w.w]).length;
  const gens = (DATA.genres || []).filter(g => all.some(w => w.gen === g.id));
  const list = all.filter(w => CARD_GENRE === "all" || w.gen === CARD_GENRE);
  const byGen = CARD_GENRE === "all" ? gens : gens.filter(g => g.id === CARD_GENRE);
  return `<div class="card"><div class="sub">${got.length} / ${all.length} 枚　・　月光カード ${goldN} 枚</div>
    <div class="tbar" style="margin:8px 0"><i style="width:${Math.round(got.length / all.length * 100)}%"></i></div>
    <div class="sub" style="font-size:12px">覚えた単語がカードになるよ。${GOLD_AT}回正解した単語は、金のわくの「月光カード」に（全問正解したレッスンは1回分おまけ）。</div>
    <div class="chips" style="margin-top:10px"><button data-cg="all" class="${CARD_GENRE === "all" ? "on" : ""}">すべて</button>${gens.map(g => `<button data-cg="${g.id}" class="${CARD_GENRE === g.id ? "on" : ""}">${icOf(g.ic)}${esc(g.name)}</button>`).join("")}</div></div>
    ${byGen.map(g => {
      const ws = list.filter(w => w.gen === g.id), n = ws.filter(w => S.learned[w.w]).length, gn = ws.filter(w => S.gold[w.w]).length;
      return `<div class="card"><div class="tcat"><b>${icOf(g.ic)}${esc(g.name)}</b><span>${n} / ${ws.length}${gn ? `　${ic("home")}${gn}` : ""}${n === ws.length ? "　コンプリート" : ""}</span></div>
        <div class="wcards">${ws.map(w => S.learned[w.w] ? cardHtml(w) : `<div class="wcard none"><span>?</span></div>`).join("")}</div></div>`;
    }).join("")}`;
}
function bindCollectCards(rerender){
  app.querySelectorAll("[data-cg]").forEach(b => b.addEventListener("click", () => { CARD_GENRE = b.dataset.cg; rerender(); }));
  app.querySelectorAll("[data-card]").forEach(b => b.addEventListener("click", () => {
    const w = ALL_WORDS().find(x => x.w === b.dataset.card); if (!w) return;
    const n = (S.wc && S.wc[w.w]) || 0;
    openModal(`<div class="wcard-view">${cardHtml(w, true)}</div>
      <div class="sub" style="margin-top:8px">${esc(w.yomi || "")}</div>
      ${w.ex ? `<p style="margin:8px 0 0">${esc(w.ex)}<br><span class="sub">${esc(w.exJa || "")}</span></p>` : ""}
      <div class="sub" style="margin-top:8px;font-size:12px">${esc(genreOf(w.gen).name)}　・　正解 ${n} 回　・　覚えた日 ${esc(S.learned[w.w] || "")}${S.gold[w.w] ? `　・　月光カード ${esc(S.gold[w.w])}` : `　・　月光カードまで あと ${Math.max(0, GOLD_AT - n)} 回`}</div>
      <button class="btn ghost" style="margin-top:12px" id="cv-say">${ic("speaker")}聞く</button>
      <button class="btn" style="margin-top:10px" data-close>とじる</button>`);
    $("#cv-say").addEventListener("click", () => speak(w.w));
  }));
}

/* ---------- しおり帳 ---------- */
function collectBmHtml(){
  ensureCollect();
  const n = BOOKMARKS.filter(b => S.bm[b.id]).length;
  return `<div class="card"><div class="sub">${n} / ${BOOKMARKS.length} 枚</div>
    <div class="tbar" style="margin:8px 0"><i style="width:${Math.round(n / BOOKMARKS.length * 100)}%"></i></div>
    <div class="sub" style="font-size:12px">レッスンをクリアすると、ときどきしおりが見つかるよ。季節限定・行事限定のしおりは、その月・その日だけ。</div></div>
    ${Object.entries(BM_KIND).map(([k, name]) => {
      const list = BOOKMARKS.filter(b => b.kind === k), got = list.filter(b => S.bm[b.id]).length;
      return `<div class="card"><div class="tcat"><b>${name}${k === "month" || k === "event" ? `<span class="ltd">限定</span>` : ""}</b><span>${got} / ${list.length}</span></div>
        <div class="bms">${list.map(b => S.bm[b.id]
          ? `<button class="bm ${b.kind}" data-bm="${b.id}">${bmSvg(b)}<div class="n">${esc(b.name)}</div></button>`
          : `<div class="bm none"><div class="ghost"></div><div class="n">${k === "common" ? "？？？" : esc(b.name)}</div></div>`).join("")}</div></div>`;
    }).join("")}`;
}
function bindCollectBm(){
  app.querySelectorAll("[data-bm]").forEach(el => el.addEventListener("click", () => {
    const b = bmOf(el.dataset.bm);
    openModal(`<div class="bm-view">${bmSvg(b, true)}</div><div class="h2" style="margin:8px 0 0">${esc(b.name)}</div>
      <div class="sub">${BM_KIND[b.kind]}${b.note ? `　・　${esc(b.note)}` : ""}</div>
      <div class="sub" style="font-size:12px;margin-top:4px">${esc(bmHow(b))}　・　見つけた日 ${esc(S.bm[b.id])}</div>
      <button class="btn" style="margin-top:14px" data-close>とじる</button>`);
  }));
}

/* ---------- 実績 ---------- */
if (typeof BADGE_CATS !== "undefined") BADGE_CATS.push(["collect", "コレクション"]);
function collectBadges(){
  const out = [];
  const add = (id, ic, n, d, t, p) => out.push({ id, ic, n, d, t, cat: "collect", p, ok: s => { const [a, b] = p(s); return a >= b; } });
  const cards = s => Object.keys(s.learned || {}).length, golds = s => Object.keys(s.gold || {}).length;
  const bms = s => Object.keys(s.bm || {}).length, ltd = s => Object.keys(s.bm || {}).filter(id => { const b = bmOf(id); return b && (b.kind === "month" || b.kind === "event"); }).length;
  add("gold1", "🌙", "はじめての月光", "月光カードを1枚", "bronze", s => [golds(s), 1]);
  add("gold10", "✨", "月光の束", "月光カードを10枚", "bronze", s => [golds(s), 10]);
  add("gold50", "🌟", "月光図鑑", "月光カードを50枚", "silver", s => [golds(s), 50]);
  add("gold150", "💫", "月の光をあつめる人", "月光カードを150枚", "gold", s => [golds(s), 150]);
  add("bm1", "🔖", "はじめてのしおり", "しおりを1枚見つける", "bronze", s => [bms(s), 1]);
  add("bm10", "📑", "しおり帳", "しおりを10枚", "bronze", s => [bms(s), 10]);
  add("bm25", "🎀", "しおりコレクター", "しおりを25枚", "silver", s => [bms(s), 25]);
  add("bmAll", "👑", "しおりの司書", `しおりを${BOOKMARKS.length}枚ぜんぶ`, "gold", s => [bms(s), BOOKMARKS.length]);
  add("bmLtd3", "🌸", "季節をあつめて", "限定のしおりを3枚", "silver", s => [ltd(s), 3]);
  add("bmCommon", "🗝️", "ふつうのしおり全部", "ふつうのしおりを16枚ぜんぶ", "silver", s => [BOOKMARKS.filter(b => b.kind === "common" && (s.bm || {})[b.id]).length, BOOKMARKS.filter(b => b.kind === "common").length]);
  return out;
}

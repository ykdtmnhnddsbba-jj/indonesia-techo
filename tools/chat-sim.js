/* 会話モードの自動テスト（node tools/chat-sim.js）
   ブラウザなしで会話のファイルを読み、たくさんの入力を流して数える:
   - 同じ文が近くでくり返された回数 / 同じ型の返事が続いた回数 / オウム返し / 台本のインドネシア語で辞書にない語 / 返事の速さ
   ファイルの順番は index.html の CHAT_FILES と同じ。 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), zlib = require("zlib");
const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const FILES = JSON.parse(html.match(/const CHAT_FILES = (\[[^\]]+\])/)[1]).map(f => f.replace(/\?.*$/, ""));

/* ---- 日付を進められる時計 ---- */
let OFFSET = 0, HOUR = null;
const RealDate = Date;
class FakeDate extends RealDate {
  constructor(...a){ if (a.length) super(...a); else { super(RealDate.now() + OFFSET); if (HOUR != null) this.setHours(HOUR, 10, 0, 0); } }
  static now(){ return RealDate.now() + OFFSET; }
}
global.Date = FakeDate;

/* ---- ブラウザの部品のかわり ---- */
global.window = global;
const el = () => ({ innerHTML: "", style: {}, classList: { add(){}, remove(){}, toggle(){} }, addEventListener(){}, querySelector(){ return null; }, querySelectorAll(){ return []; }, appendChild(){}, insertAdjacentHTML(){}, dataset: {}, hidden: false });
global.document = { querySelector: () => null, querySelectorAll: () => [], createElement: () => el(), body: el(), documentElement: el(), head: el() };
global.requestAnimationFrame = f => f(); global.scrollTo = () => {};
vm.runInThisContext(fs.readFileSync(path.join(ROOT, "data/lessons.js"), "utf8"));
global.DATA = window.LESSON_DATA;
global.LESSONS = Object.fromEntries(DATA.lessons.map(l => [l.id, l]));
const D0 = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
Object.assign(global, {
  S: { settings: {}, chat: {}, done: {}, stats: {}, weakG: {}, drops: 0, exp: 0, outfit: { coord: "coord-a" }, pet: null, theme: "theme-night", streak: { count: 3 } },
  $: () => null, app: el(), esc: s => String(s), shuffle: a => a, toast(){}, speak(){}, save(){}, mountBulan(){}, openModal(){},
  checkBadges: () => [], showBadges(){}, today: D0, go(){}, cleared: () => true, recDay: () => ({ q: 0, c: 0 }), GRAMMAR: () => null,
  ic: () => "", hasTTS: false, drawBulan(){}, migrateOutfit(){}, isMarkedG: () => false, toggleMark(){}, itemOf: () => ({ name: "いつもの服" })
});
global.PETS = [{ id: "pet-madu", name: "マドゥ", kind: "茶トラ猫" }];

/* ---- 読みこみ（重さもはかる） ---- */
let raw = 0, gz = 0; const t0 = process.hrtime.bigint();
for (const f of FILES) { const src = fs.readFileSync(path.join(ROOT, f), "utf8"); raw += Buffer.byteLength(src); gz += zlib.gzipSync(src).length; vm.runInThisContext(src, { filename: f }); }
const loadMs = Number(process.hrtime.bigint() - t0) / 1e6;

/* ---- 吹き出しを横どり ---- */
const OUT = [], REP = [];
global.chBulan = (r, extra) => { if (r && (r.id || r.ja)) OUT.push({ id: r.id || "", ja: r.ja || "", mood: r.mood || "", extra: !!extra }); };
global.chPush = () => null;
global.renderChat = () => {};
global.renderChatMenu = () => {};
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---- 入力の台本（よくある入力をまぜる） ---- */
const INPUTS = [
  "Halo!", "Apa kabar?", "Baik, terima kasih.", "Siapa nama kamu?", "Nama saya Hana.", "Kamu suka apa?", "Saya suka kucing.", "Saya suka roti.",
  "Saya suka sushi.", "Saya suka matematika.", "Kenapa?", "Kamu suka teh?", "Ya.", "Tidak.", "Oke.", "Oh begitu.", "Hobi kamu apa?", "Hobi saya menggambar.",
  "Saya capek.", "Saya mengantuk.", "Kamu sedang apa?", "Saya sedang belajar.", "Terima kasih.", "Kamu tinggal di mana?", "Saya tinggal di Tokyo.",
  "Saya dari Jepang.", "Umur saya empat belas tahun.", "Saya bangun jam enam.", "Warna favorit saya biru.", "Saya punya anjing.", "Kamu suka hujan?",
  "Saya tidak suka ikan.", "Kalau kamu?", "Hehe.", "Kamu sudah makan?", "Saya mau makan nasi goreng.", "Hari ini hari apa?", "Jam berapa sekarang?",
  "Saya senang.", "Kamu manusia?", "Kamu sedang membaca apa?", "Saya suka apa?", "Sampai jumpa!", "Apa kabar?", "Saya suka kucing.", "Ya, saya suka.",
  "Kucing.", "Merah.", "Kamu punya teman?", "Saya sedih.", "Kamu suka musik apa?", "Selamat malam.", "Halo!", "Oke.", "Ya.", "Hmm."
];
const pick = a => a[Math.floor(Math.random() * a.length)];

(async () => {
  const lines = []; let echo = [], nearRep = 0, shapeRun = 0, total = 0, maxMs = 0, sumMs = 0, n = 0;
  const DAYS = +(process.argv[2] || 7), PER = +(process.argv[3] || 40);
  for (let day = 0; day < DAYS; day++) {
    OFFSET = day * 864e5; HOUR = [8, 17, 21, 23][day % 4];
    OUT.length = 0;
    startChat(null);
    await wait(5);
    for (let k = 0; k < PER; k++) {
      const inp = k < INPUTS.length && day === 0 ? INPUTS[k] : pick(INPUTS);
      const before = OUT.length;
      const t1 = process.hrtime.bigint();
      CH.fx && CH.fx.ctx && 0;
      chAnswerFree(inp);
      const ms = Number(process.hrtime.bigint() - t1) / 1e6; maxMs = Math.max(maxMs, ms); sumMs += ms; n++;
      await wait(1300);
      const got = OUT.slice(before);
      for (const g of got) {
        lines.push({ day, inp, ...g });
        // オウム返し: 入力の言葉の訳で始まり「なんだ」系で終わる
        const w = (inp.match(/suka ([a-z ]+)\.?$/i) || inp.match(/saya ([a-z ]+)\.?$/i) || [])[1];
        const ja = w && typeof chWordJa === "function" && chWordJa(w.toLowerCase().trim());
        if (ja && g.ja.replace(/^[……\s]+/, "").startsWith(ja) && /(なんだ|なんだね|んだね|いいね)。?$/.test(g.ja)) echo.push(inp + " → " + g.ja);
      }
    }
    // 同じ文が20返事以内にもう一度（「……うん。」など3文字以下はのぞく）
    const dayLines = lines.filter(l => l.day === day && !l.extra);
    dayLines.forEach((l, i) => { const t = l.ja + "|" + l.id; if (t.replace(/[|…。、\s]/g, "").length > 3 && dayLines.slice(Math.max(0, i - 20), i).some(x => x.ja + "|" + x.id === t)) { nearRep++; REP.push(l.inp + " → " + t); } });
    total += dayLines.length;
    const sh = CH.fx.shapes;
  }
  // 台本のインドネシア語で辞書にない語
  const V = chDb().vocab, miss = new Map();
  const scan = (s, where) => { if (!s) return; String(s).replace(/\{\w+\}/g, " ").toLowerCase().split(/[^a-z\-]+/).filter(w => w && w.length > 1).forEach(w => { if (!V.has(w) && !/^(hm+|hmm|haha|hehe|hihi|wkwk|eh|oh|nah|ya|dadah|hai)$/.test(w)) miss.set(w, (miss.get(w) || []).concat(where).slice(0, 2)); }); };
  const walk = (o, where) => { if (Array.isArray(o)) { if (typeof o[0] === "string" && typeof o[1] === "string") scan(o[0], where); else o.forEach(x => walk(x, where)); } else if (o && typeof o === "object") { if (typeof o.id === "string" && typeof o.ja === "string") scan(o.id, where); for (const k in o) if (k !== "p" && k !== "expect" && k !== "chips") walk(o[k], where + "." + k); } };
  walk(CHAT_LINES, "LINES"); walk(CHAT_OPEN, "OPEN"); walk(CHAT_RECALL, "RECALL"); walk(CHAT_IVAR, "IVAR"); walk(CHAT_WORDS, "WORDS"); walk(CHAT_CATS, "CATS"); walk(CHAT_TOPICS, "TOPICS"); walk(CHAT_QINTENTS, "Q"); walk(CHAT_SCENE_LINES, "SCENE"); walk(CHAT_SCENE_B, "SCENEB");
  // 使われていない言いかえ（キーがまちがっている）
  const keys = new Set(CHAT_INTENTS.map(it => it.p[0]));
  const unusedIV = Object.keys(CHAT_IVAR).filter(k => !keys.has(k));
  // いちばん重い入力（わからない6語）
  const t2 = process.hrtime.bigint(); chJudge("zzz qqq kucing makan buku pagi", chIntentTargets(), { pool: true }); const worst = Number(process.hrtime.bigint() - t2) / 1e6;
  const t3 = process.hrtime.bigint(); chJudge("saya mau tidak makan nasi kemarin", chIntentTargets(), { pool: true }); const worst2 = Number(process.hrtime.bigint() - t3) / 1e6;
  // 返事の種類の数
  const count = o => Array.isArray(o) ? (typeof o[0] === "string" ? 1 : o.reduce((a, x) => a + count(x), 0)) : o && typeof o === "object" ? (typeof o.ja === "string" && typeof o.id === "string" ? 1 : Object.keys(o).filter(k => !["p", "expect", "chips", "next", "ja", "cat", "id", "need", "when", "skipIf", "word", "mode", "num", "again", "yesFact", "noFact"].includes(k)).reduce((a, k) => a + count(o[k]), 0)) : 0;
  const nLines = count(CHAT_LINES) + count(CHAT_OPEN) + count(CHAT_RECALL) + count(CHAT_IVAR) + count(CHAT_WORDS) + count(CHAT_CATS) + count(CHAT_TOPICS) + count(CHAT_QINTENTS) + count(CHAT_SCENE_LINES) + count(CHAT_SCENE_B);
  const report = {
    files: FILES.length, sizeKB: +(raw / 1024).toFixed(1), gzipKB: +(gz / 1024).toFixed(1), loadMs: +loadMs.toFixed(1),
    replyAvgMs: +(sumMs / n).toFixed(2), replyMaxMs: +maxMs.toFixed(1), worstJudgeMs: +Math.max(worst, worst2).toFixed(1),
    turns: n, bulanLines: total, nearRepeats: nearRep, echoes: echo.length, unusedIVAR: unusedIV, missingVocab: [...miss.keys()].length,
    scriptLines: nLines, words: Object.keys(CHAT_WORDS).length, wordCats: Object.keys(CHAT_WORD_CAT).length, topics: CHAT_TOPICS.length, intents: CHAT_INTENTS.length,
    dict: (window.CHAT_DICT || []).length
  };
  console.log(JSON.stringify(report, null, 1));
  if (process.argv.includes("--miss")) console.log([...miss.entries()].map(([w, a]) => w + "\t" + a.join(",")).join("\n"));
  if (process.argv.includes("--rep")) console.log(REP.join("\n"));
  if (process.argv.includes("--echo")) console.log(echo.join("\n"));
  if (process.argv.includes("--log")) console.log(lines.map(l => `[${l.day}] ${l.inp} → ${l.id} ｜ ${l.ja}${l.mood ? " (" + l.mood + ")" : ""}`).join("\n"));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });

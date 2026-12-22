/* 月下図書室 実績の追加分（index.html の BADGES に足す）
   1つの実績: { id, ic, n(名前), d(条件), t(bronze/silver/gold), cat(分類), ok(s)=>解除したか, p(s)=>[いま, 目標] }
   index.html と learn.js の関数（levelOf, itemOf, DEFAULT_OWNED, ITEMS, DATA など）は、判定のときに使う。 */
"use strict";
const BADGE_CATS = [
  ["start", "はじまり・レッスン"], ["chapter", "章と本棚"], ["words", "覚えた単語"],
  ["genre", "ジャンルの単語"], ["habit", "つづける"], ["study", "練習と復習"], ["misc", "いろいろ"]
];
/* もとからある実績の分類と進み具合 */
const BASE_BADGE_EXTRA = {
  first: { cat: "start", p: s => [s.stats.lessons, 1] },
  three: { cat: "start", p: s => [Object.keys(s.done).length, 3] },
  chapter1: { cat: "chapter" },
  perfect: { cat: "study", p: s => [s.stats.perfect, 1] },
  perfect5: { cat: "study", p: s => [s.stats.perfect, 5] },
  streak3: { cat: "habit", p: s => [s.streak.best, 3] },
  streak7: { cat: "habit", p: s => [s.streak.best, 7] },
  streak30: { cat: "habit", p: s => [s.streak.best, 30] },
  correct50: { cat: "study", p: s => [s.stats.correct, 50] },
  correct300: { cat: "study", p: s => [s.stats.correct, 300] },
  words20: { cat: "words", p: s => [Object.keys(s.learned).length, 20] },
  owl: { cat: "misc" }, dress: { cat: "misc" }, comeback: { cat: "study" }, notebook: { cat: "study" },
  level5: { cat: "misc", p: s => [levelOf(s.exp), 5] }
};
const clearedN = (s, ids) => ids.filter(id => s.done[id] && s.done[id].pass !== false).length;
const learnedN = s => Object.keys(s.learned).length;
const st = (s, k) => (s.stats && s.stats[k]) || 0;
const fullMoonDays = s => Object.values(s.hist || {}).filter(h => (h.t || 0) >= 900).length;   // きろくの「満月」（15分）の日
const visitsN = s => Object.keys(s.visits || {}).length;

function moreBadges(){
  const out = [];
  const add = (id, ic, n, d, t, cat, p) => out.push({ id, ic, n, d, t, cat, p, ok: s => { const [a, b] = p(s); return a >= b; } });
  const allIds = DATA.lessons.map(l => l.id);
  // レッスン数
  [[5, "🕮", "五冊目", "bronze"], [10, "📗", "十冊の夜", "bronze"], [15, "📘", "十五冊", "silver"], [20, "📙", "二十冊", "silver"],
   [25, "📔", "書架の半分", "silver"], [30, "📒", "三十冊", "gold"], [40, "📕", "四十冊", "gold"]]
    .forEach(([n, ic, name, t]) => add("lessons" + n, ic, name, `レッスンを${n}個クリア`, t, "start", s => [clearedN(s, allIds), n]));
  add("lessonsAll", "🏛️", "図書室の主", `全${allIds.length}レッスンをクリア`, "gold", "start", s => [clearedN(s, allIds), allIds.length]);
  // 章
  const moonIc = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖"];
  for (const ch of DATA.chapters) {
    const n = ch.lessons.length || 1;
    add("shelf" + ch.id, "📚", `第${ch.id}章の棚`, `第${ch.id}章「${ch.title}」の本を全部クリア`, "bronze", "chapter", s => [clearedN(s, ch.lessons), n]);
    if (ch.id !== 1) add("chapter" + ch.id, moonIc[ch.id - 1] || "🌙", `第${ch.id}章 読了`, `第${ch.id}章の章末テストに合格`, "silver", "chapter", s => [s.tests && s.tests[ch.id] && s.tests[ch.id].passed ? 1 : 0, 1]);
    add("ace" + ch.id, "💯", `第${ch.id}章 満点`, `第${ch.id}章の章末テストで100点`, "gold", "chapter", s => [s.tests && s.tests[ch.id] ? s.tests[ch.id].best || 0 : 0, 100]);
  }
  add("chapterAll", "🌕", "満月の図書室", "全部の章末テストに合格", "gold", "chapter", s => [DATA.chapters.filter(c => s.tests && s.tests[c.id] && s.tests[c.id].passed).length, DATA.chapters.length]);
  // 覚えた単語
  const total = DATA.lessons.reduce((a, l) => a + l.words.length, 0);
  [[10, "🔖", "しおり10枚", "bronze"], [50, "🗂️", "五十語", "bronze"], [100, "📜", "百語", "silver"], [150, "🧾", "百五十語", "silver"],
   [200, "🪄", "二百語", "silver"], [250, "🌠", "二百五十語", "gold"], [300, "🌌", "三百語", "gold"]]
    .forEach(([n, ic, name, t]) => add("words" + n, ic, name, `単語を${n}個おぼえる`, t, "words", s => [learnedN(s), n]));
  add("wordsAll", "📖", "辞書になる", `全${total}語をおぼえる`, "gold", "words", s => [learnedN(s), total]);
  // ジャンル
  for (const g of DATA.genres || []) {
    const ws = DATA.lessons.flatMap(l => l.words).filter(w => w.gen === g.id).map(w => w.w);
    const n = ws.length; if (!n) continue;
    const got = s => ws.filter(w => s.learned[w]).length;
    const tiers = n <= 8 ? [[Math.ceil(n / 2), "silver", "はんぶん"], [n, "gold", "ぜんぶ"]]
      : [[5, "bronze", "5語"], [Math.ceil(n / 2), "silver", "はんぶん"], [n, "gold", "ぜんぶ"]];
    tiers.forEach(([k, t, label]) => add(`gen-${g.id}-${t}`, g.ic, `${g.name}：${label}`, `「${g.name}」の単語を${k}個おぼえる（全${n}語）`, t, "genre", s => [got(s), k]));
  }
  const genGolds = s => (DATA.genres || []).filter(g => s.badges[`gen-${g.id}-gold`]).length;
  add("genreGold5", "🏅", "ジャンル制覇・5", "5つのジャンルで単語をぜんぶおぼえる", "silver", "genre", s => [genGolds(s), 5]);
  add("genreGoldAll", "🎖️", "ジャンル完全制覇", `全${(DATA.genres || []).length}ジャンルの単語をぜんぶおぼえる`, "gold", "genre", s => [genGolds(s), (DATA.genres || []).length]);
  // つづける
  [[14, "🌗", "二週間", "silver"], [50, "🌘", "五十夜", "gold"], [100, "🌙", "百夜の司書", "gold"]]
    .forEach(([n, ic, name, t]) => add("streak" + n, ic, name, `${n}日連続で来る`, t, "habit", s => [s.streak.best, n]));
  [[5, "🗓️", "五日目の来館", "bronze"], [10, "📅", "十日の来館", "bronze"], [30, "🏷️", "常連さん", "silver"], [60, "🎫", "図書室の住人", "silver"], [100, "🎟️", "百日の来館", "gold"]]
    .forEach(([n, ic, name, t]) => add("visit" + n, ic, name, `図書室に来た日が${n}日（連続でなくてOK）`, t, "habit", s => [visitsN(s), n]));
  // 飾り部屋を広げたときに足したぶん（すぐ取れるものと長いものの間をうめる）
  [[5, "🕯️", "五夜の水やり", "bronze"], [10, "🏮", "十夜の花", "silver"], [21, "🌖", "三週間", "silver"]]
    .forEach(([n, ic, name, t]) => add("streak" + n, ic, name, `${n}日連続で来る`, t, "habit", s => [s.streak.best, n]));
  [[20, "🗓️", "二十日の来館", "bronze"], [150, "🌕", "百五十日の来館", "gold"]]
    .forEach(([n, ic, name, t]) => add("visit" + n, ic, name, `図書室に来た日が${n}日（連続でなくてOK）`, t, "habit", s => [visitsN(s), n]));
  [[5, "🌟", "五つの灯り", "bronze"], [20, "🌠", "二十の灯り", "silver"]]
    .forEach(([n, ic, name, t]) => add("mission" + n, ic, name, `今日の5分ミッションを${n}日やる`, t, "habit", s => [st(s, "missions"), n]));
  [[3, "🌕", "満月を三夜", "bronze"], [20, "🌙", "満月を二十夜", "gold"]]
    .forEach(([n, ic, name, t]) => add("moon" + n, ic, name, `15分以上勉強して、満月にした日が${n}日`, t, "habit", s => [fullMoonDays(s), n]));
  // 練習と復習
  [[100, "✏️", "百のことば", "bronze"], [600, "🖋️", "六百のことば", "silver"], [1000, "🖊️", "千のことば", "gold"]]
    .forEach(([n, ic, name, t]) => add("correct" + n, ic, name, `${n}問正解`, t, "study", s => [st(s, "correct"), n]));
  [[10, "💠", "満月を十回", "silver"], [25, "🔷", "満月を二十五回", "gold"]]
    .forEach(([n, ic, name, t]) => add("perfect" + n, ic, name, `全問正解でレッスンを${n}回終える`, t, "study", s => [st(s, "perfect"), n]));
  [[1, "🏋️", "はじめての特訓", "bronze"], [10, "🔥", "特訓十回", "silver"]]
    .forEach(([n, ic, name, t]) => add("drill" + n, ic, name, `苦手ノートで特訓を${n}回`, t, "study", s => [st(s, "drills"), n]));
  [[1, "🃏", "単語帳デビュー", "bronze"], [10, "🎴", "単語帳マスター", "silver"], [30, "🀄", "単語帳の鬼", "gold"]]
    .forEach(([n, ic, name, t]) => add("book" + n, ic, name, `単語帳テストを${n}回`, t, "study", s => [st(s, "bookTests"), n]));
  [[10, "🩹", "苦手を十こ克服", "silver"], [50, "💪", "苦手を五十こ克服", "gold"]]
    .forEach(([n, ic, name, t]) => add("conquer" + n, ic, name, `まちがえた単語・文法を${n}回正解しなおす`, t, "study", s => [st(s, "conquer"), n]));
  // いろいろ
  [[10, "🌟", "Lv.10", "silver"], [20, "✨", "Lv.20", "gold"]]
    .forEach(([n, ic, name, t]) => add("level" + n, ic, name, `レベル${n}になる`, t, "misc", s => [levelOf(s.exp), n]));
  [[1000, "💧", "しずく千", "bronze"], [5000, "🫧", "しずく五千", "silver"]]
    .forEach(([n, ic, name, t]) => add("drops" + n, ic, name, `月のしずくを${n}ためる（今持っている数）`, t, "misc", s => [s.drops, n]));
  const buyable = () => ITEMS.filter(i => !DEFAULT_OWNED.includes(i.id) && !i.badge).map(i => i.id);
  add("dress3", "👗", "衣装持ち", "きせかえを3つ持つ", "silver", "misc", s => [s.owned.filter(id => buyable().includes(id)).length, 3]);
  add("dressAll", "🪞", "衣装部屋", "買えるきせかえを全部そろえる", "gold", "misc", s => [s.owned.filter(id => buyable().includes(id)).length, buyable().length]);
  return out;
}

/* ---------- Bulan とおしゃべりの実績 ----------
   会話のファイル（js/chat.js など）は使うときに読みこむので、判定はここに置く。話題を足したら CHAT_IDS にも足す */
const CHAT_IDS = ["salam", "terima", "kenal", "asal", "umur", "suka", "rasa", "sudah", "hari", "hobi", "makan",
  "cuaca", "keluarga", "sekolah", "makanan", "sakit", "belajar"];
function chatBadges(){
  const n = s => (s.stats && s.stats.chats) || 0;
  const lines = s => (s.stats && s.stats.chatLines) || 0;
  const done = s => Object.keys((s.chat && s.chat.done) || {}).filter(id => CHAT_IDS.includes(id)).length;
  const mk = (id, ic, nm, d, t, p) => ({ id, ic, n: nm, d, t, cat: "study", p, ok: s => { const [a, b] = p(s); return a >= b; } });
  return [
    mk("chat1", "💬", "はじめてのおしゃべり", "Bulan との会話を1つ終える", "bronze", s => [n(s), 1]),
    mk("chat10", "🗨️", "おしゃべり好き", "Bulan との会話を10回終える", "silver", s => [n(s), 10]),
    mk("chatAll", "🌙", "話題コンプリート", `会話の話題を全部（${CHAT_IDS.length}つ）終える`, "gold", s => [done(s), CHAT_IDS.length]),
    mk("chatFree30", "✉️", "夜ふかしトーク", "自由におしゃべりで、30回通じる", "silver", s => [lines(s), 30])
  ];
}

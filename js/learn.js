/* 月下図書室：学習まわり（ホーム・本棚・レッスン・練習・クリア判定・章末テスト・苦手ノート）
   index.html の共通部品（S, DATA, LESSONS, $, app, esc, shuffle, toast, speak, save, mountBulan,
   logo, openModal, checkBadges, showBadges, levelOf, expFor, today, go）を使う。
   ここは関数の定義だけ。読み込み時には何も実行しない。 */
"use strict";

const PASS_RATE = 0.7;      // レッスン・章末テストのクリアライン
const CHOICES = 8;          // 選択肢の数
const CH_TEST_N = 15;       // 章末テストの問題数

/* ---------- 状態の追加項目 ---------- */
function ensureLearnState(){
  S.marks = S.marks || { w: {}, g: {} };   // 自分でつけた苦手の印（単語・文法）
  S.weakG = S.weakG || {};                 // 文法のまちがい回数
  S.tests = S.tests || {};                 // 章末テスト { 章ID: { passed, best, at, tries } }
  S.redo = S.redo || {};                   // やり直しが必要なレッスン { レッスンID: true }
  S.failed = S.failed || {};               // 一度クリアできなかったレッスン（実績用）
}

/* ---------- 教材の引き方 ---------- */
// 教材は変わらないので、1回つくったら使いまわす（中身は書きかえないこと）
const once = f => { let v; return () => v || (v = f()); };
const ALL_WORDS = once(() => DATA.lessons.flatMap(l => l.words.map(w => Object.assign({ lesson: l.id }, w))));
const ALL_GRAMMAR = once(() => DATA.lessons.flatMap(l => (l.grammar || []).map(g => Object.assign({ lesson: l.id }, g))));
const ALL_GQ = once(() => DATA.lessons.flatMap(l => (l.gq || []).map(q => Object.assign({ lesson: l.id }, q))));
const GRAMMAR = id => ALL_GRAMMAR().find(g => g.id === id);
const chapterOf = id => DATA.chapters.find(c => c.lessons.includes(id));
function wordsUpTo(id){
  const out = [];
  for (const l of DATA.lessons) { out.push(...l.words.map(w => Object.assign({ lesson: l.id }, w))); if (l.id === id) break; }
  return out;
}

/* ---------- クリア判定・進む順番 ---------- */
const cleared = id => !!S.done[id] && S.done[id].pass !== false && !S.redo[id];
function chapterOpen(ch){
  const i = DATA.chapters.indexOf(ch);
  if (!ch.ready) return false;
  if (i === 0) return true;
  const prev = DATA.chapters[i - 1];
  return !!(S.tests[prev.id] && S.tests[prev.id].passed);
}
function lessonOpen(id){
  const ch = chapterOf(id);
  if (!ch || !chapterOpen(ch)) return false;
  const i = ch.lessons.indexOf(id);
  return i === 0 || cleared(ch.lessons[i - 1]) || !!S.done[id];
}
const testOpen = ch => chapterOpen(ch) && ch.lessons.length > 0 && ch.lessons.every(cleared);
/* 次にやること：{ type: "lesson", id } / { type: "test", ch } / null */
function nextTask(){
  for (const ch of DATA.chapters) {
    if (!chapterOpen(ch)) return null;
    for (const id of ch.lessons) if (S.redo[id]) return { type: "lesson", id, redo: true };
    for (const id of ch.lessons) if (!cleared(id)) return { type: "lesson", id };
    if (!(S.tests[ch.id] && S.tests[ch.id].passed)) return { type: "test", ch };
  }
  return null;
}
const nextLesson = () => { const t = nextTask(); return t && t.type === "lesson" ? LESSONS[t.id] : null; };

/* ---------- 苦手の印 ---------- */
/* 印は つけた時刻、外したら "-時刻"（クラウド同期で新しい操作を勝たせるため） */
const markOn = v => !!v && String(v)[0] !== "-";
const isMarkedW = w => markOn(S.marks.w[w]);
const isMarkedG = g => markOn(S.marks.g[g]);
function toggleMark(kind, key){
  const on = !markOn(S.marks[kind][key]);
  S.marks[kind][key] = (on ? "" : "-") + new Date().toISOString();
  save();
  toast(on ? "苦手ノートに入れたよ" : "苦手ノートから外したよ");
  return on;
}
const markLabel = on => ic(on ? "star" : "star-o") + "苦手";
function markBtn(kind, key){
  const on = markOn(S.marks[kind][key]);
  return `<button class="mark ${on ? "on" : ""}" data-mark="${kind}" data-key="${esc(key)}" aria-label="苦手に入れる">${markLabel(on)}</button>`;
}
function bindMarks(root){
  (root || app).querySelectorAll("[data-mark]").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    const on = toggleMark(b.dataset.mark, b.dataset.key);
    b.classList.toggle("on", on); b.innerHTML = markLabel(on);
  }));
}

/* ========== ホーム ========== */
// Bulan の台詞は data/bulan-lines.js と js/talk.js（Talk.home など）
/* ホーム: Bulan の部屋（js/home.js）。勉強の入口は本棚（renderLessons）へ */
function renderHome(){
  ensureLearnState();
  const lv = levelOf(S.exp), pct = Math.min(100, ((S.exp - expFor(lv)) / (expFor(lv + 1) - expFor(lv))) * 100);
  const t = nextTask();
  const next = !t ? "全部読みおえた" : t.type === "test" ? `第${t.ch.id}章の章末テスト` : (t.redo ? "読み直し：" : "") + LESSONS[t.id].title;
  app.innerHTML = logo() + renderHomeRoom() + `
    <div class="bubble home-say">${esc(Talk.home())}</div>
    <div class="card" style="margin-top:10px">
      <div class="stats">
        <div class="stat"><b>${S.streak.count}</b><span>連続日数</span></div>
        <div class="stat" id="h-learned" role="button" style="cursor:pointer"><b>${Object.keys(S.learned).length}</b><span>覚えた単語 ›</span></div>
        <div class="stat"><b>${S.tickets}</b><span>おやすみの栞</span></div>
      </div>
      <div class="row" style="margin-top:12px"><span class="sub">Bulan の Lv.<b style="color:var(--moon);font-size:18px">${lv}</b></span>
        <div class="bar grow"><i style="width:${pct}%"></i></div></div>
      ${homeWeekMoons()}
      ${homeSky()}
    </div>
    ${missionCard()}
    ${homeGuest()}
    <button class="btn" id="go-study">${ic("books")}本棚へ<small style="display:block;font-weight:400;font-size:12px;opacity:.85">つぎ：${esc(next)}</small></button>
    <button class="btn ghost" id="go-chat" style="margin-top:10px">${ic("chat")}Bulan とおしゃべり</button>`;
  bindHomeRoom(renderHome);
  $("#h-bulan").addEventListener("click", () => {
    if (HOME_EDIT) return;
    $(".home-say").textContent = Talk.tap();
    drawHomeBulan(Math.random() < .5 ? "happy" : "sleepy");
    if (window.Live) Live.talk(true, 1300);
  });
  $("#h-learned").addEventListener("click", () => { noteTab = "book"; bookUnit = null; go("notebook"); });
  $("#go-study").addEventListener("click", () => go("lessons"));
  $("#go-chat").addEventListener("click", goChat);
  $("#h-record").addEventListener("click", () => { REC_TAB = "cal"; REC_MONTH = null; go("record"); });
  bindHomeSky();
  bindHomeGuest();
  bindMission(app);
}
/* 本棚の上の部分（つづきボタン・特訓・本棚） */
function studyHead(){
  const t = nextTask();
  const noteN = notebookWords().length + notebookGrammar().length;
  let main;
  if (!t) main = DATA.chapters.every(c => c.ready)
    ? `<div class="card sub">……全部の本、読み終わったね。おめでとう。苦手ノートで復習すると、もっと強くなれるよ。</div>`
    : `<div class="card sub">いま読める本は全部読んだよ。次の章は準備中……</div>`;
  else if (t.type === "test") main = `<button class="btn test" id="go-next">章末テストに挑戦：第${t.ch.id}章 ${esc(t.ch.title)}</button>`;
  else main = `<button class="btn" id="go-next">${t.redo ? "読み直し" : "つづきを読む"}：${esc(LESSONS[t.id].title)}</button>`;
  main = `${main}
    ${noteN ? `<button class="btn ghost" id="go-note" style="margin-top:10px">苦手ノートで特訓（${noteN}）</button>` : ""}
    ${gaidenCard()}
    <button class="btn ghost" id="go-chat" style="margin-top:10px">${ic("chat")}Bulan とおしゃべり（会話の練習）</button>
    <div class="card"><div class="h2">本棚<small>Rak Buku</small></div>${shelves()}</div>`;
  return { html: main, bind(){
    if (t) $("#go-next").addEventListener("click", () => t.type === "test" ? startChapterTest(t.ch.id) : startLesson(t.id));
    noteN && $("#go-note").addEventListener("click", startNotebookQuiz);
    $("#go-chat").addEventListener("click", goChat);
    $("#go-gaiden").addEventListener("click", () => go("gaiden"));
  } };
}
// 章ごとの背表紙の色 [地の色, 濃い色]
const SPINES = [["#5b4a82", "#3a2f58"], ["#2f4a6e", "#1e3048"], ["#3f5a4c", "#283a31"], ["#6a3048", "#46202f"], ["#2f5f63", "#1e3d40"], ["#7a5a36", "#4f3a22"]];
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
// 棚のすき間に置く小物（SVG）
const PROPS = {
  moon:   `<svg viewBox="0 0 44 64" class="prop"><defs><mask id="pmoon"><rect width="44" height="64" fill="#fff"/><circle cx="30" cy="22" r="16" fill="#000"/></mask></defs><path d="M8 62h28" stroke="#5a4636" stroke-width="4" stroke-linecap="round"/><path d="M22 58v-6" stroke="#5a4636" stroke-width="3"/><circle cx="22" cy="30" r="20" fill="#e8d49c" mask="url(#pmoon)"/><circle cx="12" cy="32" r="2" fill="#c9ad6a" mask="url(#pmoon)"/><circle cx="16" cy="42" r="1.5" fill="#c9ad6a"/></svg>`,
  candle: `<svg viewBox="0 0 30 64" class="prop"><ellipse cx="15" cy="60" rx="12" ry="3" fill="#5a4636"/><rect x="9" y="26" width="12" height="33" rx="2" fill="#efe3c8"/><path d="M15 26v-5" stroke="#3a2a20" stroke-width="1.4"/><path class="flame" d="M15 8c4 6 4 10 0 13c-4-3-4-7 0-13Z" fill="#f6d27a"/><circle cx="15" cy="16" r="10" fill="#f6d27a" opacity=".12"/></svg>`,
  plant:  `<svg viewBox="0 0 40 64" class="prop"><path d="M20 40c-2-10-10-14-16-14c4 6 8 12 16 14Zm0 0c2-12 8-18 16-20c-2 8-8 16-16 20Zm0 0c-1-14 2-24 6-30c2 10 0 20-6 30Z" fill="#5f7a62"/><path d="M10 40h20l-3 22H13Z" fill="#6b4a5a"/><path d="M9 40h22" stroke="#8a6a7a" stroke-width="3" stroke-linecap="round"/></svg>`,
  stack:  `<svg viewBox="0 0 56 64" class="prop wide"><rect x="4" y="52" width="48" height="10" rx="1.5" fill="#46304f"/><rect x="4" y="52" width="48" height="2" fill="#c9b27a" opacity=".6"/><rect x="8" y="42" width="42" height="10" rx="1.5" fill="#2f4058"/><rect x="8" y="42" width="42" height="2" fill="#c9b27a" opacity=".6"/><rect x="6" y="33" width="38" height="9" rx="1.5" fill="#5a3442"/><path d="M30 33c4-8 12-8 16-4" fill="none" stroke="#e8d49c" stroke-width="1.4"/></svg>`,
  glass:  `<svg viewBox="0 0 30 64" class="prop"><rect x="4" y="18" width="22" height="4" rx="1" fill="#6b5236"/><rect x="4" y="58" width="22" height="4" rx="1" fill="#6b5236"/><path d="M7 22h16c0 10-6 12-6 18s6 8 6 18H7c0-10 6-12 6-18S7 32 7 22Z" fill="rgba(200,190,230,.18)" stroke="#b8a8d8" stroke-width="1"/><path d="M10 50h10l-2 7h-6Z" fill="#e8d49c" opacity=".8"/></svg>`
};
const PROP_SETS = [["candle", "moon", "stack"], ["glass", "plant"], ["plant", "candle"], ["moon", "glass"], ["stack", "plant"], ["candle", "moon"]];
function spine(ch, ci, label, no, cls, attrs, i){
  const [c1, c2] = SPINES[ci % SPINES.length];
  const h = [124, 118, 126, 120, 125, 117, 122][i % 7], w = [31, 34, 32, 35, 31, 33, 36][i % 7];
  return `<button class="book ${cls}" ${attrs} style="--c1:${c1};--c2:${c2};height:${h}px;--w:${w}px">
    <span class="band"></span><span class="emb"></span>
    <span class="t" style="font-size:${label.length >= 5 ? 9.5 : 11}px">${esc(label)}</span><span class="no">${no}</span><span class="band b2"></span>
    ${cls.includes("next") ? `<span class="ribbon"></span>` : ""}</button>`;
}
function shelves(){
  const t = nextTask();
  return DATA.chapters.map((ch, ci) => {
    let books = "", count;
    if (!ch.ready) {
      count = 6;
      books = Array.from({ length: count }, (_, i) => `<span class="book locked" style="--c1:#2a2236;--c2:#1f1929;height:${[58, 54, 60, 55, 59, 52][i]}px;--w:${[26, 29, 27, 30, 26, 28][i]}px"><span class="band"></span><span class="band b2"></span></span>`).join("");
    } else {
      books = ch.lessons.map((id, i) => {
        const l = LESSONS[id];
        const cls = (S.redo[id] ? "redo" : cleared(id) ? "done" : (t && t.id === id ? "next" : "todo")) + (SHINE.has(id) ? " shine" : "");
        return spine(ch, ci, l.title, ROMAN[i] || i + 1, cls, `data-lesson="${id}" aria-label="${esc(l.title)}"`, i);
      }).join("");
      const tr = S.tests[ch.id];
      const tcls = tr && tr.passed ? "done" : testOpen(ch) ? "next" : "todo";
      books += spine(ch, ci, "章末テスト", "✧", "test " + tcls, `data-test="${ch.id}" aria-label="章末テスト"`, 6);
      count = ch.lessons.length + 1;
    }
    const set = PROP_SETS[ci % PROP_SETS.length], np = ch.ready ? Math.max(0, Math.min(set.length, 6 - count)) : 1;
    const props = set.slice(0, np).map(k => PROPS[k]).join("");
    const n = ch.lessons.filter(cleared).length;
    const passed = S.tests[ch.id] && S.tests[ch.id].passed;
    return `<div class="shelf ${ch.ready ? "" : "soon"}"><div class="label"><b>第${ch.id}章 ${esc(ch.title)}${passed ? ic("trophy", "gold") : ""}</b><i>${esc(ch.sub)} ${ch.ready ? n + "/" + ch.lessons.length : "準備中"}</i></div>
      <div class="case"><div class="books">${books}<span class="gap"></span>${props}</div>${ch.ready ? "" : `<div class="plate">まだ準備中の棚</div>`}</div></div>`;
  }).join("");
}
function openLesson(id){
  if (!lessonOpen(id)) return toast("前の本をクリアすると読めるよ");
  startLesson(id);
}
function openTest(chId){
  const ch = DATA.chapters.find(c => c.id === chId);
  if (S.tests[chId] && S.tests[chId].passed) return startChapterTest(chId);
  const redo = ch.lessons.filter(id => S.redo[id]);
  if (redo.length) return toast("先に読み直す本：" + redo.map(id => LESSONS[id].title).join("、"));
  if (!testOpen(ch)) return toast("この章の本を全部クリアすると挑戦できるよ");
  startChapterTest(chId);
}

/* ========== 本棚（一覧） ========== */
function renderLessons(){
  ensureLearnState();
  const head = studyHead();
  app.innerHTML = logo() + head.html + `<p class="sub" style="text-align:center;margin:14px 0 0">クリアライン：正解率 ${PASS_RATE * 100}%。章末テストに合格すると次の章がひらく</p>` +
    DATA.chapters.map(ch => {
      if (!ch.ready) return `<div class="card"><div class="h2">第${ch.id}章 ${esc(ch.title)}<small>${esc(ch.sub)}</small></div><div class="sub">この棚の本はまだ書いているところ。</div></div>`;
      const open = chapterOpen(ch);
      const tr = S.tests[ch.id];
      return `<div class="card"><div class="h2">第${ch.id}章 ${esc(ch.title)}<small>${esc(ch.sub)}</small></div>
        ${open ? "" : `<div class="sub">前の章の章末テストに合格するとひらくよ</div>`}
        ${ch.lessons.map((id, i) => {
          const l = LESSONS[id], d = S.done[id], ok = lessonOpen(id);
          const tag = S.redo[id] ? `<span class="tag redo">読み直し</span>` : cleared(id) ? `<span class="st3" style="--n:${d.best}" role="img" aria-label="星${d.best}つ"></span>` : d ? `<span class="tag">未クリア ${d.rate}%</span>` : "";
          return `<button class="lesson ${cleared(id) ? "done" : ""}" data-lesson="${id}" ${ok ? "" : "disabled"}>
            <span class="no">${i + 1}</span><span class="grow"><span class="t">${esc(l.title)}</span><br><span class="s">${esc(l.sub)}</span></span>
            <span class="stars-got">${tag}</span></button>`;
        }).join("")}
        <button class="lesson test ${tr && tr.passed ? "done" : ""}" data-test="${ch.id}" ${testOpen(ch) || (tr && tr.passed) ? "" : "disabled"}>
          <span class="no">${ic("spark")}</span><span class="grow"><span class="t">章末テスト</span><br><span class="s">${CH_TEST_N}問・8択と書き取り・${PASS_RATE * 100}%で合格</span></span>
          <span class="stars-got">${tr ? (tr.passed ? `合格 ${tr.best}%` : `<span class="tag">最高 ${tr.best}%</span>`) : ""}</span></button>
      </div>`;
    }).join("");
  app.querySelectorAll("[data-lesson]").forEach(b => b.addEventListener("click", () => openLesson(b.dataset.lesson)));
  app.querySelectorAll("[data-test]").forEach(b => b.addEventListener("click", () => openTest(+b.dataset.test)));
  head.bind();
  shineDone();
}

/* ========== 問題づくり ========== */
function wordQ(w, pool, types){
  const t = shuffle(types.filter(x => x !== "listen" || hasTTS))[0];
  const q = { type: t, w, lesson: w.lesson };
  if (t !== "spell") q.opts = shuffle([w, ...pickDistractors(w, pool, t === "id2ja" ? "ja" : "w", CHOICES - 1)]);
  return q;
}
/* 選択肢えらび: 答えだけ長い・短い・形がちがう、で当たりがわからないように、
   画面に出る文字（意味 or インドネシア語）の長さ・語数・形（〜つき、？つき、くり返し語）が近いもの、
   同じジャンル、つづりや音が近いものを優先する。少しだけ順番をゆらして毎回同じにならないようにする */
const shapeOf = (s, k) => k === "ja"
  ? { n: [...String(s)].length, parts: String(s).split(/[・／、,]/).length, tilde: /[〜～~]/.test(s), ask: /[？?！!]/.test(s), paren: /[（(]/.test(s) }
  : { n: [...s].length, parts: s.trim().split(/\s+/).length, tilde: /-/.test(s), ask: /[?!.]$/.test(s) || /^[A-Z]/.test(s) };
function distractorScore(w, p, k){
  const a = shapeOf(w[k], k), b = shapeOf(p[k], k);
  let sc = Math.abs(a.n - b.n) / Math.max(a.n, b.n, 1) * 2;
  sc += Math.min(1.2, Math.abs(a.parts - b.parts) * .6);
  if (a.tilde !== b.tilde) sc += .6;
  if (a.ask !== b.ask) sc += .8;
  if (a.paren !== b.paren) sc += .7;
  if (w.gen && p.gen === w.gen) sc -= .35;
  if (k === "w") {
    const x = w.w.toLowerCase(), y = p.w.toLowerCase();
    if (x[0] === y[0]) sc -= .15;
    if (x.slice(-2) === y.slice(-2)) sc -= .15;
  }
  return sc + Math.random() * .35;
}
function pickDistractors(w, pool, k, n){
  const seenW = new Set([w.w.toLowerCase()]), seenJ = new Set([w.ja]), out = [];
  const ranked = pool.filter(p => p.w.toLowerCase() !== w.w.toLowerCase() && p.ja !== w.ja)
    .map(p => ({ p, s: distractorScore(w, p, k) })).sort((x, y) => x.s - y.s);
  for (const { p } of ranked) {
    if (seenW.has(p.w.toLowerCase()) || seenJ.has(p.ja)) continue;
    seenW.add(p.w.toLowerCase()); seenJ.add(p.ja); out.push(p);
    if (out.length >= n) break;
  }
  return out;
}
const gqQ = g => ({ type: "gq", gq: g, g: g.g, lesson: g.lesson, opts: shuffle([g.a, ...g.wrong.slice(0, CHOICES - 1)]) });
function orderQ(s, pool, lesson){
  const extra = shuffle(pool.map(p => p.w).filter(w => !w.includes(" ") && !s.tokens.some(t => t.toLowerCase().replace(/[.,!?]/g, "") === w.toLowerCase()))).slice(0, 2);
  return { type: "order", s, g: s.g, lesson, extra };
}
const spellable = w => w.w.split(" ").length <= 2;
/* レッスンの練習（＝そのレッスンのテスト） */
function lessonQuestions(l){
  const pool = wordsUpTo(l.id);
  const words = shuffle(l.words.map(w => Object.assign({ lesson: l.id }, w)));
  const spell = words.filter(spellable).slice(0, 2);
  const rest = words.filter(w => !spell.includes(w)).slice(0, 6);
  const qs = [
    ...rest.map(w => wordQ(w, pool, ["id2ja", "ja2id", "listen"])),
    ...spell.map(w => ({ type: "spell", w, lesson: l.id })),
    ...(l.gq || []).map(g => gqQ(Object.assign({ lesson: l.id }, g))),
    ...shuffle(l.sentences || []).slice(0, 2).map(s => orderQ(s, pool, l.id))
  ];
  return shuffle(qs);
}
/* 章末テスト */
function chapterQuestions(ch){
  const ids = ch.lessons;
  const words = ALL_WORDS().filter(w => ids.includes(w.lesson));
  const pool = words;
  const ws = shuffle(words);
  const spell = ws.filter(spellable).slice(0, 4);
  const choice = ws.filter(w => !spell.includes(w)).slice(0, 6);
  const gqs = shuffle(ALL_GQ().filter(g => ids.includes(g.lesson))).slice(0, 3);
  const sents = shuffle(DATA.lessons.filter(l => ids.includes(l.id)).flatMap(l => (l.sentences || []).map(s => ({ s, lesson: l.id })))).slice(0, 2);
  const qs = [
    ...choice.map(w => wordQ(w, pool, ["id2ja", "ja2id", "listen"])),
    ...spell.map(w => ({ type: "spell", w, lesson: w.lesson })),
    ...gqs.map(gqQ),
    ...sents.map(x => orderQ(x.s, pool, x.lesson))
  ];
  return shuffle(qs).slice(0, CH_TEST_N);
}

/* ========== レッスンの進行 ========== */
let L = null;
function startLesson(id, fromCards){
  if (bondAsk(() => startLesson(id, fromCards))) return;
  ensureLearnState();
  const l = LESSONS[id];
  L = { mode: "lesson", id, lesson: l, step: fromCards ? "cards" : "talk", talkI: 0, cardI: 0, gI: 0, qs: lessonQuestions(l), qI: 0, correct: 0, miss: [], missG: [] };
  document.body.classList.add("in-lesson");
  renderLesson();
}
/* 単語だけ: 1冊の単語カード → 単語の問題。文法・並べかえはなし。
   特訓と同じあつかい（mode "note"）なので、本のクリアや次の本の鍵は変わらない */
function startWords(id, fromBook){
  if (bondAsk(() => startWords(id, fromBook))) return;
  ensureLearnState();
  const src = LESSONS[id], pool = wordsUpTo(id);
  const words = src.words.map(w => Object.assign({ lesson: id }, w));
  const sh = shuffle(words), spell = sh.filter(spellable).slice(0, 2);
  const qs = shuffle([
    ...sh.filter(w => !spell.includes(w)).map(w => wordQ(w, pool, ["id2ja", "ja2id", "listen"])),
    ...spell.map(w => ({ type: "spell", w, lesson: id }))
  ]);
  const l = { id, title: "単語だけ：" + src.title, sub: src.sub, talk: [], words, grammar: [] };
  L = { mode: "note", only: id, fromBook, id: "note", lesson: l, step: "cards", talkI: 0, cardI: 0, gI: 0, qs, qI: 0, correct: 0, miss: [], missG: [] };
  document.body.classList.add("in-lesson");
  renderLesson();
}
function startChapterTest(chId){
  if (bondAsk(() => startChapterTest(chId))) return;
  ensureLearnState();
  const ch = DATA.chapters.find(c => c.id === chId);
  const l = { id: "test-" + chId, title: `第${chId}章 章末テスト`, sub: "Ujian", talk: [], words: [], grammar: [] };
  L = { mode: "test", ch, id: l.id, lesson: l, step: "intro", talkI: 0, cardI: 0, gI: 0, qs: chapterQuestions(ch), qI: 0, correct: 0, miss: [], missG: [], missL: {} };
  document.body.classList.add("in-lesson");
  renderLesson();
}
function startBookQuiz(){
  if (bondAsk(() => startBookQuiz())) return;
  ensureLearnState();
  const all = ALL_WORDS();
  const ws = shuffle(bookFiltered()).slice(0, 10);
  if (ws.length < 4) return toast("覚えた単語が4つ以上になったら挑戦できるよ");
  const qs = ws.map(w => spellable(w) && Math.random() < .3 ? { type: "spell", w, lesson: w.lesson } : wordQ(w, all, ["id2ja", "ja2id", "listen"]));
  const gen = bookGen && (DATA.genres || []).find(g => g.id === bookGen);
  const l = { id: "note", title: "単語帳テスト", sub: [bookCh ? `第${bookCh}章` : "", gen ? gen.name : ""].filter(Boolean).join("・") || "Ulangan Kosakata", talk: [], words: [], grammar: [] };
  L = { mode: "note", id: "note", lesson: l, step: "quiz", talkI: 0, cardI: 0, gI: 0, qs, qI: 0, correct: 0, miss: [], missG: [] };
  document.body.classList.add("in-lesson");
  renderLesson();
}
function startNotebookQuiz(){
  if (bondAsk(() => startNotebookQuiz())) return;
  ensureLearnState();
  const all = ALL_WORDS();
  const ws = notebookWords().slice(0, 10);
  const gs = notebookGrammar().map(g => g.id);
  const qs = shuffle([
    ...ws.map(w => spellable(w) && Math.random() < .35 ? { type: "spell", w, lesson: w.lesson } : wordQ(w, all, ["id2ja", "ja2id", "listen"])),
    ...ALL_GQ().filter(g => gs.includes(g.g)).map(gqQ)
  ]).slice(0, 12);
  if (!qs.length) return toast("苦手ノートはからっぽ。えらい");
  const l = { id: "note", title: "苦手ノートで特訓", sub: "Latihan", talk: [], words: [], grammar: [] };
  L = { mode: "note", id: "note", lesson: l, step: "quiz", talkI: 0, cardI: 0, gI: 0, qs, qI: 0, correct: 0, miss: [], missG: [] };
  document.body.classList.add("in-lesson");
  renderLesson();
}
function exitLesson(to){ L = null; document.body.classList.remove("in-lesson"); hideFeedback(); go(typeof to === "string" ? to : "home"); }
function progress(){
  const g = (L.lesson.grammar || []).length;
  if (L.mode === "gaiden") return gaidenProgress();
  const total = L.lesson.talk.length + L.lesson.words.length + g + L.qs.length;
  const base = { talk: 0, cards: L.lesson.talk.length, grammar: L.lesson.talk.length + L.lesson.words.length, quiz: L.lesson.talk.length + L.lesson.words.length + g }[L.step] || 0;
  const now = base + (L.step === "talk" ? L.talkI : L.step === "cards" ? L.cardI : L.step === "grammar" ? L.gI : L.qI);
  return Math.round(now / Math.max(1, total) * 100);
}
function topbar(){
  return `<div class="topbar"><button class="close" id="x" aria-label="やめる">${ic("close")}</button><div class="bar"><i style="width:${progress()}%"></i></div>${Quiet.btn()}${Bgm.btn()}</div>`;
}
function renderLesson(){
  scrollTo(0, 0); fadeIn();
  ({ talk: renderTalk, intro: renderTestIntro, cards: renderCard, grammar: renderGrammar, quiz: renderQuiz, result: renderResult, story: () => gaidenPage() })[L.step]();
}
function bindX(){
  $("#x").addEventListener("click", () => {
    openModal(`<div class="h2">今日はここまでにする？</div><div class="sub">${L.mode === "test" ? "このテストは記録されないよ" : "このレッスンの記録は残らないよ"}</div>
      <div class="row" style="margin-top:14px"><button class="btn ghost" data-close>つづける</button><button class="btn" id="quit">やめる</button></div>`);
    $("#quit").addEventListener("click", () => { $("#modal").classList.remove("show"); exitLesson(); });
  });
}
/* お話・結果の画面に、連れているペットを出す */
function lessonPet(el, mood){
  if (!el || !S.pet || typeof petOf !== "function" || !petOf(S.pet)) return el && el.remove();
  el.innerHTML = `<img class="hpet" data-pet="${S.pet}" src="${petImg(S.pet, mood)[0]}" alt="">`;
  livePetOn(el.firstChild, S.pet, mood || "");
}
function afterCards(){ return (L.lesson.grammar || []).length ? "grammar" : "quiz"; }
function renderTalk(){
  const l = L.lesson;
  app.innerHTML = topbar() + `
    <div class="h2" style="text-align:center;margin-top:10px">${esc(l.title)}<small>${esc(l.sub)}</small></div>
    <div class="talk"><div id="t-bulan" class="bulan"></div><div class="bubble">${esc(l.talk[L.talkI])}</div></div>
    <div class="talk-pet" id="t-pet"></div>
    <button class="btn" id="nx">${L.talkI < l.talk.length - 1 ? "うん" : "単語を見る"}</button>
    ${L.talkI > 0 ? `<button class="btn ghost" id="bk" style="margin-top:10px">‹ ひとつ前の話</button>` : ""}
    ${L.mode === "lesson" && l.words.length ? `<button class="btn ghost" id="only" style="margin-top:10px">単語だけ勉強する</button>` : ""}
    ${S.done[l.id] && L.talkI < l.talk.length - 1 ? `<button class="btn ghost" id="skip" style="margin-top:10px">お話をとばして単語へ ›</button>` : ""}`;
  mountBulan($("#t-bulan"), L.talkI === 0 ? "sleepy" : "happy"); lessonPet($("#t-pet"));
  if (window.Live) Live.talk(true, Math.min(2600, 500 + l.talk[L.talkI].length * 60));
  bindX();
  $("#bk") && $("#bk").addEventListener("click", () => { L.talkI--; renderLesson(); });
  $("#only") && $("#only").addEventListener("click", () => startWords(L.id));
  $("#skip") && $("#skip").addEventListener("click", () => { L.step = l.words.length ? "cards" : afterCards(); renderLesson(); });
  $("#nx").addEventListener("click", () => {
    if (L.talkI < l.talk.length - 1) L.talkI++;
    else L.step = l.words.length ? "cards" : afterCards();
    renderLesson();
  });
}
function renderTestIntro(){
  app.innerHTML = topbar() + `
    <div class="h2" style="text-align:center;margin-top:10px">${esc(L.lesson.title)}<small>Ujian</small></div>
    <div class="talk"><div id="t-bulan" class="bulan"></div><div class="bubble">${esc(Talk.say("test.intro"))}<br>${L.qs.length}問、8択と書き取り。正解率 ${PASS_RATE * 100}% で合格。<br>合格しないと、次の棚には進めないよ。</div></div>
    <div class="talk-pet" id="t-pet"></div>
    <button class="btn test" id="nx">はじめる</button>`;
  mountBulan($("#t-bulan"), "wow"); lessonPet($("#t-pet"));
  bindX();
  $("#nx").addEventListener("click", () => { L.step = "quiz"; renderLesson(); });
}
function renderCard(){
  const w = L.lesson.words[L.cardI];
  app.innerHTML = topbar() + `
    ${mateBar(`<span>カード ${L.cardI + 1} / ${L.lesson.words.length}</span>${markBtn("w", w.w)}`, L.cardI % 3 === 0 ? Talk.say("study.card") : "")}
    <div class="flash" id="flash"><div class="inner">
      <div class="face front"><div class="w">${esc(w.w)}</div><div class="y">${esc(w.yomi)}</div>
        <button class="speak" data-say="${esc(w.w)}" aria-label="発音を聞く">${ic("speaker")}</button>
        <div class="hint" style="margin-top:14px">カードをタップすると意味が出るよ</div></div>
      <div class="face back"><div class="m">${esc(w.ja)}</div>
        <div class="ex"><b>${esc(w.ex)}</b><br>${esc(w.exJa)}</div>
        <button class="speak sm" data-say="${esc(w.ex)}" aria-label="例文を聞く" style="margin-top:10px">${ic("speaker")}</button>
        ${w.note ? `<div class="note">${esc(w.note)}</div>` : ""}</div>
    </div></div>
    <div class="row navrow"><button class="btn ghost bk" id="bk" ${canBackFromCard() ? "" : "disabled"} aria-label="前のカード">‹ もどる</button><button class="btn ghost slow" id="slow" aria-label="ゆっくり聞く">${ic("slow")}</button><button class="btn" id="nx">${L.cardI < L.lesson.words.length - 1 ? "つぎのカード" : (L.lesson.grammar || []).length ? "文法メモへ" : L.only ? `単語の問題へ（${L.qs.length}問）` : "練習問題へ"}</button></div>
    <p class="hint">カタカナは目安。${ic("speaker")} で本物の音を聞いてね。覚えにくい単語は「${ic("star-o")}苦手」で印をつけておこう</p>`;
  bindX(); bindMarks(); mateOn();
  $("#flash").addEventListener("click", e => { if (!e.target.closest("[data-say]")) $("#flash").classList.toggle("flip"); });
  app.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); speak(b.dataset.say); }));
  $("#slow").addEventListener("click", () => speak(w.w, true));
  $("#bk").addEventListener("click", () => {
    if (L.cardI > 0) L.cardI--;
    else if (L.mode === "lesson" && L.lesson.talk.length) { L.step = "talk"; L.talkI = L.lesson.talk.length - 1; }
    renderLesson();
  });
  autoSpeak(w.w);
  $("#nx").addEventListener("click", () => {
    if (L.cardI < L.lesson.words.length - 1) L.cardI++; else L.step = afterCards();
    renderLesson();
  });
}
function canBackFromCard(){ return L.cardI > 0 || (L.mode === "lesson" && L.lesson.talk.length > 0); }
function grammarCard(g){
  return `<div class="gcard"><div class="row" style="justify-content:space-between;align-items:flex-start"><div class="gt">${esc(g.title)}</div>${markBtn("g", g.id)}</div>
    <p>${esc(g.body)}</p>
    ${(g.ex || []).map(e => `<div class="gex"><button class="speak sm" data-say="${esc(e.id.replace(/（.*?）/g, ""))}">${ic("speaker")}</button><span><b>${esc(e.id)}</b><br>${esc(e.ja)}</span></div>`).join("")}</div>`;
}
function renderGrammar(){
  const gs = L.lesson.grammar, g = gs[L.gI];
  app.innerHTML = topbar() + `${mateBar(`<span>文法メモ ${L.gI + 1} / ${gs.length}</span>`, L.gI === 0 ? Talk.say("study.grammar") : "")}${grammarCard(g)}
    <div class="row navrow" style="margin-top:14px"><button class="btn ghost bk" id="bk" aria-label="前にもどる">‹ もどる</button><button class="btn" id="nx">${L.gI < gs.length - 1 ? "つぎのメモ" : `練習問題へ（${L.qs.length}問）`}</button></div>
    <p class="hint">「もどる」で${L.gI > 0 ? "前のメモ" : "単語カード"}に。練習は正解率 ${PASS_RATE * 100}% でクリア</p>`;
  bindX(); bindMarks(); mateOn();
  app.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say)));
  $("#nx").addEventListener("click", () => { if (L.gI < gs.length - 1) L.gI++; else L.step = "quiz"; renderLesson(); });
  $("#bk").addEventListener("click", () => {
    if (L.gI > 0) L.gI--;
    else { L.step = "cards"; L.cardI = Math.max(0, L.lesson.words.length - 1); }
    renderLesson();
  });
}

/* ========== 問題の表示と答え合わせ ========== */
const norm = s => String(s).normalize("NFKC").toLowerCase().replace(/[\u2010-\u2015\u2212\u2043\uFE63]/g, "-").replace(/([a-z])\u30FC(?=[a-z])/g, "$1-")
  .replace(/[.,!?¿¡。、！？"“”‘’'`´]/g, "").replace(/\s*-\s*/g, "-").replace(/\s+/g, " ").trim();
// 重複語は「buku-buku」「buku buku」「bukubuku」のどれでも正解にする
const normLoose = s => norm(s).replace(/[-\s]/g, "");
function renderQuiz(){
  const q = L.qs[L.qI];
  if (!q) { L.step = "result"; return renderLesson(); }
  /* 音なしモードでは、聞き取りを「読んで意味をえらぶ」にする（選択肢は同じ単語） */
  const type = q.type === "listen" && Quiet.on ? "id2ja" : q.type;
  const label = L.mode === "gaiden" ? "復習クイズ" : L.mode === "test" ? "テスト" : L.mission ? "ミッション" : L.only ? "単語" : L.mode === "note" ? "特訓" : "練習";
  let body = "";
  if (type === "id2ja") body = `<div class="q-title">意味はどれ？</div><div class="q-main id">${esc(q.w.w)}</div>
      <div style="text-align:center;margin:-8px 0 12px"><button class="speak sm" data-say="${esc(q.w.w)}">${ic("speaker")}</button></div>
      <div class="choices eight">${q.opts.map(o => `<button class="choice" data-v="${esc(o.w)}">${esc(o.ja)}</button>`).join("")}</div>`;
  if (type === "ja2id") body = `<div class="q-title">インドネシア語でいうと？</div><div class="q-main">${esc(q.w.ja)}</div>
      <div class="choices eight">${q.opts.map(o => `<button class="choice id" data-v="${esc(o.w)}">${esc(o.w)}</button>`).join("")}</div>`;
  if (type === "listen") body = `<div class="q-title">聞こえた言葉はどれ？</div>
      <div style="text-align:center;margin:12px 0"><button class="speak" id="play" style="width:76px;height:76px;font-size:30px">${ic("speaker")}</button>
      <div class="hint">もう一度聞くならタップ</div></div>
      <div class="choices eight">${q.opts.map(o => `<button class="choice id" data-v="${esc(o.w)}">${esc(o.w)}</button>`).join("")}</div>`;
  if (type === "gq") body = `<div class="q-title">文法の問題</div><div class="q-main" style="font-size:22px">${esc(q.gq.q)}</div>
      <div class="choices eight">${q.opts.map(o => `<button class="choice ${/[ぁ-んァ-ン]/.test(o) ? "" : "id"}" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  if (type === "spell") body = `<div class="q-title">インドネシア語で書いてみよう（書き取り）</div><div class="q-main">${esc(q.w.ja)}</div>
      <input class="spell" id="spell" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ここに入力">
      <button class="btn" id="check" style="margin-top:12px">こたえる</button>
      <p class="hint">大文字・小文字と「.」「?」は気にしなくていいよ</p>`;
  if (q.type === "order") {
    const toks = shuffle([...q.s.tokens.map((t, i) => ({ t, i })), ...q.extra.map((t, j) => ({ t, i: 100 + j }))]);
    body = `<div class="q-title">ならべかえて文にしよう（使わない語もまざってるよ）</div><div class="q-main" style="font-size:22px">${esc(q.s.ja)}</div>
      <div class="tokens" id="ans"></div><div class="tokens" id="pool" style="border-style:solid">${toks.map(o => `<button class="tok" data-i="${o.i}" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join("")}</div>
      <div class="row"><button class="btn ghost" id="reset">やりなおす</button><button class="btn" id="check" disabled>こたえる</button></div>`;
  }
  body += q.memo || "";   // 外伝: 問題に出る言葉の意味（js/gaiden.js）
  app.innerHTML = topbar() + mateBar(`<span>${label} ${L.qI + 1} / ${L.qs.length}　<b>○${L.correct}</b></span>`, mateQuizLine(type === q.type ? q : { type })) + body;
  bindX(); mateOn(q.type === "spell");
  app.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say)));
  if (type === "listen") { $("#play").addEventListener("click", () => speak(q.w.w)); setTimeout(() => { if ($("#play")) autoSpeak(q.w.w); }, 300); }
  app.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
    if (app.querySelector(".choice.ok,.choice.ng")) return;
    const right = q.type === "gq" ? q.gq.a : q.w.w;
    const ok = b.dataset.v === right;
    b.classList.add(ok ? "ok" : "ng");
    if (!ok) app.querySelector(`.choice[data-v="${CSS.escape(right)}"]`).classList.add("ok");
    if (q.type === "gq") answer(ok, q, `正解：${q.gq.a}`, /[ぁ-んァ-ン]/.test(q.gq.a) ? "" : q.gq.a);
    else answer(ok, q, `${q.w.w}（${q.w.yomi}）＝ ${q.w.ja}`, q.w.w);
  }));
  if (q.type === "spell") {
    const inp = $("#spell");
    const go2 = () => {
      if (!inp.value.trim() || $("#check").disabled) return;
      $("#check").disabled = true; inp.disabled = true;
      const ok = normLoose(inp.value) === normLoose(q.w.w);
      inp.classList.add(ok ? "ok" : "ng");
      answer(ok, q, `${q.w.w}（${q.w.yomi}）＝ ${q.w.ja}${ok ? "" : `　あなたの答え：${inp.value}`}`, q.w.w);
    };
    $("#check").addEventListener("click", go2);
    inp.addEventListener("keydown", e => { if (e.key === "Enter") go2(); });
  }
  if (q.type === "order") {
    const picked = [];
    const upd = () => { $("#ans").innerHTML = picked.map(p => `<span class="tok">${esc(p.t)}</span>`).join(""); $("#check").disabled = picked.length === 0; };
    $("#pool").querySelectorAll(".tok").forEach(t => t.addEventListener("click", () => { picked.push({ i: +t.dataset.i, t: t.dataset.t }); t.classList.add("used"); upd(); }));
    $("#reset").addEventListener("click", () => { picked.length = 0; $("#pool").querySelectorAll(".tok").forEach(t => t.classList.remove("used")); upd(); });
    $("#check").addEventListener("click", () => {
      $("#check").disabled = true; $("#reset").disabled = true;
      const ok = picked.map(p => p.t).join(" ") === q.s.tokens.join(" ");
      answer(ok, q, q.s.tokens.join(" ") + "　＝ " + q.s.ja, q.s.tokens.join(" "));
    });
  }
}
function answer(ok, q, ansText, sayText){
  S.stats.answered++;
  if (typeof recAnswer === "function") recAnswer(ok);
  if (typeof magAnswer === "function") magAnswer(q, ok);   // 月刊誌の記録（苦手をへらす前に）
  const w = q.w;
  if (ok) {
    L.correct++; S.stats.correct++;
    if (w && typeof collectCorrect === "function") collectCorrect(w.w);
    if (w && S.weak[w.w]) { S.weak[w.w]--; S.stats.conquer = (S.stats.conquer || 0) + 1; if (S.weak[w.w] <= 0) { delete S.weak[w.w]; L.bonusDrops = (L.bonusDrops || 0) + 5; } }
    /* 章末テスト・特訓で正解した単語も「覚えた単語」に入れる（レッスンは結果のときにまとめて入れる） */
    if (w && L.mode !== "lesson" && !S.learned[w.w]) { S.learned[w.w] = today(); shineAdd(w.lesson, 1); }
    if (q.g && S.weakG[q.g]) { S.stats.conquer = (S.stats.conquer || 0) + 1; S.weakG[q.g]--; if (S.weakG[q.g] <= 0) { delete S.weakG[q.g]; L.bonusDrops = (L.bonusDrops || 0) + 5; } }
  } else {
    if (q.src) (L.wrong = L.wrong || []).push(q.src);   // 外伝: まちがい直し用
    if (w) { L.miss.push(w.w); S.weak[w.w] = (S.weak[w.w] || 0) + 1; }
    if (q.g) { L.missG.push(q.g); S.weakG[q.g] = (S.weakG[q.g] || 0) + 1; }
    if (L.missL && q.lesson) L.missL[q.lesson] = (L.missL[q.lesson] || 0) + 1;
  }
  save();
  if (sayText) autoSpeak(sayText);
  mateAnswer(ok, !!sayText && !Quiet.on);
  const fb = $("#feedback");
  fb.className = "feedback show " + (ok ? "ok" : "ng");
  $("#fb-msg").textContent = Talk.say(ok ? "correct" : "wrong", ok ? "Bagus!（いいね）" : "おしい……");
  $("#fb-ans").textContent = ansText + (q.why ? "\n" + q.why : "");
  let mk = $("#fb-mark");
  if (!mk) { mk = document.createElement("div"); mk.id = "fb-mark"; mk.style.margin = "0 0 10px"; $("#fb-next").before(mk); }
  mk.innerHTML = (sayText ? `<button class="speak sm fb-say" id="fb-say" aria-label="${Quiet.on ? "きく" : "もう一度きく"}">${ic("speaker")}${Quiet.on ? "きく" : "もう一度きく"}</button> ` : "") + (w ? markBtn("w", w.w) : "") + (q.g ? " " + markBtn("g", q.g) + `<span class="hint"> 文法「${esc((GRAMMAR(q.g) || {}).title || "")}」</span>` : "");
  bindMarks(mk);
  const rs = $("#fb-say"); if (rs) rs.onclick = () => speak(sayText);
  $("#fb-next").onclick = () => { hideFeedback(); L.qI++; renderLesson(); };
}
/* レッスンの途中で音なしを切りかえたら、まだ答えていない聞き取り問題を出し直す */
function quietLesson(){
  if (L && L.step === "quiz" && $("#x") && (L.qs[L.qI] || {}).type === "listen" && !$("#feedback").classList.contains("show")) renderLesson();
}
function hideFeedback(){ $("#feedback").className = "feedback"; }

/* ========== 結果 ========== */
function renderResult(){
  if (L.mode === "gaiden") return gaidenResult();   // js/gaiden.js
  const total = L.qs.length, c = L.correct, rate = total ? c / total : 1, pct = Math.round(rate * 100);
  const pass = rate >= PASS_RATE;
  const lvBefore = levelOf(S.exp);
  let drops, exp, head, line, buttons, mood, newWords = 0;
  const missW = [...new Set(L.miss)], missG = [...new Set(L.missG)];
  if (L.mode === "lesson") {
    const prev = S.done[L.id];
    /* しずく: クリア 30＋正解×3、全問正解 +20、はじめてのクリア +20。クリアできなくても 10＋正解数 */
    drops = pass ? 30 + c * 3 + (rate === 1 ? 20 : 0) + (prev && prev.pass !== false ? 0 : 20) : 10 + c;
    exp = pass ? 20 + c * 3 : 5 + c;
    const starsN = rate === 1 ? 3 : rate >= .9 ? 2 : 1;
    if (pass) {
      if (prev && (prev.pass === false || S.redo[L.id])) S.failed[L.id] = S.failed[L.id] || today();
      S.done[L.id] = { pass: true, best: Math.max(starsN, prev && prev.pass !== false ? prev.best : 0), rate: Math.max(pct, prev ? prev.rate || 0 : 0), times: (prev ? prev.times : 0) + 1, at: today() };
      delete S.redo[L.id];
      for (const w of L.lesson.words) if (!L.miss.includes(w.w)) { if (!S.learned[w.w]) { newWords++; S.learned[w.w] = today(); } }   // 日付は、はじめて覚えた日のまま
      if (newWords) shineAdd(L.id, newWords);
      S.stats.lessons++;
      head = "クリア！ 本を1冊、読みおえた";
      line = Talk.say(rate === 1 ? "result.perfect" : "result.pass");
      buttons = `<button class="btn" id="done">本棚にもどる</button>`;
    } else {
      if (!prev || prev.pass === false) S.done[L.id] = { pass: false, best: 0, rate: Math.max(pct, prev ? prev.rate || 0 : 0), times: (prev ? prev.times : 0) + 1, at: today() };
      S.failed[L.id] = S.failed[L.id] || false;
      head = "クリアならず……";
      const need = Math.ceil(total * PASS_RATE - 1e-9) - c;
      line = `${Talk.say("result.fail")} クリアまで、あと ${need} 問。単語カードと文法メモから、もう一度読み直そう。次の本は、これをクリアしたらひらくよ。`;
      buttons = `<button class="btn" id="retry">もう一度レッスンを読む</button><button class="btn ghost" id="done" style="margin-top:10px">今日はここまで</button>`;
    }
    mood = pass ? "happy" : "wow";
  } else if (L.mode === "test") {
    const ch = L.ch, prev = S.tests[ch.id] || { tries: 0, best: 0 };
    S.tests[ch.id] = { passed: prev.passed || pass, best: Math.max(prev.best || 0, pct), tries: (prev.tries || 0) + 1, at: today() };
    drops = pass ? 150 + c * 3 + (rate === 1 ? 100 : 0) : 20 + c;
    exp = pass ? 80 : 10 + c;
    const ranked = Object.entries(L.missL).sort((a, b) => b[1] - a[1]);
    // 2問以上まちがえた本を読み直しに。なければ一番まちがえた本だけ
    const redoIds = (ranked.filter(x => x[1] >= 2).length ? ranked.filter(x => x[1] >= 2) : ranked.slice(0, 1)).map(x => x[0]);
    if (!pass && !prev.passed) for (const id of redoIds) S.redo[id] = true;
    head = pass ? `合格！ 第${ch.id}章 読了` : "不合格……";
    line = pass ? Talk.say(prev.passed ? "test.again" : "test.pass") + (DATA.chapters[DATA.chapters.indexOf(ch) + 1] && DATA.chapters[DATA.chapters.indexOf(ch) + 1].ready ? " 次の棚がひらいたよ。" : " 次の棚は、いま書いているところ。")
      : prev.passed ? Talk.say("test.again")
      : `${Talk.say("test.fail")} まちがえた問題が多かった本を「読み直し」にしたよ：${redoIds.map(id => LESSONS[id].title).join("、")}。クリアし直したら、もう一度テストに挑戦できる。`;
    buttons = `<button class="btn" id="done">本棚にもどる</button>`;
    mood = pass ? "happy" : "wow";
  } else if (L.mission) {
    /* 5分ミッション: 3問だけ。やれば今日の月が灯る（1日1回目だけしずく多め） */
    const first = !missionDone();
    drops = (first ? 20 : 5) + c * 3; exp = 5 + c;
    recDay().m = 1;
    if (first) S.stats.missions = (S.stats.missions || 0) + 1;
    head = first ? "ミッション達成" : "ミッションもう一回、おわり";
    line = first ? "今日の月、ちゃんと灯ったよ。……つかれてるのに、来てくれてありがと。" : Talk.say(rate === 1 ? "note.perfect" : "note.ok");
    buttons = `<button class="btn" id="cal">カレンダーを見る</button><button class="btn ghost" id="done" style="margin-top:10px">ホームにもどる</button>`;
    mood = "happy";
  } else if (L.only) {
    drops = 10 + c * 2 + (rate === 1 ? 10 : 0); exp = 5 + c;
    head = "単語の練習おわり";
    line = Talk.say(rate === 1 ? "note.perfect" : "note.ok") + " 本をクリアするには、本棚からレッスンを読んでね。";
    buttons = `<button class="btn" id="again">もう一度、単語だけ</button><button class="btn ghost" id="done" style="margin-top:10px">${L.fromBook ? "単語帳" : "本棚"}にもどる</button>`;
    mood = rate >= .7 ? "happy" : "sleepy";
  } else {
    drops = 10 + c * 2 + (rate === 1 ? 10 : 0); exp = 5 + c;
    const isBook = L.lesson.title === "単語帳テスト";
    S.stats[isBook ? "bookTests" : "drills"] = (S.stats[isBook ? "bookTests" : "drills"] || 0) + 1;
    head = isBook ? "単語帳テストおわり" : "特訓おわり";
    line = Talk.say(rate === 1 ? "note.perfect" : "note.ok");
    buttons = `<button class="btn" id="note">ノートを見る</button><button class="btn ghost" id="done" style="margin-top:10px">ホームにもどる</button>`;
    mood = rate >= .7 ? "happy" : "sleepy";
  }
  drops += L.bonusDrops || 0;
  S.drops += drops; S.exp += exp;
  if (typeof recScore === "function") recScore(L.mission ? "mission" : L.mode, L.lesson.title, pct);
  if (typeof magResult === "function") magResult(L, pct);
  if (L.mode !== "note" && rate === 1) S.stats.perfect++;
  if (new Date().getHours() >= 21) S._owl = true;
  const bond = bondStudy();   // 連れているペットのなつき度（js/bond.js）
  save();
  const lvUp = levelOf(S.exp) > lvBefore;
  const got = checkBadges();
  app.innerHTML = `
    <div style="text-align:center;margin-top:20px">
      <div class="sub">${esc(L.lesson.title)}</div>
      <div class="h2 ${L.mode !== "note" && !pass ? "fail" : ""}" style="font-size:22px">${esc(head)}</div>
      <div class="big-rate">${pct}<span>%</span></div>
      ${L.mode !== "note" ? `<div class="pass-line"><div class="bar"><i style="width:${pct}%"></i></div><span style="left:${PASS_RATE * 100}%"></span></div><div class="hint">クリアライン ${PASS_RATE * 100}%</div>` : ""}
      <div class="r-duo"><div id="r-bulan"></div><div class="r-pet" id="r-pet"></div></div>
      ${bondRow(bond)}
      <div class="card"><div class="stats">
        <div class="stat"><b>${c}/${total}</b><span>正解</span></div>
        <div class="stat"><b>+${drops}</b><span>月のしずく</span></div>
        <div class="stat"><b>+${exp}</b><span>経験値</span></div></div>
        ${lvUp ? `<p style="color:var(--moon);font-weight:700;margin:12px 0 0">Bulan のレベルが ${levelOf(S.exp)} に上がった！</p><p class="sub" style="margin:4px 0 0">${esc(Talk.say("level"))}</p>` : ""}
        ${missW.length || missG.length ? `<p class="sub" style="margin:10px 0 0;text-align:left">まちがえたところ（苦手ノートに自動で入るよ）：${[...missW, ...missG.map(g => "文法「" + (GRAMMAR(g) || {}).title + "」")].map(esc).join("、")}</p>` : ""}
      </div>
      ${skyResult()}
      ${shineShelf()}
      <div class="bubble" style="margin:0 0 16px;text-align:left">${esc(line)}</div>
      ${buttons}
    </div>`;
  mountBulan($("#r-bulan"), mood); lessonPet($("#r-pet"), mood === "happy" ? "happy" : ""); bondShow(bond);
  const id = L.id;
  const only = L.only, fromBook = L.fromBook;
  const back = fromBook ? "notebook" : L.mode === "lesson" && pass || L.mode === "test" || only ? "lessons" : "home";
  $("#again") && $("#again").addEventListener("click", () => { hideFeedback(); startWords(only, fromBook); });
  bindSkyResult();
  $("#done").addEventListener("click", () => exitLesson(back));
  $("#retry") && $("#retry").addEventListener("click", () => { hideFeedback(); startLesson(id, true); });
  $("#note") && $("#note").addEventListener("click", () => { exitLesson(); go("notebook"); });
  $("#cal") && $("#cal").addEventListener("click", () => { exitLesson(); REC_TAB = "cal"; go("record"); });
  if (typeof collectAfterResult === "function") { collectAfterResult(L, rate, pass); showBadges(got, () => collectShowNew()); } else showBadges(got);
}

/* ========== 苦手ノート ========== */
function notebookWords(){
  ensureLearnState();
  return ALL_WORDS().filter(w => markOn(S.marks.w[w.w]) || S.weak[w.w]);
}
function notebookGrammar(){
  ensureLearnState();
  return ALL_GRAMMAR().filter(g => markOn(S.marks.g[g.id]) || S.weakG[g.id]);
}
/* ---------- 単語帳（覚えた単語） ---------- */
function learnedWords(){ ensureLearnState(); return ALL_WORDS().filter(w => S.learned[w.w]); }
let noteTab = "book", bookCh = 0, bookGen = "", bookHide = false, bookUnit = null;   // bookCh・bookGen は図鑑の種類テスト用
function bookFiltered(){
  return learnedWords().filter(w => (!bookCh || chapterOf(w.lesson).id === bookCh) && (!bookGen || w.gen === bookGen));
}
/* 単語帳: 単元（本1冊）の一覧 → その単元の単語と「この単語を勉強する」。ボタンは増やさない */
function renderBook(){
  return bookUnit && lessonOpen(bookUnit) ? renderBookUnit(bookUnit) : renderBookList();
}
const learnedIn = id => LESSONS[id].words.filter(w => S.learned[w.w]).length;
function renderBookList(){
  const n = learnedWords().length, t = nextTask();
  const chs = DATA.chapters.filter(c => chapterOpen(c));
  const now = t && t.type === "lesson" ? chapterOf(t.id) : chs[chs.length - 1];
  return `<div class="card"><b>勉強したい単元をえらんでね</b>
    ${chs.map(c => `<details class="bk-ch" ${c === now ? "open" : ""}><summary>第${c.id}章 ${esc(c.title)}</summary>
      ${c.lessons.filter(lessonOpen).map(id => `<button class="bk-unit" data-unit="${id}">
        <span class="grow">${esc(LESSONS[id].title)}</span>
        <span class="sub">覚えた ${learnedIn(id)}/${LESSONS[id].words.length}</span><b>›</b></button>`).join("")}</details>`).join("")}
    <p class="sub" style="margin:10px 0 0;font-size:13px">本をクリアすると、次の単元がふえるよ。</p></div>
    ${n >= 4 ? `<button class="btn ghost" id="bk-quiz">覚えた${n}語から10問テスト</button>` : ""}`;
}
function renderBookUnit(id){
  const l = LESSONS[id];
  return `<div class="card">
    <button class="bk-back" id="bk-list">‹ 単元の一覧</button>
    <div class="h2">${esc(l.title)}<small>覚えた ${learnedIn(id)}/${l.words.length}</small></div>
    <button class="btn" id="bk-study">この単語を勉強する</button>
    <div class="bk-head"><span class="sub">単語をタップすると音が出るよ</span>
      <button class="bk-hide" id="bk-hide">${bookHide ? "意味を見せる" : "意味をかくす"}</button></div>
    ${l.words.map(w => `<div class="nrow bk-row" data-word="${esc(w.w)}">
      <div class="grow" role="button" tabindex="0"><b class="nw">${esc(w.w)}</b> <span class="sub">${esc(w.yomi)}</span>
        <div class="bk-m ${bookHide ? "hid" : ""}">${esc(w.ja)}</div></div>
      ${markBtn("w", w.w)}</div>`).join("")}
    <p class="sub" style="margin:10px 0 0;font-size:13px">${ic("star-o")}は苦手の印。押すと「苦手単語」に入るよ。</p></div>`;
}
function bindBook(){
  app.querySelectorAll("[data-unit]").forEach(b => b.addEventListener("click", () => { bookUnit = b.dataset.unit; renderNotebook(); scrollTo(0, 0); }));
  app.querySelectorAll("[data-word]").forEach(r => {
    const tap = e => {
      if (e.target.closest(".mark")) return;
      const m = r.querySelector(".bk-m");
      if (m.classList.contains("hid")) m.classList.toggle("show");
      speak(r.dataset.word);
    };
    r.addEventListener("click", tap);
    r.addEventListener("keydown", e => { if (e.key === "Enter" && !e.target.closest(".mark")) tap(e); });
  });
  $("#bk-list") && $("#bk-list").addEventListener("click", () => { bookUnit = null; renderNotebook(); scrollTo(0, 0); });
  $("#bk-study") && $("#bk-study").addEventListener("click", () => startWords(bookUnit, true));
  $("#bk-hide") && $("#bk-hide").addEventListener("click", () => { bookHide = !bookHide; renderNotebook(); });
  $("#bk-quiz") && $("#bk-quiz").addEventListener("click", () => { bookCh = 0; bookGen = ""; startBookQuiz(); });
}
function renderNotebook(){
  ensureLearnState();
  const ws = notebookWords(), gs = notebookGrammar();
  const wHtml = ws.length ? ws.map(w => `<div class="nrow">
      <button class="speak sm" data-say="${esc(w.w)}">${ic("speaker")}</button>
      <div class="grow"><b class="nw">${esc(w.w)}</b> <span class="sub">${esc(w.yomi)}</span><br>${esc(w.ja)}
        <div class="sub" style="font-size:13px">${esc(w.ex)} ／ ${esc(w.exJa)}</div>
        ${S.weak[w.w] ? `<span class="tag redo">まちがい ${S.weak[w.w]}回</span>` : ""}</div>
      ${markBtn("w", w.w)}</div>`).join("")
    : `<p class="sub">まだないよ。単語カードの「${ic("star-o")}苦手」や、まちがえた単語がここに入る。</p>`;
  const gHtml = gs.length ? gs.map(g => `${S.weakG[g.id] ? `<span class="tag redo">まちがい ${S.weakG[g.id]}回</span>` : ""}${grammarCard(g)}`).join("")
    : `<p class="sub">まだないよ。文法メモの「${ic("star-o")}苦手」や、まちがえた文法がここに入る。</p>`;
  app.innerHTML = logo() + `<div class="h2" style="margin:4px 4px 0">ノート<small>Buku Catatan</small></div>
    <div class="tabs ntabs"><button data-tab="book" class="${noteTab === "book" ? "on" : ""}">単語帳 ${Object.keys(S.learned).length}</button><button data-tab="w" class="${noteTab === "w" ? "on" : ""}">苦手単語 ${ws.length}</button><button data-tab="g" class="${noteTab === "g" ? "on" : ""}">苦手文法 ${gs.length}</button></div>
    ${noteTab === "book" ? renderBook() : `<div class="card">
      <p class="sub" style="margin-top:0">${ic("star-o")}で自分で入れた言葉と、まちがえた言葉が入る。特訓で正解すると「まちがい」の回数が減って、0回になると自動で消えるよ（${ic("star-o")}の印は自分で外す）。</p>
      <button class="btn" id="drill" ${ws.length + gs.length ? "" : "disabled"}>苦手だけで特訓する</button></div>
    <div class="card">${noteTab === "w" ? wHtml : gHtml}</div>`}`;
  bindMarks();
  app.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say)));
  app.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => { noteTab = b.dataset.tab; renderNotebook(); }));
  bindBook();
  $("#drill") && $("#drill").addEventListener("click", startNotebookQuiz);
}

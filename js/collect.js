/* =========================================================
   コレクション：単語カード図鑑 と しおり集め
   - 単語カード: 覚えた単語（S.learned）が1枚ずつカードになる。ジャンル（words[].gen）ごとに集める
     段は 銅・銀・金・月光（js/level.js）。絵と見た目は js/zukan.js・css/zukan.css
     月光になった日は S.gold[単語] = 日付（全問正解のレッスンは正解1回分おまけ）
     正解の回数は S.wc[単語]
   - しおり: S.bm[しおりID] = 日付
     ふつう … レッスンをクリアしたときにときどき（全問正解だと出やすい）。かぶったら しずく +10
     章 … 章末テストに合格／月 … その月にはじめてクリア（季節限定）／行事 … その日にクリア（行事限定）
     連続 … 7・30・100日
   実績は collectBadges()（index.html で BADGES に足す）
   ========================================================= */
"use strict";
const GOLD_AT = WORD_LEVELS[4].at;   // この回数正解すると月光カード
const BM_DUP_DROPS = 10;    // かぶったしおりのしずく

/* ---------- しおりの図鑑 ---------- */
// kind: common/chapter/month/event/streak
const BOOKMARKS = [
  // ふつう（レッスンでときどき）
  { id: "bm-crescent", name: "三日月", kind: "common" },
  { id: "bm-full",     name: "満月",   kind: "common" },
  { id: "bm-newmoon",  name: "新月",   kind: "common" },
  { id: "bm-stars",    name: "星くず", kind: "common" },
  { id: "bm-feather",  name: "羽ペン", kind: "common" },
  { id: "bm-book",     name: "古い本", kind: "common" },
  { id: "bm-candle",   name: "ろうそく", kind: "common" },
  { id: "bm-key",      name: "図書室のかぎ", kind: "common" },
  { id: "bm-cat",      name: "黒猫",   kind: "common" },
  { id: "bm-rain",     name: "雨だれ", kind: "common" },
  { id: "bm-wave",     name: "夜の波", kind: "common" },
  { id: "bm-violet",   name: "すみれ", kind: "common" },
  { id: "bm-clover",   name: "よつば", kind: "common" },
  { id: "bm-ribbon",   name: "すみれリボン", kind: "common" },
  { id: "bm-lamp",     name: "月夜のランプ", kind: "common" },
  { id: "bm-owl",      name: "夜のふくろう", kind: "common" },
  // 章（章末テストに合格）
  ...[1, 2, 3, 4, 5, 6].map(n => ({ id: "bm-ch" + n, name: `第${n}章の栞`,
    kind: "chapter", ch: n, how: `第${n}章の章末テストに合格` })),
  // 月（その月にはじめてレッスンをクリア）
  { id: "bm-m1",  name: "椿",       kind: "month", mon: 1 },
  { id: "bm-m2",  name: "梅",       kind: "month", mon: 2 },
  { id: "bm-m3",  name: "菜の花",   kind: "month", mon: 3 },
  { id: "bm-m4",  name: "桜",       kind: "month", mon: 4 },
  { id: "bm-m5",  name: "若葉",     kind: "month", mon: 5 },
  { id: "bm-m6",  name: "あじさい", kind: "month", mon: 6 },
  { id: "bm-m7",  name: "天の川",   kind: "month", mon: 7 },
  { id: "bm-m8",  name: "ひまわり", kind: "month", mon: 8 },
  { id: "bm-m9",  name: "お月見",   kind: "month", mon: 9 },
  { id: "bm-m10", name: "紅葉",     kind: "month", mon: 10 },
  { id: "bm-m11", name: "いちょう", kind: "month", mon: 11 },
  { id: "bm-m12", name: "雪の結晶", kind: "month", mon: 12 },
  // 行事（その日にレッスンをクリア）
  { id: "bm-e0101", name: "初日の出",         kind: "event", day: "01-01" },
  { id: "bm-e0214", name: "バレンタイン",     kind: "event", day: "02-14" },
  { id: "bm-e0423", name: "世界本の日",       kind: "event", day: "04-23" },
  { id: "bm-e0707", name: "七夕",             kind: "event", day: "07-07" },
  { id: "bm-e0817", name: "Merah Putih",      kind: "event", day: "08-17", note: "インドネシア独立記念日（赤と白の旗）" },
  { id: "bm-e1002", name: "バティック",       kind: "event", day: "10-02", note: "インドネシアのバティックの日" },
  { id: "bm-e1031", name: "ハロウィン",       kind: "event", day: "10-31" },
  { id: "bm-e1225", name: "クリスマス",       kind: "event", day: "12-25" },
  // 連続日数
  { id: "bm-s7",   name: "銀の栞",     kind: "streak", n: 7 },
  { id: "bm-s30",  name: "金の三日月", kind: "streak", n: 30 },
  { id: "bm-s100", name: "月光の栞",   kind: "streak", n: 100 }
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

/* ---------- しおりの絵 ----------
   img/bookmark/<しおりID>.webp（開いたとき用）と t/<しおりID>.webp（一覧用の小さい絵）。
   tools/room-art/bookmarks.py の Blender の台本で作った。しおりを足すときは絵も作る。作り直したら BM_VER を上げる */
const BM_VER = "1";
const bmPic = (b, big) => `<img class="bm-pic" src="img/bookmark/${big ? "" : "t/"}${b.id}.webp?v=${BM_VER}" width="60" height="200" alt="" decoding="async"${big ? "" : ` loading="lazy"`}>`;

/* ---------- 保存データ ---------- */
function ensureCollect(){
  S.wc = S.wc || {}; S.gold = S.gold || {}; S.bm = S.bm || {};
}
const NEW = { up: [], fin: [], bm: [], dupDrops: 0 };
function collectCorrect(word){
  ensureCollect();
  if (!ZK_SEEN) zkSnap();
  S.wc[word] = (S.wc[word] || 0) + 1;
}
// レッスンの最初の正解の前の段。結果のときにくらべて、上がったカードだけ見せる
let ZK_SEEN = null;
function zkSnap(){ ensureCollect(); ZK_SEEN = {}; for (const w of ALL_WORDS()) ZK_SEEN[w.w] = wordLevel(S, w.w); }
function zkLevelUps(L){
  if (!ZK_SEEN) return;
  const all = ALL_WORDS(), played = new Set([...(L.qs || []).map(q => q.w && q.w.w), ...(L.mode === "lesson" ? L.lesson.words.map(w => w.w) : [])]);
  for (const w of all) {
    const lv = wordLevel(S, w.w);
    if (lv === 4 && !S.gold[w.w]) S.gold[w.w] = today();
    if (played.has(w.w) && lv > ZK_SEEN[w.w]) NEW.up.push({ w: w.w, lv });
  }
  for (const { g, words } of zkGenres()) {
    if (!words.some(w => NEW.up.some(u => u.w === w.w))) continue;
    const min = f => Math.min(...words.map(f)), now = min(w => wordLevel(S, w.w));
    if (now > min(w => ZK_SEEN[w.w])) NEW.fin.push(`「${g.name}」${WORD_LEVELS[now].name}コンプリート`);
  }
  NEW.up.sort((a, b) => b.lv - a.lv);
  ZK_SEEN = null;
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
  zkLevelUps(L);
  save();
}
// 新しく集めたものを見せる（実績の表示のあと）
function collectShowNew(then){
  const bms = NEW.bm.splice(0), up = NEW.up.splice(0), fin = NEW.fin.splice(0), dup = NEW.dupDrops; NEW.dupDrops = 0;
  const got = checkBadges();
  const next = () => showBadges(got, then);
  if (!bms.length && !up.length && !dup) return next();
  const words = ALL_WORDS();
  if (fin.length) stardust();
  openModal(`<div class="sub">コレクション</div>
    ${bms.length ? `<div class="h2" style="margin:6px 0 4px">しおりを見つけた</div><div class="bm-row">${bms.map(id => { const b = bmOf(id); return `<div class="bm ${b.kind}">${bmPic(b, true)}<div class="n">${esc(b.name)}</div>${b.kind !== "common" ? `<div class="tag">${BM_KIND[b.kind]}</div>` : ""}</div>`; }).join("")}</div>` : ""}
    ${up.length ? `<div class="h2" style="margin:10px 0 4px">カードが光った</div><div class="zk-row ${["", "one", "two"][up.length] || ""}">${up.slice(0, 6).map(u => zkCard(S, words.find(w => w.w === u.w), { color: GENRE_COLOR[words.find(w => w.w === u.w).gen] })).join("")}</div>${up.length > 6 ? `<div class="sub" style="margin-top:6px">ほか ${up.length - 6} 枚</div>` : ""}` : ""}
    ${fin.slice(0, 3).map(t => `<div class="zk-fin">${esc(t)}</div>`).join("")}
    ${dup ? `<div class="sub" style="margin-top:8px">持っているしおりは、しずく +${dup} に変えたよ</div>` : ""}
    <div class="sub" style="margin-top:8px;color:var(--text)">${esc(Talk.say(bms.length ? "collect.bm" : up.some(u => u.lv === 4) ? "collect.gold" : "collect.up"))}</div>
    <button class="btn" style="margin-top:14px" data-close>しまっておく</button>`, next);
}

/* ---------- 単語カード ---------- */
const GENRE_COLOR = { greet: "#a68bd6", people: "#e0a3b8", num: "#8fb3c9", time: "#9fb6ff", food: "#e8b07a", color: "#e88aa8", animal: "#b8a07a",
  body: "#e89a9a", nature: "#7fc4c8", place: "#a0a8c8", things: "#c8b88a", school: "#8fd3b0", road: "#90b8e0", verb: "#b79be6",
  adj: "#f2a9c4", question: "#f0cf7a", grammar: "#a9a9c9", hobby: "#8fd3a0", casual: "#f0a985" };
const genreOf = id => (DATA.genres || []).find(g => g.id === id) || { id, name: "そのほか", ic: "📖" };
let ZK_G = null, CARD_VIEW = "";
// 種類ごとの単語（教材は変わらないので1回だけ作る）
function zkGenres(){
  if (!ZK_G) { const all = ALL_WORDS(); ZK_G = (DATA.genres || []).map(g => ({ g, words: all.filter(w => w.gen === g.id), color: GENRE_COLOR[g.id] || "#a68bd6" })).filter(x => x.words.length); }
  return ZK_G;
}
function collectCardsHtml(){
  ensureCollect();
  const cur = zkGenres().find(x => x.g.id === CARD_VIEW);
  if (cur) {
    const got = cur.words.filter(w => S.learned[w.w]).length;
    return `<div class="card"><button class="btn ghost" data-zback style="margin-bottom:12px">‹ 種類をえらぶ</button>${zkGenre(S, cur.g, cur.words, { color: cur.color,
      tools: `<div class="zk-tools"><button class="btn" data-zquiz ${got >= 4 ? "" : "disabled"}>${got >= 4 ? "この種類で10問テスト" : "4枚集めるとテストができるよ"}</button></div>` })}</div>`;
  }
  const c = levelCounts(S, ALL_WORDS());
  return `<div class="card"><div class="zk-head"><b>単語カード図鑑</b><span>${c[1]} / ${c[0]} 枚</span></div>
    <div class="zk-seals">${WORD_LEVELS.slice(1).map(L => `<div class="zk-seal zk-${L.id}${c[L.n] === c[0] ? " done" : ""}"><span class="ring" style="--p:${c[L.n] / c[0] * 100}"><em>${c[L.n]}</em></span>${L.name}</div>`).join("")}</div>
    <div class="sub" style="font-size:13px">覚えた単語がカードになるよ。正解${WORD_LEVELS[2].at}回で銀、${WORD_LEVELS[3].at}回で金、${WORD_LEVELS[4].at}回で月光。光ったカードは、もとにもどらない。</div></div>
    ${zkIndex(S, zkGenres(), "")}`;
}
function bindCollectCards(rerender){
  const on = (sel, f) => app.querySelectorAll(sel).forEach(b => b.addEventListener("click", () => f(b)));
  on("[data-zg]", b => { CARD_VIEW = b.dataset.zg; rerender(); scrollTo(0, 0); });
  on("[data-zback]", () => { CARD_VIEW = ""; rerender(); scrollTo(0, 0); });
  on("[data-zquiz]", () => { bookCh = 0; bookGen = CARD_VIEW; startBookQuiz(); });
  on("[data-zk]", b => zkOpen(b.dataset.zk));
}
function zkOpen(word){
  const x = zkGenres().find(x => x.words.some(w => w.w === word)); if (!x) return;
  const i = x.words.findIndex(w => w.w === word), n = x.words.length, step = d => x.words[(i + d + n) % n].w;
  openModal(`${zkDetail(S, x.words[i], { color: x.color, no: i + 1 })}
    <div class="zk-tools" style="margin:14px 0 0"><button class="btn ghost" data-zstep="-1" aria-label="前のカード">‹</button><button class="btn" data-close style="flex:2">とじる</button><button class="btn ghost" data-zstep="1" aria-label="次のカード">›</button></div>`);
  const box = $("#modal-box"); box.scrollTop = 0;
  box.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say, !!b.dataset.slow)));
  box.querySelectorAll("[data-zstep]").forEach(b => b.addEventListener("click", () => zkOpen(step(+b.dataset.zstep))));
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
          ? `<button class="bm ${b.kind}" data-bm="${b.id}">${bmPic(b)}<div class="n">${esc(b.name)}</div></button>`
          : `<div class="bm none"><div class="ghost"></div><div class="n">${k === "common" ? "？？？" : esc(b.name)}</div></div>`).join("")}</div></div>`;
    }).join("")}`;
}
function bindCollectBm(){
  app.querySelectorAll("[data-bm]").forEach(el => el.addEventListener("click", () => {
    const b = bmOf(el.dataset.bm);
    openModal(`<div class="bm-view">${bmPic(b, true)}</div><div class="h2" style="margin:8px 0 0">${esc(b.name)}</div>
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
  // 種類のうち、全部のカードが lv 以上のものの数
  const fin = (s, lv) => zkGenres().filter(x => x.words.every(w => wordLevel(s, w.w) >= lv)).length, G = (DATA.genres || []).length;
  add("zk1", "🌟", "はじめてのコンプリート", "図鑑の1種類のカードを全部集める", "bronze", s => [fin(s, 1), 1]);
  add("zk5", "✨", "図鑑の案内人", "図鑑の5種類のカードを全部集める", "silver", s => [fin(s, 1), 5]);
  add("zkAll", "👑", "図鑑の司書", `図鑑の${G}種類のカードを全部集める`, "gold", s => [fin(s, 1), G]);
  add("zkGold1", "💫", "金の棚", "図鑑の1種類を、全部金いじょうにする", "silver", s => [fin(s, 3), 1]);
  add("zkMoon1", "🌙", "月光の棚", "図鑑の1種類を、全部月光にする", "gold", s => [fin(s, 4), 1]);
  add("bm1", "🔖", "はじめてのしおり", "しおりを1枚見つける", "bronze", s => [bms(s), 1]);
  add("bm10", "📑", "しおり帳", "しおりを10枚", "bronze", s => [bms(s), 10]);
  add("bm25", "🎀", "しおりコレクター", "しおりを25枚", "silver", s => [bms(s), 25]);
  add("bmAll", "👑", "しおりの司書", `しおりを${BOOKMARKS.length}枚ぜんぶ`, "gold", s => [bms(s), BOOKMARKS.length]);
  add("bmLtd3", "🌸", "季節をあつめて", "限定のしおりを3枚", "silver", s => [ltd(s), 3]);
  add("bmCommon", "🗝️", "ふつうのしおり全部", "ふつうのしおりを16枚ぜんぶ", "silver", s => [BOOKMARKS.filter(b => b.kind === "common" && (s.bm || {})[b.id]).length, BOOKMARKS.filter(b => b.kind === "common").length]);
  return out;
}

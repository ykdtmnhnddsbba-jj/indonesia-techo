/* 月下図書室：今夜のお客さま と 来館者名簿
   - 毎晩1人、お客さまが来る。3分ほどで手伝うと、名簿にサインが残る。台本は data/guests.js、絵は img/guest/（Gemini で作って tools/guest-cut.py で切り抜いた）
   - 記録は S.guest = { 日付: お客さまのID } だけ。何回来たか・仲良し度・おみやげは、これを数えて決まる（減ることはない）
   - 来られなかった日があっても、まだ会っていない（来た回数の少ない）お客さまが待っていてくれる
   - 習った言葉（S.learned）だけでできた頼みごとを選ぶ。まちがえても何も減らない */
"use strict";
const GUEST_VER = "3", GUEST_GIFT = 3, GUEST_STORY = 5;   // 何回目で、おみやげ・お話
const GUEST_RANKS = [[1, "はじめまして"], [2, "顔なじみ"], [3, "友だち"], [5, "なかよし"], [10, "親友"]];
HOME_DECOR.push(   // おみやげ（お店には出ない）
  { id: "decor-gs-pelita", name: "火の子のびん", cost: 0, kind: "shelf", ev: "guest", d: "Pelita のおみやげ" },
  { id: "decor-gs-bayang", name: "影のシルクハット", cost: 0, kind: "shelf", ev: "guest", d: "Bayang のおみやげ" },
  { id: "decor-gs-tarsi", name: "森の小さな家", cost: 0, kind: "shelf", ev: "guest", d: "Tarsi のおみやげ" },
  { id: "decor-gs-hujan", name: "雨つぶのあかり", cost: 0, kind: "shelf", ev: "guest", d: "Hujan のおみやげ" },
  { id: "decor-gs-angin", name: "風の郵便受け", cost: 0, kind: "shelf", ev: "guest", d: "Angin のおみやげ" },
  { id: "decor-gs-raja", name: "小さな王冠", cost: 0, kind: "shelf", ev: "guest", d: "Raja のおみやげ" },
  { id: "decor-gs-melati", name: "ジャスミンの鉢", cost: 0, kind: "shelf", ev: "guest", d: "Melati のおみやげ" },
  { id: "decor-gs-laut", name: "びんの中の船", cost: 0, kind: "shelf", ev: "guest", d: "Laut のおみやげ" },
  { id: "decor-gs-kura", name: "カメの置きもの", cost: 0, kind: "shelf", ev: "guest", d: "Kura のおみやげ" },
  { id: "decor-gs-warna", name: "絵の具のパレット", cost: 0, kind: "shelf", ev: "guest", d: "Warna のおみやげ" });
const guestOf = id => GUESTS.find(g => g.id === id);
const guestPic = (g, mood) => `img/guest/${g.id}${mood || ""}.webp?v=${GUEST_VER}`;
const guestDays = id => Object.keys(S.guest || {}).filter(d => S.guest[d] === id).sort();
const guestRank = n => GUEST_RANKS.filter(r => n >= r[0]).pop();
function guestBadges(){
  const met = s => new Set(Object.values(s.guest || {})).size, all = s => Object.keys(s.guest || {}).length;
  const best = s => { const c = {}; for (const id of Object.values(s.guest || {})) c[id] = (c[id] || 0) + 1; return Math.max(0, ...Object.values(c)); };
  return [["guest1", "🕯️", "さいしょの来館者", "お客さまを1回手伝う", "bronze", all, 1], ["guestMet3", "📖", "三人のサイン", "3人のお客さまのサインをもらう", "bronze", met, 3],
    ["guest20", "🏮", "夜の案内人", "お客さまを20回手伝う", "silver", all, 20], ["guestMet7", "🖋️", "七人のサイン", "7人のお客さまのサインをもらう", "silver", met, 7], ["guestMet10", "📜", "十人のサイン", "10人のお客さまのサインをもらう", "gold", met, 10], ["guestBest", "💎", "いちばんの親友", "1人のお客さまが10回来る", "gold", best, 10]]
    .map(([id, ic, n, d, t, f, need]) => ({ id, ic, n, d, t, cat: "misc", p: s => [f(s), need], ok: s => f(s) >= need }));
}

/* ---------- 言葉しらべ ---------- */
const gsNorm = t => t.toLowerCase().replace(/[^a-z\- ]/g, " ").trim();
let GS_VOC = null;
function gsVoc(){
  if (!GS_VOC) { GS_VOC = new Map(); DATA.lessons.forEach((l, i) => l.words.forEach(w => { const k = gsNorm(w.w); if (!GS_VOC.has(k)) GS_VOC.set(k, []); GS_VOC.get(k).push({ w, i }); })); }
  return GS_VOC;
}
// 文を、教材の言葉に区切る（長い言い方を先に）。[{ t: 文字, v: 教材の言葉 }]
function gsCut(text){
  const p = text.split(/ +/), out = [];
  for (let i = 0; i < p.length;) {
    let k = Math.min(5, p.length - i), v = null;
    for (; k > 0; k--) if ((v = gsVoc().get(gsNorm(p.slice(i, i + k).join(" ")).replace(/ +/g, " ")))) break;
    k = Math.max(1, k); out.push({ t: p.slice(i, i + k).join(" "), v }); i += k;
  }
  return out;
}
const gsKnown = text => gsCut(text).every(c => !c.v || c.v.some(x => S.learned[x.w.w]));
const gsLevel = text => Math.max(...gsCut(text).map(c => c.v ? c.v[0].i : 0));
const gsJa = w => { const v = gsVoc().get(gsNorm(w)); return v ? v[0].w.ja : ""; };
const gsHas = w => { const v = gsVoc().get(gsNorm(w)); return !!v && v.some(x => S.learned[x.w.w]); };
const gsAsks = g => g.asks.filter(a => gsKnown(a.id));

/* ---------- 今夜だれが来るか ---------- */
const guestReady = () => ["Selamat malam", "Terima kasih", "Sama-sama", "Senang bertemu dengan Anda"].every(gsHas) && GUESTS.some(g => gsAsks(g).length);
function guestTonight(){
  const t = today(), log = S.guest || {};
  if (log[t]) return guestOf(log[t]);
  const last = Object.keys(log).filter(d => d < t).sort().pop();
  // 最初の3夜と、そのあとは3夜に1回、新しい人が来る。ほかの夜は、前に来た人がまた来る（お話まであと少しの人が先）
  const all = Object.keys(log).filter(d => d < t).length, n = g => guestDays(g.id).length, can = GUESTS.filter(g => gsAsks(g).length);
  const fresh = can.filter(g => !n(g)), met = can.filter(g => n(g)), old = met.filter(g => met.length < 2 || g.id !== log[last]);
  if (fresh.length && (!old.length || all < 3 || all % 3 === 0)) return fresh[0];
  const near = old.filter(g => n(g) < GUEST_STORY);
  return near.length ? near.sort((a, b) => n(b) - n(a))[0] : old.sort((a, b) => n(a) - n(b))[0];
}
// 今夜の頼みごと: 新しく習った言葉の入ったものを先に、来るたびに変える
function guestPlan(g){
  const n = guestDays(g.id).length, rot = (l, k) => l.length ? l[k % l.length] : null, hard = l => l.sort((a, b) => gsLevel(b.id) - gsLevel(a.id));
  const asks = hard(gsAsks(g)), a = rot(asks, n * 2), b = rot(asks.filter(x => x !== a && x.t !== (a || {}).t), n) || rot(asks.filter(x => x !== a), n);
  const talk = rot(hard(g.talk.filter(t => gsKnown(t.id)).map(t => ({ ...t, a: t.a.filter(x => gsKnown(x[0])) })).filter(t => t.a.length)), n);
  return { asks: [a, b].filter(Boolean), talk };
}

/* ---------- ホームの入口 ---------- */
function homeGuest(){
  if (!guestReady()) return S.learned["Selamat malam"] ? `<button class="card gs-home wait" id="h-guest" disabled><i class="gs-q">？</i><span class="gs-ht"><b>今夜のお客さま</b><small>レッスン 1-4 まで読むと、お客さまが来るようになるよ</small></span></button>` : "";
  const g = guestTonight(), done = !!(S.guest || {})[today()];
  return `<button class="card gs-home ${done ? "done" : ""}" id="h-guest"><img src="${guestPic(g, done ? "_happy" : "")}" class="gs-face f-${g.id}" alt="" decoding="async"><span class="gs-ht"><small>今夜のお客さま</small><b>${g.name}</b><small>${done ? "サインをもらったよ。名簿を見る" : "何かをさがしているみたい（3分くらい）"}</small></span><em>›</em></button>`;
}
function bindHomeGuest(){ const b = $("#h-guest"); b && b.addEventListener("click", () => (S.guest || {})[today()] ? openGuestBook() : startGuest()); }

/* ---------- 画面 ---------- */
let GV = null;   // { g, steps, i, first（一回でわかった数）, el }
function guestShell(cls, html){
  const el = h(`<div id="guestview" class="${cls}" role="dialog" aria-label="今夜のお客さま">${html}</div>`).firstElementChild;
  document.body.append(el); document.body.classList.add("in-lesson", "in-guest");
  return el;
}
function closeGuest(then){
  const y = GV ? GV.y : scrollY; $("#guestview").remove(); GV = null;
  document.body.classList.remove("in-lesson", "in-guest"); if (hasTTS) speechSynthesis.cancel();
  VIEWS[CUR_VIEW](); scrollTo(0, y); then && then();
}
function startGuest(){
  if (GV || $("#guestview")) return;
  const g = guestTonight(), plan = guestPlan(g), n = guestDays(g.id).length, y = scrollY;
  const steps = [{ t: "say", id: "Selamat malam.", ja: "こんばんは", ok: "Selamat malam.", ng: ["Selamat pagi.", "Sama-sama.", "Maaf."], hint: "夜のあいさつを返そう" }];
  if (!n) steps.push({ t: "say", id: `Nama saya ${g.name}.`, ja: `わたしの名前は ${g.name} です`, ok: "Senang bertemu dengan Anda.", ng: ["Sama-sama.", "Sampai jumpa.", "Selamat pagi."], hint: "はじめて会う人への「お会いできてうれしいです」は？" });
  steps.push(...plan.asks); if (plan.talk) steps.push({ ...plan.talk, t: "talk" });
  steps.push({ t: "say", id: "Terima kasih!", ja: "ありがとう！", ok: "Sama-sama.", ng: ["Permisi.", "Selamat pagi.", "Siapa?"].filter(x => gsHas(x)), hint: "「どういたしまして」を返そう", mood: "_happy" });
  const el = guestShell("", `<div class="gs-top"><button id="gs-x" aria-label="やめる">✕</button><div class="gs-bar"><i></i></div>${Quiet.btn()}</div>
    <div class="gs-main"><div class="gs-scene"></div><div class="gs-bub"><div class="gs-id"></div><div class="gs-ja"></div><div class="gs-btns"><button id="gs-say" class="on">${ic("speaker")}もう一度</button><button id="gs-slow">${ic("slow")}ゆっくり</button><button id="gs-show">文字を見る</button></div></div>
    <div class="gs-help" aria-live="polite"></div><div class="gs-act"></div></div>`);
  GV = { g, steps, i: -1, first: 0, el, y };
  $("#gs-x").addEventListener("click", () => closeGuest());
  $("#gs-say").addEventListener("click", () => speak(GV.line.id)); $("#gs-slow").addEventListener("click", () => speak(GV.line.id, true));
  $("#gs-show").addEventListener("click", gsShow);
  el.querySelector(".gs-id").addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) gsHelp(`<b>${esc(b.textContent.replace(/[.,!?]+$/, ""))}</b> ＝ ${esc(b.dataset.m)}`); });
  const pre = new Image(); pre.src = guestPic(g, "_happy");
  gsNext();
}
const gsQ = s => GV.el.querySelector(s);
const gsHelp = html => { gsQ(".gs-help").innerHTML = html; };
// お客さまの言葉を出す。hide=true なら、まず耳だけで聞く
function gsLine(id, ja, hide){
  GV.line = { id, ja };
  gsQ(".gs-id").innerHTML = gsCut(id).map(c => c.v ? `<button data-m="${esc(c.v[0].w.ja)}">${esc(c.t)}</button>` : `<span>${esc(c.t)}</span>`).join(" ");
  gsQ(".gs-ja").textContent = ja; gsQ(".gs-bub").classList.toggle("ear", !!hide && !Quiet.on && hasTTS && !!ID_VOICE); gsQ(".gs-bub").classList.remove("ja");
  if (hasTTS && ID_VOICE) autoSpeak(id);
}
function gsShow(){ const b = gsQ(".gs-bub"); if (b.classList.contains("ear")) b.classList.remove("ear"); else b.classList.add("ja"); gsShowBtn(); }
// 途中で音なしにしたら、かくしていた文字をすぐ見せる
function quietGuest(){
  if (!GV) return;
  const h = gsQ(".gs-help");
  h.innerHTML = Quiet.on ? h.innerHTML.replace("声をよく聞いて", "言葉をよく読んで").replace("もう一度聞いて", "もう一度読んで") : h.innerHTML.replace("言葉をよく読んで", "声をよく聞いて").replace("もう一度読んで", "もう一度聞いて");
  if (Quiet.on && gsQ(".gs-bub").classList.contains("ear")) { gsQ(".gs-bub").classList.remove("ear"); gsShowBtn(); }
}
function gsShowBtn(){ const b = gsQ(".gs-bub"), s = $("#gs-show"); s.textContent = b.classList.contains("ear") ? "文字を見る" : "意味を見る"; s.hidden = b.classList.contains("ja"); }
function gsScene(mood){
  const g = GV.g;
  gsQ(".gs-scene").className = "gs-scene"; gsQ(".gs-scene").innerHTML = `<div class="gs-lamp"></div><img class="gs-who w-${g.id}" src="${guestPic(g, mood)}" alt="${g.name}">`;
}
const gsMood = m => { const im = gsQ(".gs-who"); if (im) { im.src = guestPic(GV.g, m); im.classList.remove("hop"); void im.offsetWidth; if (m) im.classList.add("hop"); } };
function gsNext(){
  const s = GV.steps[++GV.i];
  gsQ(".gs-bar i").style.width = GV.i / GV.steps.length * 100 + "%";
  if (!s) return gsSign();
  GV.miss = 0; GV.busy = false; GV.el.scrollTop = 0;
  GV.el.classList.toggle("in-room", s.t === "find");
  if (s.t !== "find") gsScene(s.mood);
  ({ say: gsSay, talk: gsTalk, find: gsFind, give: gsGive, book: gsBook, count: gsCount })[s.t](s);
  gsLine(s.id, s.ja, s.t !== "say" && s.t !== "talk"); gsShowBtn();
}
// 正解: うれしい顔 → つぎへ
function gsOk(text, el){
  if (GV.busy) return; GV.busy = true;
  if (!GV.miss) GV.first++;
  el && el.classList.add("ok"); gsQ(".gs-bub").classList.remove("ear"); gsQ(".gs-bub").classList.add("ja"); $("#gs-show").hidden = true;
  gsMood("_happy"); gsHelp(text);
  gsQ(".gs-act").insertAdjacentHTML("beforeend", `<button class="btn gs-go">つぎへ</button>`);
  const b = gsQ(".gs-go"); b.addEventListener("click", gsNext); if (GV.el.scrollHeight > GV.el.clientHeight) b.scrollIntoView({ block: "end", behavior: "smooth" });
}
// ちがったとき: 何をえらんだかを教えて、文字を見せる。2回目からは答えの場所も光る
function gsNo(text, el, target){
  if (GV.busy) return; GV.miss++;
  if (el) { el.classList.remove("no"); void el.offsetWidth; el.classList.add("no"); }
  gsQ(".gs-bub").classList.remove("ear"); if (GV.miss > 1) { gsQ(".gs-bub").classList.add("ja"); target && target.classList.add("tip"); }
  gsShowBtn(); gsHelp(text);
}
function gsSay(s){
  gsHelp(esc(s.hint));
  gsQ(".gs-act").innerHTML = shuffle([s.ok, ...s.ng]).map(x => `<button class="choice" data-c="${esc(x)}">${esc(x)}</button>`).join("");
  gsQ(".gs-act").querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => {
    if (GV.busy) return; const x = b.dataset.c;
    if (x === s.ok) { gsOk(`<b>${esc(x)}</b> ＝ ${esc(gsJa(x))}`, b); if (ID_VOICE) autoSpeak(x); }
    else gsNo(`<b>${esc(x)}</b> は「${esc(gsJa(x))}」だよ`, b, [...gsQ(".gs-act").children].find(c => c.dataset.c === s.ok));
  }));
}
function gsTalk(s){
  gsHelp("どれを選んでもいいよ。自分に近い答えはどれ？");
  gsQ(".gs-act").innerHTML = s.a.map((a, i) => `<button class="choice two" data-c="${i}">${esc(a[0])}<small>${esc(a[1])}</small></button>`).join("");
  gsQ(".gs-act").querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => {
    if (GV.busy) return; const a = s.a[b.dataset.c]; gsOk(`あなた：<b>${esc(a[0])}</b>（${esc(a[1])}）`, b); GV.first -= GV.miss ? 0 : 1;
    gsLine(a[2], a[3]); gsQ(".gs-bub").classList.add("ja"); $("#gs-show").hidden = true;
  }));
}
/* 部屋でさがす: 自分の部屋の作りのまま、飾りのかわりに、さがすものを置く（S.home は変えない） */
function gsFind(s){
  const rid = homeState().cur, L = roomLayers(rid), used = {}, put = {};
  const names = [s.want, ...shuffle(Object.keys(GUEST_THINGS).filter(w => w !== s.want && !(s.id.includes("buku") && w === "buku"))).sort((a, b) => gsHas(b) - gsHas(a))].filter(w => GUEST_THINGS[w]);
  const free = kind => shuffle(Object.keys(HOME_SPOTS).filter(k => HOME_SPOTS[k].k === kind && !put[k] && k !== "w5"));
  for (const w of names) { const kind = GUEST_THINGS[w][1], cap = { wall: 2, shelf: 5, floor: 2 }[kind]; if ((used[kind] = (used[kind] || 0) + 1) > cap && w !== s.want) continue; const k = free(kind)[0]; if (k) put[k] = w; }
  const src = w => { const [d, n] = GUEST_THINGS[w][0].split("/"); return d === "room" ? roomPic(n) : `img/card/${n}.webp?v=${ZK_VER}`; };
  const btn = k => `<button class="hslot has k-${HOME_SPOTS[k].k}" data-w="${put[k]}" style="${boxAt(...spotAt(k, L))}" aria-label="部屋にあるもの"><img src="${src(put[k])}" alt="" draggable="false"></button>`;
  const f = k => { const p = HOME_SPOTS[k], at = p.at; return p.k === "wall" ? 1 : p.k === "shelf" ? 1.09 : (at[1] + at[3] - FLOOR_P.hz) / FLOOR_P.k; };
  const W = WINDOWS[L.window] ? WINDOWS[L.window].box : [32, 10, 68, 50];
  const ly = roomLy(MOVE.slide(1), `<button class="hslot gs-win" data-w="jendela" style="${boxAt(W[0], W[1] + WIN_DY, W[2] - W[0], W[3] - W[1])}" aria-label="部屋にあるもの"></button>`, "sl")
    + Object.keys(put).map(k => roomLy(MOVE.slide(f(k), HOME_SPOTS[k].side ? 100 : 0), btn(k), "sl")).join("");
  const keep = { cam: ROOM.cam, goal: ROOM.goal, el: ROOM.el }; ROOM.cam = 0; ROOM.goal = null;
  const sc = gsQ(".gs-scene"); sc.className = "gs-scene is-room";
  sc.innerHTML = roomHtml(rid, L, {}, null, null, "", "").replace('<div class="hr-who">', () => ly + '<div class="hr-who">').replace(/<div id="h-bulan" class="who"><\/div>/, `<div class="who gs-small s-${GV.g.id}"><img class="gs-who" src="${guestPic(GV.g)}" alt="${GV.g.name}"></div>`);
  roomMotion(sc.querySelector(".home-room"));
  Object.assign(ROOM, keep, { el: null });
  gsHelp(`${Quiet.on ? "言葉をよく読んで" : "声をよく聞いて"}、部屋の中からさがしてタップ。右にも部屋が続いているよ`); gsQ(".gs-act").innerHTML = "";
  sc.querySelectorAll("[data-w]").forEach(b => b.addEventListener("click", () => {
    const w = b.dataset.w; if (GV.busy) return;
    if (w === s.want) return gsOk(`見つけた！ <b>${esc(w)}</b> ＝ ${esc(gsJa(w))}`, b);
    gsNo(`それは <b>${esc(w)}</b>（${esc(gsJa(w))}）`, b, sc.querySelector(`[data-w="${s.want}"]`));
    if (GV.miss > 1) { const k = Object.keys(put).find(k => put[k] === s.want), scr = sc.querySelector(".hr-scr"); scr.scrollTo({ left: k && HOME_SPOTS[k].side ? scr.clientWidth : 0, behavior: "smooth" }); }
  }));
}
function gsTray(items, cls){ gsQ(".gs-act").innerHTML = `<div class="gs-tray ${cls || ""}">${items}</div>`; return [...gsQ(".gs-act").querySelectorAll("button")]; }
function gsGive(s){
  const ok = s.ok[Math.floor(Math.random() * s.ok.length)], drink = ["kopi", "teh", "air"], near = drink.includes(ok) === drink.includes(s.ok[0]);
  // 「おなかがすいた」に食べ物が2つ出ないように、答えになるものは1つだけ
  const eat = s.ok.length > 1, ng = shuffle(GUEST_FOOD.filter(w => !s.ok.includes(w) && !(eat && drink.includes(w) === drink.includes(ok)))).sort((a, b) => gsHas(b) - gsHas(a)).slice(0, 3);
  gsHelp("何をわたす？");
  const pic = w => { const [k, v] = [ZK_PIC[w][0], ZK_PIC[w].slice(2).split("@")[0]]; return k === "r" ? `img/room/${v}.webp?v=${ROOM_VER}` : `img/card/t/cd-${v}.webp?v=${ZK_VER}`; };
  const bs = gsTray(shuffle([ok, ...ng]).map(w => `<button data-w="${w}" aria-label="おぼんのもの"><img src="${pic(w)}" alt=""></button>`).join(""));
  bs.forEach(b => b.addEventListener("click", () => { const w = b.dataset.w; if (GV.busy) return;
    w === ok ? gsOk(`<b>${w}</b> ＝ ${esc(gsJa(w))}`, b) : gsNo(`それは <b>${w}</b>（${esc(gsJa(w))}）`, b, bs.find(x => x.dataset.w === ok)); }));
}
const gsBookPic = c => `<img src="img/guest/book-${c}.webp?v=${GUEST_VER}" alt="">`;
function gsBook(s){
  const no = GUEST_COLORS.filter(c => c !== s.ok && !s.id.includes(c)), trap = GUEST_COLORS.filter(c => c !== s.ok && s.id.includes(c));
  gsHelp("どの本をわたす？");
  const bs = gsTray(shuffle([s.ok, ...trap, ...shuffle(no)].slice(0, 5)).map(c => `<button data-w="${c}" aria-label="本">${gsBookPic(c)}</button>`).join(""), "books");
  bs.forEach(b => b.addEventListener("click", () => { const c = b.dataset.w; if (GV.busy) return;
    c === s.ok ? gsOk(`<b>buku ${c}</b> ＝ ${esc(gsJa(c))}の本`, b) : gsNo(`それは <b>buku ${c}</b>（${esc(gsJa(c))}の本）`, b, bs.find(x => x.dataset.w === s.ok)); }));
}
function gsCount(s){
  gsHelp("本をタップして、言われた数だけ選ぼう");
  const bs = gsTray(Array.from({ length: 7 }, (_, i) => `<button aria-label="本" aria-pressed="false">${gsBookPic(GUEST_COLORS[i])}</button>`).join(""), "books many");
  gsQ(".gs-act").insertAdjacentHTML("beforeend", `<button class="btn" id="gs-give">わたす（0冊）</button>`);
  const n = () => bs.filter(b => b.classList.contains("up")).length, go = $("#gs-give");
  bs.forEach(b => b.addEventListener("click", () => { if (GV.busy) return; b.setAttribute("aria-pressed", b.classList.toggle("up")); go.textContent = `わたす（${n()}冊）`; }));
  const word = s.id.split(" ").find(x => gsVoc().get(gsNorm(x)) && gsVoc().get(gsNorm(x))[0].w.gen === "num");
  go.addEventListener("click", () => { if (GV.busy) return; if (n() === s.n) { go.remove(); gsOk(`<b>${esc(word)} buku</b> ＝ 本${s.n}冊`); } else gsNo(`いまは ${n()}冊。${GV.miss ? `<b>${esc(word)}</b> は ${s.n} だよ` : Quiet.on ? "もう一度読んでみよう" : "もう一度聞いてみよう"}`, go); });
}

/* ---------- サインと名簿 ---------- */
const GUEST_MARK = {   // サインの横のはんこ
  pelita: `<path d="M12 3C8 8 6 11 6 14.500a6 6 0 0 0 12 0C18 11 15 9 12 3Z"/><path d="M12 11c-2 2.500-2.500 3.500-2.500 5a2.500 2.500 0 0 0 5 0c0-1.500-1-2.500-2.500-5Z"/>`,
  bayang: `<path d="M7 16 6.500 5h11L17 16M3 16.500c5 3 13 3 18 0M7 13h10"/>`,
  tarsi: `<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/><path d="M5 8 3.500 4 8 6M19 8l1.500-4L16 6M11 17.500h2"/>`,
  hujan: `<path d="M3 12a9 9 0 0 1 18 0c-1.500-1.500-3-1.500-4.500 0-1.500-1.500-3-1.500-4.500 0-1.500-1.500-3-1.500-4.500 0-1.500-1.500-3-1.500-4.500 0ZM12 12v6.500a2 2 0 0 0 4 0"/>`,
  angin: `<path d="M3 6.500h18v11H3ZM3 7l9 6.500L21 7"/>`,
  raja: `<path d="M4 18V7.500l4.500 4L12 5l3.500 6.500 4.500-4V18ZM4 15h16"/>`,
  melati: `<circle cx="12" cy="12" r="2"/>${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 12 12)" d="M12 10c-3-2-2.500-6 0-7 2.500 1 3 5 0 7Z"/>`).join("")}`,
  laut: `<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 10.500h8M4 14c0 4 4 7 8 7s8-3 8-7"/>`,
  kura: `<path d="M4 15a7 7 0 0 1 14 0ZM18 13c3-1 4 0 4 1s-1.500 2-4 1M7 15v2.500M15 15v2.500M8 12h6M11 8v7"/>`,
  warna: `<path d="M12 4a8.500 8 0 1 0 0 16c2.500 0 1-3 2.500-4s6 .5 6-4c0-4.500-4-8-8.500-8Z"/><circle cx="8" cy="10" r="1"/><circle cx="12.500" cy="8" r="1"/><circle cx="8" cy="14.500" r="1"/>` };
const gsSignHtml = (g, cls) => `<div class="gs-sign ${cls || ""}" style="--gc:${g.col}"><span>${g.name}</span><svg viewBox="0 0 24 24">${GUEST_MARK[g.id]}</svg></div>`;
function gsSign(){
  const g = GV.g, t = today(); S.guest = S.guest || {};
  if (S.guest[t]) return closeGuest(() => openGuestBook());   // ほかの端末で、もう手伝っていたとき
  const drops = 20 + GV.first * 5; S.guest[t] = g.id; S.drops += drops; S.exp += 15;
  const n = guestDays(g.id).length, gift = n >= GUEST_GIFT && !S.owned.includes(g.gift), up = guestRank(n)[0] === n;
  if (gift) S.owned.push(g.gift);
  save();
  GV.el.classList.remove("in-room"); gsScene("_happy"); gsQ(".gs-bub").hidden = true; gsQ(".gs-help").innerHTML = "";
  gsQ(".gs-bar i").style.width = "100%"; $("#gs-x").hidden = true;
  const left = n < GUEST_GIFT ? `あと${GUEST_GIFT - n}回来ると、おみやげがもらえそう` : n < GUEST_STORY ? `あと${GUEST_STORY - n}回来ると、お話を聞かせてくれそう` : "";
  gsQ(".gs-act").innerHTML = `<div class="gs-paper"><small>来館者名簿　${t.replace(/-/g, ".")}</small>${gsSignHtml(g, "draw")}<div class="gs-rk">${n}回目の来館${up ? `　<b>${guestRank(n)[1]}</b>になった` : ""}</div></div>
    <div class="gs-got">月のしずく <b>+${drops}</b></div>
    ${gift ? `<div class="gs-gift"><img src="${roomPic(g.gift)}" alt=""><div><b>${esc(decorOf(g.gift).name)}</b><small>${g.name} のおみやげ。部屋の棚にかざれるよ</small></div></div>` : ""}
    ${left ? `<p class="sub">${left}</p>` : ""}
    ${n === GUEST_STORY ? `<button class="btn ghost" id="gs-st">${g.name} のお話を聞く</button>` : ""}<button class="btn" id="gs-end">また来てね</button>`;
  if (ID_VOICE) autoSpeak("Sampai jumpa!");
  stardust();
  $("#gs-end").addEventListener("click", () => closeGuest(() => { const got = checkBadges(); if (got.length) { VIEWS[CUR_VIEW](); showBadges(got); } }));
  const st = $("#gs-st"); st && st.addEventListener("click", () => guestStory(g));
}
function guestStory(g){
  openModal(`<div class="sub">${g.name} のお話</div><div class="h2">${esc(g.story.title)}</div><div class="gs-story">${g.story.lines.map(l => `<button data-say="${esc(l[0])}"><b>${esc(l[0])}</b><small>${esc(l[1])}</small></button>`).join("")}</div><div class="sub">文をタップすると、声が聞けるよ</div><button class="btn" style="margin-top:14px" data-close>とじる</button>`);
  $("#modal-box").querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say)));
}
function openGuestBook(){
  if ($("#guestview")) return;
  const y = scrollY, met = GUESTS.filter(g => guestDays(g.id).length).length, all = Object.keys(S.guest || {}).length;
  const el = guestShell("book", `<div class="gs-top"><button id="gs-x" aria-label="とじる">✕</button><b class="gs-tt">来館者名簿<small>Buku Tamu</small></b></div>
    <div class="gs-main"><p class="sub">サインをくれた人 ${met} / ${GUESTS.length} 人　・　手伝った夜 ${all} 回</p>${GUESTS.map(g => {
      const d = guestDays(g.id), n = d.length;
      if (!n) return `<div class="gs-row none"><div class="gs-ph"><img src="${guestPic(g)}" class="gs-face f-${g.id}" alt="" loading="lazy"></div><div><b>？？？</b><small>まだ来ていないお客さま</small></div></div>`;
      const next = GUEST_RANKS.find(r => r[0] > n);
      return `<div class="gs-row"><div class="gs-ph"><img src="${guestPic(g, "_happy")}" class="gs-face f-${g.id}" alt="" loading="lazy"></div><div>${gsSignHtml(g)}<small>${g.name}（${g.yomi}）　${g.kind}<br>${g.mean}</small>
        <div class="gs-lv"><b>${guestRank(n)[1]}</b>　${n}回　<span>${next ? `あと${next[0] - n}回で「${next[1]}」` : "いちばんの仲良し"}</span></div><small>はじめて来た日 ${d[0].replace(/-/g, ".")}</small>
        <div class="gs-ex">${S.owned.includes(g.gift) ? `<span><img src="${roomPic(g.gift, true)}" alt="">${esc(decorOf(g.gift).name)}</span>` : `<span class="yet">おみやげ：${GUEST_GIFT}回目</span>`}${n >= GUEST_STORY ? `<button data-st="${g.id}">お話を読む</button>` : `<span class="yet">お話：${GUEST_STORY}回目</span>`}</div></div></div>`;
    }).join("")}<p class="sub">毎晩1人、だれかが来るよ。来られない日があっても、お客さまはまた来るから大丈夫。</p></div>`);
  document.body.classList.remove("in-lesson");
  $("#gs-x").addEventListener("click", () => { el.remove(); document.body.classList.remove("in-guest"); scrollTo(0, y); });
  el.querySelectorAll("[data-st]").forEach(b => b.addEventListener("click", () => guestStory(guestOf(b.dataset.st))));
}

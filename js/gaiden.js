/* 月下図書室：外伝「文のひみつ」（文法を読むお話＋復習クイズ）。台本は data/gaiden.js
   どの話も、はじめから読める。本編の進み具合・覚えた単語・苦手ノートには、さわらない。
   記録は S.gd = { 話ID: { best: いちばんよい点, at: はじめて読んだ日, n: 読んだ回数 } }
   クイズは js/learn.js の renderQuiz() を使う（L.mode = "gaiden"）。ここは関数の定義だけ。 */
"use strict";
const gdEp = id => GAIDEN.eps.find(e => e.id === id);
const gdNo = id => GAIDEN.eps.findIndex(e => e.id === id) + 1;
const gdRead = id => (S.gd && S.gd[id]) || null;
const gdNext = () => GAIDEN.eps.find(e => !gdRead(e.id)) || null;
const gdYomi = once(() => Object.fromEntries(ALL_WORDS().map(w => [w.w.toLowerCase(), w.yomi])));
const gdKeys = s => s.toLowerCase().replace(/[^a-z\s-]/g, " ").split(/\s+/).filter(Boolean);
// 言葉1つの { 意味, 読み }
function gdWord(k){
  const [ja, y] = (GAIDEN.words[k] || "").split("|");
  return { ja: ja || "", yomi: y || gdYomi()[k] || "" };
}
/* 文の中のしるし: **強調** と `インドネシア語` */
const gdText = s => esc(s).replace(/&lt;br&gt;/g, "<br>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, `<button class="gd-id" data-say="$1">$1</button>`);

/* ---------- 記録をまとめる（js/cloud.js から） ---------- */
function mergeGaiden(a, b){
  const out = {};
  for (const src of [a || {}, b || {}]) for (const [id, v] of Object.entries(src)) {
    const c = out[id];
    out[id] = c ? { best: Math.max(c.best || 0, v.best || 0), at: c.at < v.at ? c.at : v.at, n: Math.max(c.n || 0, v.n || 0) } : Object.assign({}, v);
  }
  return out;
}

/* ---------- 入口（本棚のページ）と、お話の一覧 ---------- */
function gaidenCard(){
  const n = GAIDEN.eps.filter(e => gdRead(e.id)).length, nx = gdNext();
  return `<button class="gd-door" id="go-gaiden"><span class="gd-cover" aria-hidden="true">${ic("scroll")}</span>
    <span class="grow"><small>外伝・文法を読むお話</small><b>文のひみつ</b><i>${nx ? `つぎは 第${gdNo(nx.id)}話　${esc(nx.t)}` : "全部読んだよ。いつでも読み返せる"}</i></span>
    <span class="gd-n">${n}<small>/${GAIDEN.eps.length}</small></span></button>`;
}
function renderGaiden(){
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.go === "lessons"));
  const nx = gdNext(), read = GAIDEN.eps.filter(e => gdRead(e.id));
  app.innerHTML = `<button class="btn ghost gd-back" id="gd-back">‹ 本棚</button>
    <div class="gd-title"><small>外伝</small><b>文のひみつ</b><i>Rahasia Kalimat</i></div>
    <div class="bubble gd-lead">「です」はどこ？　動詞はなぜ変わらない？　……文のしくみを、1話ずつ話してあげる。本棚の本を読んでいなくても、だいじょうぶ。</div>
    ${nx ? `<button class="btn" id="gd-go">${read.length ? "つづきを読む" : "読みはじめる"}：第${gdNo(nx.id)}話</button>` : ""}
    ${read.length > 1 ? `<button class="btn ghost" id="gd-mix" style="margin-top:10px">読んだ話から、まぜて復習（10問）</button>` : ""}
    ${GAIDEN.vols.map(v => `<div class="card"><div class="h2">${v.n}<small>${esc(v.t)}</small></div>
      ${v.ids.map(id => { const e = gdEp(id), r = gdRead(id);
        return `<button class="lesson ${r ? "done" : ""}" data-gd="${id}"><span class="no">${gdNo(id)}</span>
          <span class="grow"><span class="t">${esc(e.t)}</span><br><span class="gd-sub">${esc(e.lead)}</span></span>
          <span class="stars-got">${r ? `<span class="tag">クイズ ${r.best}%</span>` : ""}</span></button>`; }).join("")}</div>`).join("")}
    <p class="sub" style="text-align:center">1話5〜10分。どの話からでも読めるよ。本棚の進み具合は変わらない</p>`;
  $("#gd-back").addEventListener("click", () => go("lessons"));
  nx && $("#gd-go").addEventListener("click", () => startGaiden(nx.id));
  $("#gd-mix") && $("#gd-mix").addEventListener("click", startGaidenMix);
  app.querySelectorAll("[data-gd]").forEach(b => b.addEventListener("click", () => startGaiden(b.dataset.gd)));
}

/* ---------- クイズ ---------- */
// 問題に出る言葉の意味。習っていない単語でも、文の形だけを考えられるように。答えそのものになる言葉（h）は出さない
function gdMemo(q){
  if (q.h === "*") return "";
  const hide = gdKeys(q.h || "");
  const ks = [...new Set(gdKeys(q.t ? q.t + " " + q.x : q.m || [q.a, ...q.w].join(" ")))].filter(k => !hide.includes(k) && gdWord(k).ja).sort();
  return ks.length ? `<div class="gd-memo"><b>言葉のメモ</b>${ks.map(k => `<span><i>${esc(k)}</i> ${esc(gdWord(k).ja)}</span>`).join("")}</div>` : "";
}
const gdQ = q => Object.assign({ why: q.why, memo: gdMemo(q), src: q }, q.t
  ? { type: "order", s: { ja: q.ja, tokens: q.t.split(" ") }, extra: q.x.split(" ") }
  : { type: "gq", gq: { q: q.q, a: q.a }, opts: shuffle([q.a, ...q.w]) });
function gdBegin(o){
  L = Object.assign({ mode: "gaiden", step: "quiz", page: 0, talkI: 0, cardI: 0, gI: 0, qI: 0, correct: 0, miss: [], missG: [] }, o);
  document.body.classList.add("in-lesson");
  renderLesson();
}
const gdLesson = (id, title) => ({ id, title, sub: "Rahasia Kalimat", talk: [], words: [], grammar: [] });
function startGaiden(id){
  if (bondAsk(() => startGaiden(id))) return;
  ensureLearnState();
  const e = gdEp(id);
  gdBegin({ id, ep: e, step: "story", lesson: gdLesson(id, `外伝 第${gdNo(id)}話 ${e.t}`), qs: shuffle(e.quiz).map(gdQ) });
}
function startGaidenMix(){
  if (bondAsk(startGaidenMix)) return;
  ensureLearnState();
  const qs = shuffle(GAIDEN.eps.filter(e => gdRead(e.id)).flatMap(e => e.quiz)).slice(0, 10).map(gdQ);
  gdBegin({ id: "mix", lesson: gdLesson("mix", "外伝 まぜて復習"), qs });
}
function gaidenProgress(){
  const p = L.ep ? L.ep.pages.length : 0;
  return Math.round((L.step === "story" ? L.page : p + L.qI) / Math.max(1, p + L.qs.length) * 100);
}

/* ---------- お話のページ ---------- */
// 例文: 言葉の下に意味。言葉をタップすると、音と読み方
function gdExample(x){
  const [id, ja] = x.split("|");
  return `<div class="gd-ex"><button class="speak sm" data-say="${esc(id)}" aria-label="例文を聞く">${ic("speaker")}</button>
    <div class="grow"><div class="gd-line">${id.split(" ").map(t => { const k = gdKeys(t)[0] || ""; return `<button data-w="${esc(k)}"><b>${esc(t)}</b><small>${esc(gdWord(k).ja)}</small></button>`; }).join("")}</div>
    <div class="gd-ja">${esc(ja)}</div></div></div>`;
}
// 日本語とインドネシア語の並びくらべ。同じ色が同じ意味（番号も出すので、色だけにたよらない）
const gdChips = (name, a) => `<div class="gd-row"><small>${name}</small><div>${a.map(c => `<span class="c${c[0]}">${c[0] !== "0" ? `<sup>${c[0]}</sup>` : ""}${esc(c.slice(1))}</span>`).join("")}</div></div>`;
function gdBlock(b, i){
  if (typeof b === "string") return `<p>${gdText(b)}</p>`;
  if (b.ex) return b.ex.map(gdExample).join("");
  if (b.cmp) return `<div class="gd-cmp">${gdChips("日本語", b.cmp.ja)}${gdChips("インドネシア語", b.cmp.id)}</div>`;
  if (b.tbl) return `<div class="gd-tbl"><table>${b.tbl.map((r, j) => `<tr>${r.map(c => j ? `<td>${gdText(c)}</td>` : `<th>${gdText(c)}</th>`).join("")}</tr>`).join("")}</table></div>`;
  if (b.tip) return `<div class="gd-tip"><b>メモ</b>${gdText(b.tip)}</div>`;
  if (b.say) return `<div class="gd-say"><div class="gd-face"></div><div class="bubble">${gdText(b.say)}</div></div>`;
  if (b.sum) return `<div class="gd-sum"><b>この話のまとめ</b><ul>${b.sum.map(s => `<li>${gdText(s)}</li>`).join("")}</ul></div>`;
  if (b.ask) return `<div class="gd-ask" data-ask="${i}"><b>考えてみて</b><p>${gdText(b.ask)}</p>${shuffle(b.o).map(o => `<button class="choice" data-v="${esc(o)}">${esc(o)}</button>`).join("")}<div class="gd-why" aria-live="polite"></div></div>`;
  return "";
}
function gaidenPage(){
  const e = L.ep, bs = e.pages[L.page], last = L.page === e.pages.length - 1;
  app.innerHTML = topbar() + `<article class="gd-page">
    <header><small>第${gdNo(e.id)}話　${L.page + 1} / ${e.pages.length}</small>${L.page ? "" : `<h2>${esc(e.t)}</h2><i>${esc(e.s)}</i>`}</header>
    ${bs.map(gdBlock).join("")}
    ${last ? `<p class="gd-see">本棚では ${esc(e.see)} の本に出てくるよ</p>` : ""}</article>
    <div class="row navrow"><button class="btn ghost bk" id="bk" ${L.page ? "" : "disabled"} aria-label="前のページ">‹ もどる</button><button class="btn" id="nx">${last ? `復習クイズへ（${L.qs.length}問）` : "ページをめくる"}</button></div>
    ${L.page ? "" : `<p class="hint">例文の言葉をタップすると、音と読み方が分かるよ</p>`}`;
  bindX();
  const face = app.querySelector(".gd-face"); if (face) mountBulan(face, L.page % 2 ? "happy" : "sleepy");
  app.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say)));
  app.querySelectorAll("[data-w]").forEach(b => b.addEventListener("click", () => {
    const w = gdWord(b.dataset.w); speak(b.dataset.w);
    if (hasTTS) toast(`${b.dataset.w}${w.yomi ? `（${w.yomi}）` : ""}＝ ${w.ja}`);
  }));
  app.querySelectorAll("[data-ask]").forEach(box => {
    const a = bs[+box.dataset.ask];
    box.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
      if (box.querySelector(".ok")) return;
      const ok = b.dataset.v === a.o[0];
      b.classList.add(ok ? "ok" : "ng");
      box.querySelector(".gd-why").textContent = ok ? "そう。" + a.why : "おしい。もう1回えらんでみて。";
    }));
  });
  $("#bk").addEventListener("click", () => { if (L.page) L.page--; renderLesson(); });
  $("#nx").addEventListener("click", () => { if (last) L.step = "quiz"; else L.page++; renderLesson(); });
}

/* ---------- 結果 ---------- */
/* 点が低くても「読んだ」にする（合格・不合格はない）。まちがえた問題は、その場でもう一度できる */
function gaidenResult(){
  const total = L.qs.length, c = L.correct, pct = total ? Math.round(c / total * 100) : 100, all = c === total;
  const e = L.ep, prev = e && gdRead(e.id), first = e && !prev, lvBefore = levelOf(S.exp);
  // しずく: はじめて読んだ話は、本編のレッスンと同じくらい。まちがい直しは少しだけ
  const drops = L.again ? 5 + c : first ? 50 + c * 3 + (all ? 20 : 0) : 10 + c * 2;
  const exp = L.again ? 2 + c : first ? 20 + c * 3 : 5 + c;
  if (e && !L.again) { S.gd = S.gd || {}; S.gd[e.id] = { best: Math.max(pct, prev ? prev.best : 0), at: prev ? prev.at : today(), n: (prev ? prev.n : 0) + 1 }; }
  S.drops += drops; S.exp += exp;
  if (!L.again) recScore("gaiden", L.lesson.title, pct);
  magResult(L, pct);
  if (new Date().getHours() >= 21) S._owl = true;
  const bond = bondStudy();
  save();
  const got = checkBadges(), nx = gdNext(), wrong = L.wrong || [];
  app.innerHTML = `<div style="text-align:center;margin-top:20px">
      <div class="sub">${esc(L.lesson.title)}</div>
      <div class="h2" style="font-size:22px">${L.again ? "まちがい直し、おわり" : first ? "1話、読みおえた" : "復習、おわり"}</div>
      <div class="r-duo"><div id="r-bulan"></div><div class="r-pet" id="r-pet"></div></div>
      ${bondRow(bond)}
      <div class="card"><div class="stats">
        <div class="stat"><b>${c}/${total}</b><span>正解</span></div>
        <div class="stat"><b>+${drops}</b><span>月のしずく</span></div>
        <div class="stat"><b>+${exp}</b><span>経験値</span></div></div>
        ${levelOf(S.exp) > lvBefore ? `<p style="color:var(--moon);font-weight:700;margin:12px 0 0">Bulan のレベルが ${levelOf(S.exp)} に上がった！</p>` : ""}</div>
      <div class="bubble" style="margin:0 0 16px;text-align:left">${all ? "ぜんぶ正解。……文の形、ちゃんと見えてるね。" : "まちがえたところは、いま覚えるチャンス。もう一度だけ、見てみる？"}</div>
      ${wrong.length ? `<button class="btn" id="gd-again">まちがえた ${wrong.length} 問を、もう一度</button>` : ""}
      ${e && nx ? `<button class="btn ${wrong.length ? "ghost" : ""}" id="gd-nx" style="margin-top:10px">つぎの話：${esc(nx.t)}</button>` : ""}
      ${e ? `<button class="btn ghost" id="gd-re" style="margin-top:10px">お話を読み返す</button>` : ""}
      <button class="btn ghost" id="done" style="margin-top:10px">お話の一覧へ</button></div>`;
  const mood = pct >= 50 ? "happy" : "sleepy";
  mountBulan($("#r-bulan"), mood); lessonPet($("#r-pet"), mood === "happy" ? "happy" : ""); bondShow(bond);
  const { id, lesson } = L;
  $("#done").addEventListener("click", () => exitLesson("gaiden"));
  $("#gd-again") && $("#gd-again").addEventListener("click", () => gdBegin({ id, ep: e, lesson, again: true, qs: shuffle(wrong).map(gdQ) }));
  $("#gd-nx") && $("#gd-nx").addEventListener("click", () => startGaiden(nx.id));
  $("#gd-re") && $("#gd-re").addEventListener("click", () => startGaiden(id));
  collectAfterResult(L, all ? 1 : c / total, false);
  showBadges(got, () => collectShowNew());
}

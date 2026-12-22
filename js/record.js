/* 月下図書室：きろく（月の満ち欠けカレンダー・グラフ・Bulan の日記・今日の5分ミッション）
   index.html の共通部品（S, $, app, esc, save, today, dayDiff, logo, openModal, toast, go, shuffle）と
   learn.js（L, ALL_WORDS, wordQ, renderLesson, ensureLearnState）を使う。
   記録の形:
     S.hist   = { "YYYY-MM-DD": { t: 勉強した秒数, q: 解いた問題数, c: 正解数, m: 5分ミッションをやったら1 } }
     S.scores = [ { d: 日付, at: 時刻(ms), k: "lesson"|"test"|"note"|"mission", n: 題名, p: 正解率(%) } ]（新しい順に最大300）
     S.diary  = { "週の月曜の日付": { text, title, at } } */
"use strict";

function recState(){
  S.hist = S.hist || {};
  S.scores = S.scores || [];
  S.diary = S.diary || {};
  return S;
}
function recDay(d){
  recState();
  const k = d || today();
  return S.hist[k] = S.hist[k] || { t: 0, q: 0, c: 0 };
}
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const dOf = s => new Date(s + "T00:00");
const addDays = (s, n) => { const d = dOf(s); d.setDate(d.getDate() + n); return ymd(d); };
const mondayOf = s => { const d = dOf(s); const w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return ymd(d); };
const WD = ["日", "月", "火", "水", "木", "金", "土"];

/* ---------- 勉強時間をはかる ----------
   レッスン・テスト・特訓・ノートの画面を開いていて、最後にさわってから90秒以内なら、10秒ごとに足す */
let REC_LAST_TOUCH = Date.now(), REC_UNSAVED = 0;
["pointerdown", "keydown", "scroll"].forEach(e => addEventListener(e, () => { REC_LAST_TOUCH = Date.now(); }, { passive: true }));
function recStudying(){
  if (document.hidden) return false;
  if (Date.now() - REC_LAST_TOUCH > 90000) return false;
  return document.body.classList.contains("in-lesson") || (typeof CUR_VIEW !== "undefined" && CUR_VIEW === "notebook");
}
setInterval(() => {
  if (!S || !recStudying()) return;
  recDay().t += 10; REC_UNSAVED += 10;
  if (REC_UNSAVED >= 60) { REC_UNSAVED = 0; save(); }
}, 10000);
addEventListener("visibilitychange", () => { if (document.hidden && REC_UNSAVED) { REC_UNSAVED = 0; save(); } });

/* learn.js の answer() から呼ぶ */
function recAnswer(ok){ const h = recDay(); h.q++; if (ok) h.c++; }
/* learn.js の renderResult() から呼ぶ */
function recScore(kind, name, pct){
  recState();
  S.scores.unshift({ d: today(), at: Date.now(), k: kind, n: name, p: pct });
  if (S.scores.length > 300) S.scores.length = 300;
}

/* ---------- 月の満ち欠け ----------
   その日の勉強時間で月が満ちる。0: 新月 / 1: 三日月 / 2: 半月 / 3: 十三夜 / 4: 満月 */
const PHASE_NAMES = ["新月", "三日月", "半月", "十三夜", "満月"];
const PHASE_MIN = [0, 1, 5, 10, 15];   // 分
function phaseOf(h){
  if (!h) return 0;
  const min = (h.t || 0) / 60;
  if (min >= 15) return 4;
  if (min >= 10) return 3;
  if (min >= 5) return 2;
  if (min >= 1 || (h.q || 0) > 0 || h.m) return 1;
  return 0;
}
/* 満ち欠けの絵（大きさ s）。満ちていない部分はうすく残す */
function moonSvg(ph, s, uid){
  const r = 10, id = "mp" + uid;
  const lit = ph === 4 ? `<circle cx="12" cy="12" r="${r}" style="fill:var(--moon)"/>`
    : ph === 0 ? ""
    : `<path d="${ph === 1 ? "M12 2a10 10 0 0 1 0 20a6.5 10 0 0 0 0 -20Z" : ph === 2 ? "M12 2a10 10 0 0 1 0 20Z" : "M12 2a10 10 0 0 1 0 20a5 10 0 0 1 0 -20Z"}" style="fill:var(--moon)"/>`;
  return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">
    ${ph === 4 ? `<defs><radialGradient id="${id}"><stop offset=".6" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><circle cx="12" cy="12" r="12" fill="url(#${id})"/>` : ""}
    <circle cx="12" cy="12" r="${r}" style="fill:var(--line)" opacity="${ph === 0 ? .55 : .9}"/>
    ${lit}</svg>`;
}

/* ---------- きろくのページ ---------- */
let REC_TAB = "cal", REC_MONTH = null;
function renderRecord(){
  recState();
  const tabs = [["cal", "カレンダー"], ["graph", "グラフ"], ["diary", "日記"], ["mag", "月刊誌"]];
  app.innerHTML = logo() + `<div class="h2" style="margin:4px 4px 0">きろく<small>Catatan Belajar</small></div>
    <div class="tabs ntabs rtabs">${tabs.map(([k, n]) => `<button data-rtab="${k}" class="${REC_TAB === k ? "on" : ""}">${n}</button>`).join("")}</div>
    ${REC_TAB === "mag" ? "" : missionCard()}
    <div id="rec-body">${REC_TAB === "cal" ? calHtml() : REC_TAB === "graph" ? graphHtml() : REC_TAB === "mag" ? magTabHtml() : diaryHtml()}</div>`;
  app.querySelectorAll("[data-rtab]").forEach(b => b.addEventListener("click", () => { REC_TAB = b.dataset.rtab; renderRecord(); }));
  bindMission(app);
  if (REC_TAB === "cal") bindCal();
  if (REC_TAB === "graph") bindGraph();
  if (REC_TAB === "mag") magBind(app);
}

/* カレンダー */
function calHtml(){
  const t = today();
  const m = REC_MONTH || t.slice(0, 7);
  const [y, mo] = m.split("-").map(Number);
  const first = new Date(y, mo - 1, 1), days = new Date(y, mo, 0).getDate();
  const lead = (first.getDay() + 6) % 7;   // 月曜はじまり
  let cells = "", studied = 0, full = 0, sec = 0;
  for (let i = 0; i < lead; i++) cells += `<div class="mc empty"></div>`;
  for (let d = 1; d <= days; d++) {
    const k = `${m}-${String(d).padStart(2, "0")}`, h = S.hist[k], ph = phaseOf(h);
    if (ph) studied++; if (ph === 4) full++; sec += h ? h.t || 0 : 0;
    const fut = k > t, vis = S.visits && S.visits[k];
    cells += `<button class="mc ${k === t ? "today" : ""} ${fut ? "fut" : ""}" data-day="${k}" ${fut ? "disabled" : ""}>
      <span class="mcd">${d}</span>${fut ? "" : moonSvg(ph, 26, k)}${!ph && vis && !fut ? `<i class="mvis" title="来た日"></i>` : ""}${h && h.m ? `<i class="mmis">${ic("spark")}</i>` : ""}</button>`;
  }
  const prev = ymd(new Date(y, mo - 2, 1)).slice(0, 7), next = ymd(new Date(y, mo, 1)).slice(0, 7);
  return `<div class="card">
    <div class="row" style="justify-content:space-between;align-items:center">
      <button class="btn ghost sm" id="cal-prev" aria-label="前の月">‹</button>
      <div class="h2" style="font-size:18px;margin:0">${y}年 ${mo}月</div>
      <button class="btn ghost sm" id="cal-next" aria-label="次の月" ${next > t.slice(0, 7) ? "disabled" : ""}>›</button></div>
    <div class="mcal">${["月", "火", "水", "木", "金", "土", "日"].map(w => `<div class="mw">${w}</div>`).join("")}${cells}</div>
    <div class="stats" style="margin-top:10px">
      <div class="stat"><b>${studied}</b><span>勉強した日</span></div>
      <div class="stat"><b>${full}</b><span>満月の日</span></div>
      <div class="stat"><b>${Math.round(sec / 60)}</b><span>合計（分）</span></div></div>
    <div class="mleg">${PHASE_NAMES.map((n, i) => `<span>${moonSvg(i, 18, "lg" + i)}${n}<small>${i === 0 ? "お休み" : i === 1 ? "少しでも" : PHASE_MIN[i] + "分〜"}</small></span>`).join("")}</div>
    <p class="sub" style="margin:8px 0 0;font-size:12px">その日に勉強した時間で月が満ちていくよ。小さな点は「来ただけの日」、${ic("spark")}は5分ミッションをやった日。</p>
  </div>`;
}
function bindCal(){
  const t = today(), m = REC_MONTH || t.slice(0, 7);
  const [y, mo] = m.split("-").map(Number);
  $("#cal-prev").addEventListener("click", () => { REC_MONTH = ymd(new Date(y, mo - 2, 1)).slice(0, 7); renderRecord(); });
  $("#cal-next").addEventListener("click", () => { REC_MONTH = ymd(new Date(y, mo, 1)).slice(0, 7); renderRecord(); });
  app.querySelectorAll("[data-day]").forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.day, h = S.hist[k] || { t: 0, q: 0, c: 0 }, ph = phaseOf(h);
    const sc = S.scores.filter(s => s.d === k);
    const words = Object.entries(S.learned).filter(([, d]) => d === k).map(([w]) => w);
    const dd = dOf(k);
    openModal(`<div style="text-align:center">${moonSvg(ph, 64, "big" + k)}</div>
      <div class="h2" style="text-align:center;font-size:18px">${dd.getMonth() + 1}月${dd.getDate()}日（${WD[dd.getDay()]}）・${PHASE_NAMES[ph]}</div>
      <div class="stats"><div class="stat"><b>${Math.round((h.t || 0) / 60)}</b><span>分</span></div>
        <div class="stat"><b>${h.q || 0}</b><span>解いた問題</span></div>
        <div class="stat"><b>${h.q ? Math.round((h.c || 0) / h.q * 100) : 0}<small>%</small></b><span>正解率</span></div></div>
      ${sc.length ? `<div class="sub" style="margin-top:10px">${sc.map(s => `${esc(s.n)} <b style="color:var(--moon)">${s.p}%</b>`).join("<br>")}</div>` : ""}
      ${words.length ? `<div class="sub" style="margin-top:8px">この日に覚えた単語 ${words.length}語：${esc(words.slice(0, 12).join("、"))}${words.length > 12 ? " ほか" : ""}</div>` : ""}
      ${h.m ? `<div class="sub" style="margin-top:8px">${ic("spark")}5分ミッションをやった日</div>` : ""}
      <button class="btn" style="margin-top:14px" data-close>とじる</button>`);
  }));
}

/* ---------- グラフ（1つのグラフに1つの量。色はテーマの月の色だけ） ---------- */
function barChart(id, items, unit, maxMin){
  // items: [{ label, v, sub }]
  const W = 320, H = 150, pl = 28, pr = 6, pt = 12, pb = 22;
  const max = Math.max(maxMin || 1, ...items.map(i => i.v));
  const step = niceStep(max), top = Math.ceil(max / step) * step;
  const bw = (W - pl - pr) / items.length, x = i => pl + i * bw + bw * .2, w = bw * .6;
  const y = v => pt + (H - pt - pb) * (1 - v / top);
  let g = "";
  for (let v = 0; v <= top; v += step) g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" class="cg"/><text x="${pl - 4}" y="${y(v) + 3}" class="ct" text-anchor="end">${v}</text>`;
  const bars = items.map((it, i) => {
    const h = Math.max(0, y(0) - y(it.v)), r = Math.min(4, h / 2, w / 2);
    const path = h > 0 ? `M${x(i)} ${y(0)}V${y(it.v) + r}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}V${y(0)}Z` : "";
    return `<g class="cbar" data-tip="${esc(it.sub || it.label)}：${it.v}${unit}">
      <rect x="${pl + i * bw}" y="${pt}" width="${bw}" height="${H - pt - pb}" fill="transparent"/>
      ${path ? `<path d="${path}" style="fill:var(--moon)" opacity="${it.dim ? .45 : .9}"/>` : ""}
      <text x="${x(i) + w / 2}" y="${H - 7}" class="ct ${it.hi ? "hi" : ""}" text-anchor="middle">${esc(it.label)}</text></g>`;
  }).join("");
  return `<svg id="${id}" class="chart" viewBox="0 0 ${W} ${H}" role="img">${g}<line x1="${pl}" x2="${W - pr}" y1="${y(0)}" y2="${y(0)}" class="cbase"/>${bars}</svg>`;
}
function niceStep(max){
  const raw = max / 4, p = Math.pow(10, Math.floor(Math.log10(raw || 1))), n = raw / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}
function lineChart(id, pts, opts){
  // pts: [{ x(0..1), v, tip }]  opts: { top, step, pass, labels:[[x, text]], dots, unit }
  const W = 320, H = 150, pl = 28, pr = 8, pt = 12, pb = 22;
  const top = opts.top, step = opts.step;
  const X = f => pl + (W - pl - pr) * f, Y = v => pt + (H - pt - pb) * (1 - v / top);
  let g = "";
  for (let v = 0; v <= top; v += step) g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" class="cg"/><text x="${pl - 4}" y="${Y(v) + 3}" class="ct" text-anchor="end">${v}</text>`;
  const lab = (opts.labels || []).map(([f, t]) => `<text x="${X(f)}" y="${H - 7}" class="ct" text-anchor="${f < .05 ? "start" : f > .95 ? "end" : "middle"}">${esc(t)}</text>`).join("");
  const pass = opts.pass != null ? `<line x1="${pl}" x2="${W - pr}" y1="${Y(opts.pass)}" y2="${Y(opts.pass)}" class="cpass"/>` : "";
  const d = pts.map((p, i) => `${i ? "L" : "M"}${X(p.x).toFixed(1)} ${Y(p.v).toFixed(1)}`).join("");
  const area = opts.area && pts.length > 1 ? `<path d="${d}L${X(pts[pts.length - 1].x)} ${Y(0)}L${X(pts[0].x)} ${Y(0)}Z" style="fill:var(--moon)" opacity=".12"/>` : "";
  const dots = opts.dots ? pts.map(p => `<g class="cbar" data-tip="${esc(p.tip)}"><circle cx="${X(p.x)}" cy="${Y(p.v)}" r="12" fill="transparent"/><circle cx="${X(p.x)}" cy="${Y(p.v)}" r="4" style="fill:var(--moon);stroke:var(--card)" stroke-width="2" ${p.dim ? 'opacity=".5"' : ""}/></g>`).join("") : "";
  const hits = !opts.dots ? pts.map((p, i) => { const x0 = i ? (X(pts[i - 1].x) + X(p.x)) / 2 : pl, x1 = i < pts.length - 1 ? (X(p.x) + X(pts[i + 1].x)) / 2 : W - pr; return `<g class="cbar" data-tip="${esc(p.tip)}" data-cx="${X(p.x)}" data-cy="${Y(p.v)}"><rect x="${x0}" y="${pt}" width="${Math.max(1, x1 - x0)}" height="${H - pt - pb}" fill="transparent"/></g>`; }).join("") : "";
  return `<svg id="${id}" class="chart" viewBox="0 0 ${W} ${H}" role="img">${g}<line x1="${pl}" x2="${W - pr}" y1="${Y(0)}" y2="${Y(0)}" class="cbase"/>${pass}${area}
    ${pts.length > 1 ? `<path d="${d}" fill="none" style="stroke:var(--moon)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` : ""}${dots}${hits}${opts.dots ? "" : `<circle class="cdot" r="4" cx="-20" cy="-20" style="fill:var(--moon);stroke:var(--card);display:none" stroke-width="2"/>`}${lab}</svg>`;
}
function graphHtml(){
  const t = today();
  /* 1. この7日の勉強時間（分） */
  const days7 = [...Array(7)].map((_, i) => addDays(t, i - 6));
  const b7 = days7.map(k => { const d = dOf(k); return { label: k === t ? "今日" : WD[d.getDay()], v: Math.round((S.hist[k] ? S.hist[k].t : 0) / 60), sub: `${d.getMonth() + 1}/${d.getDate()}（${WD[d.getDay()]}）`, hi: k === t }; });
  const sum7 = b7.reduce((a, b) => a + b.v, 0);
  /* 2. 週ごとの勉強時間（8週） */
  const mon = mondayOf(t);
  const weeks = [...Array(8)].map((_, i) => addDays(mon, (i - 7) * 7));
  const bw = weeks.map(w => { let s = 0; for (let i = 0; i < 7; i++) { const h = S.hist[addDays(w, i)]; s += h ? h.t || 0 : 0; } const d = dOf(w); return { label: `${d.getMonth() + 1}/${d.getDate()}`, v: Math.round(s / 60), sub: `${d.getMonth() + 1}/${d.getDate()}の週`, dim: w === mon }; });
  /* 3. 覚えた単語の数（はじめて覚えた日から今日まで） */
  const ld = Object.values(S.learned).filter(v => typeof v === "string").sort();
  let wordsHtml;
  if (ld.length) {
    const start = ld[0] < addDays(t, -89) ? addDays(t, -89) : ld[0];
    const span = Math.max(1, dayDiff(start, t));
    let base = ld.filter(d => d < start).length, idx = 0;
    const later = ld.filter(d => d >= start);
    const pts = [];
    for (let i = 0; i <= span; i++) {
      const k = addDays(start, i);
      while (idx < later.length && later[idx] <= k) { idx++; }
      const d = dOf(k);
      pts.push({ x: span ? i / span : 0, v: base + idx, tip: `${d.getMonth() + 1}/${d.getDate()}：${base + idx}語` });
    }
    const total = Object.keys(S.learned).length, top = Math.max(50, Math.ceil(total / 50) * 50);
    const sd = dOf(start);
    wordsHtml = lineChart("ch-words", pts, { top, step: niceStep(top), area: true, labels: [[0, `${sd.getMonth() + 1}/${sd.getDate()}`], [1, "今日"]] });
  } else wordsHtml = `<p class="sub">まだ覚えた単語がないよ。レッスンをクリアすると増えていく。</p>`;
  /* 4. テストの点数（新しい20回） */
  const sc = S.scores.slice(0, 20).reverse();
  const KN = { lesson: "レッスン", test: "章末テスト", note: "特訓", mission: "ミッション" };
  const scHtml = sc.length ? lineChart("ch-score", sc.map((s, i) => { const d = dOf(s.d); return { x: sc.length > 1 ? i / (sc.length - 1) : .5, v: s.p, tip: `${d.getMonth() + 1}/${d.getDate()} ${s.n}（${KN[s.k] || ""}）：${s.p}%`, dim: s.k !== "lesson" && s.k !== "test" }; }), { top: 100, step: 25, pass: 80, dots: true, labels: [[0, "前"], [1, "さいきん"]] })
    : `<p class="sub">レッスンやテストをやると、ここに点数がならぶよ。</p>`;
  const avg = sc.length ? Math.round(sc.reduce((a, s) => a + s.p, 0) / sc.length) : 0;
  return `
    <div class="card"><div class="gh"><b>この7日の勉強時間</b><span>合計 ${sum7} 分</span></div>
      ${barChart("ch-7", b7, "分", 15)}<div class="ctip" id="tip-7">棒をタップすると数字が出るよ</div></div>
    <div class="card"><div class="gh"><b>週ごとの勉強時間</b><span>8週ぶん</span></div>
      ${barChart("ch-w", bw, "分", 60)}<div class="ctip" id="tip-w">うすい棒は、まだ途中の今週</div></div>
    <div class="card"><div class="gh"><b>覚えた単語</b><span>いま ${Object.keys(S.learned).length} 語</span></div>
      ${wordsHtml}<div class="ctip" id="tip-words">${ld.length ? "グラフをタップすると、その日の数が出るよ" : ""}</div></div>
    <div class="card"><div class="gh"><b>テストの点数</b><span>${sc.length ? `さいきん${sc.length}回の平均 ${avg}%` : ""}</span></div>
      ${scHtml}<div class="ctip" id="tip-score">${sc.length ? "点線はクリアライン 70%。点をタップすると内容が出るよ（うすい点は特訓・ミッション）" : ""}</div></div>`;
}
function bindGraph(){
  const map = { "ch-7": "tip-7", "ch-w": "tip-w", "ch-words": "tip-words", "ch-score": "tip-score" };
  for (const [cid, tid] of Object.entries(map)) {
    const svg = document.getElementById(cid); if (!svg) continue;
    const show = g => {
      svg.querySelectorAll(".cbar.on").forEach(x => x.classList.remove("on"));
      g.classList.add("on");
      document.getElementById(tid).textContent = g.dataset.tip;
      const dot = svg.querySelector(".cdot");
      if (dot && g.dataset.cx) { dot.setAttribute("cx", g.dataset.cx); dot.setAttribute("cy", g.dataset.cy); dot.style.display = ""; }
    };
    svg.querySelectorAll(".cbar").forEach(g => { g.addEventListener("click", () => show(g)); g.addEventListener("pointerenter", () => show(g)); });
  }
}

/* ---------- Bulan の日記（1週間ごと。週がおわったら次に開いたときに書く） ---------- */
function weekStats(mon){
  let sec = 0, q = 0, c = 0, days = 0, full = 0, mis = 0;
  const per = [];
  for (let i = 0; i < 7; i++) {
    const k = addDays(mon, i), h = S.hist[k], ph = phaseOf(h);
    per.push(ph);
    if (h) { sec += h.t || 0; q += h.q || 0; c += h.c || 0; if (h.m) mis++; }
    if (ph) days++; if (ph === 4) full++;
  }
  const sun = addDays(mon, 6);
  const words = Object.entries(S.learned).filter(([, d]) => typeof d === "string" && d >= mon && d <= sun).map(([w]) => w);
  const sc = (S.scores || []).filter(s => s.d >= mon && s.d <= sun);
  const lessons = sc.filter(s => s.k === "lesson" && s.p >= 70).length;
  const tests = sc.filter(s => s.k === "test" && s.p >= 70).length;
  const best = sc.reduce((a, s) => (!a || s.p > a.p ? s : a), null);
  return { min: Math.round(sec / 60), q, c, days, full, mis, per, words, lessons, tests, best };
}
function hashStr(s){ let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
function writeDiary(mon){
  const w = weekStats(mon), prev = weekStats(addDays(mon, -7));
  const pick = (arr, salt) => arr[hashStr(mon + salt) % arr.length];
  const d = dOf(mon), e = dOf(addDays(mon, 6));
  const nth = Math.ceil(d.getDate() / 7);
  const weather = w.full >= 3 ? pick(["満月がいっぱいの週", "月が明るすぎて、眠れない週", "本のページがよく光った週"], "w")
    : w.days >= 5 ? pick(["月がよくのぼった週", "毎晩だれかが来てくれた週", "ろうそくがよく減った週"], "w")
    : w.days >= 2 ? pick(["ときどき月が出た週", "雲のあいだに月が見えた週", "しずかな週"], "w")
    : pick(["ほとんど新月の週", "本棚がちょっとさみしかった週", "ねむい週"], "w");
  const lines = [];
  lines.push(pick(["今週のきろく。……ちゃんと書くね。", "日記。わたししか読まないけど、きみには見せてあげる。", "今週も、ここで待ってた。", "ページをひらく。インクはまだ乾いてない。"], "a"));
  if (w.days === 7) lines.push(pick(["7日ぜんぶ来てくれた。……正直、ちょっとびっくりしてる。", "毎日来てくれた。わたし、まいにち少しだけ早起きしてた。"], "b"));
  else if (w.days >= 4) lines.push(`${w.days}日、来て勉強してくれた。${pick(["ちょうどいいペース。無理してないのが、いい。", "えらい。……言わせないで。", "そのくらいが、長つづきするんだって。"], "b")}`);
  else if (w.days >= 1) lines.push(`勉強した日は${w.days}日。${pick(["いそがしかったのかな。来てくれた日のことは、ちゃんと覚えてる。", "少しでも、ゼロじゃない。それで十分。", "月は欠けても、また満ちるから。"], "b")}`);
  else lines.push(pick(["今週は会えなかった。……べつに、さみしくなんかない。本、読んでたし。", "今週はお休み。そういう週もある。来週、5分だけでいいから来て。"], "b"));
  if (w.min) lines.push(`ぜんぶで${w.min}分。${w.full ? `満月の日が${w.full}日あった。` : ""}${prev.min && w.min > prev.min ? pick(["先週より長い。のびてる。", `先週より${w.min - prev.min}分多い。……見てたよ。`], "c") : ""}`);
  if (w.words.length) lines.push(`覚えた単語は${w.words.length}語。${pick(["お気に入りは", "わたしが好きなのは", "今週いちばん響きがよかったのは"], "d")}「${w.words[hashStr(mon) % w.words.length]}」。`);
  if (w.lessons) lines.push(`本を${w.lessons}冊、読みおえた。${w.tests ? `章末テストにも合格した。……ほんとに、すごい。` : ""}`);
  else if (w.tests) lines.push("章末テストに合格した。棚がひとつ、ひらいた。");
  if (w.q) lines.push(`問題は${w.q}問といて、正解は${Math.round(w.c / w.q * 100)}%。${w.c / w.q >= .9 ? "ほぼ満点。こわいくらい。" : w.c / w.q >= .7 ? "まちがえたところは、苦手ノートに入れておいた。" : "まちがえるのは、覚える途中ってこと。"}`);
  if (w.mis) lines.push(`つかれた日にも、5分ミッションを${w.mis}回やってた。そういうの、ちゃんと見てる。`);
  lines.push(pick(["来週も、ここで待ってる。Sampai jumpa.", "おやすみ。Selamat tidur.", "また来週。……来てね。", "Semangat. がんばって、って意味。……わたしも言ってみたかっただけ。"], "z"));
  return { title: `${d.getMonth() + 1}月 第${nth}週（${d.getMonth() + 1}/${d.getDate()}〜${e.getMonth() + 1}/${e.getDate()}）`, weather, text: lines.join("\n"), per: w.per, at: today() };
}
/* 終わった週で、まだ書いていない週の日記を書く（はじめて記録した週から） */
function catchUpDiary(){
  recState();
  const keys = [...Object.keys(S.hist), ...Object.values(S.learned).filter(v => typeof v === "string")].sort();
  if (!keys.length) return 0;
  const cur = mondayOf(today());
  let wk = mondayOf(keys[0]), n = 0;
  while (wk < cur && n < 60) {
    if (!S.diary[wk]) { const s = weekStats(wk); if (s.days || s.words.length || dOf(wk) >= dOf(mondayOf(keys[0]))) { S.diary[wk] = writeDiary(wk); n++; } }
    wk = addDays(wk, 7);
  }
  if (n) save();
  return n;
}
function diaryHtml(){
  catchUpDiary();
  const cur = mondayOf(today()), w = weekStats(cur);
  const entries = Object.entries(S.diary).sort((a, b) => b[0].localeCompare(a[0]));
  const strip = per => `<div class="dstrip">${per.map((p, i) => `<span>${moonSvg(p, 18, "ds" + i + Math.random().toString(36).slice(2, 6))}<small>${["月", "火", "水", "木", "金", "土", "日"][i]}</small></span>`).join("")}</div>`;
  return `<div class="card diary now"><div class="dhead"><b>今週（書きかけ）</b><span>日曜がおわったら書くね</span></div>
      ${strip(w.per)}<p class="sub" style="margin:6px 0 0">いまのところ：${w.days}日・${w.min}分・覚えた単語 ${w.words.length}語</p></div>
    ${entries.length ? entries.map(([, e]) => `<div class="card diary"><div class="dhead"><b>${esc(e.title)}</b><span>${esc(e.weather)}</span></div>
      ${strip(e.per || [])}<p class="dtext">${esc(e.text).replace(/\n/g, "<br>")}</p><div class="dsign">— Bulan</div></div>`).join("")
      : `<p class="sub" style="text-align:center;margin:16px">まだ日記はないよ。1週間たったら、最初のページを書くね。</p>`}`;
}

/* ---------- 今日の5分ミッション（苦手な単語から3問。つかれた日でもこれだけで今日の月が灯る） ---------- */
function missionWords(){
  ensureLearnState();
  const all = ALL_WORDS(), seen = new Set();
  const by = w => all.find(x => x.w === w);
  const weak = Object.entries(S.weak).sort((a, b) => b[1] - a[1]).map(([w]) => by(w));
  const marked = Object.keys(S.marks.w).filter(isMarkedW).map(by);
  const learned = shuffle(Object.keys(S.learned)).map(by);
  const out = [];
  for (const w of [...shuffle(weak.slice(0, 8)), ...shuffle(marked), ...learned]) { if (w && !seen.has(w.w)) { seen.add(w.w); out.push(w); } if (out.length >= 3) break; }
  return out;
}
const missionDone = () => !!(S.hist && S.hist[today()] && S.hist[today()].m);
function missionCard(){
  const done = missionDone(), ws = missionWords(), from = Object.keys(S.weak).length ? "苦手な単語" : "覚えた単語";
  if (!done && ws.length < 3) return "";
  return `<div class="card mission ${done ? "done" : ""}"><div class="row" style="align-items:center;gap:10px">
    <div class="mi">${moonSvg(done ? 4 : 1, 34, "mis")}</div>
    <div class="grow"><b>今日の5分ミッション</b><div class="sub" style="font-size:12px">${done ? "今日はクリア。……おつかれさま。" : `${from}から3問だけ。つかれた日でも、これで今日の月が灯るよ`}</div></div>
    <button class="btn sm" id="mission-go">${done ? "もう一回" : "やる"}</button></div></div>`;
}
function bindMission(root){
  const b = root.querySelector("#mission-go");
  b && b.addEventListener("click", startMission);
}
function startMission(){
  if (bondAsk(() => startMission())) return;
  ensureLearnState();
  const all = ALL_WORDS(), ws = missionWords();
  if (ws.length < 3) return toast("覚えた単語が3つ以上になったら、ミッションができるよ");
  const qs = ws.map(w => wordQ(w, all, ["id2ja", "ja2id", "listen"]));
  const l = { id: "mission", title: "今日の5分ミッション", sub: "Misi Hari Ini", talk: [], words: [], grammar: [] };
  L = { mode: "note", mission: true, id: "mission", lesson: l, step: "quiz", talkI: 0, cardI: 0, gI: 0, qs, qI: 0, correct: 0, miss: [], missG: [] };
  document.body.classList.add("in-lesson");
  renderLesson();
}

/* ホームに出す「今週の月」 */
function homeWeekMoons(){
  recState();
  const t = today(), mon = mondayOf(t);
  return `<button class="hweek" id="h-record" aria-label="きろくを見る">${[...Array(7)].map((_, i) => { const k = addDays(mon, i); return `<span class="${k === t ? "today" : ""}">${k > t ? moonSvg(0, 22, "hw" + i).replace('opacity="0.55"', 'opacity=".25"') : moonSvg(phaseOf(S.hist[k]), 22, "hw" + i)}<small>${["月", "火", "水", "木", "金", "土", "日"][i]}</small></span>`; }).join("")}<em>きろく ›</em></button>`;
}

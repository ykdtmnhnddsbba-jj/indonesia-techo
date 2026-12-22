/* =========================================================
   月下図書室：星座づくり（夜空）
   - 覚えた単語（S.learned）1つが星1つ。1レッスン＝1つの星座（形は data/sky.js）。灯った星は消えない
   - 明るさは js/level.js の段（銅→銀→金→月光）
   - 記録（S）には何も足さない。「もう見た星」だけ、その端末の localStorage "indonesia.sky" に置く
   - 入口: homeSky()（ホーム）／ skyResult()（結果の画面）／ openSky(レッスンID)
   - 描くのは canvas。動かない絵は1枚にためておき、またたきだけを重ねる
   ========================================================= */
"use strict";
const SKY_W = 1200, SKY_TOP = 1790, SKY_H = 2030, SKY_CELL = 200, SKY_ROW = 222;   // 空の大きさ（6×8マス。47の星座と月）
const skyRnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const skyLv = (s, w) => typeof wordLevel === "function" ? wordLevel(s, w) : s.learned && s.learned[w] ? 1 : 0;
// 星座の一覧。下の左から、章の順に折り返しながら上へのぼる
const SKY = once(() => {
  const list = DATA.lessons.filter(l => SKY_DATA[l.id]).map((l, i) => {
    const [name, idn, st, ln, fig] = SKY_DATA[l.id], row = Math.floor(i / 6), col = row % 2 ? 5 - i % 6 : i % 6;
    const size = 142 + skyRnd(i) * 22, a = (skyRnd(i + 90) - .5) * .28, cos = Math.cos(a), sin = Math.sin(a);
    const cx = (col + .5) * SKY_CELL + (skyRnd(i + 30) - .5) * 30, cy = SKY_TOP - (row + .5) * SKY_ROW + (skyRnd(i + 60) - .5) * 34 + (col % 2 ? 17 : -17);
    const pts = st.split(" ").map(p => p.split(",").map(Number));
    return { id: l.id, i, name, idn, fig, pts, cx, cy, k: size / 100, a, lesson: l,
      links: ln.split(",").flatMap(c => { const n = c.split("-").map(Number); return n.slice(1).map((b, j) => [n[j], b]); }),
      stars: l.words.map((w, j) => { const x = (pts[j][0] - 50) * size / 100, y = (pts[j][1] - 50) * size / 100; return { w, x: cx + x * cos - y * sin, y: cy + x * sin + y * cos }; }) };
  });
  return list;
});
const skyOf = id => SKY().find(c => c.id === id);
const skyDone = (s, c) => c.lesson.words.every(w => s.learned && s.learned[w.w]);
const skyLit = (s, c) => c.lesson.words.filter(w => s.learned && s.learned[w.w]).length;
const skyDoneN = s => SKY().filter(c => skyDone(s, c)).length;
const skyWords = s => SKY().flatMap(c => c.lesson.words).filter(w => s.learned && s.learned[w.w]).map(w => w.w);
const skyName = c => `${c.name}座`;

/* ---------- 端末だけの記録（もう見た星） ---------- */
const SKY_KEY = "indonesia.sky";
function skySeen(){ try { return new Set(JSON.parse(localStorage.getItem(SKY_KEY) || "[]")); } catch (e) { return new Set(); } }
function skySaveSeen(){ try { localStorage.setItem(SKY_KEY, JSON.stringify(skyWords(S))); } catch (e) {} }

/* ---------- 実績 ---------- */
function skyBadges(){
  const n = SKY().length;
  return [["sky1", "⭐", "はじめての星座", "星座を1つ完成させる", "bronze", 1], ["sky10", "🌠", "星をつなぐ人", "星座を10個完成させる", "bronze", 10],
    ["sky25", "🌌", "夜空の地図", "星座を25個完成させる", "silver", 25], ["skyAll", "🌌", "満天の図書室", `${n}個の星座をぜんぶ完成させる`, "gold", n]]
    .map(([id, ic, n, d, t, need]) => { const p = s => [skyDoneN(s), need]; return { id, ic, n, d, t, cat: "collect", p, ok: s => p(s)[0] >= need }; });
}

/* ---------- ホームの入口 ---------- */
let SKY_SNAP = null;   // 結果の画面で「いま灯った星」を出すための、前の状態
function homeSky(){
  const now = skyWords(S), seen = skySeen(), fresh = now.filter(w => !seen.has(w)).length;
  SKY_SNAP = new Set(now);
  return `<button class="hweek sky-row" id="h-sky">${ic("galaxy")}<span style="display:inline">夜空　星 <b>${now.length}</b>　星座 <b>${skyDoneN(S)}</b></span><em>${fresh ? `新しい星 ${fresh} ›` : "見る ›"}</em></button>`;
}
function bindHomeSky(){ const b = $("#h-sky"); b && b.addEventListener("click", () => openSky()); }

/* ---------- 結果の画面 ---------- */
function skySvg(c, isNew){
  const lit = c.lesson.words.map(w => !!S.learned[w.w]), done = lit.every(Boolean); let k = 0;
  return `<svg viewBox="-4 -4 108 108" aria-hidden="true">${done ? `<path class="art" d="${c.fig}" fill="none" stroke="var(--accent)" stroke-width="1.100" opacity=".7"/>` : ""}
    ${c.links.filter(([a, b]) => lit[a] && lit[b]).map(([a, b]) => `<line x1="${c.pts[a][0]}" y1="${c.pts[a][1]}" x2="${c.pts[b][0]}" y2="${c.pts[b][1]}" stroke="var(--moon)" stroke-width=".9" opacity=".6"/>`).join("")}
    ${c.pts.map(([x, y], j) => lit[j] ? `<g${isNew(c.lesson.words[j].w) ? ` class="new" style="animation-delay:${(k++ * .16).toFixed(2)}s"` : ""}><circle cx="${x}" cy="${y}" r="5.500" fill="var(--moon)" opacity=".2"/><circle cx="${x}" cy="${y}" r="2.600" fill="#fffaf0"/></g>`
      : `<circle cx="${x}" cy="${y}" r="1.800" fill="none" stroke="var(--sub)" stroke-width=".7" opacity=".6"/>`).join("")}</svg>`;
}
function skyResult(){
  const now = skyWords(S), old = SKY_SNAP || new Set(now), fresh = new Set(now.filter(w => !old.has(w)));
  SKY_SNAP = new Set(now);
  if (!fresh.size) return "";
  const cs = SKY().filter(c => c.lesson.words.some(w => fresh.has(w.w))), done = cs.filter(c => skyDone(S, c)), c = done[0] || cs[0];
  return `<div class="card sky-res" data-sky="${c.id}"><div class="figs">${[...done, ...cs.filter(x => !done.includes(x))].slice(0, 3).map(x => skySvg(x, w => fresh.has(w))).join("")}</div>
    <div style="color:var(--moon);font-weight:700;margin-top:6px">${done.length ? `「${esc(skyName(c))}」が完成した` : `夜空に星が ${fresh.size}つ灯った`}</div>
    <div class="sub">${done.length ? `夜空に星が ${fresh.size}つ灯った` : `あと ${c.pts.length - skyLit(S, c)}つで、何かの星座になる`}</div>
    <button class="btn ghost" id="r-sky" style="margin-top:10px;padding:11px">夜空を見る</button></div>`;
}
function bindSkyResult(){ const b = $("#r-sky"); b && b.addEventListener("click", () => { const id = b.closest("[data-sky]").dataset.sky; exitLesson("home"); openSky(id); }); }

/* ---------- 夜空の画面 ---------- */
let SV = null;
const SKY_STAR = [null, { c: "#ffe9cf", r: 5 }, { c: "#eaf1ff", r: 6 }, { c: "#ffd982", r: 7, sp: 15 }, { c: "#e2d2ff", r: 8, sp: 25 }];
const skyMix = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); return c; };
// 星の絵（段ごとに1枚。大きさは光もふくめて 128）
const SKY_SPR = once(() => SKY_STAR.map(s => s && skyMix(128, 128, g => {
  const glow = (r, a) => { const d = g.createRadialGradient(64, 64, 0, 64, 64, r); d.addColorStop(0, s.c); d.addColorStop(.25, s.c + "77"); d.addColorStop(1, s.c + "00"); g.globalAlpha = a; g.fillStyle = d; g.fillRect(0, 0, 128, 128); };
  glow(s.r * 6.500, .5); glow(s.r * 2.600, 1);
  if (s.sp) for (const [dx, dy] of [[1, 0], [0, 1]]) {
    const L = s.sp * 2.300, d = g.createLinearGradient(64 - dx * L, 64 - dy * L, 64 + dx * L, 64 + dy * L);
    d.addColorStop(0, s.c + "00"); d.addColorStop(.5, "#fff"); d.addColorStop(1, s.c + "00"); g.globalAlpha = .9; g.fillStyle = d;
    dx ? g.fillRect(64 - L, 63, L * 2, 2) : g.fillRect(63, 64 - L, 2, L * 2);
  }
  g.globalAlpha = 1; g.fillStyle = "#fff"; g.beginPath(); g.arc(64, 64, s.r * .8, 0, 7); g.fill();
})));
// 天の川。横に広い画面でも切れないように、空の左右に半分ずつ広く描く
const SKY_MILK = once(() => skyMix(600, 460, g => {
  const blob = (x, y, r, col, a) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, col); d.addColorStop(1, col.slice(0, 7) + "00"); g.globalAlpha = a; g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const at = t => [90 + t * 420 + Math.sin(t * 7) * 24, 440 - t * 430];
  for (let i = 0; i < 90; i++) { const [x, y] = at(i / 89); blob(x + (skyRnd(i) - .5) * 70, y + (skyRnd(i + 7) - .5) * 70, 34 + skyRnd(i + 3) * 46, ["#7d6ad0", "#4f63b8", "#a86aa8", "#c8b4e8"][i % 4], .085); }
}));

function openSky(id){
  if (SV) return;
  const el = h(`<div id="skyview" role="dialog" aria-label="夜空"><canvas></canvas>
    <div class="sky-top"><button id="sk-x" aria-label="とじる">✕</button><div class="sky-n"></div><button id="sk-play">ふりかえる</button></div>
    <div class="sky-cap" aria-live="polite"></div><div class="sky-sheet"></div></div>`).firstElementChild;
  const back = scrollY;
  document.body.append(el); document.body.classList.add("in-sky");
  const seen = skySeen(), now = skyWords(S), fresh = now.filter(w => !seen.has(w));
  SV = { el, back, cv: el.querySelector("canvas"), cam: { x: 0, y: 0, z: 1 }, sel: null, off: new Set(), pops: [], dirty: true, raf: 0, last: 0, ptr: new Map(),
    calm: matchMedia("(prefers-reduced-motion:reduce)").matches || (S.settings && S.settings.motion === false) };
  SV.g = SV.cv.getContext("2d"); SV.base = document.createElement("canvas");
  skyCount(); skyResize(); SV.cam = skyFit();
  $("#sk-x").addEventListener("click", closeSky);
  $("#sk-play").addEventListener("click", () => SV.play ? skyStop() : skyReplay());
  addEventListener("resize", skyResize); addEventListener("keydown", skyKey); document.addEventListener("visibilitychange", skyKick);
  skyPointers(); skySaveSeen();
  if (fresh.length) {
    const first = !seen.size && fresh.length > 11;
    skyPlay(fresh, first ? 5000 : Math.min(3200, 400 + fresh.length * 260), () => first ? `これまでに覚えた <b>${now.length}</b> 語が、星になったよ` : `新しい星が <b>${fresh.length}</b>つ`,
      () => { const c = SKY().filter(c => skyDone(S, c) && c.lesson.words.some(w => fresh.includes(w.w))).pop(); if (id || (!first && c)) skySelect(id || c.id); else skyHint(); });
  } else id ? skySelect(id) : skyHint();
  skyKick();
}
function closeSky(){
  if (!SV) return;
  const y = SV.back; cancelAnimationFrame(SV.raf); SV.el.remove(); SV = null;
  removeEventListener("resize", skyResize); removeEventListener("keydown", skyKey); document.removeEventListener("visibilitychange", skyKick);
  document.body.classList.remove("in-sky");
  if (CUR_VIEW === "home" && !document.body.classList.contains("in-lesson")) { const b = $("#h-sky em"); if (b) b.textContent = "見る ›"; }
  scrollTo(0, y);
}
const skyKey = e => { if (e.key === "Escape") SV.sel ? skySelect(null) : closeSky(); };
const skyCap = t => { if (SV) SV.el.querySelector(".sky-cap").innerHTML = t; };
const skyHint = () => skyCap(skyWords(S).length ? `<small>星座をタップすると、近くで見られるよ。<br>正解を重ねた単語の星は、もっと明るくなる</small>` : `<small>単語を1つ覚えると、ここに星が1つ灯るよ</small>`);
function skyCount(){
  const all = SKY().reduce((a, c) => a + c.pts.length, 0);
  const n = skyWords(S).filter(w => !SV.off.has(w)).length, d = SKY().filter(c => c.lesson.words.every(w => S.learned[w.w] && !SV.off.has(w.w))).length;
  SV.prog = n / all; SV.full = d === SKY().length;
  SV.el.querySelector(".sky-n").innerHTML = `星 <b>${n}</b> / ${all}　星座 <b>${d}</b> / ${SKY().length}`;
}

/* 画面の大きさとカメラ（x,y＝画面のまんなかに来る空の場所、z＝倍率） */
function skyResize(){
  if (!SV) return;
  const dpr = Math.min(devicePixelRatio || 1, 2.500), w = SV.el.clientWidth, h = SV.el.clientHeight;
  SV.w = w; SV.h = h; SV.dpr = dpr;
  for (const c of [SV.cv, SV.base]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
  if (SV.cam.z !== 1) SV.cam = SV.sel ? skyNear(SV.sel) : skyFit();
  SV.dirty = true; skyKick();
}
function skyFit(){ const z = Math.min(SV.w / SKY_W, (SV.h - 84) / SKY_H); return { x: SKY_W / 2, y: SKY_H - SV.h / 2 / z, z }; }
function skyNear(c){
  const sh = SV.el.querySelector(".sky-sheet").offsetHeight, top = 66, room = Math.max(160, SV.h - sh - top), z = Math.min(SV.w * .95, room * .92, 560) / 185;
  return { x: c.cx, y: c.cy + (SV.h / 2 - top - room / 2) / z, z };
}
function skyMove(to){
  SV.from = SV.calm ? null : { ...SV.cam }; SV.to = to; SV.t0 = performance.now();
  if (SV.calm) { SV.cam = to; SV.to = null; }
  SV.dirty = true; skyKick();
}
function skyClamp(){
  const f = skyFit(), c = SV.cam;
  c.z = Math.min(5, Math.max(f.z, c.z));
  const hw = Math.min(SKY_W / 2, SV.w / 2 / c.z), hh = SV.h / 2 / c.z;
  c.x = Math.min(SKY_W - hw, Math.max(hw, c.x)); c.y = c.z <= f.z * 1.02 ? f.y : Math.min(SKY_H - hh + 60 / c.z, Math.max(hh - 62 / c.z, c.y));
}

/* ---------- 描く ---------- */
function skyKick(){ if (SV && !SV.raf && !document.hidden) SV.raf = requestAnimationFrame(skyFrame); }
function skyFrame(t){
  if (!SV) return;
  SV.raf = 0;
  if (document.hidden) return;
  const busy = SV.to || SV.play || SV.pops.length || SV.dirty;
  if (!busy && t - SV.last < 48) return skyKick();   // またたきだけのときは1秒20コマ
  SV.last = t;
  if (SV.to) {
    const p = Math.min(1, (t - SV.t0) / 620), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, a = SV.from, b = SV.to;
    SV.cam = { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, z: a.z * Math.pow(b.z / a.z, e) };
    if (p >= 1) SV.to = null; SV.dirty = true;
  }
  if (SV.play) skyStep(t);
  if (!SV) return;
  if (SV.dirty) { skyBase(); SV.dirty = false; }
  const g = SV.g, { dpr } = SV; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(SV.base, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!SV.calm) skyTwinkle(g, t);
  SV.pops = SV.pops.filter(p => t - p.t < 900);
  for (const p of SV.pops) {
    const k = Math.max(0, (t - p.t) / 900), [x, y] = skyXY(p.s), r = 10 + k * 26 * Math.max(1, SV.cam.z);
    g.globalAlpha = 1 - k; g.strokeStyle = "#fff3cf"; g.lineWidth = 1.500; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
    skySprite(g, 4, x, y, 1 + (1 - k) * 1.400);
  }
  g.globalAlpha = 1;
  if (!SV.calm || SV.to || SV.play || SV.pops.length || SV.dirty) skyKick();
}
const skyXY = s => [(s.x - SV.cam.x) * SV.cam.z + SV.w / 2, (s.y - SV.cam.y) * SV.cam.z + SV.h / 2];
const skyScale = () => Math.min(1, .2 + SV.cam.z * .42);
function skySprite(g, lv, x, y, k){ const d = 128 * skyScale() * (k || 1); g.drawImage(SKY_SPR()[lv], x - d / 2, y - d / 2, d, d); }
function skyTwinkle(g, t){
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < SV.tw.length; i++) { const s = SV.tw[i], a = Math.sin(t / (620 + i % 7 * 130) + i * 2.100); if (a > .2) { g.globalAlpha = (a - .2) * .75; skySprite(g, s[2], s[0], s[1], 1.150); } }
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
}
function skyBase(){
  const g = SV.base.getContext("2d"), { w, h: H, dpr, cam } = SV, z = cam.z;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = 1;
  const X = x => (x - cam.x) * z + w / 2, Y = y => (y - cam.y) * z + H / 2;
  const bg = g.createLinearGradient(0, Y(0), 0, Y(SKY_TOP + 60));
  bg.addColorStop(0, "#070617"); bg.addColorStop(.55, "#120d2c"); bg.addColorStop(.85, "#251a48"); bg.addColorStop(1, "#4a3266");
  g.fillStyle = bg; g.fillRect(0, 0, w, H);
  // 天の川と細かい星: 覚えた数がふえるほど、濃く、多くなる
  g.globalAlpha = .22 + .78 * Math.sqrt(SV.prog); g.drawImage(SKY_MILK(), X(-600), Y(0), 2400 * z, SKY_H * z);
  g.fillStyle = "#e9e2ff";
  for (let i = 0, n = 90 + 420 * SV.prog; i < n; i++) { const x = X(-600 + skyRnd(i + 1000) * 2400), y = Y(skyRnd(i + 2000) * 1840); if (x < 0 || y < 0 || x > w || y > H) continue; const r = .7 + skyRnd(i + 3000) * .9; g.globalAlpha = .2 + skyRnd(i + 4000) * .4; g.fillRect(x, y, r, r); }
  for (let i = 0, n = 700 * SV.prog; i < n; i++) {   // 天の川の中の星くず
    const t = skyRnd(i + 200), s = (skyRnd(i + 300) + skyRnd(i + 400) + skyRnd(i + 500) - 1.500) * 360, x = X(-240 + t * 1680 + Math.sin(t * 7) * 96 + s), y = Y(1940 - t * 1900 + s * .8);
    if (x > 0 && y > 0 && x < w && y < H) { g.globalAlpha = .25 + skyRnd(i + 600) * .5; g.fillRect(x, y, 1, 1); }
  }
  skyMoon(g, X(100), Y(110), 46 * z);
  // 星座
  SV.tw = [];
  for (const c of SKY()) {
    const cx = X(c.cx), cy = Y(c.cy), rr = 110 * z;
    if (cx < -rr || cy < -rr || cx > w + rr || cy > H + rr) continue;
    const lit = c.stars.map(s => SV.off.has(s.w.w) ? 0 : skyLv(S, s.w.w)), done = lit.every(Boolean), sel = SV.sel === c;
    if (done) {
      const d = g.createRadialGradient(cx, cy, 0, cx, cy, rr); d.addColorStop(0, "rgba(150,120,230,.34)"); d.addColorStop(1, "rgba(150,120,230,0)");
      g.globalAlpha = 1; g.fillStyle = d; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      g.save(); g.translate(cx, cy); g.rotate(c.a); g.scale(c.k * z, c.k * z); g.translate(-50, -50);
      c.path = c.path || new Path2D(c.fig);
      g.globalAlpha = sel ? .85 : .75; g.strokeStyle = "#b39df0"; g.lineWidth = Math.max(.7, Math.min(1.400, .8 * z)) / (c.k * z); g.lineJoin = g.lineCap = "round"; g.stroke(c.path); g.restore();
    }
    g.strokeStyle = "#f3e2b4"; g.lineWidth = Math.max(.7, Math.min(1.500, z)); g.globalAlpha = done ? .8 : .36; g.beginPath();
    for (const [a, b] of c.links) if (lit[a] && lit[b]) { g.moveTo(X(c.stars[a].x), Y(c.stars[a].y)); g.lineTo(X(c.stars[b].x), Y(c.stars[b].y)); }
    g.stroke();
    c.stars.forEach((s, j) => {
      const x = X(s.x), y = Y(s.y);
      if (lit[j]) { g.globalAlpha = 1; skySprite(g, lit[j], x, y); if (SV.tw.length < 60 && (z > 1 || (c.i * 7 + j) % 5 === 0)) SV.tw.push([x, y, lit[j]]); }
      else { g.globalAlpha = sel ? .8 : .42; g.strokeStyle = "#a99bd0"; g.lineWidth = 1; g.beginPath(); g.arc(x, y, Math.max(1, Math.min(4, 2.400 * z)), 0, 7); g.stroke(); }
    });
    if (done && z > .75 && !sel) { g.globalAlpha = .85; g.fillStyle = "#efdcae"; g.font = "13px system-ui,sans-serif"; g.textAlign = "center"; g.fillText(skyName(c), cx, cy + 92 * z); }
  }
  skyGround(g, X, Y, z); g.globalAlpha = 1;
}
// 月。47の星座がぜんぶそろうと満月になる
function skyMoon(g, x, y, r){
  const d = g.createRadialGradient(x, y, 0, x, y, r * 3); d.addColorStop(0, "rgba(255,238,190,.42)"); d.addColorStop(1, "rgba(255,238,190,0)");
  g.globalAlpha = 1; g.fillStyle = d; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  g.fillStyle = "#f7e8bd"; g.beginPath();
  if (SV.full) g.arc(x, y, r, 0, 7);
  else { g.arc(x, y, r, -1.900, 1.250, true); const a = [x + r * Math.cos(1.250), y + r * Math.sin(1.250)], b = [x + r * Math.cos(-1.900), y + r * Math.sin(-1.900)]; g.quadraticCurveTo(x - r * .55 + (a[0] - x) * .1, y + r * .22, b[0], b[1]); }
  g.fill();
}
// 地面: 図書室の屋根と木、窓あかり、月を見ている黒猫
const SKY_LIB = once(() => new Path2D("M330 1840V1716H392V1690L420 1660L448 1690V1716H500V1700H520C520 1640 560 1612 596 1608V1586H604V1608C640 1612 680 1640 680 1700H700V1716H752V1690L780 1660L808 1690V1716H870V1840Z"));
const SKY_CAT = once(() => new Path2D("M716 1716C706 1700 712 1684 722 1680L721 1668L728 1674H735L742 1667L742 1680C746 1688 742 1694 740 1697C748 1702 750 1710 749 1716ZM716 1716C704 1716 700 1704 706 1698L709 1700C706 1706 710 1710 718 1711Z"));
function skyGround(g, X, Y, z){
  if (Y(SKY_H - 280) > SV.h) return;
  g.save(); g.translate(X(0), Y(SKY_H - 1840)); g.scale(z, z); g.globalAlpha = 1;
  g.fillStyle = "#1a1233"; g.beginPath(); g.moveTo(-900, 1760);
  for (let x = -900; x <= 2100; x += 50) g.lineTo(x, 1728 + Math.sin(x / 170) * 16 + Math.sin(x / 61) * 7);
  g.lineTo(2100, 2600); g.lineTo(-900, 2600); g.fill();
  g.fillStyle = "#0c0819";
  for (let i = 0; i < 34; i++) { const x = -860 + i * 88 + skyRnd(i + 40) * 40; if (x > 290 && x < 910) continue; const t = 62 + skyRnd(i + 50) * 64; g.beginPath(); g.moveTo(x, 1800 - t - 24); g.quadraticCurveTo(x + 12, 1800 - t * .4, x + 27, 1830); g.lineTo(x - 27, 1830); g.quadraticCurveTo(x - 12, 1800 - t * .4, x, 1800 - t - 24); g.fill(); }
  g.fillRect(-900, 1800, 3000, 900); g.fill(SKY_LIB()); g.fill(SKY_CAT());
  g.fillStyle = "#ffcf86"; g.shadowColor = "#ffb45e"; g.shadowBlur = 14 * z * SV.dpr;
  for (const x of [362, 420, 478, 722, 780, 838]) { g.beginPath(); g.moveTo(x - 9, 1786); g.lineTo(x - 9, 1752); g.arc(x, 1752, 9, Math.PI, 0); g.lineTo(x + 9, 1786); g.fill(); }
  g.beginPath(); g.moveTo(578, 1840); g.lineTo(578, 1772); g.arc(600, 1772, 22, Math.PI, 0); g.lineTo(622, 1840); g.fill();
  g.beginPath(); g.arc(600, 1672, 15, 0, 7); g.fill();
  g.restore();
}

/* ---------- 星が順に灯る（新しい星・ふりかえり） ---------- */
function skyPlay(words, ms, cap, end){
  if (SV.calm) { skyCap(cap(words.length - 1)); SV.dirty = true; return end && end(); }
  SV.off = new Set(words); SV.play = { words, ms, cap, end, i: 0, t0: 0 }; SV.dirty = true; skyCount(); skyKick();
}
function skyStep(t){
  const p = SV.play; if (!p.t0) p.t0 = t + 500;
  const n = Math.max(0, Math.min(p.words.length, Math.ceil((t - p.t0) / p.ms * p.words.length)));
  if (n > p.i) {
    const at = SV.at = SV.at || new Map(SKY().flatMap(c => c.stars.map(s => [s.w.w, s])));
    for (; p.i < n; p.i++) { SV.off.delete(p.words[p.i]); if (at.has(p.words[p.i])) SV.pops.push({ s: at.get(p.words[p.i]), t }); }
    if (SV.pops.length > 24) SV.pops.splice(0, SV.pops.length - 24);
    skyCap(p.cap(p.i - 1)); skyCount(); SV.dirty = true;
  }
  if (p.i >= p.words.length && t > p.t0 + p.ms + 1100) { SV.play = null; skyPlayBtn(); p.end && p.end(); }
}
const skyPlayBtn = () => { $("#sk-play").textContent = SV.play ? "とめる" : "ふりかえる"; };
function skyStop(){ SV.play = null; SV.off.clear(); SV.dirty = true; skyCount(); skyPlayBtn(); skyHint(); skyKick(); }
/* はじめた日から今日まで、覚えた順に星を灯しなおす */
function skyReplay(){
  const day = w => typeof S.learned[w] === "string" ? S.learned[w] : "", words = skyWords(S).sort((a, b) => day(a) < day(b) ? -1 : day(a) > day(b) ? 1 : 0);
  if (!words.length) return skyHint();
  const days = new Set(words.map(day).filter(Boolean)).size, jd = d => d ? `${+d.slice(0, 4)}年${+d.slice(5, 7)}月${+d.slice(8, 10)}日` : "";
  skySelect(null);
  skyPlay(words, Math.min(9000, 1500 + words.length * 40), i => i >= words.length - 1 ? `${days > 1 ? `${days}日かけて、` : ""}<b>${words.length}</b> 語が星になった<small>ここまで灯したのは、ぜんぶあなた。</small>` : jd(day(words[i])), null);
  skyPlayBtn();
}

/* ---------- 星座をえらぶ ---------- */
function skySelect(id){
  const c = id && skyOf(id), sh = SV.el.querySelector(".sky-sheet");
  SV.sel = c || null; SV.dirty = true;
  if (!c) { sh.classList.remove("show"); skyHint(); return skyMove(skyFit()); }
  skyCap("");
  const n = skyLit(S, c), all = c.pts.length, done = n === all, days = c.lesson.words.map(w => S.learned[w.w]).filter(d => typeof d === "string").sort(), open = lessonOpen(c.id);
  sh.innerHTML = `<div class="sky-h"><button data-sk="-1" aria-label="前の星座">‹</button><div><b>${done ? esc(skyName(c)) : n ? `何かの星座　あと ${all - n}つ` : "まだ暗い空"}</b>${done ? `<i lang="id">${esc(c.idn)}</i>` : ""}</div><button data-sk="1" aria-label="次の星座">›</button></div>
    <div class="sky-s">「${esc(c.lesson.title)}」の星　${n} / ${all}${done && days.length ? `　・　${esc(days[days.length - 1].replace(/-/g, "/"))} 完成` : ""}</div>
    <div class="sky-w">${c.lesson.words.map(w => S.learned[w.w] ? `<button data-w="${esc(w.w)}">${esc(w.w)}<small>${esc(w.ja)}</small></button>` : `<span>まだの星</span>`).join("")}</div>
    ${done ? "" : open ? `<button class="btn" id="sk-go">${S.done[c.id] ? "この本をもう一度読む" : "この本を読んで星を灯す"}</button>` : `<div class="sky-s" style="margin:10px 0 0">本棚を順に読んでいくと、ここにとどくよ</div>`}`;
  sh.classList.add("show");
  sh.querySelectorAll("[data-sk]").forEach(b => b.addEventListener("click", () => { const L = SKY(); skySelect(L[(c.i + +b.dataset.sk + L.length) % L.length].id); }));
  sh.querySelectorAll("[data-w]").forEach(b => b.addEventListener("click", () => skySay(c, b.dataset.w)));
  const go = $("#sk-go"); go && go.addEventListener("click", () => { closeSky(); startLesson(c.id); });
  skyMove(skyNear(c));
}
function skySay(c, w){ const s = c.stars.find(s => s.w.w === w); if (!SV.calm) { SV.pops.push({ s, t: performance.now() }); skyKick(); } speak(w); }

/* ---------- 指の動き: なぞる・つまむ・タップ ---------- */
function skyPointers(){
  const cv = SV.cv, P = SV.ptr; let moved = 0;
  const mid = () => { const a = [...P.values()]; return a.length > 1 ? { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2, d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) } : { x: a[0].x, y: a[0].y, d: 0 }; };
  const zoom = (x, y, k) => { const c = SV.cam, wx = (x - SV.w / 2) / c.z + c.x, wy = (y - SV.h / 2) / c.z + c.y; c.z = Math.min(5, Math.max(skyFit().z, c.z * k)); c.x = wx - (x - SV.w / 2) / c.z; c.y = wy - (y - SV.h / 2) / c.z; };
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); if (!P.size) moved = 0; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); SV.to = null; });
  cv.addEventListener("pointermove", e => {
    if (!P.has(e.pointerId)) return;
    const a = mid(); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); const b = mid();
    moved += Math.hypot(b.x - a.x, b.y - a.y) + Math.abs(b.d - a.d);
    if (moved < 8) return;
    SV.cam.x -= (b.x - a.x) / SV.cam.z; SV.cam.y -= (b.y - a.y) / SV.cam.z;
    if (a.d && b.d) zoom(b.x, b.y, b.d / a.d);
    skyClamp(); SV.dirty = true; skyKick();
  });
  const up = e => { if (!P.delete(e.pointerId) || P.size || e.type !== "pointerup" || moved >= 8 || SV.play) return; skyTap(e.clientX, e.clientY); };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  cv.addEventListener("wheel", e => { e.preventDefault(); SV.to = null; zoom(e.clientX, e.clientY, Math.exp(-e.deltaY / 400)); skyClamp(); SV.dirty = true; skyKick(); }, { passive: false });
}
function skyTap(px, py){
  const x = (px - SV.w / 2) / SV.cam.z + SV.cam.x, y = (py - SV.h / 2) / SV.cam.z + SV.cam.y;
  if (SV.sel) { const s = SV.sel.stars.find(s => Math.hypot(s.x - x, s.y - y) * SV.cam.z < 24); if (s && S.learned[s.w.w]) return skySay(SV.sel, s.w.w); }
  const c = SKY().reduce((a, b) => Math.hypot(b.cx - x, b.cy - y) < Math.hypot(a.cx - x, a.cy - y) ? b : a);
  if (Math.max(Math.abs(c.cx - x), Math.abs(c.cy - y)) > 125) return SV.sel && skySelect(null);
  SV.sel === c ? skySelect(null) : skySelect(c.id);
}

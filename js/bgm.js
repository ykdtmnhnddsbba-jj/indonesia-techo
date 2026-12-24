/* 月下図書室：BGM（静かな自作の3曲。作り方は tools/bgm/）
   - はじめはオフ。左上の「音楽」ボタン・レッスン中の♪・設定でつける。ブラウザのきまりで、開いた直後は鳴らせないので、
     前にオンにした端末では、画面に1回さわった時に鳴りはじめる
   - インドネシア語の読み上げの間は、ほとんど聞こえない大きさまで下げる（index.html の speak() が Bgm.duck() を呼ぶ）。
     聞き取り問題（#play がある画面）では、答えて次へ進むまで無音
   - 画面を閉じた・別のアプリに移ったら止める。もどったら続きから
   - 曲のファイルは、オンにした時だけ1曲ずつ読む（1曲 約1.5MB。?v= つきなので sw.js が端末にとっておく）
   - 設定は端末ごと（localStorage "indonesia.bgm"）。スマホとタブレットで音量がちがってよいので、学習記録には入れない */
"use strict";
window.Bgm = (() => {
  const KEY = "indonesia.bgm", GAP = 5000;   // GAP: 曲と曲の間の静けさ（ミリ秒）
  const TRACKS = [
    { f: "lamp",   n: "ランプのとなり", v: "20261224a" },   // v: 曲を直したら上げる（その曲だけ読み直す）
    { f: "cocoa",  n: "ココアの湯気",   v: "20261224b" },
    { f: "shiori", n: "ねこのしおり",   v: "20261224b" }
  ];
  const conf = { on: false, vol: 50, lesson: true, i: 0 };
  try { Object.assign(conf, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(conf)); } catch (e) {} };

  let au = null, url = "", loaded = -1, loading = null, gap = 0;
  let halted = false;          // オンのまま、外から止められた（イヤホンを抜いた・通知の一時停止・読みこみ失敗）
  let mine = false;            // 自分で止めた時の pause を見分ける
  let level = 0, fader = 0;
  let said = null, saidT = 0;  // いま読み上げている声

  /* ---------- 音の大きさ ---------- */
  const inStudy = () => document.body.classList.contains("in-lesson");
  function target(){
    if (inStudy() && (!conf.lesson || document.querySelector("#app #play"))) return 0;
    const v = Math.pow(conf.vol / 100, 1.6);      // 小さい方を細かく調節できるように
    return v * (said ? .08 : inStudy() ? .55 : 1);
  }
  // 下げる時はすぐ、もどす時はゆっくり
  function mix(){
    if (!au || fader) return;
    fader = setInterval(() => {
      const t = target(), d = t - level;
      level += d * (d < 0 ? .35 : .05);
      if (Math.abs(t - level) < .004) { level = t; clearInterval(fader); fader = 0; }
      au.volume = Math.max(0, Math.min(1, level));
    }, 40);
  }
  function duck(u, text){
    if (!conf.on) return;
    said = u; clearInterval(saidT);
    const done = () => { if (said !== u) return; clearInterval(saidT); said = null; mix(); if (halted === "talk") { halted = false; start(); } };
    const later = () => setTimeout(done, 900);    // 声が終わってから、ひと息おいてもどす
    u.addEventListener("end", later); u.addEventListener("error", later);
    // 終わりの知らせが来ない端末があるので、見はりもつける
    const t0 = Date.now(), max = 4000 + text.length * 250;
    saidT = setInterval(() => { const t = Date.now() - t0; if (t > max || (t > 2500 && !speechSynthesis.speaking && !speechSynthesis.pending)) done(); }, 500);
    mix();
  }

  /* ---------- 流す・止める ---------- */
  function player(){
    if (au) return au;
    au = new Audio(); au.volume = 0;
    au.addEventListener("ended", () => { conf.i = (conf.i + 1) % TRACKS.length; keep(); paint(); clearTimeout(gap); gap = setTimeout(start, GAP); });
    au.addEventListener("pause", () => { if (mine || au.ended) { mine = false; return; } halted = said ? "talk" : true; paint(); });
    au.addEventListener("playing", () => { halted = false; paint(); mix(); });
    if ("mediaSession" in navigator) {
      const on = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) {} };
      on("play", () => { halted = false; start(); });
      on("pause", () => { stop(); halted = true; paint(); });
      on("nexttrack", next);
    }
    return au;
  }
  async function load(i){
    const r = await fetch(`bgm/${TRACKS[i].f}.webm?v=${TRACKS[i].v}`);
    if (!r.ok) throw new Error("bgm " + r.status);
    const old = url;
    url = URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: "audio/webm" }));
    au.src = url; loaded = i; level = 0; au.volume = 0;
    if (old) URL.revokeObjectURL(old);
    if ("mediaSession" in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: TRACKS[i].n, artist: "月下図書室" });
  }
  const may = () => conf.on && !halted && !document.hidden;
  async function start(tapped){
    clearTimeout(gap); gap = 0;
    if (!may() || loading) return;
    player();
    try {
      if (loaded !== conf.i) { loading = load(conf.i); try { await loading; } finally { loading = null; } }
      if (!may()) return;                          // 読んでいる間にオフ・画面を閉じた
      if (loaded !== conf.i) return start(tapped); // 読んでいる間に「つぎの曲」
      await au.play();
      if (!may()) stop();
    } catch (e) {
      if (e.name === "NotAllowedError") return waitTap();   // まだ画面にさわっていない
      if (e.name === "AbortError") return;
      halted = true; paint();
      if (tapped) toast("音楽を読みこめなかったよ。電波のいいところで、もう一度おしてね");
    }
  }
  function stop(){ clearTimeout(gap); gap = 0; if (au && !au.paused) { mine = true; au.pause(); } }
  function next(){ conf.i = (conf.i + 1) % TRACKS.length; keep(); stop(); halted = false; paint(); start(true); }
  let waiting = false;       // 画面にさわるのを待っている
  function toggle(){
    const go = !conf.on || halted === true || waiting === "tapped";   // 止められていた・まだ鳴りはじめていない時は、流す
    waiting = false;
    conf.on = go; halted = false; keep(); paint();
    if (go) start(true); else stop();
  }
  function waitTap(){
    if (waiting) return; waiting = true;
    const ev = ["pointerup", "keydown"];
    const f = e => { ev.forEach(n => removeEventListener(n, f, true)); const own = e.target.closest && e.target.closest("[data-bgm]"); waiting = own ? "tapped" : false; if (!own) start(); };
    ev.forEach(n => addEventListener(n, f, true));
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else { if (halted === "talk") halted = false; start(); } });
  addEventListener("pagehide", stop);

  /* ---------- ボタンと設定 ---------- */
  const lit = () => conf.on && halted !== true;
  const btn = () => `<button class="close bgm-b ${lit() ? "on" : ""}" data-bgm aria-label="音楽" aria-pressed="${lit()}">${ic("music")}</button>`;
  function paint(){
    document.querySelectorAll("[data-bgm]").forEach(b => { b.classList.toggle("on", lit()); b.setAttribute("aria-pressed", lit()); });
    const s = document.querySelector("#bgmChip span"); if (s) s.textContent = lit() ? "オン" : "オフ";
    const c = document.querySelector("#bgm-on"); if (c) c.checked = lit();
    const n = document.querySelector("#bgm-name"); if (n) n.textContent = TRACKS[conf.i].n;
  }
  const card = () => `<div class="card"><div class="h2">音楽<small>Musik</small></div>
      <label class="set">音楽を流す <input type="checkbox" id="bgm-on" ${lit() ? "checked" : ""}></label>
      <label class="set">音楽の大きさ <input type="range" id="bgm-vol" min="5" max="100" step="5" value="${conf.vol}"></label>
      <label class="set">レッスン中も流す <input type="checkbox" id="bgm-lesson" ${conf.lesson ? "checked" : ""}></label>
      <div class="row" style="margin-top:12px"><span class="sub grow">曲：<span id="bgm-name">${TRACKS[conf.i].n}</span></span><button class="btn ghost" id="bgm-next" style="width:auto;flex:none">つぎの曲</button></div>
      <p class="sub" style="margin:8px 0 0">インドネシア語の声が出る間は小さくなって、聞き取り問題では消えるよ。はじめて流すときは、1曲で約1.5MBの通信を使うよ。</p></div>`;
  function bindCard(){
    const q = s => document.querySelector(s);
    q("#bgm-on").addEventListener("change", toggle);
    q("#bgm-vol").addEventListener("input", e => { conf.vol = +e.target.value; keep(); mix(); });
    q("#bgm-lesson").addEventListener("change", e => { conf.lesson = e.target.checked; keep(); mix(); });
    q("#bgm-next").addEventListener("click", () => { conf.on = true; next(); });
  }
  document.addEventListener("click", e => { if (e.target.closest("[data-bgm]")) toggle(); });
  // 画面が変わったら、大きさを見なおす（レッスンに入った・聞き取り問題になった など）
  new MutationObserver(mix).observe(document.getElementById("app"), { childList: true });
  new MutationObserver(mix).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  paint();
  if (conf.on) waitTap();
  return { duck, btn, card, bindCard, state: () => ({ ...conf, halted, level, playing: !!au && !au.paused, track: loaded, time: au ? au.currentTime : 0 }) };
})();

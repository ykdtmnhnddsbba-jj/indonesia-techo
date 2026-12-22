/* 月下図書室：雰囲気と軽さの部品
   - lightNow()        朝・昼・夕・夜で照明の色をかえる（<html data-time>。色は index.html の CSS）
   - fadeIn()          画面が切りかわったとき、中身だけ 0.16 秒でふわっと出す
   - stardust()        星くず。ログインボーナスと実績のときだけ、1秒で消える
   - shineAdd() ほか   覚えた単語の本の背表紙が、一度だけ光る
   - goChat()          会話のファイルは、使うときに読みこむ
   動きをへらす設定（prefers-reduced-motion）の端末では、動かさない。 */
"use strict";
const CALM = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- 時間で照明がかわる ---------- */
function lightNow(){
  const h = new Date().getHours();
  document.documentElement.dataset.time = h >= 5 && h < 10 ? "asa" : h >= 10 && h < 16 ? "hiru" : h >= 16 && h < 19 ? "yuu" : "yoru";
  const sky = document.querySelector(".home-sky");
  if (sky && typeof skyPic === "function") sky.setAttribute("href", skyPic(homeState().cur));
}
lightNow();
document.addEventListener("visibilitychange", () => { if (!document.hidden) lightNow(); });

/* ---------- 画面の切りかえ ---------- */
function fadeIn(){
  if (CALM.matches || !app.animate) return;
  app.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 160, easing: "ease-out" });
}

/* ---------- 星くず ---------- */
function stardust(){
  if (CALM.matches) return;
  const box = document.createElement("div");
  box.className = "dust"; box.setAttribute("aria-hidden", "true");
  const R = (a, b) => (a + Math.random() * (b - a)).toFixed(1);
  let html = "";
  for (let i = 0; i < 20; i++) html += `<i style="--x:${R(-46, 46)}vw;--y:${R(-30, 34)}vh;--s:${R(.5, 1.5)};--r:${R(-90, 90)}deg;animation-delay:${R(0, 180)}ms"></i>`;
  box.innerHTML = html;
  document.body.append(box);
  setTimeout(() => box.remove(), 1300);
}

/* ---------- 背表紙の光 ---------- */
const SHINE = new Map();   // レッスンID → いま新しく覚えた単語の数（本棚で光らせたら空にする）
function shineAdd(lessonId, n){ SHINE.set(lessonId, (SHINE.get(lessonId) || 0) + n); }
/* 結果の画面に出す小さな棚。単語をしまった本が光る */
function shineShelf(){
  if (!SHINE.size) return "";
  const ids = [...SHINE.keys()], n = [...SHINE.values()].reduce((a, b) => a + b, 0);
  const books = ids.slice(0, 7).map(id => {
    const ch = chapterOf(id), i = ch.lessons.indexOf(id);
    return spine(ch, DATA.chapters.indexOf(ch), LESSONS[id].title, ROMAN[i] || i + 1, "done shine", "disabled", i);
  }).join("");
  return `<div class="shelf mini"><div class="label"><b>本棚に ${n} 語しまった</b></div><div class="case"><div class="books">${books}</div></div></div>`;
}
/* 本棚を開いたとき: 光る本のある棚まで動かして、光らせ終わったことにする */
function shineDone(){
  if (!SHINE.size) return;
  SHINE.clear();
  const b = app.querySelector(".book.shine");
  if (b) requestAnimationFrame(() => b.closest(".shelf").scrollIntoView({ block: "center" }));
}

/* ---------- 会話のファイルを使うときに読む（CHAT_FILES は index.html） ---------- */
let CHAT_LOAD = null;
const loadFiles = list => Promise.all(list.map(src => new Promise((ok, ng) => {
  const s = document.createElement("script");
  s.src = src; s.async = false; s.onload = ok; s.onerror = ng;
  document.head.append(s);
})));
function loadChat(){ return CHAT_LOAD || (CHAT_LOAD = loadFiles(CHAT_FILES)); }
/* 動く絵のしくみを読んで、いま出ている Bulan とペットを動かす */
function loadLive(){
  if (!window.WebGL2RenderingContext || !window.createImageBitmap) return;
  loadFiles(LIVE_FILES).then(() => {
    const b = [...document.querySelectorAll(".bimg:not(.thumb)")].filter(e => !e.closest("#modal")).pop();
    if (b && b.dataset.live) { const [id, mood, crop] = b.dataset.live.split(" "); Live.bulan(b, b.querySelector("img"), id, mood, crop, ["", "happy", "wow"].map(m => bulanImg(id, m)[0])); }
    const p = app.querySelector("img.pet"); if (p) livePetOn(p, S.pet, "", petOf(S.pet).sz || 1); else liveSlots(app);
  }, () => {});
}
function goChat(){
  if (bondAsk(() => goChat())) return;
  loadChat().then(() => openChat(), () => { toast("読みこめなかった。通信を確認して、開き直してみてね"); });
}

/* ---------- 軽い絵がないときは、元の絵にもどす ---------- */
document.addEventListener("error", e => {
  const im = e.target;
  if (im.tagName !== "IMG" || !/\/[mt]\/[^/]+$/.test(im.src)) return;
  e.stopImmediatePropagation();
  im.src = im.src.replace(/\/[mt]\/(?=[^/]+$)/, "/");
}, true);

/* 表示が落ちついてからやること */
const whenIdle = f => { const run = () => (window.requestIdleCallback || (g => setTimeout(g, 600)))(f, { timeout: 4000 }); document.readyState === "complete" ? run() : addEventListener("load", run); };

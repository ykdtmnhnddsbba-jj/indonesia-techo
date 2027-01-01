/* =========================================================
   お正月のおみくじ（毎年 1/1〜1/7）と、呼び名の設定
   - 流れ: 引く → Paling Buruk（最凶）→ みんなでひそひそ → 月の魔法で Paling Kuat（最強）→ もう一度で Paling Hebat（最高）→ みんなでお祝い
   - 最凶は笑える前フリ。かならず最高で終わる。とちゅうで閉じても、何も減らない
   - 期間中は何度でも引ける。見おわった年: S.omi[年] = 日付（同期はどちらかにあれば残す）
   - 呼び名: S.nick = { n: 名前, at: 変えた時刻 }。なければ NICK_DEFAULT。同期は新しく変えた方（js/cloud.js）
   - ペット: 持っている子（連れている子が先）を4匹まで。3匹に足りなければ、ほかの子が遊びに来る（持ち物にはならない）
   - ペットを足したら OMI_PET にも足す（なければ OMI_ANY のことばを使う）
   ========================================================= */
"use strict";

/* ---------- 呼び名 ---------- */
const NICK_DEFAULT = "ちいちゃん", NICK_MAX = 12;
const nickName = () => (S.nick && S.nick.n) || NICK_DEFAULT;
function setNick(v){
  const n = Array.from(String(v).replace(/\s+/g, " ").trim()).slice(0, NICK_MAX).join("");
  S.nick = { n, at: Date.now() };   // 空なら、はじめの呼び名にもどる
  save();
  return nickName();
}
const nickForm = id => `<div class="nick-f"><input type="text" id="${id}" maxlength="${NICK_MAX}" value="${esc(nickName())}" autocomplete="off" autocapitalize="off" enterkeyhint="done" aria-label="呼び名"><button class="btn" id="${id}-ok">きめる</button></div>`;
function bindNick(id, then){
  const el = document.getElementById(id), ok = document.getElementById(id + "-ok"); if (!el || !ok) return;
  const done = () => { const n = setNick(el.value); el.value = n; el.blur(); then && then(n); };
  ok.addEventListener("click", done);
  el.addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) done(); });
}
const nickCard = () => `<div class="card"><div class="h2">呼び名<small>Nama panggilan</small></div>
  <p class="sub" style="margin-top:0">Bulan とペットたちが、イベントでこの名前で呼ぶよ。いつでも変えられる（${NICK_MAX}文字まで）。</p>${nickForm("nick")}</div>`;

/* ---------- ことば ---------- */
const OMI_WORDS = [
  { id: "Paling Buruk", ja: "最凶", cls: "bad" },
  { id: "Paling Kuat",  ja: "最強", cls: "strong" },
  { id: "Paling Hebat", ja: "最高", cls: "best" }
];
const OMI_NOTE = [["paling", "パリン", "いちばん・もっとも"], ["buruk", "ブルック", "わるい"], ["kuat", "クアット", "つよい"], ["hebat", "ヘバッ", "すごい"]];
// a=最凶を見て / b=ひそひそ / m=魔法をかけながら / k=最強になって / f=お祝い（{n}=呼び名）
const OMI_PET = {
  "pet-malam":   { a: "……うわ。見ちゃった。", b: "まだ気づいてない。……いまだよ。", m: "べつに、本気じゃないけど……えいっ！", k: "強そう。……でも、まだいける。", f: "{n}、やるじゃん。……うれしくなんか、あるけど。" },
  "pet-madu":    { a: "ひゃあ！ しっぽがふくらんじゃった！", b: "しーっ！ おやつより、いそぐよ！", m: "はちみつパワー、とろとろ〜！", k: "最強だって！ もっとあまくしよう！", f: "{n}、最高！ おやつでお祝いだー！" },
  "pet-awan":    { a: "ありゃりゃ……。くもり空だねえ。", b: "ゆっくり、こっそり、だよお。", m: "わるい雲さん、とんでいけ〜。", k: "おお〜、晴れてきたよお。", f: "{n}の一年は、ずうっと晴れだよお。" },
  "pet-senja":   { a: "あら……たいへん。", b: "だいじょうぶ、まだ読めていないわ。", m: "夕ぐれの色よ、この紙をそめて。", k: "すてき。でも、もっと似あう言葉があるわ。", f: "{n}に、いちばん似あう言葉ね。" },
  "pet-kabut":   { a: "……。（かたまっている）", b: "……きりで、かくしておくね。", m: "……もくもく。……もくもく。", k: "……変わった。もうひとつ、いこう。", f: "……{n}、最高。……大きい声、出ちゃった。" },
  "pet-fajar":   { a: "げっ、まじか！", b: "へへ、狐のばけ術の出番だな。", m: "ドロン！ 言葉よ、ばけろっ！", k: "最強、かっけえ！ でも、まだ上があるぜ。", f: "いくぜ{n}！ 今年はおれたちの年だ！" },
  "pet-salju":   { a: "わわわ！ どうしよう、どうしよう！", b: "ないしょだね！ ぼく、しずかにする！！", m: "がんばれ〜！ しっぽ、ぜんかーい！", k: "最強！ 最強！ もっとやろう！", f: "{n}〜！ やったやったやったー！" },
  "pet-purnama": { a: "……これは、よくない風だ。", b: "見はりはまかせろ。いまのうちだ。", m: "満月よ、力をかしてくれ。", k: "強い言葉だ。だが、まだ足りない。", f: "{n}の一年は、わたしたちが守る。" },
  "pet-hening":  { a: "ほ、ほう！？", b: "ほうほう、いまなら間にあうのう。", m: "古い本の、ひみつの呪文じゃ……ほう！", k: "みごと。じゃが、まだ上の言葉があるぞ。", f: "{n}、めでたいのう！ ほう、ほう！" },
  "pet-bisik":   { a: "……ひゃっ。おばけより、こわい……。", b: "ひそひそは、とくいなの……。", m: "きえろ、きえろ……ひゅう〜。", k: "つよく、なった……もういっかい……。", f: "{n}……さいこう……！（せいいっぱいの大声）" },
  "pet-rembulan": { a: "きゃっ！ 光がきえちゃう！", b: "月の魔法なら、わたしにおまかせ！", m: "月のこな、ひとふり、ふたふり！", k: "きらっ！ でも、もっと光るはず！", f: "{n}のまわり、きらっきらだよ！" },
  "pet-kado":    { a: "た、たいへんです！ ぺたぺた！", b: "こっそり、つつみ直しましょう！", m: "リボンをむすんで、ぺたぺたぺた！", k: "最強、できました！ もうひとつ、どうぞ！", f: "{n}に、最高の一年をおとどけです！" },
  "pet-bintang": { a: "シャ……（すずが止まった）", b: "すず、鳴らさないようにするね。", m: "シャンシャン、星よ、あつまれ！", k: "星がふえてきた。もう少し！", f: "シャンシャン！ {n}の星が、いちばん明るいよ！" }
};
const OMI_ANY = { a: "たいへん！", b: "いまのうち、いまのうち！", m: "えーいっ！", k: "もっといけるよ！", f: "{n}、最高！" };
const omiSay = (id, k) => (OMI_PET[id] || OMI_ANY)[k].replaceAll("{n}", nickName());

/* ---------- いつ・だれと ---------- */
const omiOn = (d = new Date()) => d.getMonth() === 0 && d.getDate() <= 7;
const omiSeen = () => !!(S.omi && S.omi[new Date().getFullYear()]);
function omiPets(){
  const own = PETS.filter(p => S.owned.includes(p.id)).map(p => p.id);
  if (own.includes(S.pet)) own.unshift(...own.splice(own.indexOf(S.pet), 1));
  const out = own.slice(0, innerHeight < 640 ? 3 : 4);   // たての短い画面では3匹まで
  for (const id of ["pet-salju", "pet-malam", "pet-rembulan"]) if (out.length < 3 && !out.includes(id)) out.push(id);
  return out;
}

/* ---------- 本番 ---------- */
const OMI = { el: null, run: 0, next: null, timers: [] };
const omiWait = (ms, f) => { const r = OMI.run; OMI.timers.push(setTimeout(() => { if (OMI.el && OMI.run === r) f(); }, ms)); };
function omiStop(){ OMI.run++; OMI.timers.forEach(clearTimeout); OMI.timers = []; OMI.next = null; }
const oq = s => OMI.el.querySelector(s);

function omiOpen(then){
  if (OMI.el) return;
  const back = document.activeElement;
  OMI.pets = omiPets(); OMI.then = then; OMI.back = back;
  const el = OMI.el = document.createElement("div");
  el.id = "omiview"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "お正月のおみくじ");
  const half = Math.ceil(OMI.pets.length / 2);
  const pet = id => `<button class="om-pet" data-who="${id}" style="--ps:${petOf(id).sz || 1}" tabindex="-1" aria-hidden="true"><img src="${petImg(id)[0]}" alt=""></button>`;
  el.innerHTML = `<div class="om-in">
    <div class="om-top"><button id="om-x" aria-label="とじる">${ic("close")}</button><div class="om-tt">月夜のおみくじ<small>Selamat Tahun Baru</small></div><button id="om-skip">とばす</button></div>
    <div class="om-paper"></div>
    <div class="om-talk" aria-live="polite"></div>
    <div class="om-stage"><div class="om-side">${OMI.pets.slice(0, half).map(pet).join("")}</div><div class="om-bulan" data-who="bulan"></div><div class="om-side r">${OMI.pets.slice(half).map(pet).join("")}</div></div>
    <div class="om-foot"></div></div>`;
  document.body.append(el); document.body.classList.add("in-omi");
  for (const id of OMI.pets) new Image().src = petImg(id, "happy")[0];
  preloadBulan("coord-newyear");
  oq("#om-x").addEventListener("click", omiClose);
  oq("#om-skip").addEventListener("click", omiFinale);
  el.addEventListener("click", e => { if (!e.target.closest("button:not(.om-pet),input") && OMI.next) OMI.next(); });
  addEventListener("keydown", omiKey);
  omiIntro();
  oq("#om-go").focus({ preventScroll: true });
}
function omiKey(e){ if (e.key === "Escape") omiClose(); }
function omiClose(){
  if (!OMI.el) return;
  omiStop(); removeEventListener("keydown", omiKey);
  if (hasTTS) speechSynthesis.cancel();
  OMI.el.remove(); OMI.el = null; document.body.classList.remove("in-omi");
  if (CUR_VIEW === "home") renderHome();
  if (OMI.back && OMI.back.isConnected) OMI.back.focus({ preventScroll: true });
  const t = OMI.then; OMI.then = null; t && t();
}
function omiBulan(mood){ if (OMI.mood !== mood) { OMI.mood = mood; drawBulan(oq(".om-bulan"), "coord-newyear", mood, "full"); } }
function omiPetMood(mood, ids = OMI.pets){ for (const id of ids) { const im = oq(`.om-pet[data-who="${id}"] img`), u = petImg(id, mood)[0]; if (im.getAttribute("src") !== u) im.src = u; } }
function omiHop(who){ const e = oq(`[data-who="${who}"]`); if (e) { e.classList.remove("hop"); void e.offsetWidth; e.classList.add("hop"); } }

function omiIntro(){
  omiStop(); OMI.mood = null; omiBulan("sleepy"); omiPetMood("");
  OMI.el.className = ""; oq("#om-skip").hidden = true;
  oq(".om-paper").innerHTML = `<div class="om-box"><i></i><b>御<br>籤</b></div>`;
  omiLine("bulan", "あけましておめでとう。……おみくじ、あるよ。引いてみる？");
  oq(".om-foot").innerHTML = `<button class="btn" id="om-go">おみくじを引く</button><button class="om-nick" id="om-nick">呼び名：<b>${esc(nickName())}</b>　変える</button>`;
  oq("#om-go").addEventListener("click", omiDraw);
  oq("#om-nick").addEventListener("click", () => {
    oq(".om-foot").innerHTML = `<div class="sub">なんて呼べばいい？</div>${nickForm("om-nk")}`;
    bindNick("om-nk", () => omiIntro()); oq("#om-nk").focus();
  });
}
/* せりふを1つ。だれが話しているかは、小さい顔と名前で見せる */
function omiFace(who){ return who === "bulan" ? `<img class="b" src="img/bulan/t/coord-newyear.webp?v=${IMG_VER}" alt="">` : `<img src="${petThumb(who)}" alt="">`; }
function omiLine(who, text, whisper){
  oq(".om-talk").className = "om-talk";
  oq(".om-talk").innerHTML = `<div class="om-bub ${whisper ? "wh" : ""}">${omiFace(who)}<div><small>${who === "bulan" ? "Bulan" : esc(petOf(who).name)}${whisper ? "（ひそひそ）" : ""}</small><p>${esc(text)}</p></div></div>`;
  omiHop(who);
}
/* みんなで一度に話す */
function omiCrowd(list, gap){
  const t = oq(".om-talk"); t.className = "om-talk crowd"; t.innerHTML = "";
  list.forEach(([who, text], i) => omiWait(i * gap, () => {
    t.insertAdjacentHTML("beforeend", `<div class="om-pop ${who === "bulan" ? "big" : ""}">${omiFace(who)}<span>${esc(text)}</span></div>`);
    omiHop(who);
  }));
}
function omiSlip(i){
  const w = OMI_WORDS[i];
  oq(".om-paper").innerHTML = `<div class="om-slip ${w.cls}"><small>月下図書室　おみくじ</small><div class="om-id" lang="id">${w.id}</div><div class="om-ja">（${w.ja}）</div></div>`;
  autoSpeak(w.id);
}
function omiDraw(){
  omiStop(); oq("#om-skip").hidden = false; oq(".om-foot").innerHTML = "";
  omiLine("bulan", "ゆっくり、ふって……。なにが出るかな。");
  oq(".om-box").classList.add("shake");
  omiWait(1700, () => { omiSlip(0); omiBulan("wow"); oq(".om-talk").innerHTML = ""; omiWait(1500, omiScene1); });
}
/* タップで進むせりふ。[だれ, ことば, ひそひそ, Bulan の顔] */
function omiTalk(lines, then){
  let i = 0;
  const step = () => {
    if (i >= lines.length) { OMI.next = null; oq(".om-foot").innerHTML = ""; return then(); }
    const [who, text, wh, mood] = lines[i++];
    if (mood) omiBulan(mood);
    omiLine(who, text, wh);
  };
  oq(".om-foot").innerHTML = `<button class="om-next">つぎへ ▼</button>`;
  oq(".om-next").addEventListener("click", step);
  OMI.next = step; step();
}
function omiScene1(){
  const P = OMI.pets, wh = true;
  OMI.el.classList.add("hush");
  omiTalk([
    ["bulan", "……あ。"],
    [P[0], omiSay(P[0], "a")],
    [P[1], omiSay(P[1], "a")],
    ["bulan", `みんな、集合。……${nickName()}、この言葉はまだ習ってないから、読めないはず。`, wh, "sleepy"],
    [P[2], "……下に、日本語ついてない？", wh],
    ["bulan", "……見なかったことにして。", wh, "wow"],
    [P[0], omiSay(P[0], "b"), wh],
    ["bulan", "いまのうちに、月の魔法で書きかえちゃおう！", wh, "happy"]
  ], () => omiMagic(1, [["bulan", "月よ、月よ……言葉をかえて。"], ...P.map(p => [p, omiSay(p, "m")])], omiScene2));
}
function omiScene2(){
  const P = OMI.pets, last = P[P.length - 1];
  omiTalk([
    ["bulan", "……できた。最強。", false, "happy"],
    [P[1], omiSay(P[1], "k")],
    [last, omiSay(last, "k")],
    ["bulan", `うん。${nickName()}には、もっといい言葉がある。……もう一回。せーの！`]
  ], () => omiMagic(2, [["bulan", "月よ、いちばんいい言葉を！"], ...P.map((p, i) => [p, ["えーいっ！", "もっともっと！", "とどけー！", "いけーっ！"][i % 4]])], () => omiFinale()));
}
function omiMagic(i, lines, then){
  OMI.el.classList.remove("hush"); OMI.el.classList.add("magic"); omiPetMood("happy"); omiBulan("happy");
  omiCrowd(lines, 420);
  const t0 = lines.length * 420 + 900, slip = oq(".om-slip"), id = slip.querySelector(".om-id");
  slip.classList.add("cast");
  const from = id.textContent, abc = "abdeghiklmnoprstu☾✦";
  // 「Paling」はそのまま、うしろの言葉だけがばらばらになる
  const head = from.slice(0, 7), n = from.length - 7;
  for (let k = 0; k < 9; k++) omiWait(t0 - 900 + k * 100, () => { id.textContent = head + Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join(""); });
  omiWait(t0, () => { OMI.el.classList.remove("magic"); omiSlip(i); omiFlash(); stardust(); });
  omiWait(t0 + 1700, then);
}
function omiFlash(){ const f = document.createElement("i"); f.className = "om-flash"; OMI.el.append(f); setTimeout(() => f.remove(), 700); }
function omiFinale(){
  omiStop();
  OMI.el.className = "best"; oq("#om-skip").hidden = true; oq(".om-foot").innerHTML = "";
  if (!oq(".om-slip.best")) omiSlip(2);
  omiPetMood("happy"); omiBulan("happy"); stardust();
  if (!CALM.matches) {
    const c = document.createElement("div"); c.className = "om-conf"; c.setAttribute("aria-hidden", "true");
    c.innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${(Math.random() * 100).toFixed(1)}%;--d:${(Math.random() * 3).toFixed(2)}s;--t:${(3.2 + Math.random() * 2.4).toFixed(2)}s;--c:${["#f6e2a8", "#e58f9f", "#a68bd6", "#8fd3b6"][i % 4]}"></i>`).join("");
    OMI.el.append(c); omiWait(9000, () => c.remove());
  }
  const n = nickName(), lines = [["bulan", `${n}の今年の運勢は、最高！ インドネシア語も、マスターできるよ！`], ...OMI.pets.map(p => [p, omiSay(p, "f")])];
  omiCrowd(lines, 550);
  // みんなが、わいわいはねつづける
  for (let k = 0; k < 14; k++) omiWait(lines.length * 550 + k * 380, () => omiHop(["bulan", ...OMI.pets][k % (OMI.pets.length + 1)]));
  S.omi = S.omi || {}; const y = new Date().getFullYear(); if (!S.omi[y]) { S.omi[y] = today(); save(); }
  omiWait(lines.length * 550 + 300, () => {
    oq(".om-foot").innerHTML = `<button class="btn" id="om-end">やったー！</button><div class="om-row"><button class="om-nick" id="om-words">おみくじの言葉</button><button class="om-nick" id="om-again">もう一度引く</button></div>`;
    oq("#om-end").addEventListener("click", omiClose);
    oq("#om-again").addEventListener("click", () => { OMI.el.querySelectorAll(".om-conf").forEach(e => e.remove()); omiIntro(); });
    oq("#om-words").addEventListener("click", omiWords);
  });
}
function omiWords(){
  omiStop();
  const t = oq(".om-talk"); t.className = "om-talk";
  t.innerHTML = `<div class="om-words">${OMI_NOTE.map(([w, y, ja]) => `<button data-w="${w}">${ic("speaker")}<b lang="id">${w}</b><small>${y}</small><span>${ja}</span></button>`).join("")}<p class="sub">paling のうしろに言葉をつけると「いちばん〜」。かわったのは、うしろの言葉だけだよ。</p></div>`;
  t.querySelectorAll("[data-w]").forEach(b => b.addEventListener("click", () => speak(b.dataset.w)));
  oq("#om-words").disabled = true;
}

/* ---------- ホームの入口 ---------- */
{
  const _h = renderHome;
  renderHome = function(){
    _h.apply(this, arguments);
    if (!omiOn()) return;
    const at = [...app.querySelectorAll(".camp-banner")].pop() || app.querySelector(".logo"); if (!at) return;
    at.insertAdjacentHTML("afterend", `<button class="camp-banner ny om-banner" id="omi-go"><div class="cb-t"><span class="cb-n">月夜のおみくじ</span><span class="cb-en">Selamat Tahun Baru</span></div><div class="cb-c">今年の運勢は……？　1/7 まで、何度でも引けるよ</div><span class="cb-badge ${omiSeen() ? "ok" : ""}">${omiSeen() ? "もう一度" : "引いてみる"}</span></button>`);
    $("#omi-go").addEventListener("click", () => omiOpen());
  };
}
// 起動したとき、今年まだなら1日1回だけ出す（端末ごと。閉じてもバナーから引ける）
function omiAuto(){
  if (!omiOn() || omiSeen() || OMI.el || CUR_VIEW !== "home") return;
  try { if (localStorage.getItem("indonesia.omi") === today()) return; localStorage.setItem("indonesia.omi", today()); } catch (e) { return; }
  omiOpen();
}

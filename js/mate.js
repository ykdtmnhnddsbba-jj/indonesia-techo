/* 勉強中のおとも：単語カード・文法メモ・練習・テストの上に、Bulan とペットがいる
   - 問題がいちばん大事。上の「練習 3 / 13」の行の中に入れ、画面からはみ出すときは小さくする。それでも入らなければ絵を出さない
   - セリフは、ときどきだけ。答えのヒントになること・インドネシア語の単語は言わない（data/bulan-lines.js の study）
   - 声は出さない（リスニングとぶつからないように）。口は、読み上げに合わせて動く（js/live.js） */
"use strict";
const MATE = { mood: "", run: 0, soft: false, timer: 0 };

/* head: 「練習 3 / 13」などの行。line: 出すセリフ（なければ空） */
function mateBar(head, line){
  const pet = S.pet && typeof petOf === "function" && petOf(S.pet) ? S.pet : "";
  return `<div class="mate" id="mate"><div class="mate-b" id="mate-b"></div>
    <div class="mate-c"><div class="mate-h">${head}</div><p class="mate-say" id="mate-say">${esc(line || "")}</p></div>
    <div class="mate-p">${pet ? `<img class="hpet" data-pet="${pet}" src="${petImg(pet)[0]}" alt="" decoding="async">` : ""}</div></div>`;
}
/* 画面に入る大きさをえらんでから、絵を出す。small: 文字を打つ問題（キーボードが出る） */
function mateOn(small){
  const el = $("#mate"); if (!el) return;
  mateFit(el, small);
  clearTimeout(MATE.timer); MATE.mood = ""; MATE.small = small;
  const said = !!$("#mate-say").textContent;
  mateMood(said ? "happy" : "sleepy", said ? 2600 : 0);
  $("#mate-b").addEventListener("click", () => mateSay(Talk.say("study.tap", "……ここにいるよ。"), 2600));
}
function mateFit(el, small){
  const over = () => document.documentElement.scrollHeight > innerHeight;
  const sizes = ["l", "m", "s", "off"];
  let i = small || innerHeight < 700 ? 2 : innerHeight < 820 ? 1 : 0;
  el.style.minHeight = "";
  for (; i < sizes.length; i++) { el.className = "mate " + sizes[i]; if (!over()) break; }
}
/* 表情をかえる。ms がすぎたら、ふつうの顔にもどる */
function mateMood(mood, ms){
  clearTimeout(MATE.timer);
  const box = $("#mate-b"); if (!box || $("#mate").classList.contains("off")) return;
  if (mood !== MATE.mood) {
    MATE.mood = mood; mountBulan(box, mood, "face");
    const im = $("#mate .hpet"), m = mood === "happy" ? "happy" : "";
    if (im) { im.src = petImg(im.dataset.pet, m)[0]; livePetOn(im, im.dataset.pet, m); }
  }
  if (ms) MATE.timer = setTimeout(() => mateMood("sleepy"), ms);
}
/* 吹き出しだけかえる。セリフが消えても、問題の位置は動かさない */
function mateSay(text, ms){
  const p = $("#mate-say"); if (!p) return;
  $("#mate").style.minHeight = $("#mate").offsetHeight + "px";
  p.textContent = text;
  mateMood("happy", ms);
  if (window.Live && !(hasTTS && speechSynthesis.speaking)) Live.talk(true, Math.min(2400, 500 + text.length * 70));
}
/* 答えたあと。ことばは下の答えの欄に出るので、ここでは表情と、つづけて正解したときのひとことだけ */
function mateAnswer(ok, voiced){
  MATE.run = ok ? MATE.run + 1 : 0; MATE.soft = !ok;
  const el = $("#mate"), n = el && el.querySelector(".mate-h b"); if (!el) return;
  el.style.minHeight = el.offsetHeight + "px";
  if (n) n.textContent = "○" + L.correct;
  $("#mate-say").textContent = ok && (MATE.run === 3 || MATE.run % 5 === 0) ? `${MATE.run}問つづけて正解。` : "";
  mateMood(ok ? "happy" : "wow", ok ? 0 : 1300);
  if (!voiced && window.Live) Live.talk(true, 1200);
}
/* 問題を出すときのセリフ。はじめ・まちがえた次・最後と、あとはときどき */
function mateQuizLine(q){
  const i = L.qI, n = L.qs.length;
  if (i === 0) { MATE.run = 0; MATE.soft = false; return Talk.say("study.start"); }
  if (MATE.soft) { MATE.soft = false; return Talk.say("study.next"); }
  if (n > 4 && i === n - 1) return Talk.say("study.last");
  if (i % 4 !== 0) return "";
  return Talk.say(q.type === "listen" ? "study.listen" : q.type === "spell" || q.type === "order" ? "study.write" : "study.think");
}
let mateW = innerWidth;
addEventListener("resize", () => {   // 向きをかえたとき（キーボードが出ただけのときは、そのまま）。読みこみの途中にも呼ばれるので、$ は使わない
  if (mateW === innerWidth) return; mateW = innerWidth;
  const el = document.querySelector("#mate"); if (el) { mateFit(el, MATE.small); const m = MATE.mood; MATE.mood = ""; mateMood(m || "sleepy"); }
});

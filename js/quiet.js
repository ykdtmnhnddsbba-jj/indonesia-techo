/* 音なしモード（ノーリスニング）
   ・うるさい場所や、音を出せない場所で使う。聞き取りの問題は、同じ単語を「読んで意味をえらぶ」問題にする（js/learn.js）
   ・お客さまの言葉は、はじめから文字で見せる（js/guest.js）。勝手に読み上げない。スピーカーのボタンをおせば聞ける
   ・しずく・経験値・星・実績は、ふだんと同じ（不利にしない）
   ・その端末だけの設定。ドライブには入れない（場所に合わせて切りかえるものなので） */
"use strict";
const Quiet = (() => {
  const KEY = "indonesia.quiet";
  let on = false;
  try { on = localStorage.getItem(KEY) === "1"; } catch (e) {}
  const btn = () => `<button class="quiet-b ${on ? "on" : ""}" data-quiet aria-pressed="${on}" aria-label="音なしモード">${ic("quiet")}<span>音なし</span></button>`;
  const card = () => `<div class="card"><div class="h2">音なしモード<small>Tanpa suara</small></div>
      <label class="set">聞き取りの問題を出さない <input type="checkbox" id="quiet-on" ${on ? "checked" : ""}></label>
      <p class="sub" style="margin:6px 0 0">うるさい場所や、音を出せない場所で使ってね。聞き取りは読む問題に変わって、声も勝手に出なくなるよ。ごほうびは同じ。レッスン中も、右上の「音なし」で切りかえられるよ。</p></div>`;
  function paint(){
    document.querySelectorAll("[data-quiet]").forEach(b => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    const s = document.querySelector("#quietChip span"); if (s) s.textContent = on ? "音なし オン" : "音なし オフ";
    const c = document.querySelector("#quiet-on"); if (c) c.checked = on;
  }
  function set(v){
    on = !!v;
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {}
    if (on && "speechSynthesis" in window) speechSynthesis.cancel();
    paint();
    toast(on ? "音なしモード。聞き取りは、読む問題にするね" : "音なしモードをおわったよ。聞き取りも出るよ");
    if (typeof quietLesson === "function") quietLesson();
    if (typeof quietGuest === "function") quietGuest();
  }
  document.addEventListener("click", e => { if (e.target.closest("[data-quiet]")) set(!on); });
  document.addEventListener("change", e => { if (e.target.id === "quiet-on") set(e.target.checked); });
  paint();
  return { get on(){ return on; }, btn, card, paint };
})();
/* 勝手に流れる読み上げは、こちらを使う（音なしの間は出さない） */
function autoSpeak(text){ if (!Quiet.on) speak(text); }

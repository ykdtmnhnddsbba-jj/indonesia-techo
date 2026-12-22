/* 月下図書室：ペットのなつき度（なかよし帳）
   記録: S.bond = { ペットID: { "YYYY-MM-DD": 1 } } … 連れているペット（S.pet）と勉強した日
   - 練習・テスト・ミッション・会話の話題を1つ終えると、その日が1日分になる。点数は関係ない。同じ日に別の子とも勉強すれば、その子にも1日分
   - 数ではなく日付で持つ。2台で別々に増えても、まとめるとき（js/cloud.js）に減らず、同じ日を二重に数えない
   - 下がることはない。来なかった日のことは、画面にもセリフにも出さない
   ことばは data/pet-lines.js、しぐさの動きは js/live.js の ACTS */
"use strict";
const BOND = [   // day: なかよしになる日数の合計、act: ふえるしぐさ
  { day: 1,  act: "tilt",   n: "首をかしげる" },
  { day: 3,  act: "jump",   n: "ぴょんぴょん" },
  { day: 7,  act: "dance",  n: "ゆらゆらダンス" },
  { day: 14, act: "doze",   n: "うとうと" },
  { day: 25, act: "cuddle", n: "あまえる" }
];
const bondDays = id => Object.keys((S.bond || {})[id] || {}).length;
const bondLvOf = n => BOND.filter(b => n >= b.day).length;
const bondLv = id => bondLvOf(bondDays(id));
/* いま見せられるしぐさ（js/live.js から呼ばれる） */
const bondActs = id => S.owned.includes(id) ? BOND.slice(0, bondLv(id)).map(b => b.act) : [];

/* 勉強を1つ終えたときに呼ぶ。保存は呼ぶ側で。連れている子がいなければ null */
function bondStudy(){
  const id = S.pet; if (!id || !petOf(id) || !S.owned.includes(id)) return null;
  const all = S.bond = S.bond || {}, d = all[id] = all[id] || {}, from = bondLv(id), fresh = !d[today()];
  d[today()] = 1;
  return { id, fresh, lv: bondLv(id), up: bondLv(id) > from };
}

/* ---------- 表示の部品 ---------- */
const bondHearts = lv => `<span class="hearts" role="img" aria-label="なかよし ${lv} / ${BOND.length}">${BOND.map((b, i) => `<i class="${i < lv ? "on" : ""}">${ic("heart")}</i>`).join("")}</span>`;
function bondNext(id){
  const b = BOND[bondLv(id)];
  return b ? `あと${b.day - bondDays(id)}日いっしょに勉強すると、新しいしぐさ` : "いちばんのなかよし";
}
/* 結果の画面の1行。押すと、なかよし帳 */
function bondRow(r){
  if (!r) return "";
  const p = petOf(r.id);
  return `<button class="bond-row ${r.up ? "up" : ""}" data-bond="${r.id}"><b>${r.up ? `${esc(p.name)}と、もっと仲良くなった！` : `${esc(p.name)}といっしょに勉強した日 ${bondDays(r.id)}日`}</b>${bondHearts(r.lv)}
    <small>${r.up ? `新しいしぐさ「${BOND[r.lv - 1].n}」` : bondNext(r.id)}</small></button>`;
}
/* 結果の画面で、段が上がったときは新しいしぐさ、ほかの日は覚えたしぐさを見せる */
function bondShow(r){ if (r && r.lv && window.Live) Live.act(r.up ? BOND[r.lv - 1].act : bondPick(bondActs(r.id))); }
const bondPick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- ホームでペットをタップ：ことばとしぐさ ---------- */
const bondSaid = [];   // さっき言ったこと（つづけて同じことを言わない）
function bondLine(id){
  const all = (window.PET_LINES || {})[id] || [], lv = bondLv(id);
  let list = all.slice(0, lv + 1).flat();
  if (Math.random() < .45) list = all[lv] || list;   // いまの段のことばは出やすく
  const t = bondPick(list.filter(x => !bondSaid.includes(x))) || bondPick(all.slice(0, lv + 1).flat()) || "";
  bondSaid.push(t); if (bondSaid.length > 5) bondSaid.shift();
  return t;
}
let bondTimer = 0;
function bondTalk(room, id){
  let el = room.querySelector(".pet-say");
  if (!el) { el = document.createElement("button"); el.className = "pet-say"; room.append(el); }
  el.dataset.bond = id;
  el.innerHTML = `${esc(bondLine(id))}<span>${bondHearts(bondLv(id))}なかよし帳 ›</span>`;
  clearTimeout(bondTimer); bondTimer = setTimeout(() => el.remove(), 7000);
  const acts = bondActs(id); if (acts.length && window.Live) Live.act(bondPick(acts));
}
// Bulan の枠がペットに重なっているので、絵の位置で見分ける（なでる動きは js/live.js）
addEventListener("click", e => {
  const t = e.target; if (!t.closest) return;
  const b = t.closest("[data-bond]"); if (b) return bondOpen(b.dataset.bond);
  const room = t.closest(".home-room"); if (!room || room.closest("#studio") || t.closest(".h-chip,.hr-go")) return;
  const im = room.querySelector("img.hpet"); if (!im) return;
  const r = im.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  if (x > .12 && x < .88 && y > .08 && y < 1) bondTalk(room, im.dataset.pet);
}, true);

/* ---------- なかよし帳 ---------- */
function bondOpen(id){
  if (id && petOf(id)) return bondPage(petOf(id));
  const mine = PETS.filter(p => S.owned.includes(p.id)), rest = PETS.length - mine.length;
  const sum = mine.reduce((a, p) => a + bondLv(p.id), 0);
  openModal(`<div class="h2" style="margin:0">なかよし帳<small>${sum} / ${PETS.length * BOND.length}</small></div>
    <p class="sub bond-lead">連れている子と勉強した日が、たまっていくよ。へることはないから、好きな子とゆっくりね。</p>
    <div class="bond-list">${mine.map(p => `<button data-bond="${p.id}"><img src="${petThumb(p.id)}" alt="" loading="lazy"><b>${esc(p.name)}</b>${bondHearts(bondLv(p.id))}<small>${bondDays(p.id) ? bondDays(p.id) + "日" : "これから"}</small></button>`).join("") || `<p class="sub">まだペットがいないよ。きせかえの「ペット」でお迎えできる。</p>`}</div>
    ${mine.length && rest ? `<p class="sub" style="font-size:12px;margin:10px 0 0">まだ会っていない子が ${rest}匹 いるよ</p>` : ""}
    <button class="btn" style="margin-top:14px" data-close>とじる</button>`);
}
function bondPage(p){
  const lv = bondLv(p.id), n = bondDays(p.id), say = (window.PET_LINES || {})[p.id] || [], with_ = S.pet === p.id, own = S.owned.includes(p.id);
  const quotes = i => (say[i] || []).map(t => `<q>${esc(t)}</q>`).join("");
  openModal(`<img class="bond-pic" src="${petImg(p.id, lv >= 3 ? "happy" : "")[0]}" alt=""><div class="h2" style="margin:0">${esc(p.name)}<small>${esc(petKind(p))}</small></div>
    ${bondHearts(lv)}<div class="sub">いっしょに勉強した日 <b style="color:var(--moon)">${n}</b>日</div><div class="sub" style="font-size:12px">${bondNext(p.id)}</div>
    <div class="bond-steps">${BOND.map((b, i) => i < lv ? `<div><b>${ic("heart")}${b.n}<small>${b.day}日</small></b>${quotes(i + 1)}</div>` : `<div class="yet"><b>${ic("heart")}？？？<small>${b.day}日</small></b></div>`).join("")}</div>
    ${own && !with_ ? `<button class="btn" style="margin-top:14px" id="bond-with">勉強に連れていく</button>` : ""}
    <button class="btn ${own && !with_ ? "ghost" : ""}" style="margin-top:10px" data-close>とじる</button>`);
  const b = $("#bond-with");
  b && b.addEventListener("click", () => {
    S.pet = p.id; save(); $("#modal").classList.remove("show"); toast(`${p.name}が、勉強についてくるよ`);
    if (!inLesson() && CUR_VIEW === "dress") renderDress();
  });
}

/* ---------- だれも連れていないとき：勉強をはじめる前に、連れていく子をえらぶ ----------
   勉強をはじめる関数の先頭で呼ぶ。ポップアップを出したら true（はじめるのは then にまかせる）。
   「ひとりで行く」をえらんだ日は、もう聞かない（この端末だけの覚え。記録には入れない） */
const BOND_ASK = "indonesia.bondask";
function bondAsk(then){
  const mine = PETS.filter(p => S.owned.includes(p.id));
  if (!mine.length || mine.some(p => p.id === S.pet)) return false;
  try { if (localStorage.getItem(BOND_ASK) === today()) return false; } catch (e) { return false; }
  const h = homeState(), here = h.rooms[h.cur].slots.p0;   // いまの部屋にいる子を先頭に
  mine.sort((a, b) => (b.id === here) - (a.id === here));
  openModal(`<div class="h2" style="margin:0">だれか連れていく？</div>
    <p class="sub bond-lead" style="text-align:center">いっしょに勉強した子と、仲良くなれるよ。</p>
    <div class="bond-list">${mine.map(p => `<button data-take="${p.id}"><img src="${petThumb(p.id)}" alt=""><b>${esc(p.name)}</b>${bondHearts(bondLv(p.id))}</button>`).join("")}</div>
    <button class="btn ghost" style="margin-top:14px" id="bond-solo">今日はひとりで行く</button>`);
  const start = () => { $("#modal").classList.remove("show"); then(); };
  document.querySelectorAll("#modal-box [data-take]").forEach(b => b.addEventListener("click", () => { S.pet = b.dataset.take; save(); start(); }));
  $("#bond-solo").addEventListener("click", () => { try { localStorage.setItem(BOND_ASK, today()); } catch (e) {} start(); });
  return true;
}

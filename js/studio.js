/* =========================================================
   部屋のスタジオ：インテリアのプレビュー
   - ホームの「模様がえ」と、ショップの「インテリア」の両方で使う
   - 選ぶと、いまの自分の部屋に置いた姿がすぐ見える。S には書かない
   - 模様がえの一覧は持っているものだけ。まだ持っていないものを見て・お試しして・買うのはショップ
   - ショップでは、服などのタブと同じ並び（上に見本 → お試しの帯 → タブ → 一覧）
   - 買う・使う を押したときだけ S.home に書きこむ
   - 部屋の絵と横の動きは js/home.js の roomHtml() と roomMotion()。右側の物をえらぶと、部屋も右へ動く
   ========================================================= */
const STUDIO = { mode: "shop", cat: "floor", slot: null, tryId: null, before: false, done: null, side: null };   // side: お試しを始めたときに見ていた側（動かしても、置く場所が変わらないように）
const O_CATS = [["o-ceiling", "吊るすもの"], ["o-wall", "壁かざり"], ["o-shelf", "棚の小物"], ["o-floor", "床の置き物"]];
const STUDIO_GROUPS = [["layer", "部屋の作り", LAYER_CATS], ["obj", "置くもの", O_CATS], ["season", "季節限定", []]];
const groupOf = cat => cat === "season" ? "season" : cat && (cat.startsWith("o-") || cat === "pet") ? "obj" : "layer";
const evOf = d => d.ev && typeof CAMPAIGNS !== "undefined" ? CAMPAIGNS.find(c => c.id === d.ev) : null;
function studioReset(){ STUDIO.tryId = null; STUDIO.slot = null; STUDIO.before = false; STUDIO.side = null; }

// 部屋の作りの、どこに使うか（ラグは左右で同じ中からえらぶので、開いている一覧で決める）
const layerSlot = l => l.cat === "rug" && STUDIO.cat === "rug2" ? "rug2" : l.cat;
// えらんでいる物や場所が見えるように、部屋を動かす（左右のない物なら、そのまま）
function studioLook(){
  const id = STUDIO.tryId, sideOf = c => RIGHT_CATS.includes(c) ? 100 : LEFT_CATS.includes(c) ? 0 : null, l = id && layerOf(id);
  if (l) return roomLook(sideOf(layerSlot(l)));
  if (id) { const on = trySlot(id, homeState().rooms[homeState().cur].slots); return roomLook(HOME_SPOTS[on].side ? 100 : 0); }
  roomLook(STUDIO.slot ? (HOME_SPOTS[STUDIO.slot].side ? 100 : 0) : STUDIO.cat === "pet" ? 0 : sideOf(STUDIO.cat));
}

/* いま部屋に見せるもの（プレビュー中なら、置いた姿） */
function studioView(){
  const h = homeState(), rid = h.cur, L = roomLayers(rid), slots = { ...h.rooms[rid].slots }, id = STUDIO.tryId;
  let on = null;
  if (id) {
    const l = layerOf(id);
    if (l) { if (!STUDIO.before) L[layerSlot(l)] = id; }
    else {
      on = trySlot(id, slots);
      if (!STUDIO.before) { for (const k in slots) if (slots[k] === id) delete slots[k]; slots[on] = id; }
    }
  }
  return { rid, L, slots, on: STUDIO.before ? null : on };
}
// 飾りを置く場所: 選んだ場所 → もう置いてある場所 → いま見ている側の空いている場所 → ほかの空いている場所 → 最初の場所
function trySlot(id, slots){
  const d = decorOf(id), ks = Object.keys(HOME_SPOTS).filter(k => HOME_SPOTS[k].k === decorKind(d));
  if (ks.includes(STUDIO.slot)) return STUDIO.slot;
  const side = STUDIO.side != null ? STUDIO.side : (ROOM.goal != null ? ROOM.goal : ROOM.cam) >= 50 ? 1 : 0;
  return ks.find(k => slots[k] === id) || ks.find(k => !slots[k] && (HOME_SPOTS[k].side || 0) === side) || ks.find(k => !slots[k]) || ks[0];
}
const studioItem = id => layerOf(id) || decorOf(id);
const studioOwned = id => layerOf(id) ? layerOwned(id) : decorOwned(id);
// 一覧の「持っているもの」に入れるか（実績で同じ飾りをもらっているものもふくむ）
const studioHave = id => studioOwned(id) || !!(S.twin && S.twin[id]);

/* ---------- 描く ---------- */
function mountStudio(mode, done, tabs){
  if (STUDIO.mode !== mode) { studioReset(); STUDIO.cat = mode === "home" ? null : "floor"; }
  STUDIO.mode = mode; STUDIO.done = done;
  if (mode === "shop" && !STUDIO.cat) STUDIO.cat = "floor";
  const host = $("#studio"); if (!host) return;
  host.innerHTML = `<div class="studio-top"><div class="st-room"></div><div class="st-bar"></div></div>${tabs || ""}<div class="st-panel"></div>`;
  host.classList.toggle("shop", mode === "shop");
  host.classList.toggle("open", !!STUDIO.cat);
  studioRoom(); studioBar(); studioPanel();
}
function studioRoom(){
  const v = studioView(), box = $("#studio .st-room"), home = STUDIO.mode === "home", id = STUDIO.tryId, tryDecor = id && !layerOf(id);
  const kind = tryDecor ? decorKind(decorOf(id)) : null;
  // 点線の場所: 飾りを見ているときは置ける場所だけ。模様がえで何も見ていないときは全部
  const edit = STUDIO.before ? null : tryDecor ? (k, sp) => sp.k === kind : home && !id && (!STUDIO.cat || groupOf(STUDIO.cat) === "obj") ? () => true : null;
  const box0 = document.createElement("div");
  box0.innerHTML = roomHtml(v.rid, v.L, v.slots, edit, v.on, `${edit ? "picking" : ""} ${edit && !tryDecor ? "editing" : ""}`, `
    <div class="h-chip drops">${ic("drop")}${S.drops}</div>
    ${home ? `<button class="h-chip edit-btn" id="st-done">できた</button>` : ""}
    ${id ? `<button class="h-chip st-before" id="st-before">${STUDIO.before ? "プレビューにもどす" : "いまの部屋とくらべる"}</button>` : ""}`);
  const el = box0.firstElementChild;
  // 前の絵の上に重ねて、ふわっと入れかえる（ちらつかせない）
  const old = box.querySelector(".home-room:last-child");
  box.appendChild(el); roomMotion(el);
  drawBulan(el.querySelector(".who"), S.outfit.coord, "sleepy", "full"); liveSlots(el);
  if (old) {
    old.querySelectorAll("[id]").forEach(e => { if (!e.closest("svg")) e.removeAttribute("id"); });
    el.classList.add("swap");
    const pics = [...el.querySelectorAll(".home-bg image")].map(i => i.getAttribute("href")).concat([...el.querySelectorAll(".ly:not(.sl) img")].map(i => i.src));
    const ready = pics.map(u => { const im = new Image(); im.src = u; return im.decode ? im.decode().catch(() => {}) : null; });
    Promise.race([Promise.all(ready), new Promise(r => setTimeout(r, 1500))]).then(() => { el.classList.add("in"); setTimeout(() => old.remove(), 260); });
  }
  const done = el.querySelector("#st-done"), bf = el.querySelector("#st-before");
  done && done.addEventListener("click", () => { studioReset(); STUDIO.cat = null; STUDIO.done(); });
  bf && bf.addEventListener("click", () => { STUDIO.before = !STUDIO.before; studioRoom(); });
  el.querySelectorAll("[data-hslot]").forEach(b => b.addEventListener("click", () => {
    if (!b.classList.contains("edit")) return;
    const k = b.dataset.hslot;
    STUDIO.slot = k;
    if (tryDecor) { studioRoom(); studioBar(); return; }        // 見ている飾りを、その場所に動かす
    STUDIO.cat = HOME_SPOTS[k].k === "pet" ? "pet" : "o-" + HOME_SPOTS[k].k;
    studioOpen();
  }));
}
function studioOpen(){
  const host = $("#studio");
  host.classList.add("open"); studioRoom(); studioBar(); studioPanel(); studioLook();
  const y = host.getBoundingClientRect().top + scrollY - 6;
  if (scrollY < y - 4 || scrollY > y + 200) scrollTo({ top: y, behavior: "smooth" });
}
function studioTry(id){
  STUDIO.before = false; STUDIO.tryId = id;
  STUDIO.side = id ? ((ROOM.goal != null ? ROOM.goal : ROOM.cam) >= 50 ? 1 : 0) : null;
  studioRoom(); studioBar(); studioPanel(true);
  if (id) studioLook();
}
function studioBar(){
  const bar = $("#studio .st-bar"), id = STUDIO.tryId, it = id && studioItem(id), sp = STUDIO.slot && HOME_SPOTS[STUDIO.slot];
  if (!it) {   // 場所をえらんだときだけ、どこに置くかを出す
    const v = sp && homeState().rooms[homeState().cur].slots[STUDIO.slot];
    bar.innerHTML = STUDIO.mode === "home" && STUDIO.cat && sp ? `<div class="tryon plain"><div class="t">${sp.n}<small>${sp.k === "pet" ? "ペットをえらんでね" : "ここに置くものをえらんでね"}</small></div>${v ? `<button class="no" id="st-off">はずす</button>` : ""}</div>` : "";
  } else {
    const own = studioOwned(id), c = !own && evOf(it), short = it.cost - S.drops;
    const small = own ? "持っているよ" : c ? (campToday() > campDay(c.until || c.day) ? `「${esc(c.name)}」は終わったよ` : `「${esc(c.name)}」でもらえるよ（${campRange(c)}）`) : short > 0 ? `月のしずくがあと ${short} 足りない` : `${ic("drop")}${it.cost} で買えるよ`;
    bar.innerHTML = `<div class="tryon"><div class="t">${own ? "" : "お試し中："}${esc(it.name)}<small>${small}${it.d && !layerOf(id) ? `<br>${esc(it.d)}` : ""}${layerOf(id) ? "" : `<br>点線をタップすると、場所をかえられるよ`}</small></div>
      ${own ? `<button class="buy" id="st-use">${layerOf(id) ? "使う" : "置く"}</button>` : !c && short <= 0 ? `<button class="buy" id="st-buy">買う</button>` : ""}<button class="no" id="st-no">もどす</button></div>`;
  }
  const on = (q, f) => { const b = bar.querySelector(q); b && b.addEventListener("click", f); };
  on("#st-no", () => studioTry(null));
  on("#st-off", () => { delete homeState().rooms[homeState().cur].slots[STUDIO.slot]; save(); studioRoom(); studioBar(); studioPanel(true); });
  on("#st-use", () => { studioUse(id); toast(`「${it.name}」を${layerOf(id) ? "使った" : "置いた"}よ`); studioTry(null); });
  on("#st-buy", () => {
    if (studioOwned(id) || it.ev || S.drops < it.cost) return;
    S.drops -= it.cost; S.owned.push(id); studioUse(id);
    toast(`「${it.name}」を買って、部屋に${layerOf(id) ? "使った" : "置いた"}よ`);
    const got = checkBadges(); studioTry(null); showBadges(got);
  });
}
// いまの部屋に使う（飾りは1つずつなので、ほかの場所にあれば動かす）
function studioUse(id){
  const h = homeState(), st = h.rooms[h.cur], l = layerOf(id);
  if (l) st.layers[layerSlot(l)] = id;
  else {
    const k = trySlot(id, st.slots);
    for (const r of Object.values(h.rooms)) for (const q in r.slots) if (r.slots[q] === id) delete r.slots[q];
    st.slots[k] = id;
  }
  save();
}

/* ---------- 選ぶところ ---------- */
function studioList(){
  const home = STUDIO.mode === "home", list = studioAll(STUDIO.cat);
  return home && STUDIO.cat !== "pet" ? list.filter(d => studioOwned(d.id)) : list;   // 模様がえは、持っているものだけ
}
function studioAll(cat){
  const home = STUDIO.mode === "home", own = d => studioOwned(d.id) ? 1 : 0;
  if (cat === "season") return HOME_DECOR.filter(evOf).sort((a, b) => evOf(a).start < evOf(b).start ? -1 : evOf(a).start > evOf(b).start ? 1 : 0);
  if (cat === "pet") return PETS.filter(p => S.owned.includes(p.id));
  if (cat.startsWith("o-")) {
    const k = cat.slice(2), twin = d => S.twin && S.twin[d.id];   // 実績でもらった同じ飾りがあれば、そちらだけ出す
    return [...HOME_DECOR.filter(d => (!d.ev || own(d)) && !(home && twin(d))), ...(home ? ROOM_ITEMS.filter(own) : [])].filter(d => decorKind(d) === k);
  }
  return catItems(cat);
}
const catName = cat => cat === "season" ? "季節限定" : [...LAYER_CATS, ...O_CATS].find(c => c[0] === cat)[1].replace(/^[左右]の/, "");
// 模様がえの一覧の下：まだ持っていないものがあれば、ショップへの入口を出す
function studioMore(list){
  const rest = studioAll(STUDIO.cat).some(d => !studioHave(d.id));
  return `${list.length ? `<div class="items">${list.map(studioCard).join("")}</div>` : `<p class="st-empty">「${catName(STUDIO.cat)}」は、まだ持っていないよ。</p>`}
    ${rest ? `<button class="st-shop" id="st-shop">ほかの「${catName(STUDIO.cat)}」は ショップで見る →</button>` : ""}`;
}
function studioToShop(){
  const cat = STUDIO.cat;
  HOME_EDIT = false; go("dress");
  DRESS.tab = "decor"; STUDIO.mode = "shop"; STUDIO.cat = cat; renderDress();
}
// ショップ：上に「持っているもの」、下に「まだ持っていないもの」
function studioSections(list){
  const have = list.filter(d => studioHave(d.id)), yet = list.filter(d => !studioHave(d.id)), season = STUDIO.cat === "season";
  const sec = (cls, title, note, ds) => `<section class="st-sec ${cls}"><h3>${title}<span>${ds.length}</span></h3>${note ? `<p class="sub">${note}</p>` : ""}${ds.length ? `<div class="items">${ds.map(studioCard).join("")}</div>` : ""}</section>`;
  return sec("have", "持っているもの", have.length ? "" : "まだないよ。", have)
    + (yet.length ? sec("yet", "まだ持っていないもの", season ? "行事のキャンペーンでもらえるよ。タップすると、部屋でお試しできる。" : "タップすると、部屋でお試しできるよ。気に入ったら、そのまま買える。", yet) : "");
}
function studioCard(d){
  const h = homeState(), st = h.rooms[h.cur], L = roomLayers(h.cur), l = layerOf(d.id), cat = STUDIO.cat;
  if (cat === "pet") return `<button class="item ${st.slots.p0 === d.id ? "on" : ""}" data-spet="${d.id}"><div class="thumb pet-thumb"><img src="${petThumb(d.id)}" alt="" loading="lazy" decoding="async"></div>${petNameHtml(d)}</button>`;
  const own = studioOwned(d.id), c = evOf(d), here = l ? L[layerSlot(l)] === d.id : Object.values(st.slots).includes(d.id);
  const other = !l && !here && Object.values(h.rooms).some(r => Object.values(r.slots).includes(d.id));
  const cost = S.twin && S.twin[d.id] ? "実績でもらった" : here ? (l ? "使っている" : "置いてある") : other ? "ほかの部屋にある" : own ? "持っている" : c ? `${icOf(c.ic)} ${campRange(c).replace(/^\d+\//, "")}` : `${ic("drop")}${d.cost}`;
  return `<button class="item ${here ? "on" : ""} ${STUDIO.tryId === d.id ? "try" : ""} ${c && !own ? "season" : ""} ${studioHave(d.id) ? "" : "yet"}" data-st="${d.id}"><div class="thumb decor-thumb ${l ? "lthumb" : ""}">${l ? layerThumb(d.id) : decorArt(d)}</div>${esc(d.name)}${c ? `<div class="ev">${esc(c.name)}</div>` : ""}<div class="cost">${cost}</div></button>`;
}
// 横に1列のボタン。えらんでいるものが見える所まで動かし、続きがある側をうすくする
function studioRow(row, left){
  const fade = () => { row.classList.toggle("more-l", row.scrollLeft > 4); row.classList.toggle("more-r", row.scrollLeft + row.clientWidth < row.scrollWidth - 4); };
  row.scrollLeft = left;
  const on = row.querySelector(".on");
  if (on) {
    const a = on.offsetLeft - row.offsetLeft, b = a + on.offsetWidth;
    if (a < row.scrollLeft + 24) row.scrollLeft = a - 40;
    else if (b > row.scrollLeft + row.clientWidth - 24) row.scrollLeft = b - row.clientWidth + 40;
  }
  row.addEventListener("scroll", fade, { passive: true }); fade();
}
function studioPanel(keep){
  const el = $("#studio .st-panel"), cat = STUDIO.cat, home = STUDIO.mode === "home";
  const left = el.querySelector(".st-row")?.scrollLeft || 0;
  if (!cat) {   // 模様がえの入口：部屋の作りを横1列で
    const L = roomLayers(homeState().cur);
    el.innerHTML = `<div class="lcats st-row">${LAYER_CATS.map(([c, n]) => `<button data-hcat="${c}"><span class="lthumb">${layerThumb(L[c])}</span>${n}</button>`).join("")}</div>
      <p class="sub st-hint">飾りは、点線の場所をタップすると選べるよ</p>`;
    studioRow(el.querySelector(".st-row"), left);
    el.querySelectorAll("[data-hcat]").forEach(b => b.addEventListener("click", () => { studioReset(); STUDIO.cat = b.dataset.hcat; studioOpen(); }));
    return;
  }
  // 季節限定の分けは、模様がえでは持っているときだけ出す
  const groups = STUDIO_GROUPS.filter(([id]) => !home || id !== "season" || HOME_DECOR.some(d => evOf(d) && studioOwned(d.id)));
  const g = groupOf(cat), cats = STUDIO_GROUPS.find(x => x[0] === g)[2], list = studioList();
  const body = cat === "pet" ? (list.length ? `<div class="items">${list.map(studioCard).join("")}</div>` : `<p class="sub">まだペットがいないよ。きせかえの「ペット」でお迎えできる。</p>`)
    : home ? studioMore(list) : list.length ? studioSections(list) : `<p class="sub">準備中</p>`;
  el.innerHTML = `<div class="st-nav"><div class="st-groups">${groups.map(([id, n]) => `<button data-sgroup="${id}" class="${id === g ? "on" : ""}">${n}</button>`).join("")}</div>${home ? `<button id="st-back" aria-label="とじる">×</button>` : ""}</div>
    ${cats.length ? `<div class="chips st-row">${cats.map(([c, n]) => `<button data-scat="${c}" class="${cat === c ? "on" : ""}">${n}</button>`).join("")}</div>` : ""}
    ${body}`;
  const row = el.querySelector(".st-row");
  row && studioRow(row, left);
  const move = c => {
    studioReset(); STUDIO.cat = c; studioRoom(); studioBar(); studioPanel(); studioLook();
    const y = $("#studio").getBoundingClientRect().top + scrollY - 6;   // 下まで見ていたら、新しい一覧の先頭にもどす
    if (scrollY > y) scrollTo({ top: y });
  };
  const back = el.querySelector("#st-back"), shop = el.querySelector("#st-shop");
  back && back.addEventListener("click", () => { studioReset(); STUDIO.cat = null; $("#studio").classList.remove("open"); studioRoom(); studioBar(); studioPanel(); });
  shop && shop.addEventListener("click", studioToShop);
  el.querySelectorAll("[data-sgroup]").forEach(b => b.addEventListener("click", () => move({ layer: "floor", obj: "o-shelf", season: "season" }[b.dataset.sgroup])));
  el.querySelectorAll("[data-scat]").forEach(b => b.addEventListener("click", () => move(b.dataset.scat)));
  el.querySelectorAll("[data-st]").forEach(b => b.addEventListener("click", () => {
    const id = b.dataset.st;
    studioTry(STUDIO.tryId === id ? null : id);
  }));
  el.querySelectorAll("[data-spet]").forEach(b => b.addEventListener("click", () => { homeState().rooms[homeState().cur].slots.p0 = b.dataset.spet; save(); studioRoom(); studioBar(); studioPanel(true); }));
}

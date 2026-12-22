/* =========================================================
   ショップ：テーマ（サイトの雰囲気）とペット
   - 持っているものは S.owned に入れる（"theme-…" / "pet-…"）。クラウド同期でも消えない
   - いま使っているもの: S.theme（テーマID）/ S.pet（ペットID か null）
   - テーマは CSS 変数（index.html の [data-theme=…]）＋ 画面に舞うもの（#fx）
   - ペットは img/pets/<ID>.webp（表情 _happy があれば使う）。PETS に足すと売り場に並ぶ
   値段は仮。しずくの見直しで変えてよい。
   ========================================================= */
const THEMES = [
  { id: "theme-night",  name: "真夜中の図書室", cost: 0,    fx: "",       sw: ["#0e0b16", "#2a2136", "#a68bd6"], d: "本棚とランタンの、いつもの夜" },
  { id: "theme-stars",  name: "満天の星",       cost: 800,  fx: "stars",  sw: ["#070b1e", "#1b2550", "#9fb6ff"], d: "天の川と望遠鏡。ときどき流れ星" },
  { id: "theme-rain",   name: "雨の夜",         cost: 1000, fx: "rain",   sw: ["#0b1118", "#1c2a36", "#8fb3c9"], d: "あじさいとカエル。窓の外は静かな雨" },
  { id: "theme-candle", name: "ろうそくの書斎", cost: 1500, fx: "embers", sw: ["#140d08", "#2e2016", "#e0a96a"], d: "あたたかい灯りと、舞う火の粉" },
  { id: "theme-silver", name: "銀の月あかり",   cost: 2000, fx: "dust",   sw: ["#0f1016", "#262833", "#d7dcea"], d: "満月と水晶。部屋が銀色に" },
  { id: "theme-sakura", name: "夜桜",           cost: 3200, fx: "petals", sw: ["#120b14", "#2c1a2a", "#f2a9c4"], d: "月夜に桜の花びらが舞う" },
  { id: "theme-dawn",   name: "夜明け前",       cost: 2600, fx: "dawn",   sw: ["#151026", "#3a2446", "#f3b38a"], d: "ヤシの木のむこうから、朝がくる" }
];
// ペット（全部猫。名前はインドネシア語: malam=夜 madu=はちみつ awan=雲 senja=夕ぐれ kabut=きり fajar=夜明け salju=雪 purnama=満月 hening=静けさ bisik=ささやき rembulan=月 kado=プレゼント bintang=星。絵は img/pets/<ID>.webp ＋ _happy）
// ev = キャンペーンでもらう季節限定のペット（しずくでは買えない。配る日は campaign.js の rewards に { pet: ID }）
// sz = 表示の大きさの倍率（省略は1）。px = きせかえの舞台で横にずらす分（%。マイナスは左）。はばの広い子が Bulan に重ならないように
const PETS = [
  { id: "pet-malam", name: "マラム", kind: "黒猫", mean: "夜",       cost: 1800 },
  { id: "pet-madu",  name: "マドゥ", kind: "茶トラ猫", mean: "はちみつ", cost: 2000 },
  { id: "pet-awan",  name: "アワン", kind: "白猫", mean: "雲",       cost: 2200 },
  { id: "pet-senja", name: "センジャ", kind: "三毛猫", mean: "夕ぐれ", cost: 2400 },
  { id: "pet-kabut", name: "カブット", kind: "青灰猫", mean: "きり",   cost: 2600 },
  { id: "pet-fajar",   name: "ファジャル", kind: "狐", mean: "夜明け", cost: 2800 },
  { id: "pet-salju",   name: "サルジュ", kind: "サモエド", mean: "雪",     cost: 3000, sz: 1.18, px: -8 },
  { id: "pet-purnama", name: "プルナマ", kind: "オオカミ", mean: "満月",         cost: 3200, sz: 1.15 },
  { id: "pet-hening",  name: "ヘニン", kind: "フクロウ", mean: "静けさ",     cost: 2400 },
  { id: "pet-bisik",   name: "ビシク", kind: "ゆうれい", mean: "ささやき",       cost: 2600, sz: 0.9 },
  { id: "pet-rembulan", name: "ルンブラン", kind: "月の精", mean: "月",    cost: 3400, sz: 0.9 },
  { id: "pet-kado",    name: "カド", kind: "ペンギン", mean: "プレゼント", cost: 0, ev: "xmas2026", sz: 0.95 },
  { id: "pet-bintang", name: "ビンタン", kind: "トナカイ", mean: "星",     cost: 0, ev: "xmas2026", sz: 1.15 }
];
const PET_SOON = ["？？？", "？？？", "？？？"];

const themeOf = id => THEMES.find(t => t.id === id) || THEMES[0];
// 名前（name）は大きく1行目、種類（kind）と意味（mean）は小さく2行目に分けて出す
const petKind = p => `${p.kind}・${p.mean}`;
const petNameHtml = p => `<span class="pn">${esc(p.name)}</span><span class="pk">${esc(petKind(p))}</span>`;
const petOf = id => PETS.find(p => p.id === id) || null;
const SHOP = { tryTheme: null, tryPet: null };

// テーマの絵（見出し・売り場）。small は一覧用
const themePic = (id, small) => `img/theme/${small ? "t/" : ""}${themeOf(id).id.replace("theme-", "")}.webp?v=1`;

/* ---------- テーマを画面に反映 ---------- */
function applyTheme(id){
  const t = themeOf(id || (S.theme && S.owned.includes(S.theme) ? S.theme : "theme-night"));
  document.documentElement.dataset.theme = t.id.replace("theme-", "");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t.sw[0]);
  drawFx(t.fx);
}
let FX_NOW = null;
function drawFx(kind){
  let fx = document.getElementById("fx");
  if (!fx) { fx = document.createElement("div"); fx.id = "fx"; fx.setAttribute("aria-hidden", "true"); document.body.prepend(fx); }
  if (FX_NOW === kind) return;
  FX_NOW = kind;
  const R = (a, b) => (a + Math.random() * (b - a)).toFixed(2);
  let h = "";
  if (kind === "rain") for (let i = 0; i < 70; i++) h += `<i class="drop" style="left:${R(0, 100)}%;animation-duration:${R(.55, 1.1)}s;animation-delay:-${R(0, 2)}s;opacity:${R(.25, .6)}"></i>`;
  if (kind === "petals") for (let i = 0; i < 22; i++) h += `<i class="petal" style="left:${R(-5, 100)}%;animation-duration:${R(9, 16)}s,${R(2.5, 4.5)}s;animation-delay:-${R(0, 16)}s,-${R(0, 4)}s;transform:scale(${R(.6, 1.2)})"></i>`;
  if (kind === "embers") for (let i = 0; i < 18; i++) h += `<i class="ember" style="left:${R(0, 100)}%;animation-duration:${R(7, 13)}s;animation-delay:-${R(0, 13)}s"></i>`;
  if (kind === "dust") for (let i = 0; i < 26; i++) h += `<i class="mote" style="left:${R(0, 100)}%;top:${R(0, 100)}%;animation-duration:${R(8, 16)}s;animation-delay:-${R(0, 16)}s"></i>`;
  if (kind === "stars") {
    for (let i = 0; i < 40; i++) h += `<i class="twinkle" style="left:${R(0, 100)}%;top:${R(0, 75)}%;animation-duration:${R(2, 5)}s;animation-delay:-${R(0, 5)}s"></i>`;
    for (let i = 0; i < 2; i++) h += `<i class="shoot" style="top:${R(5, 35)}%;left:${R(30, 90)}%;animation-delay:${R(1, 9)}s"></i>`;
  }
  if (kind === "dawn") h = `<i class="horizon"></i>`;
  fx.innerHTML = h;
}

/* ---------- ペットを Bulan のとなりに ---------- */
function petImg(id, mood){
  return mood && mood !== "sleepy" ? [`img/pets/${id}_${mood}.webp?v=${IMG_VER}`, `img/pets/${id}.webp?v=${IMG_VER}`] : [`img/pets/${id}.webp?v=${IMG_VER}`];
}
// 一覧に並べる小さい絵（tools/build_assets.py で作る。なければ元の絵が出る）
const petThumb = id => `img/pets/t/${id}.webp?v=${IMG_VER}`;
function livePetOn(im, id, mood, ps){ if (window.Live) Live.pet(im, id, mood, [petImg(id)[0], petImg(id, "happy")[0]], ps); }   // 動く絵（js/live.js）
function drawPet(host, id, mood){
  if (!host || !id || !petOf(id)) return;
  const old = host.querySelector("img.pet"); if (old) old.remove();
  const urls = petImg(id, mood); let i = 0;
  const im = document.createElement("img");
  im.className = "pet"; im.alt = petOf(id).name;
  im.style.setProperty("--px", (petOf(id).px || 0) + "%"); im.style.setProperty("--ps", petOf(id).sz || 1);   // 種類ごとの大きさ（猫=1）
  im.onload = () => im.classList.add("in");
  im.onerror = () => { if (++i < urls.length) im.src = urls[i]; else im.remove(); };
  im.src = urls[0];
  host.appendChild(im);
  livePetOn(im, id, mood, petOf(id).sz || 1);
}

/* ---------- 売り場：テーマ ---------- */
function shopThemeBar(){
  const tr = SHOP.tryTheme && themeOf(SHOP.tryTheme); if (!tr) return "";
  const short = tr.cost - S.drops;
  return `<div class="tryon"><div class="t">お試し中：${esc(tr.name)}<small>${short > 0 ? `月のしずくがあと ${short} 足りない` : `${ic("drop")}${tr.cost} で買えるよ`}</small></div>
    ${short <= 0 ? `<button class="buy" id="th-buy">買う</button>` : ""}<button class="no" id="th-no">もどす</button></div>`;
}
function shopThemeHtml(){
  const cur = themeOf(S.theme).id;
  const cards = THEMES.map(t => {
    const own = S.owned.includes(t.id) || t.cost === 0, on = cur === t.id;
    const st = own ? (on ? "使っている" : "持っている") : `${ic("drop")}${t.cost}`;
    return `<button class="item theme-card ${on ? "on" : ""} ${SHOP.tryTheme === t.id ? "try" : ""}" data-theme-id="${t.id}">
      <div class="thumb"><img src="${themePic(t.id, true)}" alt="" loading="lazy" decoding="async"></div>
      ${esc(t.name)}<small>${esc(t.d)}</small><div class="cost">${st}</div></button>`;
  }).join("");
  return `<div class="items theme-items">${cards}</div>
    <p class="sub" style="font-size:12px;margin:10px 0 0">持っていないテーマをタップすると、サイト全体でお試しできるよ。ホームの窓の外も変わるよ。</p>`;
}
function bindShopTheme(rerender){
  app.querySelectorAll("[data-theme-id]").forEach(b => b.addEventListener("click", () => {
    const t = themeOf(b.dataset.themeId), own = S.owned.includes(t.id) || t.cost === 0;
    if (own) { SHOP.tryTheme = null; S.theme = t.id; save(); applyTheme(); DRESS.say = Talk.say("shop.theme", "……雰囲気、変わったね。"); }
    else { SHOP.tryTheme = SHOP.tryTheme === t.id ? null : t.id; applyTheme(SHOP.tryTheme || undefined); if (SHOP.tryTheme) DRESS.say = Talk.say("shop.themetry", "……どう？ この雰囲気。"); }
    rerender();
  }));
  const buy = $("#th-buy"), no = $("#th-no");
  buy && buy.addEventListener("click", () => {
    const t = themeOf(SHOP.tryTheme);
    if (!t || S.owned.includes(t.id) || S.drops < t.cost) return;
    S.drops -= t.cost; S.owned.push(t.id); S.theme = t.id; SHOP.tryTheme = null;
    DRESS.say = Talk.say("shop.themebuy", "ありがとう。……この部屋、気に入った。");
    save(); applyTheme(); toast(`テーマ「${t.name}」を手に入れた`);
    const got = checkBadges(); rerender(); showBadges(got);
  });
  no && no.addEventListener("click", () => { SHOP.tryTheme = null; applyTheme(); rerender(); });
}
// 売り場を出るときはお試しをやめる
function endThemeTry(){ SHOP.tryPet = null; if (SHOP.tryTheme) { SHOP.tryTheme = null; applyTheme(); } }

/* ---------- 売り場：ペット ---------- */
function shopPetBar(){
  const tp = SHOP.tryPet && petOf(SHOP.tryPet);
  let bar = "";
  if (tp) {
    const short = tp.cost - S.drops;
    bar = tp.ev ? `<div class="tryon"><div class="t">お試し中：${esc(tp.name)}（${esc(petKind(tp))}）<small>季節限定　${esc(petSeasonWhy(tp))}</small></div><button class="no" id="pet-no">もどす</button></div>`
      : `<div class="tryon"><div class="t">お試し中：${esc(tp.name)}（${esc(petKind(tp))}）<small>${short > 0 ? `月のしずくがあと ${short} 足りない` : `${ic("drop")}${tp.cost} で迎えられるよ`}</small></div>
      ${short <= 0 ? `<button class="buy" id="pet-buy">お迎えする</button>` : ""}<button class="no" id="pet-no">もどす</button></div>`;
  }
  return bar;
}
function shopPetHtml(){
  if (!PETS.length) {
    const soon = PET_SOON.map(n => `<div class="item lock soon"><div class="thumb pet-soon"><span>?</span></div>${n}<div class="cost">準備中</div></div>`).join("");
    return `<div class="soon-box"><div class="h2" style="margin:0">ペット<small>Hewan peliharaan</small></div>
      <p class="sub" style="margin:6px 0 0">Bulan のそばにいてくれる、小さな友だち。……いま、図書室に来る準備をしてるところ。もう少し待っててね。</p></div>
      <div class="items">${soon}</div>`;
  }
  const card = p => {
    const own = S.owned.includes(p.id), on = S.pet === p.id, x = p.ev && petSeason(p);
    const st = own ? (on ? "いっしょにいる" : "持っている") : x ? (x.over ? "おわったよ" : `${icOf(x.c.ic)} ${x.from}〜${x.to}`) : `${ic("drop")}${p.cost}`;
    return `<button class="item ${p.ev ? "season" : ""} ${on ? "on" : ""} ${SHOP.tryPet === p.id ? "try" : ""}" data-pet-id="${p.id}"><div class="thumb pet-thumb"><img src="${petThumb(p.id)}" alt="" loading="lazy" decoding="async"></div>${petNameHtml(p)}${x ? `<div class="ev">${esc(x.c.name)}</div>` : ""}${own ? bondHearts(bondLv(p.id)) : ""}<div class="cost">${st}</div></button>`;
  };
  const season = PETS.filter(p => p.ev);
  return `<button class="btn ghost bond-btn" data-bond="all">${ic("heart")}なかよし帳</button><div class="dress-sec">常設<small>しずくでお迎えできる子</small></div><div class="items">${PETS.filter(p => !p.ev).map(card).join("")}</div>
    ${season.length ? `<div class="dress-sec season">季節限定<small>行事のキャンペーンでもらえる子（買えないよ）</small></div><div class="items">${season.map(card).join("")}</div>` : ""}
    <p class="sub" style="font-size:12px;margin:10px 0 0">まだいない子をタップすると、Bulan のとなりで見られるよ。持っている子をもう一度タップすると、おうちに帰るよ。</p>`;
}
function bindShopPet(rerender){
  app.querySelectorAll("[data-pet-id]").forEach(b => b.addEventListener("click", () => {
    const p = petOf(b.dataset.petId); if (!p) return;
    if (S.owned.includes(p.id)) { SHOP.tryPet = null; S.pet = S.pet === p.id ? null : p.id; DRESS.say = Talk.say("shop.pet", "……かわいいね。"); save(); return rerender(); }
    SHOP.tryPet = SHOP.tryPet === p.id ? null : p.id;
    if (SHOP.tryPet) DRESS.say = Talk.say("shop.pet", "……かわいいね。");
    rerender();
  }));
  const buy = $("#pet-buy"), no = $("#pet-no");
  no && no.addEventListener("click", () => { SHOP.tryPet = null; rerender(); });
  buy && buy.addEventListener("click", () => {
    const p = petOf(SHOP.tryPet);
    if (!p || p.ev || S.owned.includes(p.id)) return;
    if (S.drops < p.cost) { toast(`月のしずくがあと ${p.cost - S.drops} 足りない`); return; }
    S.drops -= p.cost; S.owned.push(p.id); S.pet = p.id; SHOP.tryPet = null;
    DRESS.say = Talk.say("shop.petbuy", "ようこそ、月下図書室へ。……新しい友だち。");
    save(); toast(`${p.name}（${p.kind}）が来てくれた`);
    const got = checkBadges(); rerender(); showBadges(got);
  });
}

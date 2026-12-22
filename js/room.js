/* 月下図書室 飾り部屋（6つ）
   実績を解除すると、その実績に結びついた飾りが、決まった部屋に届く。
   絵は img/room/<id>.webp と、一覧用の小さい img/room/t/<id>.webp（作り方は tools/room-art/ の kazari.py・kazari_rooms.py） */
"use strict";
/* 部屋。en はインドネシア語の部屋の名前（辞書で確認ずみ）。背景は img/room/trophy-<ID>.webp */
const KZ_ROOMS = [
  { id: "hall",  name: "栄光の広間",       en: "Aula",           d: "レッスンと章末テストのあかし" },
  { id: "tower", name: "ことばの星見塔",   en: "Menara Bintang", d: "覚えた単語が、星のようにふえる塔" },
  { id: "green", name: "月の温室",         en: "Rumah Kaca",     d: "図書室に来るほど、にぎやかになる庭" },
  { id: "vault", name: "宝石の宝物庫",     en: "Harta",          d: "コレクションとアクセサリーの金庫" },
  { id: "salon", name: "音楽とお茶の間",   en: "Musik",          d: "練習とおしゃべりのごほうび" },
  { id: "nusa",  name: "群島の間",         en: "Nusantara",      d: "ジャンルの単語でそろう、インドネシアのもの" }
];
/* 飾り。1つ: [ID, 名前, 実績ID, 横のまんなか, 足もとの高さ, 大きさ, 種類, 説明]（部屋の絵は 100×150。種類はホームでの置き場所）
   後ろに書いたものほど手前に出る */
const KZ_H = 150;
const ROOM_ITEMS = Object.entries({
  hall: [
    ["sh-1", "第1章の盾", "chapter1", 13, 33, 21, "wall"],
    ["sh-3", "第3章の盾", "chapter3", 13, 53.5, 21, "wall"],
    ["sh-5", "第5章の盾", "chapter5", 13, 74, 21, "wall"],
    ["sh-2", "第2章の盾", "chapter2", 87, 33, 21, "wall"],
    ["sh-4", "第4章の盾", "chapter4", 87, 53.5, 21, "wall"],
    ["sh-6", "第6章の盾", "chapter6", 87, 74, 21, "wall"],
    ["tr-all", "図書室の主の月", "lessonsAll", 50, 90, 42, "shelf"],
    ["tr-fullmoon", "満月の図書室の星", "chapterAll", 21, 106, 25, "shelf"],
    ["kz-lectern", "星がこぼれる魔法の本", "lessons25", 79, 106, 26, "shelf"],
    ["tr-10", "十冊のトロフィー", "lessons10", 12, 127, 20, "shelf"],
    ["tr-20", "二十冊のトロフィー", "lessons20", 34, 127, 21, "shelf"],
    ["tr-30", "三十冊のトロフィー", "lessons30", 57, 127, 22, "shelf"],
    ["tr-first", "はじまりの杯", "first", 13, 147, 18, "shelf"],
    ["kz-bookend", "黒猫のブックエンド", "lessons5", 37, 147, 24, "shelf"],
    ["kz-bell", "司書のベル", "lessons15", 60, 147, 15, "shelf"],
    ["kz-knight", "月の騎士のよろい", "lessons40", 84, 147, 44, "floor"]
  ],
  tower: [
    ["tp-moon", "満月のタペストリー", "words100", 13, 36, 25, "wall"],
    ["tp-book", "書物のタペストリー", "words200", 13, 65, 25, "wall"],
    ["tp-flower", "夜咲く花のタペストリー", "words300", 87, 36, 25, "wall"],
    ["tp-star", "一番星のタペストリー", "wordsAll", 87, 65, 25, "wall"],
    ["fr-map", "星図の額", "visit60", 50, 71, 18, "wall"],
    ["kz-scroll", "ことばの巻物", "words10", 12, 89.5, 16, "shelf"],
    ["kz-inks", "三色のインクびん", "words20", 30, 89.5, 17, "shelf"],
    ["moonlamp", "月のランプ", "level10", 49, 89.5, 18, "shelf"],
    ["kz-blocks", "文字のつみ木", "words50", 69, 89.5, 16, "shelf"],
    ["kz-astrolabe", "星をはかる円盤", "words150", 88, 89.5, 16.5, "shelf", "アストロラーベ。昔の人が、星の高さをはかった道具"],
    ["kz-typewriter", "月夜のタイプライター", "correct600", 17, 113, 20, "shelf"],
    ["globe", "夜空の地球儀", "gen-place-gold", 49, 113, 21, "floor"],
    ["kz-orrery", "惑星のからくり模型", "correct300", 81, 113, 21, "shelf"],
    ["telescope", "星見の望遠鏡", "drops5000", 21, 147, 37, "floor"],
    ["kz-armillary", "大きな天球儀", "words250", 71, 147, 38, "floor"]
  ],
  green: [
    ["kz-w-swing", "花のブランコ", "streak21", 24, 50, 38, "wall"],
    ["kz-w-birdhouse", "ことりの家", "mission5", 82, 37, 24, "wall"],
    ["clock", "月の振り子時計", "streak14", 52, 42, 22, "wall"],
    ["sh-50", "五十夜の盾", "streak50", 82, 62, 18, "wall"],
    ["kz-mushroom", "光るキノコの鉢", "visit5", 11, 80.5, 19, "shelf"],
    ["hourglass", "三夜の砂時計", "streak3", 29, 80.5, 18, "shelf"],
    ["kz-orchid", "月の蘭", "streak10", 48, 80.5, 23, "shelf", "anggrek bulan（月の蘭）。インドネシアの国の花の1つ。bulan は「月」"],
    ["kz-butterfly", "光るちょうの庭", "mission20", 69, 80.5, 20, "shelf"],
    ["kz-cactus", "サボテンの三きょうだい", "visit20", 88, 80.5, 20, "shelf"],
    ["kz-can", "星のじょうろ", "streak5", 11, 103.5, 19, "shelf"],
    ["kz-terrarium", "ガラスの中の小さな森", "moon3", 30, 103.5, 21, "shelf"],
    ["plant", "月見草の鉢", "visit10", 49, 103.5, 20, "floor"],
    ["kz-tree", "月のなる木", "visit150", 76, 143, 58, "floor"],
    ["kz-fountain", "月の噴水", "moon20", 23, 146, 40, "floor"],
    ["catbed", "黒猫のクッション", "gen-animal-gold", 53, 149, 20, "floor"],
    ["lantern", "苦手ノートのランタン", "notebook", 92, 149, 18, "floor"]
  ],
  vault: [
    ["ac-pendant", "三日月のペンダント", "streak30", 16, 36.5, 22, "shelf"],
    ["ac-tiara", "衣装部屋のティアラ", "dressAll", 84, 36.5, 22, "shelf"],
    ["crystal", "単語帳の水晶玉", "book10", 16, 64.5, 21, "shelf"],
    ["ac-crown", "百夜の王冠", "streak100", 84, 64.5, 22, "shelf"],
    ["kz-diamond", "月光のダイヤモンド", "gold150", 50, 65, 40, "shelf"],
    ["ac-brooch", "七夜のブローチ", "streak7", 11, 88, 19, "shelf"],
    ["ac-ribbon", "衣装持ちのリボン", "dress3", 30, 88, 20, "shelf"],
    ["ac-watch", "百日の懐中時計", "visit100", 50, 88, 19, "shelf"],
    ["ac-key", "常連さんの鍵", "visit30", 70, 88, 20, "shelf"],
    ["ac-hairpin", "夜ふかしの星かんざし", "owl", 89, 88, 19, "shelf"],
    ["kz-goblet", "宝石のさかずき", "level5", 12, 111, 20, "shelf"],
    ["kz-coin", "月の銀貨", "gold1", 36, 111, 18, "shelf"],
    ["kz-drop", "しずくの大びん", "drops1000", 62, 111, 20, "shelf"],
    ["kz-pouch", "金貨のふくろ", "gold10", 87, 111, 19, "shelf"],
    ["kz-chest", "月の宝箱", "gold50", 27, 147, 37, "floor"],
    ["kz-owl", "黄金のふくろう", "bm25", 77, 147, 34, "floor"]
  ],
  salon: [
    ["tr-perfect", "満点の星", "perfect5", 11, 32, 21, "shelf"],
    ["tr-word", "千のことばの杯", "correct1000", 26, 32, 21, "shelf"],
    ["tr-lv", "Lv.20 の杯", "level20", 40, 32, 20, "shelf"],
    ["kz-w-violin", "夜想曲のバイオリン", "perfect10", 57, 50, 28, "wall"],
    ["candle", "読書のろうそく", "three", 13, 66, 18, "shelf"],
    ["musicbox", "満月のオルゴール", "perfect", 29, 66, 17, "shelf"],
    ["kz-gramophone", "ラッパの蓄音機", "chat10", 47, 66, 22, "shelf"],
    ["quill", "羽ペンとインク", "correct100", 68, 74, 18, "shelf"],
    ["kz-letters", "手紙と月の封ろう", "chatFree30", 82, 74, 15, "shelf"],
    ["starjar", "星のかけらのびん", "conquer10", 94, 74, 15, "shelf"],
    ["kz-phone", "月へつながる電話", "chat1", 69, 96.5, 20, "shelf"],
    ["kz-chess", "月と夜のチェス", "book30", 89, 96.5, 19, "shelf"],
    ["kz-harp", "月明かりのハープ", "chatAll", 13, 144, 46, "floor"],
    ["kz-piano", "夜のグランドピアノ", "perfect25", 78, 143, 47, "floor"],
    ["kz-cake", "お茶会のケーキスタンド", "drill10", 31, 133, 21, "shelf"],
    ["kz-teapot", "星空のティーポット", "correct50", 46, 133, 14, "shelf"],
    ["teacup", "特訓のあとの紅茶", "drill1", 57, 133, 12, "shelf"]
  ],
  nusa: [
    ["tp-cat", "黒猫のタペストリー", "genreGold5", 12.5, 70, 22, "wall"],
    ["tp-crown", "王冠のタペストリー", "genreGoldAll", 87.5, 70, 22, "wall"],
    ["kz-w-kite", "月のたこ", "gen-hobby-silver", 13, 41, 27, "wall", "layang-layang（たこ）。インドネシアで人気の遊び"],
    ["kz-w-payung", "花のかさ", "gen-color-silver", 87, 41, 27, "wall", "payung（かさ）。紙や布に花をえがいたかさ"],
    ["kz-bird", "極楽鳥", "gen-adj-gold", 50, 65.5, 33, "shelf", "cenderawasih（極楽鳥）。パプアの森にすむ、長い羽の鳥"],
    ["kz-jamu", "ジャムウのびん", "gen-body-gold", 11, 88.5, 18, "shelf", "jamu（ジャムウ）。草や根から作る、昔ながらの飲み薬"],
    ["kz-kendi", "素焼きの水さし", "gen-things-gold", 29.5, 88.5, 19, "shelf", "kendi（水さし）。土で作った、注ぎ口のある水入れ"],
    ["kz-topeng", "おどりの仮面", "gen-people-silver", 50, 88.5, 21, "shelf", "topeng（仮面）。おどりやお芝居でつける"],
    ["kz-kerupuk", "クルプックの缶", "gen-food-bronze", 70, 88.5, 18, "shelf", "kerupuk（クルプック）。パリパリのおせんべいのような食べ物"],
    ["kz-fruit", "南国のくだものかご", "gen-food-gold", 89, 88.5, 20, "shelf", "durian（ドリアン）と manggis（マンゴスチン）"],
    ["kz-candi", "石の遺跡の模型", "gen-place-silver", 15, 111, 23, "shelf", "candi（古い寺院の遺跡）。ジャワ島のボロブドゥールをイメージ"],
    ["kz-congklak", "貝がらのチョンクラック", "gen-num-gold", 46, 111, 24, "shelf", "congklak（チョンクラック）。貝がらを数えながら、くぼみに入れていくゲーム"],
    ["kz-komodo", "コモドドラゴン", "gen-animal-silver", 80, 111, 26, "shelf", "komodo（コモドオオトカゲ）。世界でいちばん大きいトカゲ"],
    ["kz-gong", "満月のゴング", "gen-time-silver", 18.5, 147, 35, "floor", "gong（ゴング）。ガムランの音楽で使う、大きなどら"],
    ["kz-becak", "月夜のベチャ", "gen-road-bronze", 83, 147, 34, "floor", "becak（ベチャ）。前にお客さんを乗せる、三輪の自転車タクシー"],
    ["kz-pinisi", "ピニシの帆船", "gen-road-gold", 51, 148, 38, "floor", "pinisi（ピニシ）。スラウェシ島の、伝統の帆船"]
  ]
}).flatMap(([room, list]) => list.map(([id, name, badge, x, y, size, kind, d]) => ({ id, name, badge, room, x, y, size, kind, d })));
const roomItemOfBadge = id => ROOM_ITEMS.find(i => i.badge === id);
const roomBadge = it => BADGES.find(b => b.id === it.badge);
const roomArt = (it, big) => decorArt(it, big);
const kzRoomOf = it => KZ_ROOMS.find(r => r.id === it.room);
const kzGot = it => !!S.badges[it.badge];
const kzItems = rid => ROOM_ITEMS.filter(i => i.room === rid);
const kzRate = it => { const b = roomBadge(it); if (!b || !b.p) return 0; const [a, z] = b.p(S); return Math.min(1, a / z); };

/* 「NEW」の印: この端末でまだ見ていない飾り（localStorage。記録や同期には入れない） */
const KZ_SEEN = "indonesia.kazari";
let KZ_NEW = null;   // 見たことのある飾り
function kzNewLoad(){
  if (KZ_NEW) return KZ_NEW;
  let v = null; try { v = JSON.parse(localStorage.getItem(KZ_SEEN)); } catch (e) {}
  // はじめて開くときは、部屋が1つだったころからの飾り（kz- のつかないもの）は見たことにする
  return KZ_NEW = new Set(Array.isArray(v) ? v : ROOM_ITEMS.filter(i => kzGot(i) && !i.id.startsWith("kz-")).map(i => i.id));
}
const kzIsNew = it => kzGot(it) && !kzNewLoad().has(it.id);
function kzSeen(items){
  const n = kzNewLoad().size; items.filter(kzGot).forEach(i => KZ_NEW.add(i.id));
  if (KZ_NEW.size !== n || !localStorage.getItem(KZ_SEEN)) try { localStorage.setItem(KZ_SEEN, JSON.stringify([...KZ_NEW])); } catch (e) {}
}

/* 集めた数でかわる称号 */
const KZ_RANKS = [[0, "これから集める人"], [1, "飾りはじめ"], [5, "小さな収集家"], [15, "月夜の収集家"], [30, "飾り棚の名人"], [50, "宝物庫の番人"], [70, "六つの部屋の主"], [90, "伝説の収集家"], [ROOM_ITEMS.length, "月下図書室の館長"]];

let KZ_ROOM = null;   // いま見ている部屋（"all" は全部ならべる）
function kzFirstRoom(){   // はじめに開く部屋: 新しい飾りがある部屋 → 飾りがある部屋
  const r = KZ_ROOMS.find(r => kzItems(r.id).some(kzIsNew)) || KZ_ROOMS[0];
  return r.id;
}
function kzHead(){
  const n = ROOM_ITEMS.filter(kzGot).length, i = KZ_RANKS.findLastIndex ? KZ_RANKS.findLastIndex(r => n >= r[0]) : KZ_RANKS.filter(r => n >= r[0]).length - 1, next = KZ_RANKS[i + 1];
  return `<div class="kz-head"><div class="kz-n"><b>${n}</b><span>/ ${ROOM_ITEMS.length} 個</span></div><div class="kz-r"><b>${KZ_RANKS[i][1]}</b>
    <div class="tbar"><i style="width:${n / ROOM_ITEMS.length * 100}%"></i></div><div class="sub">${next ? `あと ${next[0] - n} 個で「${next[1]}」` : "全部そろった。おめでとう"}</div></div></div>`;
}
const kzTabs = () => `<div class="kz-tabs">${KZ_ROOMS.map(r => {
  const l = kzItems(r.id), n = l.filter(kzGot).length;
  return `<button data-kz="${r.id}" class="${KZ_ROOM === r.id ? "on" : ""} ${n === l.length ? "full" : ""}">${r.name}<small>${n} / ${l.length}</small><i style="width:${n / l.length * 100}%"></i>${l.some(kzIsNew) ? `<em aria-label="新しい飾りあり"></em>` : ""}</button>`;
}).join("")}</div>`;
function kzSlot(it){
  const got = kzGot(it), b = roomBadge(it);
  return `<button class="rslot ${got ? "got " + (b ? b.t : "") : ""}" data-ritem="${it.id}" style="left:${it.x - it.size / 2}%;top:${(it.y - it.size) / KZ_H * 100}%;width:${it.size}%" aria-label="${got ? esc(it.name) : "まだ届いていない飾り"}"><span class="${got ? "" : "ghost"}">${roomArt(it, got && it.size >= 19)}</span>${kzIsNew(it) ? `<em style="right:${Math.max(4, Math.round((it.x + it.size / 2 - 97) / it.size * 100))}%">NEW</em>` : ""}</button>`;
}
function kzRoomHtml(){
  const r = KZ_ROOMS.find(x => x.id === KZ_ROOM), l = kzItems(r.id), n = l.filter(kzGot).length;
  const next = l.filter(i => !kzGot(i)).sort((a, b) => kzRate(b) - kzRate(a))[0], nb = next && roomBadge(next), p = nb && nb.p ? nb.p(S) : null;
  return `<div class="kz-name"><button data-kzgo="-1" aria-label="前の部屋">‹</button><div><b>${r.name}</b><span>${r.en}</span><div class="sub">${r.d}</div></div><button data-kzgo="1" aria-label="次の部屋">›</button></div>
    <div class="room kz-${r.id} ${n === l.length ? "full" : ""}"><img class="room-bg" src="${roomPic("trophy-" + r.id)}" alt="" decoding="async">${l.map(kzSlot).join("")}${n === l.length ? `<div class="kz-full">コンプリート</div>` : ""}</div>
    ${next ? `<button class="kz-next" data-ritem="${next.id}"><span class="ghost">${roomArt(next)}</span><span><small>この部屋で、次に届きそうな飾り</small>${nb ? esc(nb.d) : ""}${p ? `<span class="tbar"><i style="width:${kzRate(next) * 100}%"></i></span><small>${Math.min(p[0], p[1])} / ${p[1]}</small>` : ""}</span></button>` : ""}`;
}
// 集めた飾りを、部屋に関係なくぎっしりならべる
function kzAllHtml(){
  const l = ROOM_ITEMS.filter(kzGot);
  return `<div class="kz-wall">${l.map(it => `<button data-ritem="${it.id}" class="${(roomBadge(it) || {}).t || ""}" aria-label="${esc(it.name)}">${roomArt(it)}</button>`).join("") || `<p class="sub">まだ飾りがないよ。レッスンを1つ終えると、さいしょの飾りが届く。</p>`}</div>`;
}
function renderRoom(){
  if (!KZ_ROOM) KZ_ROOM = kzFirstRoom();
  const all = KZ_ROOM === "all";
  return `<div class="card room-card">${kzHead()}${kzTabs()}<button class="kz-allbtn ${all ? "on" : ""}" data-kz="${all ? KZ_ROOMS[0].id : "all"}">${all ? "部屋にもどる" : "集めた飾りを全部ならべて見る"}</button>
    <div id="kz-view">${all ? kzAllHtml() : kzRoomHtml()}</div></div>`;
}
function kzGo(id){ KZ_ROOM = id; const y = scrollY; renderTrophies(); scrollTo(0, y); }
function kzStep(d){ const i = KZ_ROOMS.findIndex(r => r.id === KZ_ROOM); kzGo(KZ_ROOMS[(i + d + KZ_ROOMS.length) % KZ_ROOMS.length].id); }
function bindRoom(){
  app.querySelectorAll("[data-ritem]").forEach(b => b.addEventListener("click", () => openRoomItem(b.dataset.ritem)));
  app.querySelectorAll("[data-kz]").forEach(b => b.addEventListener("click", () => kzGo(b.dataset.kz)));
  app.querySelectorAll("[data-kzgo]").forEach(b => b.addEventListener("click", () => kzStep(+b.dataset.kzgo)));
  const el = app.querySelector(".room");
  if (el) {   // 横にはらうと、となりの部屋へ
    let x = 0, y = 0;
    el.addEventListener("touchstart", e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) kzStep(dx < 0 ? 1 : -1); }, { passive: true });
  }
  kzSeen(KZ_ROOM === "all" ? ROOM_ITEMS : kzItems(KZ_ROOM));
}
function openRoomItem(id){
  const it = ROOM_ITEMS.find(i => i.id === id), b = roomBadge(it);
  const got = S.badges[it.badge];
  const pr = b && b.p ? b.p(S) : [got ? 1 : 0, 1];
  const pct = Math.min(100, Math.round(pr[0] / pr[1] * 100));
  openModal(`<div class="sub">${got ? esc(kzRoomOf(it).name) : "まだ届いていない飾り"}</div>
    <div class="ritem-big ${got ? "got " + (b ? b.t : "") : "ghost"}">${roomArt(it, true)}</div>
    <div class="h2">${got ? esc(it.name) : "？？？"}</div>
    ${got && it.d ? `<div class="sub" style="color:var(--text);margin-bottom:6px">${esc(it.d)}</div>` : ""}
    <div class="sub">${got ? `${esc(got)} に届いた` : "手に入れ方"}：実績「${esc(b ? b.n : it.badge)}」 ${b ? esc(b.d) : ""}</div>
    ${got ? "" : `<div class="tbar" style="height:8px;margin:12px 8px 4px"><i style="width:${pct}%"></i></div><div class="sub">${Math.min(pr[0], pr[1])} / ${pr[1]}（${pct}%）</div>`}
    <button class="btn" style="margin-top:16px" data-close>とじる</button>`);
}

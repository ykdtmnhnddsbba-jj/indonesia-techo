/* 月下図書室：単語カード図鑑。段の判定は js/level.js、見た目は css/zukan.css
   カードの絵は4通り（ZK_PIC に書く。なければ文字だけのカード）
     { p: "card/cd-nasi" }   … 単語カード用の絵（tools/room-art/cards.py）
     { p: "room/teacup" }    … 部屋の小物などの使い回し
     { p, bg: "asa" }        … うしろに朝・昼・夜の空（img/room/sky-study-*）を重ねる
     { num: "7" } / { color: "#d8202c" } … 数字・色は CSS だけで描く */
"use strict";
const ZK_VER = "1";
const ZK_PIC = {
  kopi: { p: "card/cd-kopi" }, nasi: { p: "card/cd-nasi" }, roti: { p: "card/cd-roti" }, air: { p: "card/cd-air" },
  teh: { p: "room/teacup" }, ayam: { p: "card/cd-ayam" }, ikan: { p: "card/cd-ikan" }, buah: { p: "room/kz-fruit" },
  sarapan: { p: "card/cd-sarapan", bg: "asa" }, "makan siang": { p: "card/cd-siang", bg: "hiru" }, "makan malam": { p: "card/cd-malam", bg: "yoru" },
  menu: { p: "card/cd-menu" }, pedas: { p: "card/cd-pedas" }, manis: { p: "room/kz-cake" }, asin: { p: "card/cd-asin" }, bungkus: { p: "card/cd-bungkus" },
  tujuh: { num: "7" }, merah: { color: "#c8283a" }
};
const zkEsc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const zkUrl = (root, p) => `${root}img/${p}.webp?v=${ZK_VER}`;
function zkArt(w, root, big){
  const a = ZK_PIC[w.w];
  if (a && a.p) {
    const [dir, name] = a.p.split("/"), src = zkUrl(root, big || dir === "room" ? a.p : `${dir}/t/${name}`);
    return `<span class="zk-art"${a.bg ? ` style="background-image:url(${zkUrl(root, "room/sky-study-" + a.bg)})"` : ""}><img src="${src}" width="240" height="240" alt="" decoding="async"${big ? "" : ` loading="lazy"`}></span>`;
  }
  if (a && a.num) return `<span class="zk-art zk-num">${zkEsc(a.num)}</span>`;
  if (a && a.color) return `<span class="zk-art zk-col"><span style="--c:${a.color}"></span></span>`;
  const f = w.w.replace(/[^A-Za-z]/g, "").charAt(0);
  return `<span class="zk-art zk-txt"><span>${zkEsc(f)}</span></span>`;
}
// カード1枚。o = { root: 絵の場所, big: 大きく, no: 番号, color: 種類の色 }
function zkCard(s, w, o){
  const lv = wordLevel(s, w.w), L = WORD_LEVELS[lv];
  const label = lv ? `${w.w}、${w.ja}、${L.name}のカード` : "まだ会っていない単語";
  return `<button class="zk zk-${L.id}${o.big ? " big" : ""}" data-zk="${zkEsc(w.w)}" style="--gc:${o.color || "#a68bd6"}" aria-label="${zkEsc(label)}">
    <span class="zk-in">${o.no ? `<span class="zk-no">${o.no}</span>` : ""}${zkArt(w, o.root || "", o.big)}
      <b class="${w.w.length > 9 ? "l" : ""}">${lv ? zkEsc(w.w) : "？？？"}</b><i>${lv ? zkEsc(w.ja) : `${zkEsc(w.lesson || "")} で会える`}</i></span></button>`;
}
// 種類1つぶんのページ
function zkGenre(s, g, words, o){
  const c = levelCounts(s, words), all = words.length;
  return `<section class="zk-page"><div class="zk-head"><b>${zkEsc(g.name)}</b><span>${c[1]} / ${all} 枚</span></div>
    <div class="zk-seals">${WORD_LEVELS.slice(1).map(L => `<div class="zk-seal zk-${L.id}${c[L.n] === all ? " done" : ""}"><span class="ring" style="--p:${c[L.n] / all * 100}"><em>${c[L.n] === all ? "✓" : c[L.n]}</em></span>${L.name}</div>`).join("")}</div>
    <div class="zk-grid">${words.map((w, i) => zkCard(s, w, Object.assign({}, o, { no: i + 1 }))).join("")}</div></section>`;
}
// カードを開いたときの中身
function zkDetail(s, w, o){
  const lv = wordLevel(s, w.w), nx = wordNext(s, w.w), n = (s.wc && s.wc[w.w]) || 0;
  const steps = `<div class="zk-steps">${WORD_LEVELS.slice(1).map(L => `<span class="zk-${L.id}${lv >= L.n ? " on" : ""}">${L.name}</span>`).join("")}</div>`;
  if (!lv) return `${zkCard(s, w, Object.assign({}, o, { big: true }))}<p class="zk-next">レッスン ${zkEsc(w.lesson || "")} で会えるよ</p>`;
  return `${zkCard(s, w, Object.assign({}, o, { big: true }))}<div class="zk-yomi">${zkEsc(w.yomi || "")}</div>
    <div class="zk-say"><button data-say="${zkEsc(w.w)}">${ic("speaker")}聞く</button><button data-say="${zkEsc(w.w)}" data-slow="1">${ic("slow")}ゆっくり</button></div>
    ${w.ex ? `<button class="zk-ex" data-say="${zkEsc(w.ex)}">${ic("speaker")}<span>${zkEsc(w.ex)}<small>${zkEsc(w.exJa || "")}</small></span></button>` : ""}
    ${steps}<p class="zk-next">${nx ? `正解 ${n} 回　・　あと ${nx.left} 回で「${nx.level.name}」` : `正解 ${n} 回　・　月光までそだったよ`}</p>`;
}

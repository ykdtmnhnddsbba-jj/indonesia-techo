/* =========================================================
   キャンペーン（行事の特別ログインボーナス）
   - 行事のだいたい1週間前から開催。1日1つ、スタンプカードのごほうびがもらえる
   - あとから来ても大丈夫: 「開催してから今日までの日数」ぶん、まだのスタンプをまとめて受けとれる
   - 最終日（行事の当日）のスタンプが目玉（衣装）。当日にならないと受けとれない
   - 受けとった記録: S.camp[キャンペーンID] = { got: [番号…] }（クラウド同期は和集合）
   - ごほうび: { drops } / { bm: しおりID } / { decor: 家具ID } / { coord: 衣装ID }（いくつか同時も可）
   新しい行事は CAMPAIGNS に足すだけ。家具は HOME_DECOR、しおりは BOOKMARKS に ev つきで足す
   ========================================================= */
"use strict";

/* ---------- クリスマスの家具（絵は SVG。月下図書室ふう） ---------- */
const svgUri = s => "data:image/svg+xml;utf8," + encodeURIComponent(s);
const XMAS_ART = {
  wreath: () => {
    const leaves = Array.from({ length: 28 }, (_, i) => {
      const a = i / 28 * Math.PI * 2, r = 30 + (i % 2) * 5, x = 50 + Math.cos(a) * r, y = 48 + Math.sin(a) * r;
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="4.5" fill="${["#2f5a44", "#244a38", "#3a6b50"][i % 3]}" transform="rotate(${(a * 180 / Math.PI + 60).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }).join("");
    const berries = [[24, 30], [77, 34], [70, 72], [30, 70], [50, 15], [18, 52], [82, 55]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#c43a4c"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#ffb3bd"/>`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="48" r="44" fill="#efdcae" opacity=".08"/>${leaves}${berries}
      <path d="M62 30a10 10 0 1 1-8-12a8 8 0 1 0 8 12Z" fill="#efdcae"/>
      <path d="M50 80c-10-8-20-6-18 2c2 6 12 2 18-2c6 4 16 8 18 2c2-8-8-10-18-2Z" fill="#7a2a3e"/><path d="M50 80l-8 16M50 80l8 16" stroke="#7a2a3e" stroke-width="4"/><circle cx="50" cy="80" r="3.5" fill="#d9b86a"/></svg>`;
  },
  candles: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <radialGradient id="g" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffd59a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
    <ellipse cx="50" cy="34" rx="48" ry="34" fill="url(#g)"/>
    <ellipse cx="50" cy="70" rx="44" ry="7" fill="#b8924a"/><ellipse cx="50" cy="68" rx="40" ry="5" fill="#d9b86a"/>
    ${[[30, 40, 28], [50, 28, 40], [70, 44, 24]].map(([x, y, h]) => `<rect x="${x - 6}" y="${y}" width="12" height="${h}" rx="2" fill="#f4ead8"/><rect x="${x - 6}" y="${y}" width="3" height="${h}" fill="#fff" opacity=".6"/><path d="M${x} ${y - 13}q6 7 0 11q-6-4 0-11Z" fill="#ffc46a"/><path d="M${x} ${y - 8}q2 3 0 5q-2-2 0-5Z" fill="#fff6d8"/>`).join("")}
    <path d="M14 66c6-6 12-6 16-2M86 66c-6-6-12-6-16-2" stroke="#2f5a44" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="62" r="2.6" fill="#c43a4c"/><circle cx="82" cy="62" r="2.6" fill="#c43a4c"/></svg>`,
  stocking: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M38 2q12 6 24 0" stroke="#d9b86a" stroke-width="2" fill="none"/><path d="M50 4v8" stroke="#d9b86a" stroke-width="2"/>
    <path d="M32 20h36v40q0 10 8 14q14 8 8 20q-6 8-22 2l-22-10q-8-4-8-14Z" fill="#6b2438"/>
    <path d="M32 40h36M32 54h36" stroke="#8a3450" stroke-width="3"/>
    ${[[42, 32], [58, 46], [44, 62], [64, 80]].map(([x, y]) => `<path d="M${x} ${y - 4}l1.2 2.8 3 .2-2.3 2 .7 3-2.6-1.6-2.6 1.6.7-3-2.3-2 3-.2Z" fill="#efdcae"/>`).join("")}
    <rect x="28" y="10" width="44" height="14" rx="6" fill="#efe6f3"/><circle cx="34" cy="17" r="2" fill="#d7cfe3"/><circle cx="46" cy="15" r="2" fill="#d7cfe3"/><circle cx="60" cy="18" r="2" fill="#d7cfe3"/>
    <path d="M62 8a6 6 0 1 1-4-6a4.5 4.5 0 1 0 4 6Z" fill="#efdcae"/></svg>`,
  tree: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
    <ellipse cx="50" cy="104" rx="30" ry="5" fill="#000" opacity=".3"/>
    <path d="M40 92h20l-3 14h-14Z" fill="#5a3a52"/><rect x="38" y="90" width="24" height="5" rx="2" fill="#7a5070"/>
    <path d="M50 20L76 54H64L84 78H62L88 92H12L38 78H16L36 54H24Z" fill="#244a38"/>
    <path d="M50 20L76 54H64L84 78H62L88 92H50Z" fill="#1c3a2c"/>
    <path d="M30 52q20 8 42 0M22 76q28 10 58 0" stroke="#d9b86a" stroke-width="1.4" fill="none" opacity=".8"/>
    ${[[36, 58], [58, 60], [46, 70], [30, 84], [70, 84], [52, 86], [62, 44], [42, 42]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2.6 : 3.4}" fill="${["#c43a4c", "#d9b86a", "#b79be6"][i % 3]}"/>`).join("")}
    ${[[40, 50], [64, 66], [34, 72], [56, 78], [74, 88], [26, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff6d8"/>`).join("")}
    <path d="M58 12a9 9 0 1 1-7-11a7 7 0 1 0 7 11Z" fill="#f6e2a8"/><circle cx="50" cy="12" r="12" fill="#f6e2a8" opacity=".18"/></svg>`
};
// 家具（イベント限定。ショップには出ない）
const CAMP_DECOR = [
  { id: "decor-xm-wreath",   name: "月夜のリース",         cost: 0, art: "frame", kind: "wall", ev: "xmas2026", img: svgUri(XMAS_ART.wreath()) },
  { id: "decor-xm-candles",  name: "聖夜のキャンドル",     cost: 0, art: "shelfx", kind: "shelf", ev: "xmas2026", img: svgUri(XMAS_ART.candles()) },
  { id: "decor-xm-stocking", name: "星のくつした",         cost: 0, art: "tapestry", kind: "wall", ev: "xmas2026", img: svgUri(XMAS_ART.stocking()) },
  { id: "decor-xm-tree",     name: "三日月のツリー",       cost: 0, art: "plant", kind: "floor", ev: "xmas2026", img: svgUri(XMAS_ART.tree()) }
];
/* ---------- お正月の家具 ---------- */
const NY_ART = {
  kadomatsu: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
    <ellipse cx="50" cy="104" rx="32" ry="5" fill="#000" opacity=".3"/>
    ${[[38, 14, 0], [50, 6, 0], [62, 18, 0]].map(([x, y]) => `<path d="M${x - 6} 80V${y + 10}L${x + 6} ${y}V80Z" fill="#4f8a5a"/><path d="M${x - 6} ${y + 10}L${x + 6} ${y}" stroke="#d7efc8" stroke-width="1.6"/><path d="M${x - 2} 80V${y + 8}" stroke="#3a6b46" stroke-width="2"/>`).join("")}
    <path d="M22 54q-10-12 0-24M78 54q10-12 0-24" stroke="#2f5a44" stroke-width="3" fill="none"/>
    ${[[18, 34], [24, 44], [16, 50], [82, 34], [76, 44], [84, 50]].map(([x, y]) => `<path d="M${x} ${y}l-6-3M${x} ${y}l-6 3M${x} ${y}l6-3M${x} ${y}l6 3" stroke="#3a6b50" stroke-width="2" stroke-linecap="round"/>`).join("")}
    ${[[26, 58], [74, 58], [30, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#e8f0ff"/><circle cx="${x}" cy="${y}" r="1" fill="#d9b86a"/>`).join("")}
    <path d="M24 72h52l-4 30H28Z" fill="#b8924a"/><path d="M24 72h52" stroke="#8a6a34" stroke-width="3"/>
    ${[78, 86, 94].map(y => `<path d="M26 ${y}h48" stroke="#8a6a34" stroke-width="1.6"/>`).join("")}
    <path d="M24 82h52" stroke="#c43a4c" stroke-width="2.4"/></svg>`,
  mochi: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <radialGradient id="g" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#f6e2a8" stop-opacity=".3"/><stop offset="1" stop-color="#f6e2a8" stop-opacity="0"/></radialGradient>
    <ellipse cx="50" cy="44" rx="48" ry="34" fill="url(#g)"/>
    <path d="M22 62h56l-6 14H28Z" fill="#c43a4c"/><rect x="18" y="58" width="64" height="6" rx="2" fill="#d9b86a"/>
    <path d="M24 58l26-6 26 6Z" fill="#fff" opacity=".9"/>
    <ellipse cx="50" cy="48" rx="26" ry="11" fill="#f7f2e8"/><ellipse cx="50" cy="45" rx="24" ry="8" fill="#fffaf0"/>
    <ellipse cx="50" cy="34" rx="18" ry="9" fill="#f7f2e8"/><ellipse cx="50" cy="31" rx="16" ry="6" fill="#fffaf0"/>
    <path d="M44 24q6-6 12 0" stroke="#3a6b50" stroke-width="2.4" fill="none"/><circle cx="50" cy="20" r="7" fill="#f0a032"/><circle cx="48" cy="18" r="2" fill="#ffd08a"/></svg>`,
  shime: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M18 30q32-18 64 0q-32 10-64 0Z" fill="#d9c08a"/><path d="M22 30q28-12 56 0" stroke="#b8924a" stroke-width="1.6" fill="none"/>
    ${[30, 42, 54, 66].map(x => `<path d="M${x} 32l3 8-3 8 3 8" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="bevel"/>`).join("")}
    <path d="M50 34q-18 20-12 52M50 34q18 20 12 52" stroke="#d9c08a" stroke-width="3" fill="none"/>
    <path d="M44 40h12v16H44Z" fill="#fff"/><path d="M50 44v8" stroke="#c43a4c" stroke-width="2"/>
    <path d="M38 26q-6-14 4-18q4 8-4 18ZM62 26q6-14-4-18q-4 8 4 18Z" fill="#3a6b50"/>
    <circle cx="50" cy="26" r="6" fill="#f0a032"/>
    <path d="M60 10a7 7 0 1 1-5-8a5.5 5.5 0 1 0 5 8Z" fill="#f6e2a8"/></svg>`
};
CAMP_DECOR.push(
  { id: "decor-ny-kadomatsu", name: "月夜の門松",       cost: 0, art: "plant", kind: "floor", ev: "ny2027", img: svgUri(NY_ART.kadomatsu()) },
  { id: "decor-ny-mochi",     name: "鏡もち",           cost: 0, art: "shelfx", kind: "shelf", ev: "ny2027", img: svgUri(NY_ART.mochi()) },
  { id: "decor-ny-shime",     name: "三日月のしめかざり", cost: 0, art: "frame", kind: "wall", ev: "ny2027", img: svgUri(NY_ART.shime()) }
);
/* ---------- バレンタインの家具 ---------- */
const VD_ART = {
  garland: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60">
    <path d="M4 10q46 34 92 0" stroke="#d9b86a" stroke-width="1.6" fill="none"/>
    ${[[14, 18, "#c43a4c"], [30, 27, "#f0a0b4"], [50, 30, "#7a2a3e"], [70, 27, "#f0a0b4"], [86, 18, "#c43a4c"]].map(([x, y, c]) => `<path d="M${x} ${y + 16}c-10-7-12-14-7-17c3-2 6-1 7 2c1-3 4-4 7-2c5 3 3 10-7 17Z" fill="${c}"/><path d="M${x} ${y}v3" stroke="#d9b86a" stroke-width="1.2"/>`).join("")}
    <path d="M56 6a5 5 0 1 1-3.5-5.5a4 4 0 1 0 3.5 5.5Z" fill="#f6e2a8"/></svg>`,
  choco: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <radialGradient id="g" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ffc0cc" stop-opacity=".3"/><stop offset="1" stop-color="#ffc0cc" stop-opacity="0"/></radialGradient>
    <ellipse cx="50" cy="44" rx="48" ry="34" fill="url(#g)"/>
    <path d="M50 74c-26-14-34-30-24-40c8-7 18-4 24 4c6-8 16-11 24-4c10 10 2 26-24 40Z" fill="#7a2a3e"/>
    <path d="M50 68c-20-11-26-23-18-31c6-5 13-3 18 3c5-6 12-8 18-3c8 8 2 20-18 31Z" fill="#4a2418"/>
    ${[[40, 44], [58, 44], [49, 56], [36, 54], [62, 54]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${i % 2 ? "#6a3a24" : "#5a2e1c"}"/><circle cx="${x - 1.4}" cy="${y - 1.6}" r="1.2" fill="#c98a6a"/>`).join("")}
    <path d="M30 30q20 10 40 0" stroke="#f0a0b4" stroke-width="3" fill="none"/><path d="M50 32c-8-8-14-6-12-1c2 4 8 3 12 1c4 2 10 3 12-1c2-5-4-7-12 1Z" fill="#f0a0b4"/></svg>`,
  roses: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
    <ellipse cx="50" cy="104" rx="24" ry="4" fill="#000" opacity=".3"/>
    <path d="M38 60h24l4 40q-16 6-32 0Z" fill="#b8c4e8" opacity=".55"/><path d="M40 60h20" stroke="#e8eeff" stroke-width="2"/>
    ${[[50, 60, 50, 20], [50, 60, 34, 28], [50, 60, 66, 26], [50, 60, 40, 40], [50, 60, 62, 42]].map(([a, b, x, y]) => `<path d="M${a} ${b}Q${(a + x) / 2} ${(b + y) / 2 + 6} ${x} ${y}" stroke="#2f5a44" stroke-width="2" fill="none"/>`).join("")}
    ${[[50, 20, "#c43a4c"], [34, 28, "#e0607a"], [66, 26, "#c43a4c"], [40, 40, "#f0a0b4"], [62, 42, "#e0607a"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/><path d="M${x - 3} ${y}a3 3 0 1 1 6 0a4.5 4.5 0 1 1-9 0" stroke="#5a1626" stroke-width="1" fill="none" opacity=".6"/>`).join("")}
    ${[[28, 50], [72, 50]].map(([x, y]) => `<path d="M${x} ${y}q6-6 10 0q-6 4-10 0Z" fill="#3a6b50"/>`).join("")}</svg>`
};
CAMP_DECOR.push(
  { id: "decor-vd-garland", name: "ハートのガーランド",   cost: 0, art: "frame", kind: "wall", ev: "vd2027", img: svgUri(VD_ART.garland()) },
  { id: "decor-vd-choco",   name: "月夜のチョコレート箱", cost: 0, art: "shelfx", kind: "shelf", ev: "vd2027", img: svgUri(VD_ART.choco()) },
  { id: "decor-vd-roses",   name: "バラの花びん",         cost: 0, art: "plant", kind: "floor", ev: "vd2027", img: svgUri(VD_ART.roses()) }
);
/* ---------- 季節の行事の家具（お花見〜ハロウィン） ---------- */
const SEASON_ART = {
  sakura: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <path d="M40 76h20l-2-22H42Z" fill="#c8b8e8" opacity=".7"/><path d="M42 54h16" stroke="#efe6ff" stroke-width="2"/>
    <path d="M50 56Q46 34 30 22M50 56Q56 36 72 18M48 40Q62 34 76 38" stroke="#5a3a3a" stroke-width="2.4" fill="none"/>
    ${[[30, 22], [36, 30], [72, 18], [64, 26], [76, 38], [66, 36], [42, 34], [58, 30]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-3.6" rx="2.4" ry="3.6" fill="#f6c6d6" transform="rotate(${a})"/>`).join("")}<circle r="1.3" fill="#e07a9a"/></g>`).join("")}</svg>`,
  sasa: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
    <ellipse cx="50" cy="104" rx="22" ry="4" fill="#000" opacity=".3"/><rect x="38" y="86" width="24" height="18" rx="3" fill="#8a6a4a"/>
    <path d="M50 88V8" stroke="#4f8a5a" stroke-width="3"/>
    ${[[50, 20, -1], [50, 34, 1], [50, 48, -1], [50, 62, 1], [50, 74, -1]].map(([x, y, d]) => `<path d="M${x} ${y}q${d * 16} -2 ${d * 26} 8" stroke="#3a6b46" stroke-width="2" fill="none"/>${[6, 14, 22].map(k => `<ellipse cx="${x + d * k}" cy="${y + k / 4}" rx="5" ry="1.8" fill="#5aa06a" transform="rotate(${d * 20} ${x + d * k} ${y + k / 4})"/>`).join("")}`).join("")}
    ${[[34, 30, "#f6c6d6"], [64, 44, "#b8d8ff"], [36, 58, "#f6e2a8"], [66, 70, "#c8b8e8"]].map(([x, y, c]) => `<rect x="${x - 3}" y="${y}" width="6" height="13" fill="${c}"/>`).join("")}
    <path d="M60 12l1.6 3.4 3.6.4-2.7 2.4.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.7-2.4 3.6-.4Z" fill="#f6e2a8"/></svg>`,
  merahputih: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60">
    <path d="M4 8q46 22 92 0" stroke="#d9b86a" stroke-width="1.4" fill="none"/>
    ${[10, 24, 38, 52, 66, 80].map((x, i) => { const y = 8 + Math.sin((x - 4) / 92 * Math.PI) * 11; return `<path d="M${x} ${y}h12v8H${x}Z" fill="#d8343c"/><path d="M${x} ${y + 8}h12v8H${x}Z" fill="#f4f1ec"/><path d="M${x} ${y + 16}l6 5 6-5" fill="#f4f1ec"/>`; }).join("")}</svg>`,
  dango: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <radialGradient id="g" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#f6e2a8" stop-opacity=".3"/><stop offset="1" stop-color="#f6e2a8" stop-opacity="0"/></radialGradient>
    <ellipse cx="50" cy="44" rx="48" ry="34" fill="url(#g)"/>
    <path d="M26 66h48l-4 10H30Z" fill="#b8924a"/><rect x="22" y="62" width="56" height="6" rx="2" fill="#d9b86a"/><path d="M30 62l20-4 20 4Z" fill="#fff" opacity=".9"/>
    ${[[38, 54], [50, 54], [62, 54], [44, 44], [56, 44], [50, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.4" fill="#fbf6ea"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff"/>`).join("")}
    <path d="M80 58Q76 30 86 10M84 26q8-4 10-10M82 40q-8-6-6-14" stroke="#c8b078" stroke-width="2" fill="none"/></svg>`,
  batik: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M18 6h64" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 8h56v76l-8-6-8 6-8-6-8 6-8-6-8 6-8-6Z" fill="#24406a"/>
    ${[[36, 26], [64, 26], [50, 46], [36, 66], [64, 66]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-9 0q0-8 9-8q9 0 9 8q-4-3-9-3t-9 3Z" fill="#f1e6cc"/><path d="M-6 4q6 6 12 0" stroke="#f1e6cc" stroke-width="2" fill="none"/><circle r="1.6" fill="#c89a4a"/></g>`).join("")}
    <path d="M22 16h56M22 76h56" stroke="#c89a4a" stroke-width="1.4" stroke-dasharray="3 2"/></svg>`,
  lantern: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
    <ellipse cx="50" cy="104" rx="30" ry="5" fill="#000" opacity=".3"/>
    <radialGradient id="g" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#ffd59a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
    <ellipse cx="50" cy="72" rx="46" ry="34" fill="url(#g)"/>
    <ellipse cx="36" cy="76" rx="16" ry="22" fill="#e07a2a"/><ellipse cx="64" cy="76" rx="16" ry="22" fill="#e07a2a"/><ellipse cx="50" cy="76" rx="16" ry="24" fill="#f08a32"/>
    <path d="M50 52q2-10 8-12" stroke="#4a6a2a" stroke-width="3.4" fill="none"/>
    <path d="M38 70l6 6-8 2ZM62 70l-6 6 8 2ZM38 88q12 8 24 0l-4 4-4-3-4 3-4-3-4 3Z" fill="#ffe08a"/>
    <path d="M74 30a8 8 0 1 1-6-9a6 6 0 1 0 6 9Z" fill="#f6e2a8"/></svg>`
};
CAMP_DECOR.push(
  { id: "decor-ev-sakura",  name: "桜のひと枝",       cost: 0, art: "shelfx", kind: "shelf", ev: "hanami2027",   img: svgUri(SEASON_ART.sakura()) },
  { id: "decor-ev-sasa",    name: "七夕の笹かざり",   cost: 0, art: "plant",  kind: "floor", ev: "tanabata2027", img: svgUri(SEASON_ART.sasa()) },
  { id: "decor-ev-flag",    name: "紅白の旗かざり",   cost: 0, art: "frame",  kind: "wall",  ev: "merdeka2027",  img: svgUri(SEASON_ART.merahputih()) },
  { id: "decor-ev-dango",   name: "お月見だんご",     cost: 0, art: "shelfx", kind: "shelf", ev: "tsukimi2027",  img: svgUri(SEASON_ART.dango()) },
  { id: "decor-ev-batik",   name: "バティックの布",   cost: 0, art: "tapestry", kind: "wall", ev: "batik2027",   img: svgUri(SEASON_ART.batik()) },
  { id: "decor-ev-lantern", name: "かぼちゃのランタン", cost: 0, art: "plant", kind: "floor", ev: "halloween2027", img: svgUri(SEASON_ART.lantern()) }
);
if (typeof HOME_DECOR !== "undefined") HOME_DECOR.push(...CAMP_DECOR);
// しおり（イベント限定）
if (typeof BOOKMARKS !== "undefined") {
  BM_KIND.campaign = "イベント限定";
  BOOKMARKS.push(
    { id: "bm-xm-candle", name: "聖夜のキャンドル", bg: ["#3a1420", "#140810"], m: "candle", mc: "#ffd59a", kind: "campaign", how: "クリスマスキャンペーン（2026）" },
    { id: "bm-xm-holly",  name: "ヒイラギと雪",     bg: ["#1d3326", "#0b160f"], m: "snow",   mc: "#e8f2ff", kind: "campaign", how: "クリスマスキャンペーン（2026）" },
    { id: "bm-ny-ume",    name: "紅白の梅",         bg: ["#5a1626", "#24070e"], m: "flower",  mc: "#fff2f4", kind: "campaign", how: "お正月キャンペーン（2027）" },
    { id: "bm-ny-sun",    name: "月と初日の出",     bg: ["#2a2350", "#c0606a"], m: "sunrise", mc: "#f6e2a8", kind: "campaign", how: "お正月キャンペーン（2027）" },
    { id: "bm-vd-heart",  name: "ハートとリボン",   bg: ["#5a2236", "#200a12"], m: "heart",   mc: "#ffc0cc", kind: "campaign", how: "バレンタインキャンペーン（2027）" },
    { id: "bm-vd-choco",  name: "いちごショコラ",   bg: ["#4a2418", "#1e0e08"], m: "ribbon",  mc: "#f0a0b4", kind: "campaign", how: "バレンタインキャンペーン（2027）" },
    { id: "bm-ev-sakura",   name: "夜桜",             bg: ["#3a2340", "#140a18"], m: "sakura",   mc: "#f6c6d6", kind: "campaign", how: "お花見キャンペーン（2027）" },
    { id: "bm-ev-tanabata", name: "天の川の短冊",     bg: ["#1a2450", "#0a0e22"], m: "tanabata", mc: "#b8d8ff", kind: "campaign", how: "七夕キャンペーン（2027）" },
    { id: "bm-ev-merdeka",  name: "Merah Putih",      bg: ["#5a1418", "#24080a"], m: "flag",     mc: "#f4f1ec", kind: "campaign", how: "独立記念日キャンペーン（2027）" },
    { id: "bm-ev-tsukimi",  name: "すすきと満月",     bg: ["#2a2340", "#0e0a18"], m: "tsukimi",  mc: "#f6e2a8", kind: "campaign", how: "お月見キャンペーン（2027）" },
    { id: "bm-ev-batik",    name: "藍のバティック",   bg: ["#1e3458", "#0a1424"], m: "batik",    mc: "#f1e6cc", kind: "campaign", how: "バティックの日キャンペーン（2027）" },
    { id: "bm-ev-pumpkin",  name: "月夜のかぼちゃ",   bg: ["#2a1438", "#100616"], m: "pumpkin",  mc: "#f08a32", kind: "campaign", how: "ハロウィンキャンペーン（2027）" }
  );
}

/* ---------- キャンペーンの一覧 ---------- */
// 衣装: ready が false のあいだは「まだ秘密」。絵（img/bulan/<id>.webp と _happy/_wow）を置いたら ready: true にする
const CAMP_OUTFITS = [
  { id: "coord-xmas", name: "聖夜のサンタケープ", cost: 0, ev: "xmas2026", ready: true },
  { id: "coord-newyear", name: "月夜の晴れ着", cost: 0, ev: "ny2027", ready: true },
  { id: "coord-valentine", name: "ショコラのワンピース", cost: 0, ev: "vd2027", ready: true },
  { id: "coord-hanami",    name: "桜の羽織とベレー帽", cost: 0, ev: "hanami2027", ready: true },
  { id: "coord-tanabata",  name: "織姫の羽衣",         cost: 0, ev: "tanabata2027", ready: true },
  { id: "coord-merdeka",   name: "紅白のクバヤ",       cost: 0, ev: "merdeka2027", ready: true },
  { id: "coord-otsukimi",  name: "うさぎ耳のお月見ケープ", cost: 0, ev: "tsukimi2027", ready: true },
  { id: "coord-batik",     name: "バティックのワンピース", cost: 0, ev: "batik2027", ready: true },
  { id: "coord-halloween", name: "黒猫の魔女",         cost: 0, ev: "halloween2027", ready: true }
];
const CAMPAIGNS = [
  { id: "xmas2026", name: "月夜のクリスマス", en: "Selamat Natal", start: "2026-12-18", day: "2026-12-25", until: "2026-12-31",
    ic: "🎄", cls: "xmas", talk: "camp.xmas",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-xm-candle" },
      { decor: "decor-xm-wreath" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-xm-candles" },
      { decor: "decor-xm-stocking", bm: "bm-xm-holly" },
      { decor: "decor-xm-tree" },
      { coord: "coord-xmas", drops: 300 }
    ] },
  { id: "ny2027", name: "月夜のお正月", en: "Selamat Tahun Baru", start: "2026-12-26", day: "2027-01-01", until: "2027-01-07",
    ic: "🎍", cls: "ny", talk: "camp.ny", claimTalk: "camp.nyclaim", finalTalk: "camp.nyfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ny-ume" },
      { decor: "decor-ny-shime" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-ny-mochi", bm: "bm-ny-sun" },
      { decor: "decor-ny-kadomatsu" },
      { coord: "coord-newyear", drops: 300 }
    ] },
  { id: "vd2027", name: "月夜のバレンタイン", en: "Hari Valentine", start: "2027-02-07", day: "2027-02-14", until: "2027-02-21",
    ic: "💝", cls: "vd", talk: "camp.vd", claimTalk: "camp.vdclaim", finalTalk: "camp.vdfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-vd-heart" },
      { decor: "decor-vd-garland" },
      { drops: 200, label: "月のしずく" },
      { decor: "decor-vd-choco" },
      { bm: "bm-vd-choco" },
      { decor: "decor-vd-roses" },
      { coord: "coord-valentine", drops: 300 }
    ] },
  { id: "hanami2027", name: "月夜のお花見", en: "Bunga Sakura", start: "2027-03-25", day: "2027-04-01", until: "2027-04-08",
    ic: "🌸", cls: "hanami", talk: "camp.hanami", claimTalk: "camp.evclaim", finalTalk: "camp.hanamifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-sakura" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-sakura" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-hanami", drops: 300 }
    ] },
  { id: "tanabata2027", name: "月夜の七夕", en: "Malam Bintang", start: "2027-06-30", day: "2027-07-07", until: "2027-07-14",
    ic: "🎋", cls: "tanabata", talk: "camp.tanabata", claimTalk: "camp.evclaim", finalTalk: "camp.tanabatafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tanabata" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-sasa" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-tanabata", drops: 300 }
    ] },
  { id: "merdeka2027", name: "インドネシア独立記念日", en: "Dirgahayu Republik Indonesia", start: "2027-08-10", day: "2027-08-17", until: "2027-08-24",
    ic: "🇮🇩", cls: "merdeka", talk: "camp.merdeka", claimTalk: "camp.evclaim", finalTalk: "camp.merdekafinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-merdeka" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-flag" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-merdeka", drops: 300 }
    ] },
  { id: "tsukimi2027", name: "十五夜のお月見", en: "Bulan Purnama", start: "2027-09-08", day: "2027-09-15", until: "2027-09-22",
    ic: "🎑", cls: "tsukimi", talk: "camp.tsukimi", claimTalk: "camp.evclaim", finalTalk: "camp.tsukimifinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-tsukimi" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-dango" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-otsukimi", drops: 300 }
    ] },
  { id: "batik2027", name: "バティックの日", en: "Hari Batik Nasional", start: "2027-09-25", day: "2027-10-02", until: "2027-10-09",
    ic: "🧵", cls: "batik", talk: "camp.batik", claimTalk: "camp.evclaim", finalTalk: "camp.batikfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-batik" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-batik" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-batik", drops: 300 }
    ] },
  { id: "halloween2027", name: "月夜のハロウィン", en: "Halloween", start: "2027-10-24", day: "2027-10-31", until: "2027-11-07",
    ic: "🎃", cls: "halloween", talk: "camp.halloween", claimTalk: "camp.evclaim", finalTalk: "camp.halloweenfinal",
    rewards: [
      { drops: 100, label: "月のしずく" },
      { bm: "bm-ev-pumpkin" },
      { drops: 150, label: "月のしずく" },
      { decor: "decor-ev-lantern" },
      { drops: 200, label: "月のしずく" },
      { drops: 200, label: "月のしずく" },
      { drops: 250, label: "月のしずく" },
      { coord: "coord-halloween", drops: 300 }
    ] }
];

/* ---------- 日付 ---------- */
const campDay = s => new Date(s + "T00:00");
const campToday = () => campDay(today());
const campDiff = (a, b) => Math.round((b - a) / 864e5);
// いま開催中のキャンペーン（最終日のあとも until までは受けとれる）
// いくつか重なることもある（クリスマスの受けとり期間とお正月の開催など）
function campActive(){
  const t = campToday();
  return CAMPAIGNS.filter(c => t >= campDay(c.start) && t <= campDay(c.until || c.day));
}
function campNow(id){
  const a = campActive();
  return (id && a.find(c => c.id === id)) || a.find(c => campClaimable(c).length) || a[0] || null;
}
function campState(c){
  S.camp = S.camp || {};
  const st = S.camp[c.id] = S.camp[c.id] || { got: [] };
  st.got = st.got || [];
  return st;
}
// 今日までに受けとれる数（あとから来ても、開催日からの日数ぶん）
function campOpenN(c){
  const n = c.rewards.length, d = campDiff(campDay(c.start), campToday()) + 1;
  const last = campToday() >= campDay(c.day);         // 最終のごほうびは当日から
  return Math.min(n, last ? n : Math.min(d, n - 1));
}
function campClaimable(c){ const st = campState(c), open = campOpenN(c); return Array.from({ length: open }, (_, i) => i).filter(i => !st.got.includes(i)); }

/* ---------- ごほうびの見た目 ---------- */
function campOutfit(id){ return CAMP_OUTFITS.find(o => o.id === id); }
function rewardIcon(r, secret){
  if (r.coord) {
    const o = campOutfit(r.coord);
    return secret || !o.ready
      ? `<div class="cr-ic cr-secret"><img src="img/bulan/m/coord-hoodie.webp?v=${IMG_VER}" alt=""><b>?</b></div>`
      : `<div class="cr-ic cr-coord"><img src="img/bulan/m/${o.id}.webp?v=${IMG_VER}" alt=""></div>`;
  }
  if (r.decor) { const d = HOME_DECOR.find(x => x.id === r.decor); return `<div class="cr-ic"><img src="${d.img}" alt=""></div>`; }
  if (r.bm) { const b = bmOf(r.bm); return `<div class="cr-ic cr-bm">${bmSvg(b)}</div>`; }
  return `<div class="cr-ic cr-drop">${ic("drop")}<b>${r.drops}</b></div>`;
}
// 衣装は当日まで（絵がまだのときも）ひみつ
function campSecret(r){
  if (!r.coord) return false;
  const o = campOutfit(r.coord), c = CAMPAIGNS.find(x => x.id === o.ev);
  return !o.ready || (c && campToday() < campDay(c.day));
}
function rewardName(r){
  const parts = [];
  if (r.coord) { const o = campOutfit(r.coord); parts.push(campSecret(r) ? "ひみつの衣装" : `衣装「${o.name}」`); }
  if (r.decor) parts.push(`家具「${HOME_DECOR.find(x => x.id === r.decor).name}」`);
  if (r.bm) parts.push(`しおり「${bmOf(r.bm).name}」`);
  if (r.drops) parts.push(`しずく ${r.drops}`);
  return parts.join("＋");
}
function giveReward(c, r){
  if (r.drops) S.drops += r.drops;
  if (r.decor) {
    const d = HOME_DECOR.find(x => x.id === r.decor);
    if (!S.owned.includes(r.decor)) S.owned.push(r.decor);
    else if (d && d.cost) S.drops += d.cost;   // ショップで買っていたら、値段ぶんのしずくを返す
  }
  if (r.bm) { ensureCollect(); if (!S.bm[r.bm]) S.bm[r.bm] = today(); }
  // 衣装はキャンペーンの記録で持つ（絵ができたら ITEMS に入り、きせかえに出る）
}
// 衣装の絵ができたら、きせかえに出す
function campOutfitsSync(){
  for (const o of CAMP_OUTFITS) {
    if (!o.ready) continue;
    const c = CAMPAIGNS.find(x => x.id === o.ev), st = c && S.camp && S.camp[c.id];
    const idx = c ? c.rewards.findIndex(r => r.coord === o.id) : -1;
    if (!(st && st.got && st.got.includes(idx))) continue;   // 受けとった人のきせかえにだけ出る
    if (!ITEMS.some(i => i.id === o.id)) ITEMS.push({ id: o.id, name: o.name, cost: 0, ev: o.ev });
    if (!S.owned.includes(o.id)) S.owned.push(o.id);
  }
}

/* ---------- きせかえの「季節限定」の枠 ---------- */
// 季節限定の服の一覧（キャンペーンの開催順）。開催中で当日まえの服はひみつ
function seasonOutfits(){
  const t = campToday();
  return CAMP_OUTFITS.filter(o => o.ready).map(o => {
    const c = CAMPAIGNS.find(x => x.id === o.ev);
    const running = c && t >= campDay(c.start) && t < campDay(c.day);
    return { id: o.id, name: o.name, cost: 0, ev: o.ev, c, own: S.owned.includes(o.id), secret: running && !S.owned.includes(o.id), over: c && t > campDay(c.until || c.day) };
  }).filter(x => x.c).sort((a, b) => a.c.start < b.c.start ? -1 : 1);
}
const seasonOf = id => seasonOutfits().find(x => x.id === id);
// 「2027/3/25〜4/1」
function campRange(c){
  const f = s => `${+s.slice(5, 7)}/${+s.slice(8)}`;
  return `${c.start.slice(0, 4)}/${f(c.start)}〜${f(c.day)}`;
}
function seasonWhy(x){
  const where = `${x.c.ic} ${x.c.name}（${campRange(x.c)}）`;
  return x.over ? `${where}でもらえた服。このキャンペーンは終わったよ` : `${where}のキャンペーンで、当日にもらえるよ`;
}

/* ---------- ホームのバナー ---------- */
function campCountdown(c){
  const left = campDiff(campToday(), campDay(c.day));
  return left > 0 ? `${icOf(c.ic)} 当日まで あと <b>${left}</b> 日` : left === 0 ? `${icOf(c.ic)} 今日が当日！` : `受けとりは ${+(c.until || c.day).slice(5, 7)}/${+(c.until || c.day).slice(8)} まで`;
}
function campBannerHtml(){
  return campActive().map(campBanner1).join("");
}
function campBanner1(c){
  const st = campState(c), can = campClaimable(c).length;
  const dots = c.rewards.map((r, i) => `<i class="${st.got.includes(i) ? "got" : i < campOpenN(c) ? "open" : ""} ${i === c.rewards.length - 1 ? "last" : ""}"></i>`).join("");
  return `<button class="camp-banner ${c.cls}" data-camp="${c.id}">
    <div class="cb-t"><span class="cb-n">${esc(c.name)}</span><span class="cb-en">${esc(c.en)}</span></div>
    <div class="cb-c">${campCountdown(c)}　・　${+c.start.slice(5, 7)}/${+c.start.slice(8)}〜${+c.day.slice(5, 7)}/${+c.day.slice(8)}</div>
    <div class="cb-dots">${dots}</div>
    ${can ? `<span class="cb-badge">受けとれる ${can}</span>` : `<span class="cb-badge ok">また明日</span>`}</button>`;
}
function campBindBanner(){ app.querySelectorAll("[data-camp]").forEach(b => b.addEventListener("click", () => campShow(null, b.dataset.camp))); }
// ホームにバナーを差しこむ（ホームの中身は learn.js / home.js）
if (typeof renderHome === "function") {
  const _renderHome = renderHome;
  renderHome = function(){
    _renderHome.apply(this, arguments);
    const html = campBannerHtml(); if (!html) return;
    const logoEl = app.querySelector(".logo");
    const box = document.createElement("div"); box.innerHTML = html;
    const els = [...box.children];
    logoEl ? logoEl.after(...els) : app.prepend(...els);
    campBindBanner();
  };
}

/* ---------- スタンプカード ---------- */
function campShow(then, id){
  const c = campNow(id); if (!c) return then && then();
  const st = campState(c), open = campOpenN(c), can = campClaimable(c);
  const cells = c.rewards.map((r, i) => {
    const got = st.got.includes(i), last = i === c.rewards.length - 1;
    const d = new Date(campDay(c.start).getTime() + i * 864e5);
    return `<div class="cr ${got ? "got" : i < open ? "open" : "lock"} ${last ? "last" : ""}">
      <div class="cr-d">${last ? `${d.getMonth() + 1}/${d.getDate()} 当日` : `${i + 1}日目`}</div>
      ${rewardIcon(r, campSecret(r))}
      <div class="cr-n">${campSecret(r) ? "まだ秘密<br>お楽しみに！" : esc(rewardName(r))}</div>
      ${got ? `<div class="cr-stamp">${ic("home")}</div>` : ""}</div>`;
  }).join("");
  openModal(`<div class="camp-card ${c.cls}">
      <div class="sub">${icOf(c.ic)} 特別ログインボーナス</div>
      <div class="h2" style="margin:4px 0 0">${esc(c.name)}</div>
      <div class="sub" style="font-size:13px">${campCountdown(c)}</div>
      <div class="crs">${cells}</div>
      <div class="sub" style="font-size:12px;margin:8px 0 0">1日に1つずつスタンプがあくよ。来られなかった日の分も、あとからまとめて受けとれる。さいごの1つは ${+c.day.slice(5, 7)}/${+c.day.slice(8)} から。</div>
      <div class="bubble" style="margin:10px 0 0;text-align:left">${esc(Talk.say(campToday() >= campDay(c.day) ? (c.finalTalk || "camp.final") : can.length ? c.talk : "camp.wait", "……楽しみだね。"))}</div>
      ${can.length ? `<button class="btn" style="margin-top:12px" id="camp-claim">受けとる（${can.length}）</button>` : ""}
      <button class="btn ghost" style="margin-top:10px" data-close>とじる</button></div>`, then);
  const b = document.getElementById("camp-claim");
  b && b.addEventListener("click", () => {
    const list = campClaimable(c);
    for (const i of list) { giveReward(c, c.rewards[i]); st.got.push(i); }
    st.got.sort((a, b) => a - b);
    campOutfitsSync(); save();
    const names = list.map(i => rewardName(c.rewards[i])).join("、");
    const finalGot = list.includes(c.rewards.length - 1);
    openModal(`<div class="camp-card ${c.cls}"><div class="sub">${icOf(c.ic)} ${esc(c.name)}</div>
      <div class="h2" style="margin:6px 0">受けとった！</div>
      <div class="crs got-list">${list.map(i => `<div class="cr got">${rewardIcon(c.rewards[i], false)}<div class="cr-n">${esc(rewardName(c.rewards[i]))}</div></div>`).join("")}</div>
      <div class="sub" style="font-size:12px;margin-top:6px">${list.some(i => c.rewards[i].decor) ? "家具は、ホームの「模様がえ」で置けるよ。" : ""}${list.some(i => c.rewards[i].bm) ? "しおりは「実績」のしおり帳に。" : ""}${finalGot ? ((campOutfit(c.rewards[c.rewards.length - 1].coord) || {}).ready ? "衣装は、きせかえに届いたよ。" : "衣装は、できあがったらきせかえに届くよ。") : ""}</div>
      <div class="bubble" style="margin:10px 0 0;text-align:left">${esc(Talk.say(finalGot ? (c.finalTalk || "camp.final") : (c.claimTalk || "camp.claim"), "……どうぞ。"))}</div>
      <button class="btn" style="margin-top:12px" data-close>やった</button></div>`, () => {
        const got = checkBadges();
        showBadges(got, () => { if (CUR_VIEW === "home") renderHome(); then && then(); });
      });
    stardust();
    toast(names.length > 40 ? `${list.length}個のごほうびを受けとった` : names + " を受けとった");
  });
}
// 起動したときに、受けとれるものがあれば1日1回だけ見せる
function campAuto(then){
  const c = campActive().find(c => campClaimable(c).length && campState(c).shown !== today());
  if (!c) return then && then();
  campState(c).shown = today(); save();
  campShow(() => campAuto(then), c.id);
}

/* 月下図書室 飾り部屋の絵（SVG）
   ROOM_ART[種類](オプション, ID) → <svg> の文字列。viewBox は 0 0 100 100。
   絵を差しかえたいときは、js/room.js の ROOM_ITEMS の img に画像のパスを書く（その場合こちらは使わない）。 */
"use strict";
const RA_METAL = {
  gold:   ["#fff4cc", "#e6c274", "#a47a30", "#6e4c18"],
  silver: ["#ffffff", "#d3d3e2", "#8e8ea8", "#55556a"],
  bronze: ["#ffd9b5", "#d0925c", "#8a5530", "#5a3418"],
  violet: ["#efe0ff", "#b190e0", "#6a4b9c", "#3a2860"],
  moon:   ["#fffbe8", "#f1e4b8", "#c9b37a", "#8a7a4e"]
};
const RA_CLOTH = {
  plum:   ["#5b3d82", "#3b2758", "#251836"],
  night:  ["#2f3a6b", "#1e2548", "#121630"],
  rose:   ["#8a4a6e", "#5e2f4a", "#3a1b2d"],
  sage:   ["#4d6b66", "#334a47", "#1f2e2c"],
  ink:    ["#3a3346", "#26212f", "#16131c"]
};
function raDefs(u, m, c){
  const M = RA_METAL[m] || RA_METAL.gold, C = RA_CLOTH[c] || RA_CLOTH.plum;
  return `<defs>
    <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${M[0]}"/><stop offset=".45" stop-color="${M[1]}"/><stop offset="1" stop-color="${M[2]}"/></linearGradient>
    <linearGradient id="${u}mv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${M[0]}"/><stop offset=".5" stop-color="${M[1]}"/><stop offset="1" stop-color="${M[3]}"/></linearGradient>
    <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient>
    <radialGradient id="${u}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d6" stop-opacity=".9"/><stop offset=".4" stop-color="#f3d58a" stop-opacity=".35"/><stop offset="1" stop-color="#f3d58a" stop-opacity="0"/></radialGradient>
    <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3248"/><stop offset="1" stop-color="#24161f"/></linearGradient>
  </defs>`;
}
const raSvg = (body) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
/* ---------- しるし（中央 cx,cy、大きさ s） ---------- */
function raEmblem(kind, cx, cy, s, fill, u){
  const k = s / 20;
  const tr = `transform="translate(${cx} ${cy}) scale(${k})"`;
  const star = (r1, r2, n = 5) => { let p = ""; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = Math.PI / n * i - Math.PI / 2; p += (i ? "L" : "M") + (r * Math.cos(a)).toFixed(2) + " " + (r * Math.sin(a)).toFixed(2); } return p + "Z"; };
  switch (kind) {
    case "moon": return `<path ${tr} d="M4 -16a16 16 0 1 0 12 26a13 13 0 1 1 -12 -26Z" fill="${fill}"/>`;
    case "full": return `<g ${tr}><circle r="15" fill="${fill}"/><circle cx="-5" cy="-4" r="3.2" fill="#000" opacity=".12"/><circle cx="5" cy="5" r="4" fill="#000" opacity=".1"/><circle cx="6" cy="-6" r="2" fill="#000" opacity=".1"/></g>`;
    case "star": return `<path ${tr} d="${star(16, 7)}" fill="${fill}"/>`;
    case "spark": return `<path ${tr} d="M0 -17C2 -4 4 -2 17 0C4 2 2 4 0 17C-2 4 -4 2 -17 0C-4 -2 -2 -4 0 -17Z" fill="${fill}"/>`;
    case "book": return `<g ${tr}><path d="M-16 -10Q-8 -14 0 -9Q8 -14 16 -10V12Q8 8 0 13Q-8 8 -16 12Z" fill="${fill}"/><path d="M0 -9V13" stroke="#000" stroke-opacity=".25" stroke-width="1.4"/></g>`;
    case "cat": return `<g ${tr}><path d="M-13 14C-15 2 -14 -6 -12 -15L-5 -8Q0 -10 5 -8L12 -15C14 -6 15 2 13 14Z" fill="${fill}"/><circle cx="-5" cy="2" r="1.8" fill="#000" opacity=".35"/><circle cx="5" cy="2" r="1.8" fill="#000" opacity=".35"/></g>`;
    case "quill": return `<g ${tr}><path d="M12 -16C-2 -12 -10 0 -12 15C-6 4 2 -2 6 -4C2 -2 -2 0 -4 2C2 -6 8 -10 12 -16Z" fill="${fill}"/></g>`;
    case "flower": return `<g ${tr} fill="${fill}">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="5" ry="9" transform="rotate(${a}) translate(0 -8)"/>`).join("")}<circle r="4" fill="#000" opacity=".2"/></g>`;
    case "key": return `<g ${tr} fill="none" stroke="${fill}" stroke-width="3.2" stroke-linecap="round"><circle cx="-7" cy="-7" r="6"/><path d="M-3 -3L13 13M8 8L5 11M12 12L9 15"/></g>`;
    case "heart": return `<path ${tr} d="M0 14C-18 2 -14 -14 -5 -13C-2 -13 0 -10 0 -8C0 -10 2 -13 5 -13C14 -14 18 2 0 14Z" fill="${fill}"/>`;
    case "note": return `<g ${tr} fill="${fill}"><ellipse cx="-6" cy="10" rx="6" ry="4.5"/><rect x="-1.5" y="-14" width="3" height="24"/><path d="M1.5 -14Q10 -12 11 -4Q6 -9 1.5 -8Z"/></g>`;
    case "flame": return `<path ${tr} d="M0 -16C6 -6 11 0 9 7C7 13 -7 13 -9 7C-11 0 -4 -4 0 -16Z" fill="${fill}"/>`;
    case "crown": return `<path ${tr} d="M-15 10L-15 -6L-7 2L0 -12L7 2L15 -6L15 10Z" fill="${fill}"/>`;
    case "planet": return `<g ${tr}><circle r="9" fill="${fill}"/><ellipse rx="17" ry="5" fill="none" stroke="${fill}" stroke-width="2.2" transform="rotate(-18)"/></g>`;
    default: return `<text ${tr} text-anchor="middle" dominant-baseline="central" font-family="Cormorant Garamond,serif" font-weight="700" font-size="22" fill="${fill}">${kind}</text>`;
  }
}
const raStars = (pts, c = "#fff4cc") => pts.map(([x, y, r]) => `<path d="M${x} ${y - r}L${x + r * .3} ${y - r * .3}L${x + r} ${y}L${x + r * .3} ${y + r * .3}L${x} ${y + r}L${x - r * .3} ${y + r * .3}L${x - r} ${y}L${x - r * .3} ${y - r * .3}Z" fill="${c}"/>`).join("");
const raShadow = (cy = 95, rx = 30) => `<ellipse cx="50" cy="${cy}" rx="${rx}" ry="3.2" fill="#000" opacity=".35"/>`;

const ROOM_ART = {
  /* トロフィー: { metal, shape: cup|tall|moon|star, emblem } */
  trophy(o, u){
    const m = o.metal || "gold";
    const base = `${raShadow(95, 24)}<path d="M28 80h44l-3 14h-38Z" fill="url(#${u}w)"/><rect x="26" y="78" width="48" height="5" rx="1.5" fill="#5a3d52"/><rect x="40" y="85" width="20" height="5" rx="1" fill="url(#${u}m)"/>`;
    const stem = `<path d="M45 62h10l-1 8q8 2 8 8h-24q0-6 8-8Z" fill="url(#${u}mv)"/>`;
    let cup;
    if (o.shape === "tall") cup = `<path d="M33 10h34l-3 34q-2 18-14 20q-12-2-14-20Z" fill="url(#${u}m)"/><path d="M33 16q-12 0-11 12q1 12 13 14" fill="none" stroke="url(#${u}mv)" stroke-width="3.5"/><path d="M67 16q12 0 11 12q-1 12-13 14" fill="none" stroke="url(#${u}mv)" stroke-width="3.5"/><ellipse cx="50" cy="10" rx="17" ry="3" fill="${RA_METAL[m][3]}" opacity=".6"/>`;
    else if (o.shape === "moon") cup = `<circle cx="50" cy="36" r="24" fill="url(#${u}g)"/><path d="M56 12a24 24 0 1 0 14 40a19 19 0 1 1 -14 -40Z" fill="url(#${u}m)"/>${raStars([[66, 20, 4], [72, 34, 2.5]])}`;
    else if (o.shape === "star") cup = `<circle cx="50" cy="34" r="26" fill="url(#${u}g)"/>${raEmblem("star", 50, 35, 30, `url(#${u}m)`, u)}<path d="M44 52h12l-2 10h-8Z" fill="url(#${u}mv)"/>`;
    else cup = `<path d="M30 18h40q0 30-20 40q-20-10-20-40Z" fill="url(#${u}m)"/><path d="M30 22q-13 0-12 11q1 10 15 12" fill="none" stroke="url(#${u}mv)" stroke-width="4"/><path d="M70 22q13 0 12 11q-1 10-15 12" fill="none" stroke="url(#${u}mv)" stroke-width="4"/><ellipse cx="50" cy="18" rx="20" ry="3.5" fill="${RA_METAL[m][3]}" opacity=".55"/><path d="M36 24q2 16 10 24" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const em = o.emblem && o.shape !== "moon" && o.shape !== "star" ? raEmblem(o.emblem, 50, o.shape === "tall" ? 30 : 33, 12, RA_METAL[m][3], u) : "";
    return raSvg(raDefs(u, m) + base + stem + cup + em);
  },
  /* 盾: { metal, cloth, shape: heater|round|arch, emblem } */
  shield(o, u){
    const m = o.metal || "silver";
    const sh = o.shape === "round" ? `<circle cx="50" cy="46" r="34" fill="url(#${u}m)"/><circle cx="50" cy="46" r="28" fill="url(#${u}c)"/>`
      : o.shape === "arch" ? `<path d="M18 40a32 32 0 0 1 64 0v44h-64Z" fill="url(#${u}m)"/><path d="M24 41a26 26 0 0 1 52 0v38h-52Z" fill="url(#${u}c)"/>`
      : `<path d="M16 12h68v34q0 30-34 44q-34-14-34-44Z" fill="url(#${u}m)"/><path d="M22 18h56v28q0 25-28 37q-28-12-28-37Z" fill="url(#${u}c)"/>`;
    const cy = o.shape === "arch" ? 54 : o.shape === "round" ? 46 : 44;
    return raSvg(raDefs(u, m, o.cloth) + raShadow(96, 26) + sh + `<circle cx="50" cy="${cy}" r="16" fill="url(#${u}g)"/>` + raEmblem(o.emblem || "moon", 50, cy, 24, `url(#${u}m)`, u)
      + raStars([[32, cy - 14, 2.2], [69, cy + 10, 1.8], [66, cy - 16, 1.4]]) + `<path d="M24 ${cy - 22}q8-6 18-6" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/>`);
  },
  /* タペストリー: { cloth, metal, emblem, pattern: stripe|dots|stars } */
  tapestry(o, u){
    const m = o.metal || "gold";
    const pat = o.pattern === "stripe" ? `<rect x="24" y="20" width="52" height="3" fill="url(#${u}m)" opacity=".7"/><rect x="24" y="68" width="52" height="3" fill="url(#${u}m)" opacity=".7"/>`
      : o.pattern === "dots" ? [28, 38, 48, 58, 68].map(x => `<circle cx="${x + 2}" cy="20" r="1.4" fill="${RA_METAL[m][1]}"/><circle cx="${x + 2}" cy="70" r="1.4" fill="${RA_METAL[m][1]}"/>`).join("")
      : raStars([[30, 22, 2.2], [70, 24, 2.6], [32, 66, 1.8], [68, 62, 2]], RA_METAL[m][0]);
    return raSvg(raDefs(u, m, o.cloth)
      + `<path d="M22 10h56v66l-28 14l-28-14Z" fill="url(#${u}c)"/><path d="M25 13h50v61l-25 12.5l-25-12.5Z" fill="none" stroke="url(#${u}m)" stroke-width="1.3" opacity=".9"/>`
      + pat + `<circle cx="50" cy="45" r="15" fill="url(#${u}g)" opacity=".8"/>` + raEmblem(o.emblem || "moon", 50, 45, 22, `url(#${u}m)`, u)
      + `<rect x="16" y="7" width="68" height="4" rx="2" fill="url(#${u}mv)"/><circle cx="16" cy="9" r="3.2" fill="url(#${u}m)"/><circle cx="84" cy="9" r="3.2" fill="url(#${u}m)"/>`
      + `<path d="M50 90v5" stroke="url(#${u}m)" stroke-width="1.6"/><path d="M47 95h6l-1 4h-4Z" fill="url(#${u}m)"/>`);
  },
  /* 小物（1つずつ） */
  candle(o, u){ return raSvg(raDefs(u, "gold") + raShadow(93, 22) + `<circle cx="50" cy="26" r="20" fill="url(#${u}g)"/><ellipse cx="50" cy="88" rx="22" ry="5" fill="url(#${u}m)"/><path d="M28 86h44v3h-44Z" fill="${RA_METAL.gold[2]}"/><path d="M60 82q12 0 12 -6" stroke="url(#${u}m)" stroke-width="2.4" fill="none"/><rect x="40" y="38" width="20" height="46" rx="3" fill="#efe6d8"/><path d="M40 44q4 4 0 10M58 40q-3 6 2 12" stroke="#d9cdb8" stroke-width="2" fill="none"/><path d="M50 38v-5" stroke="#3a2a20" stroke-width="1.4"/><path d="M50 14q7 10 4 16q-2 4-4 4q-2 0-4-4q-3-6 4-16Z" fill="#ffd77a"/><path d="M50 22q3 5 1.5 8h-3q-1.5-3 1.5-8Z" fill="#fff6d6"/>`); },
  hourglass(o, u){ return raSvg(raDefs(u, "gold") + raShadow(94, 22) + `<rect x="28" y="10" width="44" height="7" rx="2" fill="url(#${u}w)"/><rect x="28" y="83" width="44" height="7" rx="2" fill="url(#${u}w)"/><rect x="31" y="17" width="3" height="66" fill="url(#${u}mv)"/><rect x="66" y="17" width="3" height="66" fill="url(#${u}mv)"/><path d="M37 17h26q0 18-11 33q11 15 11 33h-26q0-18 11-33q-11-15-11-33Z" fill="#cfe3ff" opacity=".22" stroke="#e8f0ff" stroke-opacity=".5"/><path d="M41 28h18q-3 10-9 18q-6-8-9-18Z" fill="#e7c98a"/><path d="M40 82q2-10 10-14q8 4 10 14Z" fill="#e7c98a"/><path d="M50 50v18" stroke="#e7c98a" stroke-width="1.2"/>${raStars([[44, 76, 1.6], [56, 74, 1.2]], "#fff")}`); },
  quill(o, u){ return raSvg(raDefs(u, "gold") + raShadow(93, 24) + `<path d="M34 64h32l-3 26h-26Z" fill="#2b2238"/><ellipse cx="50" cy="64" rx="16" ry="4" fill="#191320"/><ellipse cx="50" cy="64" rx="12" ry="2.6" fill="#3d2f5c"/><rect x="36" y="74" width="28" height="7" fill="url(#${u}m)" opacity=".85"/><path d="M52 64L74 8Q82 18 74 32Q70 42 58 50Z" fill="#f2ecf8"/><path d="M52 64L74 8" stroke="#b9a9d0" stroke-width="1.3"/><path d="M60 40l8-3M58 46l8-2M63 30l7-4M66 22l6-4" stroke="#cbbde0" stroke-width="1"/>`); },
  globe(o, u){ return raSvg(raDefs(u, "gold", "night") + raShadow(94, 22) + `<path d="M38 92h24l-4-6h-16Z" fill="url(#${u}w)"/><rect x="48" y="74" width="4" height="12" fill="url(#${u}mv)"/><circle cx="50" cy="44" r="27" fill="url(#${u}c)"/><path d="M36 30q8 4 6 12q-4 6 2 12M56 22q6 6 14 4M58 50q8-2 10 8q-4 6-12 4" stroke="#8fb0a8" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M22 44a28 28 0 0 0 56 0" fill="none" stroke="url(#${u}m)" stroke-width="2.6"/><path d="M50 14a30 30 0 0 1 0 60" fill="none" stroke="url(#${u}m)" stroke-width="3"/>${raStars([[38, 30, 1.6], [62, 56, 1.3]])}`); },
  teacup(o, u){ return raSvg(raDefs(u, "gold") + raShadow(92, 30) + `<ellipse cx="50" cy="86" rx="30" ry="6" fill="#ece3f2"/><ellipse cx="50" cy="85" rx="20" ry="3" fill="#cdbfe0"/><path d="M28 50h44q-2 30-22 34q-20-4-22-34Z" fill="#f4eef8"/><path d="M72 56q12 0 10 10q-2 8-14 6" fill="none" stroke="#f4eef8" stroke-width="4"/><ellipse cx="50" cy="50" rx="22" ry="5" fill="#8a5a3c"/><ellipse cx="50" cy="50" rx="22" ry="5" fill="none" stroke="url(#${u}m)" stroke-width="1.6"/><path d="M32 62q18 6 36 0" stroke="url(#${u}m)" stroke-width="1.6" fill="none"/>${raEmblem("moon", 50, 70, 8, "#b190e0", u)}<path d="M44 40q-4-8 2-14M54 40q-4-8 2-14" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>`); },
  crystal(o, u){ return raSvg(raDefs(u, "gold", "plum") + raShadow(94, 20) + `<path d="M32 92h36l-6-14h-24Z" fill="url(#${u}m)"/><circle cx="50" cy="48" r="28" fill="#b190e0" opacity=".25"/><circle cx="50" cy="48" r="26" fill="url(#${u}c)" opacity=".9"/><circle cx="50" cy="48" r="16" fill="url(#${u}g)"/>${raEmblem("moon", 50, 48, 14, "#fff4cc", u)}${raStars([[38, 36, 2], [63, 58, 1.6], [60, 34, 1.2]], "#fff")}<path d="M34 36q6-10 16-12" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/>`); },
  starjar(o, u){ return raSvg(raDefs(u, "gold") + raShadow(94, 22) + `<rect x="36" y="12" width="28" height="9" rx="2" fill="#7a5a3a"/><path d="M38 21h24v6q12 4 12 18v38q0 8-8 8h-32q-8 0-8-8v-38q0-14 12-18Z" fill="#cfe3ff" opacity=".2" stroke="#e8f0ff" stroke-opacity=".55" stroke-width="1.5"/><circle cx="50" cy="62" r="22" fill="url(#${u}g)"/>${raStars([[42, 52, 4], [58, 60, 5], [48, 74, 4], [62, 80, 3], [38, 76, 3], [54, 46, 2.6]], "#ffe39a")}<path d="M34 24q-6 4 4 8" stroke="url(#${u}m)" stroke-width="2" fill="none"/>`); },
  musicbox(o, u){ return raSvg(raDefs(u, "gold", "rose") + raShadow(94, 30) + `<rect x="20" y="52" width="60" height="38" rx="4" fill="url(#${u}c)"/><path d="M20 52l6-22h48l6 22Z" fill="${RA_CLOTH.rose[0]}"/><rect x="20" y="52" width="60" height="4" fill="url(#${u}m)"/><rect x="20" y="82" width="60" height="4" fill="url(#${u}m)"/>${raEmblem("note", 50, 69, 14, `url(#${u}m)`, u)}<path d="M80 66h6v6h-6" fill="url(#${u}m)"/>${raEmblem("note", 70, 18, 9, "#e6c274", u)}${raEmblem("note", 32, 22, 7, "#e6c274", u)}`); },
  moonlamp(o, u){ return raSvg(raDefs(u, "moon") + raShadow(94, 20) + `<circle cx="50" cy="42" r="34" fill="url(#${u}g)"/><circle cx="50" cy="42" r="24" fill="url(#${u}m)"/><circle cx="42" cy="36" r="4.5" fill="#000" opacity=".08"/><circle cx="58" cy="48" r="6" fill="#000" opacity=".07"/><circle cx="56" cy="32" r="2.6" fill="#000" opacity=".08"/><path d="M38 90h24l-4-12h-16Z" fill="#3a2a42"/><rect x="48" y="66" width="4" height="12" fill="#6e5a4a"/>`); },
  telescope(o, u){ return raSvg(raDefs(u, "gold", "night") + raShadow(95, 26) + `<path d="M50 56L34 92M50 56L66 92M50 56V92" stroke="#6e4c3a" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-30 50 50)"><rect x="18" y="42" width="60" height="14" rx="3" fill="url(#${u}c)"/><rect x="72" y="39" width="10" height="20" rx="2" fill="url(#${u}m)"/><rect x="12" y="45" width="8" height="8" rx="1" fill="url(#${u}m)"/><rect x="40" y="42" width="4" height="14" fill="url(#${u}m)"/></g>${raStars([[80, 12, 3], [88, 24, 1.8]])}`); },
  plant(o, u){ return raSvg(raDefs(u, "gold") + raShadow(95, 22) + `<path d="M50 62q-4-24 -20-34M50 62q2-26 16-40M50 62q-14-10 -26-8M50 62q12-14 28-12" stroke="#4d6b66" stroke-width="3" fill="none" stroke-linecap="round"/>${[[30, 28, -40], [66, 22, 30], [24, 54, -80], [78, 50, 70], [42, 36, -20], [58, 34, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="10" transform="rotate(${r} ${x} ${y})" fill="#6f9089"/>`).join("")}<path d="M32 62h36l-5 30h-26Z" fill="#3b2758"/><rect x="30" y="60" width="40" height="6" rx="2" fill="url(#${u}m)"/>${raEmblem("moon", 50, 78, 8, "#e6c274", u)}`); },
  catbed(o, u){ return raSvg(raDefs(u, "gold", "plum") + raShadow(94, 36) + `<ellipse cx="50" cy="78" rx="38" ry="14" fill="url(#${u}c)"/><ellipse cx="50" cy="74" rx="30" ry="9" fill="#2a1d3c"/><path d="M28 74q0-14 14-16q2-8 5-8l3 6q4-1 8 0l3-6q3 0 5 8q12 3 12 16q-10 6-25 6q-15 0-25-4Z" fill="#14101a"/><path d="M42 62q2 2 4 0M54 62q2 2 4 0" stroke="#e6c274" stroke-width="1.4" fill="none"/><path d="M74 72q10-6 6-14" stroke="#14101a" stroke-width="5" fill="none" stroke-linecap="round"/>${raStars([[22, 50, 2], [80, 44, 1.6]])}`); },
  lantern(o, u){ return raSvg(raDefs(u, "gold") + raShadow(95, 18) + `<path d="M50 6v8" stroke="url(#${u}m)" stroke-width="2"/><circle cx="50" cy="8" r="4" fill="none" stroke="url(#${u}m)" stroke-width="2"/><path d="M36 22h28l-4-8h-20Z" fill="url(#${u}m)"/><rect x="36" y="22" width="28" height="56" fill="#2b2238"/><rect x="40" y="26" width="20" height="48" fill="url(#${u}g)"/><path d="M50 36q6 8 3 14q-1.5 3-3 3q-1.5 0-3-3q-3-6 3-14Z" fill="#ffd77a"/><path d="M36 22v56M64 22v56M50 22v4M50 74v4" stroke="url(#${u}m)" stroke-width="2.5"/><path d="M32 78h36l-4 10h-28Z" fill="url(#${u}m)"/>`); },
  /* アクセサリー */
  brooch(o, u){ return raSvg(raDefs(u, o.metal || "gold", o.cloth || "plum") + raShadow(92, 18) + `<path d="M40 56l-10 34l14-8l6 10l2-36ZM60 56l10 34l-14-8l-6 10l-2-36Z" fill="url(#${u}c)"/><circle cx="50" cy="44" r="22" fill="url(#${u}m)"/><circle cx="50" cy="44" r="16" fill="url(#${u}c)"/>${raEmblem(o.emblem || "star", 50, 44, 18, `url(#${u}m)`, u)}${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<circle cx="${50 + 19 * Math.cos(a * Math.PI / 180)}" cy="${44 + 19 * Math.sin(a * Math.PI / 180)}" r="1.6" fill="#fff4cc"/>`).join("")}`); },
  pendant(o, u){ return raSvg(raDefs(u, o.metal || "gold") + `<path d="M18 8q32 44 64 0" fill="none" stroke="url(#${u}m)" stroke-width="1.6" stroke-dasharray="2 1.5"/><circle cx="50" cy="56" r="26" fill="url(#${u}g)"/><circle cx="50" cy="34" r="3" fill="none" stroke="url(#${u}m)" stroke-width="2"/>${raEmblem(o.emblem || "moon", 50, 58, 34, `url(#${u}m)`, u)}<circle cx="58" cy="70" r="3.4" fill="#b190e0"/>`); },
  crown(o, u){ return raSvg(raDefs(u, o.metal || "gold", "plum") + raShadow(90, 30) + `<path d="M18 80l-4-44l20 18l16-30l16 30l20-18l-4 44Z" fill="url(#${u}m)"/><rect x="18" y="74" width="64" height="10" rx="2" fill="url(#${u}mv)"/><circle cx="14" cy="36" r="4" fill="#fff4cc"/><circle cx="86" cy="36" r="4" fill="#fff4cc"/>${raEmblem("moon", 50, 22, 10, "#fff4cc", u)}<circle cx="50" cy="60" r="6" fill="#9b7bd0"/><circle cx="32" cy="64" r="4" fill="#5e2f4a"/><circle cx="68" cy="64" r="4" fill="#5e2f4a"/>`); },
  tiara(o, u){ return raSvg(raDefs(u, o.metal || "silver") + raShadow(84, 30) + `<path d="M12 78q38-26 76 0" fill="none" stroke="url(#${u}m)" stroke-width="5" stroke-linecap="round"/><path d="M22 70l6-18l6 12l8-22l8 26l8-26l8 22l6-12l6 18q-28-14-56 0Z" fill="url(#${u}m)"/>${raEmblem("star", 50, 36, 14, "#fff4cc", u)}<circle cx="34" cy="60" r="3" fill="#b190e0"/><circle cx="66" cy="60" r="3" fill="#b190e0"/><circle cx="50" cy="62" r="4" fill="#d9c2ff"/>`); },
  bell(o, u){ return raSvg(raDefs(u, "gold", "rose") + raShadow(93, 20) + `<path d="M34 20q16-10 32 0q-4 6-16 6q-12 0-16-6Z" fill="url(#${u}c)"/><path d="M28 22q-14 4-10 12q8 0 16-8ZM72 22q14 4 10 12q-8 0-16-8Z" fill="url(#${u}c)"/><path d="M50 24q-22 4-22 34q0 18-8 26h60q-8-8-8-26q0-30-22-34Z" fill="url(#${u}m)"/><circle cx="50" cy="86" r="6" fill="url(#${u}mv)"/><path d="M36 50q2-14 10-18" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none" stroke-linecap="round"/>`); },
  key(o, u){ return raSvg(raDefs(u, o.metal || "gold", "plum") + `<path d="M30 30q-10 10 0 18" stroke="#5b3d82" stroke-width="3" fill="none"/><path d="M26 24q14-12 24 2" stroke="#5b3d82" stroke-width="3" fill="none"/><g transform="rotate(-35 50 50)"><circle cx="30" cy="50" r="14" fill="none" stroke="url(#${u}m)" stroke-width="6"/>${raEmblem("moon", 30, 50, 9, `url(#${u}m)`, u)}<rect x="43" y="47" width="40" height="6" rx="2" fill="url(#${u}m)"/><path d="M70 53h5v10h-5ZM78 53h5v7h-5Z" fill="url(#${u}m)"/></g>${raStars([[74, 22, 3], [20, 76, 2]])}`); },
  watch(o, u){ return raSvg(raDefs(u, o.metal || "gold") + raShadow(94, 22) + `<path d="M50 6v10" stroke="url(#${u}m)" stroke-width="2"/><circle cx="50" cy="8" r="5" fill="none" stroke="url(#${u}m)" stroke-width="2.4"/><rect x="45" y="14" width="10" height="7" rx="2" fill="url(#${u}m)"/><circle cx="50" cy="54" r="32" fill="url(#${u}m)"/><circle cx="50" cy="54" r="26" fill="#f6f0e4"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${50 + 21 * Math.sin(a)}" cy="${54 - 21 * Math.cos(a)}" r="${i % 3 ? 1 : 1.8}" fill="#3b2758"/>`; }).join("")}<path d="M50 54V38M50 54l10 6" stroke="#3b2758" stroke-width="2.2" stroke-linecap="round"/>${raEmblem("moon", 50, 66, 7, "#b190e0", u)}`); },
  hairpin(o, u){ return raSvg(raDefs(u, o.metal || "gold") + `<path d="M20 86L64 34" stroke="url(#${u}m)" stroke-width="3.4" stroke-linecap="round"/><circle cx="62" cy="34" r="22" fill="url(#${u}g)"/>${raEmblem("star", 64, 32, 30, `url(#${u}m)`, u)}<circle cx="80" cy="56" r="4" fill="#b190e0"/><path d="M76 52l-8-10" stroke="url(#${u}m)" stroke-width="1.4"/>${raStars([[36, 20, 3], [84, 18, 2]])}`); },
  ribbon(o, u){ return raSvg(raDefs(u, "gold", o.cloth || "plum") + raShadow(92, 22) + `<path d="M50 48L18 24q-8 18 0 40ZM50 48L82 24q8 18 0 40Z" fill="url(#${u}c)"/><path d="M46 52l-14 38l10-4l6 8l4-40ZM54 52l14 38l-10-4l-6 8l-4-40Z" fill="url(#${u}c)" opacity=".9"/><path d="M22 34q12 6 20 12M78 34q-12 6-20 12" stroke="url(#${u}m)" stroke-width="1.4" fill="none"/><rect x="42" y="40" width="16" height="16" rx="5" fill="url(#${u}m)"/>${raEmblem("moon", 50, 48, 9, RA_CLOTH[o.cloth || "plum"][1], u)}`); },
  /* 額: { emblem, cloth } 星図など */
  frame(o, u){ return raSvg(raDefs(u, "gold", o.cloth || "night") + `<rect x="14" y="10" width="72" height="80" rx="3" fill="url(#${u}m)"/><rect x="20" y="16" width="60" height="68" fill="url(#${u}c)"/>${o.emblem === "map" ? `<path d="M30 70L42 50L56 58L70 30" stroke="#e6c274" stroke-width="1" stroke-dasharray="2 2" fill="none"/>${raStars([[30, 70, 3], [42, 50, 2.6], [56, 58, 3.2], [70, 30, 4], [34, 30, 1.6], [62, 76, 1.6]], "#fff4cc")}` : `<circle cx="50" cy="50" r="18" fill="url(#${u}g)"/>${raEmblem(o.emblem || "full", 50, 50, 24, "#f1e4b8", u)}${raStars([[30, 26, 2], [70, 72, 1.6], [68, 28, 1.4]])}`}`); },
  clock(o, u){ return raSvg(raDefs(u, "gold", "plum") + `<path d="M30 30a20 20 0 0 1 40 0v56h-40Z" fill="url(#${u}w)"/><circle cx="50" cy="34" r="16" fill="url(#${u}m)"/><circle cx="50" cy="34" r="12.5" fill="#f6f0e4"/><path d="M50 34V25M50 34l6 3" stroke="#3b2758" stroke-width="1.8" stroke-linecap="round"/><rect x="36" y="54" width="28" height="28" rx="2" fill="#191320"/><path d="M50 54v18" stroke="url(#${u}m)" stroke-width="1.4"/><circle cx="50" cy="74" r="5" fill="url(#${u}m)"/>${raEmblem("moon", 50, 12, 9, "#e6c274", u)}`); }
};
function roomArtSvg(item){ return (ROOM_ART[item.art] || ROOM_ART.trophy)(item.o || {}, "ra" + item.id.replace(/[^a-z0-9]/gi, "")); }

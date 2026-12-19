/* =========================================================
   きせかえ部屋の背景（真夜中の図書室の窓辺）
   Bulan 本人の絵は img/bulan/*.webp（画像）。ここは背景だけ。
   BulanArt.stage() で SVG の文字列を返す。
   ========================================================= */
(function () {
  "use strict";
  /* ---------- きせかえ部屋の背景（真夜中の図書室の窓辺） ---------- */
  function stage() {
    const spines = (x0, flip) => {
      let out = "", x = x0;
      const cols = ["#3b2f52", "#2e2844", "#4a3550", "#2b3350", "#3f3548", "#33294a"];
      for (let r = 0; r < 4; r++) {
        x = x0; const y = 70 + r * 78;
        out += `<rect x="${x0 - 4}" y="${y + 62}" width="78" height="6" fill="#1b1526"/>`;
        let i = 0;
        while (x < x0 + 66) {
          const w = 7 + ((r * 7 + i * 5) % 6), h = 44 + ((r * 3 + i * 11) % 16);
          out += `<rect x="${x}" y="${y + 62 - h}" width="${w}" height="${h}" rx="1" fill="${cols[(r + i) % cols.length]}"/>`;
          if (i % 3 === 1) out += `<rect x="${x}" y="${y + 62 - h + 8}" width="${w}" height="2" fill="#8a7a5a" opacity=".5"/>`;
          x += w + 1; i++;
        }
      }
      return flip ? `<g transform="translate(300 0) scale(-1 1)">${out}</g>` : out;
    };
    const dust = Array.from({ length: 18 }, (_, i) => {
      const x = (i * 53) % 280 + 10, y = (i * 97) % 300 + 20, r = (i % 3) * .5 + .6;
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8dcff" opacity="${.2 + (i % 4) * .12}"/>`;
    }).join("");
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2145"/><stop offset="1" stop-color="#151026"/></linearGradient>
        <radialGradient id="st-moon" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#f3e6c0" stop-opacity=".9"/><stop offset="1" stop-color="#f3e6c0" stop-opacity="0"/></radialGradient>
        <radialGradient id="st-light" cx=".5" cy=".25" r=".7"><stop offset="0" stop-color="#b9a3e6" stop-opacity=".22"/><stop offset="1" stop-color="#b9a3e6" stop-opacity="0"/></radialGradient>
        <linearGradient id="st-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0a17" stop-opacity="0"/><stop offset="1" stop-color="#0e0a17"/></linearGradient>
      </defs>
      <rect width="300" height="400" fill="#120e1c"/>
      <path d="M90 360 L90 120 A60 60 0 0 1 210 120 L210 360Z" fill="url(#st-sky)" stroke="#3a2f4a" stroke-width="5"/>
      <circle cx="176" cy="112" r="30" fill="url(#st-moon)"/><circle cx="176" cy="112" r="18" fill="#f6ebc8"/>
      <circle cx="170" cy="108" r="3" fill="#e4d6aa" opacity=".7"/><circle cx="182" cy="118" r="2" fill="#e4d6aa" opacity=".7"/>
      <path d="M150 60 L150 360 M90 200 L210 200 M90 280 L210 280" stroke="#3a2f4a" stroke-width="3"/>
      <circle cx="116" cy="150" r=".9" fill="#fff"/><circle cx="130" cy="96" r=".7" fill="#fff"/><circle cx="196" cy="240" r=".8" fill="#fff"/><circle cx="110" cy="250" r=".6" fill="#fff"/>
      ${spines(8, false)}${spines(8, true)}
      <rect width="300" height="400" fill="url(#st-light)"/>
      ${dust}
      <rect y="260" width="300" height="140" fill="url(#st-floor)"/>
    </svg>`;
  }

  window.BulanArt = { stage };
})();

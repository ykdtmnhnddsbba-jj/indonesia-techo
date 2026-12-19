/* =========================================================
   Bulan（月下図書室の司書）— オリジナルの絵
   SVG を部品（レイヤー）ごとに組み立てる。
   BulanArt.svg(look, mood, opts) で SVG の文字列を返す。
     look = { hair, hairColor, top, color, acc: [] }
     mood = "sleepy" | "happy" | "wow"
     opts = { crop: "full" | "bust" | "face", anim: true }
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 色 ---------- */
  const SKIN = { base: "#f9e9e2", shade: "#ecc9c6", deep: "#dcaab0", line: "#86545f", lip: "#c97a86" };

  const HAIR_COLORS = {
    night:   { name: "夜の黒紫",     base: "#2c2440", shade: "#1a1427", tip: "#55437e", hl: "#7a69a8", line: "#110c1b" },
    navy:    { name: "夜空の紺",     base: "#26304f", shade: "#161c33", tip: "#3f5687", hl: "#7088bf", line: "#0d1120" },
    wine:    { name: "ワインレッド", base: "#4a2436", shade: "#2c1421", tip: "#7a3a55", hl: "#b06a88", line: "#1c0b14" },
    milktea: { name: "ミルクティー", base: "#a88a7c", shade: "#7d6258", tip: "#c4a898", hl: "#e8d6c8", line: "#4a3630" },
    silver:  { name: "月白",         base: "#c9c3d9", shade: "#958eaa", tip: "#e4def0", hl: "#ffffff", line: "#5d5672" }
  };

  const CLOTH_COLORS = {
    violet: { name: "すみれ",   c: "#5d4b82" },
    black:  { name: "夜色",     c: "#2a2532" },
    navy:   { name: "深海",     c: "#2d3c63" },
    wine:   { name: "葡萄酒",   c: "#5c2d44" },
    sage:   { name: "くすみ緑", c: "#4c5a52" },
    white:  { name: "月光",     c: "#dcd6e6" }
  };

  function rgb(h) { h = h.replace("#", ""); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); }
  function mix(a, b, t) {
    const A = rgb(a), B = rgb(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }
  function lum(h) { const [r, g, b] = rgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }
  function cloth(hex) {
    const light = lum(hex) > 0.6;
    return {
      base: hex,
      shade: mix(hex, "#120c1c", light ? 0.22 : 0.35),
      deep: mix(hex, "#0a0712", light ? 0.38 : 0.55),
      hl: mix(hex, "#ffffff", light ? 0.35 : 0.16),
      line: mix(hex, "#0a0712", light ? 0.55 : 0.7)
    };
  }

  /* ---------- 左右反転のための小物 ---------- */
  const MIRROR = 'transform="translate(300 0) scale(-1 1)"';
  const both = s => s + `<g ${MIRROR}>${s}</g>`;

  /* ---------- 顔 ---------- */
  const FACE = "M92 112 C90 142 97 168 111 185 C123 199 137 208 150 210 C163 208 177 199 189 185 C203 168 210 142 208 112 C200 66 100 66 92 112Z";

  /* ---------- 前髪（毛束を重ねて作る） ---------- */
  // [根元x, 根元y, 毛先x, 毛先y, 半分の幅, 流れ]
  const CLUMPS = [
    [88, 84, 83, 166, 15, -5], [212, 84, 218, 164, 15, 6],
    [106, 74, 103, 150, 14, -2], [194, 74, 199, 152, 14, 4],
    [124, 68, 121, 140, 13, 1], [176, 68, 181, 144, 13, 4],
    [134, 70, 135, 126, 6, 0], [188, 72, 190, 128, 6, 2],
    [158, 66, 162, 136, 12, 3], [142, 64, 147, 154, 10, 4]
  ];
  function clump([rx, ry, tx, ty, w, b]) {
    const h = ty - ry;
    return `M${rx - w} ${ry} C${rx - w + b * .3} ${ry + h * .4} ${tx - w * .35 + b} ${ty - h * .3} ${tx} ${ty} ` +
           `C${tx + w * .45 + b} ${ty - h * .35} ${rx + w + b * .3} ${ry + h * .4} ${rx + w} ${ry}Z`;
  }
  const CAP = "M64 150 C58 84 98 38 150 38 C202 38 242 84 236 150 C230 118 212 92 150 86 C88 92 70 118 64 150Z";
  const BANGS = CAP + " " + CLUMPS.map(clump).join(" ");

  /* ---------- 髪型 ---------- */
  // back: 体のうしろ / side: 顔の横（体の前）/ lines: 毛のすじ
  const HAIR = {
    long: {
      name: "ロングストレート",
      back: "M150 36 C86 36 56 86 58 140 C60 200 54 250 46 296 C40 330 40 360 44 388 C52 380 58 370 62 360 C66 372 72 382 80 388 L220 388 C228 382 234 372 238 360 C242 370 248 380 256 388 C260 360 260 330 254 296 C246 250 240 200 242 140 C244 86 214 36 150 36Z",
      side: ["M74 106 C64 170 70 232 78 272 C84 302 82 330 74 358 C88 350 96 338 100 322 C102 338 106 348 114 356 C118 312 116 262 110 220 C106 180 104 140 110 108Z"],
      lines: "M90 140 C86 200 94 260 100 320 M80 170 C80 220 88 270 86 330"
    },
    bob: {
      name: "ショートボブ",
      back: "M150 36 C86 36 56 86 58 140 C58 178 58 202 66 224 C84 238 112 234 126 224 L174 224 C188 234 216 238 234 224 C242 202 242 178 242 140 C244 86 214 36 150 36Z",
      side: ["M78 106 C70 150 72 192 84 218 C92 230 110 232 122 224 C110 212 106 194 104 174 C102 152 104 128 108 108Z"],
      lines: "M88 140 C86 172 90 200 102 218"
    },
    wolf: {
      name: "ウルフカット",
      back: "M150 36 C86 36 54 86 56 140 C56 182 50 220 38 252 C50 250 58 244 62 238 C60 258 54 274 44 288 C64 284 78 272 86 260 L214 260 C222 272 236 284 256 288 C246 274 240 258 238 238 C242 244 250 250 262 252 C250 220 244 182 244 140 C246 86 214 36 150 36Z",
      side: ["M70 120 C62 160 64 196 70 222 C72 240 66 256 56 270 C72 266 82 254 86 240 C88 214 84 180 88 126Z",
             "M80 106 C70 146 72 186 80 216 C84 238 80 256 70 274 C88 268 96 256 100 240 C102 256 102 268 96 282 C112 268 116 248 112 224 C106 194 104 150 108 108Z"],
      lines: "M88 146 C86 180 90 210 98 236"
    },
    twin: {
      name: "ゆるおさげ",
      back: "M150 36 C86 36 56 86 58 140 C58 172 60 198 70 216 L230 216 C240 198 242 172 242 140 C244 86 214 36 150 36Z",
      side: ["M82 108 C76 140 76 170 84 192 C66 226 62 284 76 338 C80 348 88 354 96 360 C96 346 98 336 102 328 C106 338 110 346 118 352 C122 300 116 240 102 194 C100 166 102 140 108 110Z"],
      lines: "M84 214 C78 250 82 300 92 340 M96 210 C96 250 102 300 108 340",
      tie: true
    }
  };

  /* ---------- 服（top）---------- */
  const TOPS = {
    hoodie:   { name: "オーバーサイズパーカー" },
    zip:      { name: "ジップパーカー" },
    cardigan: { name: "司書のカーディガン" },
    turtle:   { name: "タートルネックニット" },
    cape:     { name: "月夜のケープ" }
  };

  const TORSO = "M132 230 C112 234 88 242 74 256 C60 270 52 294 48 322 C45 348 43 374 42 400 L258 400 C257 374 255 348 252 322 C248 294 240 270 226 256 C212 242 188 234 168 230 C160 246 140 246 132 230Z";
  const BLOUSE = "#ece7f1", BLOUSE_S = "#c9c0d6";

  function hoodBack(c) {
    return `<path d="M100 252 C96 224 122 210 150 212 C178 210 204 224 200 252 C188 240 170 234 150 234 C130 234 112 240 100 252Z" fill="${c.deep}"/>`;
  }
  function hoodRim(c, open) {
    const left = open
      ? `<path d="M96 252 C100 236 118 228 134 230 C136 244 140 254 144 262 C128 266 110 264 96 252Z" fill="${c.base}"/>
         <path d="M134 230 C136 244 140 254 144 262" fill="none" stroke="${c.line}" stroke-width="1.2" opacity=".6"/>`
      : `<path d="M96 252 C100 236 118 228 134 230 C138 244 144 254 152 260 C134 268 112 266 96 252Z" fill="${c.base}"/>
         <path d="M134 230 C138 244 144 254 152 260" fill="none" stroke="${c.line}" stroke-width="1.2" opacity=".6"/>`;
    const shade = `<path d="M98 254 C112 264 132 268 150 262 C136 272 112 272 98 254Z" fill="${c.deep}" opacity=".7"/>
      <path d="M102 246 C110 238 122 234 130 234" fill="none" stroke="${c.hl}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
    return both(left + shade);
  }
  function torsoShade(c, id) {
    return `<g clip-path="url(#${id}-torso)">
      <path d="M42 400 C44 350 50 300 62 270 C74 290 80 330 82 400Z" fill="${c.shade}" opacity=".8"/>
      <path d="M258 400 C256 350 250 300 238 270 C226 290 220 330 218 400Z" fill="${c.shade}" opacity=".8"/>
      <path d="M82 400 C82 356 80 318 74 288 M218 400 C218 356 220 318 226 288" fill="none" stroke="${c.line}" stroke-width="1.3" opacity=".5"/>
      <path d="M102 300 C110 322 112 350 110 384 M198 300 C190 322 188 350 190 384" fill="none" stroke="${c.shade}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <path d="M118 272 C138 284 162 284 182 272 C172 290 128 290 118 272Z" fill="${c.shade}" opacity=".5"/>
      <rect x="0" y="300" width="300" height="100" fill="url(#${id}-fade)"/>
      <path d="M78 262 C92 250 110 242 126 239" fill="none" stroke="${c.hl}" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>
      <path d="M222 262 C208 250 190 242 174 239" fill="none" stroke="${c.hl}" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>
    </g>`;
  }
  function moonMark(x, y, s, col) {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M2 -8 A8 8 0 1 0 8 4 A6.5 6.5 0 1 1 2 -8Z" fill="${col}"/>`;
  }
  function strings() {
    return both(`<path d="M138 258 C137 272 135 288 134 300" fill="none" stroke="#efe9f4" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="131.5" y="298" width="5" height="10" rx="2" fill="#c9b27a"/>`);
  }
  function blouseCollar() {
    return `<path d="M132 232 C140 246 160 246 168 232 L174 250 L150 268 L126 250Z" fill="${BLOUSE}"/>
      <path d="M150 248 L126 238 L120 262 L146 270Z" fill="${BLOUSE}" stroke="${BLOUSE_S}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M150 248 L174 238 L180 262 L154 270Z" fill="${BLOUSE}" stroke="${BLOUSE_S}" stroke-width="1.2" stroke-linejoin="round"/>`;
  }
  function ribbonTie(col) {
    const s = mix(col, "#000000", 0.35);
    return `<path d="M150 266 L136 256 C130 262 130 274 136 280 Z" fill="${col}"/><path d="M150 266 L164 256 C170 262 170 274 164 280 Z" fill="${col}"/>
      <path d="M148 268 L140 300 L146 296 L150 302 Z M152 268 L160 300 L154 296 L150 302 Z" fill="${s}"/>
      <rect x="145" y="261" width="10" height="11" rx="3" fill="${s}"/>`;
  }

  function drawTop(top, c, id) {
    const torso = `<path d="${TORSO}" fill="${c.base}"/>`;
    const clip = `<clipPath id="${id}-torso"><path d="${TORSO}"/></clipPath>`;
    switch (top) {
      case "zip": {
        const tee = `<path d="M132 230 C140 246 160 246 168 230 L180 400 L120 400Z" fill="#e7e2ec"/>
          <path d="M150 300 m-10 0 a10 10 0 1 0 14 -9 a8 8 0 1 1 -14 9Z" fill="#9c8fb4" opacity=".8"/>`;
        const edges = `<path d="M132 230 C128 290 124 350 120 400" fill="none" stroke="${c.line}" stroke-width="1.6"/>
          <path d="M168 230 C172 290 176 350 180 400" fill="none" stroke="${c.line}" stroke-width="1.6"/>
          <path d="M131 238 C127 296 123 352 119 400 M169 238 C173 296 177 352 181 400" fill="none" stroke="#b9b2c6" stroke-width="2" stroke-dasharray="1.6 1.8"/>`;
        return { defs: clip, under: hoodBack(c), body: torso + torsoShade(c, id) + tee + edges + hoodRim(c, true) + `<rect x="114" y="368" width="4" height="12" rx="1.5" fill="#c9c3d2"/>` };
      }
      case "cardigan": {
        const half = "M132 230 C112 234 88 242 74 256 C60 270 52 294 48 322 C45 348 43 374 42 400 L150 400 L150 340 C142 306 136 266 132 230Z";
        const card = `<path d="M128 230 C140 248 160 248 172 230 L170 400 L130 400Z" fill="${BLOUSE}"/>
          ${blouseCollar()}${ribbonTie("#6b3550")}
          <path d="${half}" fill="${c.base}"/><path d="${half}" fill="${c.base}" ${MIRROR}/>
          ${torsoShade(c, id)}
          <path d="M132 230 C136 266 142 306 150 340 L150 400" fill="none" stroke="${c.line}" stroke-width="1.4"/>
          <path d="M168 230 C164 266 158 306 150 340" fill="none" stroke="${c.line}" stroke-width="1.4"/>
          <path d="M136 236 C140 268 145 300 151 326 M164 236 C160 268 155 300 149 326" fill="none" stroke="${c.hl}" stroke-width="3" opacity=".35"/>
          <circle cx="154" cy="352" r="3.4" fill="${c.hl}" stroke="${c.line}" stroke-width="1"/><circle cx="154" cy="380" r="3.4" fill="${c.hl}" stroke="${c.line}" stroke-width="1"/>
          <path d="M104 300 l6 -5 6 5 -6 5Z" fill="${c.hl}" opacity=".4"/><path d="M190 316 l6 -5 6 5 -6 5Z" fill="${c.hl}" opacity=".4"/>`;
        return { defs: clip, under: "", body: card };
      }
      case "turtle": {
        const rib = Array.from({ length: 11 }, (_, i) => `<path d="M${62 + i * 17.6} 290 L${56 + i * 18.8} 400" stroke="${c.shade}" stroke-width="1.4" opacity=".55"/>`).join("");
        const collar = `<path d="M130 202 C140 208 160 208 170 202 L176 244 C164 254 136 254 124 244Z" fill="${c.base}"/>
          <path d="M128 216 C140 222 160 222 172 216 M126 230 C140 237 160 237 174 230" fill="none" stroke="${c.shade}" stroke-width="1.6"/>
          <path d="M124 244 C136 254 164 254 176 244 C170 256 130 256 124 244Z" fill="${c.deep}" opacity=".6"/>
          <path d="M136 208 L134 246 M150 210 L150 252 M164 208 L166 246" stroke="${c.shade}" stroke-width="1" opacity=".5"/>`;
        return { defs: clip, under: "", body: torso + `<g clip-path="url(#${id}-torso)">${rib}</g>` + torsoShade(c, id) + collar, neckCover: true };
      }
      case "cape": {
        const blouse = `<path d="${TORSO}" fill="${BLOUSE}"/>
          <g clip-path="url(#${id}-torso)"><path d="M42 400 C44 350 48 320 52 300 L82 320 C82 350 82 380 82 400Z M258 400 C256 350 252 320 248 300 L218 320 C218 350 218 380 218 400Z" fill="${BLOUSE_S}" opacity=".7"/></g>
          <path d="M150 320 L150 400" stroke="${BLOUSE_S}" stroke-width="1.4"/>
          <g clip-path="url(#${id}-torso)"><rect x="0" y="300" width="300" height="100" fill="url(#${id}-fade)"/></g>`;
        const capeD = "M132 230 C106 236 76 248 62 272 C54 290 51 306 52 322 C90 334 122 338 150 338 C178 338 210 334 248 322 C249 306 246 290 238 272 C224 248 194 236 168 230 C160 246 140 246 132 230Z";
        const cape = `<path d="${capeD}" fill="${c.base}"/>
          <path d="M72 282 C82 300 90 318 94 334 M228 282 C218 300 210 318 206 334" fill="none" stroke="${c.shade}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
          <path d="M52 322 C90 334 122 338 150 338 C178 338 210 334 248 322" fill="none" stroke="#c9b27a" stroke-width="2.4"/>
          <path d="M57 314 C92 325 122 329 150 329 C178 329 208 325 243 314" fill="none" stroke="#c9b27a" stroke-width=".9" stroke-dasharray="2 4" opacity=".8"/>
          <path d="M86 306 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1Z M214 306 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1Z" fill="#d9c48d" opacity=".9"/>
          ${blouseCollar()}${ribbonTie("#6b3550")}
          <circle cx="150" cy="248" r="0" />
          <g><circle cx="128" cy="252" r="5" fill="#c9b27a"/><circle cx="172" cy="252" r="5" fill="#c9b27a"/>
          <path d="M131 254 C140 262 160 262 169 254" fill="none" stroke="#c9b27a" stroke-width="1.6"/>
          ${moonMark(150, 262, 0.75, "#e6d39a")}</g>`;
        return { defs: clip, under: "", body: blouse + cape, sleeve: BLOUSE };
      }
      default: { // hoodie
        return {
          defs: clip, under: hoodBack(c),
          body: torso + torsoShade(c, id) + hoodRim(c, false) + strings() + moonMark(150, 318, 0.8, "#d9c48d")
        };
      }
    }
  }

  /* ---------- 目 ---------- */
  // 左目をローカル座標（中心 0,0）で描き、右目は左右反転して置く
  const EYE_L = "translate(121 156)", EYE_R = "translate(179 156) scale(-1 1)";
  function eyes(mood, id, iris) {
    if (mood === "happy") {
      const e = `<path d="M-18 3 C-12 -8 8 -10 18 -1" fill="none" stroke="#24162c" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M-18 3 L-23 6" stroke="#24162c" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-13 -11 C-6 -16 6 -16 13 -12" fill="none" stroke="${SKIN.line}" stroke-width="1" opacity=".45"/>`;
      return `<g transform="${EYE_L}">${e}</g><g transform="${EYE_R}">${e}</g>`;
    }
    const T = mood === "wow" ? -13 : -6;        // 上まぶたの高さ（ねむい＝重い）
    const white = `M-19 3 C-16 ${T + 1} -6 ${T - 2} 5 ${T - 1} C11 ${T - .5} 16 ${T + 3} 19 -1 C17 9 9 13 0 13 C-10 13 -16 9 -19 3Z`;
    const ry = mood === "wow" ? 15 : 14.5;
    const one = (k) => `
      <clipPath id="${id}-eye${k}"><path d="${white}"/></clipPath>
      <path d="${white}" fill="#fbf7fd"/>
      <g clip-path="url(#${id}-eye${k})">
        <ellipse cx="1" cy="2" rx="13" ry="${ry}" fill="url(#${id}-iris)"/>
        <ellipse cx="1" cy="2" rx="13" ry="${ry}" fill="none" stroke="${iris[0]}" stroke-width="1.5"/>
        <ellipse cx="1" cy="3" rx="5.2" ry="7" fill="#150c22"/>
        <path d="M-9 8 C-5 14 7 14 11 8" fill="none" stroke="${iris[2]}" stroke-width="2.2" opacity=".75"/>
        <path d="M-22 ${T - 6} L22 ${T - 6} L22 ${T + 6} C10 ${T + 2} -8 ${T + 3} -22 ${T + 8}Z" fill="#4a3658" opacity=".33"/>
      </g>
      <path d="M-21 4 C-17 ${T} -6 ${T - 3} 5 ${T - 2} C11 ${T - 1.5} 16 ${T + 2} 19.5 -1" fill="none" stroke="#24162c" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M-19 1 C-22 3 -25 6 -27 6 C-24 4 -22 1 -20 -2Z" fill="#24162c"/>
      <path d="M-17 ${T + 4} L-21 ${T + 1} M-13 ${T + 1} L-16 ${T - 3}" stroke="#24162c" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-11 13.5 C-5 15.5 5 15.5 10 13" fill="none" stroke="${SKIN.line}" stroke-width="1.1" stroke-linecap="round" opacity=".6"/>
      <path d="M-14 ${T - 6} C-6 ${T - 11} 6 ${T - 11} 14 ${T - 6}" fill="none" stroke="${SKIN.line}" stroke-width="1" opacity=".45"/>`;
    // ハイライトは左右とも同じ向き（左上）
    const hl = (cx) => `<ellipse cx="${cx - 4}" cy="${150 + (mood === "wow" ? -3 : 0)}" rx="3.6" ry="3" fill="#fff"/>
      <circle cx="${cx + 6}" cy="163" r="1.6" fill="#fff" opacity=".85"/>`;
    const open = `<g transform="${EYE_L}">${one("a")}</g><g transform="${EYE_R}">${one("b")}</g>` + hl(122) + hl(180);
    const shut = `<path d="M-19 4 C-10 11 8 11 19 2" fill="none" stroke="#24162c" stroke-width="3" stroke-linecap="round"/>
      <path d="M-19 4 L-24 4" stroke="#24162c" stroke-width="2.2" stroke-linecap="round"/>`;
    const closed = `<g transform="${EYE_L}">${shut}</g><g transform="${EYE_R}">${shut}</g>`;
    return `<g class="b-open">${open}</g><g class="b-closed">${closed}</g>`;
  }

  function brows(mood) {
    const y = mood === "wow" ? -6 : 0;
    const d = mood === "happy"
      ? "M106 128 C114 122 126 121 136 124"
      : `M106 ${131 + y} C114 ${127 + y} 126 ${125 + y} 136 ${124 + y}`; // 内側が少し上がる＝けだるい
    return both(`<path d="${d}" fill="none" stroke="#3a2840" stroke-width="1.8" stroke-linecap="round" opacity=".4"/>`);
  }

  function mouth(mood) {
    if (mood === "happy") return `<path d="M141 189 C146 196 154 196 159 189 C154 192 146 192 141 189Z" fill="${SKIN.lip}" stroke="${SKIN.line}" stroke-width="1.2" stroke-linejoin="round"/>`;
    if (mood === "wow") return `<ellipse cx="150" cy="191" rx="4.2" ry="5" fill="#a85a6a" stroke="${SKIN.line}" stroke-width="1.1"/>`;
    return `<path d="M144 190 C147 191.5 153 191.5 156 189.5" fill="none" stroke="${SKIN.line}" stroke-width="1.5" stroke-linecap="round"/>`;
  }

  /* ---------- 小物 ---------- */
  const STAR = (x, y, s, col) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8Z" fill="${col}"/>`;

  const ACC = {
    pin: { name: "三日月のヘアピン", layer: "hair",
      draw: () => `<g transform="translate(204 98) rotate(-20)"><path d="M-4 -12 A12 12 0 1 0 10 6 A9.5 9.5 0 1 1 -4 -12Z" fill="#e8d49c" stroke="#a88a4a" stroke-width="1"/>
        <path d="M-6 -6 A8 8 0 0 0 -4 6" fill="none" stroke="#fff6dc" stroke-width="1.4" opacity=".8"/></g>` },
    star: { name: "星のピン", layer: "hair",
      draw: () => STAR(96, 104, 1.1, "#cfe0ff") + STAR(108, 94, 0.7, "#e8d49c") },
    ribbon: { name: "夜色リボン", layer: "hair",
      draw: () => `<g transform="translate(84 92) rotate(-18)">
        <path d="M0 0 C-14 -16 -30 -8 -26 6 C-22 16 -8 10 0 0Z" fill="#5c2f4c"/><path d="M0 0 C14 -18 30 -12 28 2 C26 14 10 10 0 0Z" fill="#5c2f4c"/>
        <path d="M-2 2 L-12 26 L-6 23 L-3 30 Z M2 2 L8 28 L12 22 L18 26Z" fill="#46223a"/>
        <path d="M-22 2 C-18 -6 -10 -6 -4 -1 M22 0 C18 -8 10 -8 4 -2" fill="none" stroke="#86507a" stroke-width="1.4"/>
        <ellipse cx="0" cy="0" rx="5" ry="6" fill="#46223a"/></g>` },
    glasses: { name: "まるメガネ", layer: "face",
      draw: () => `<g fill="none" stroke="#c4a865" stroke-width="2">
        <circle cx="121" cy="155" r="19" fill="rgba(220,220,255,.07)"/><circle cx="179" cy="155" r="19" fill="rgba(220,220,255,.07)"/>
        <path d="M140 152 C145 147 155 147 160 152"/><path d="M102 150 L92 146 M198 150 L208 146"/></g>
        <path d="M110 166 L124 144 M114 168 L126 150 M168 166 L182 144" stroke="#fff" stroke-width="1.6" opacity=".25"/>` },
    headphones: { name: "ヘッドホン", layer: "top",
      draw: () => `<path d="M74 140 C66 56 234 56 226 140" fill="none" stroke="#2a2433" stroke-width="10" stroke-linecap="round"/>
        <path d="M80 112 C82 70 218 70 220 112" fill="none" stroke="#4b4258" stroke-width="2.2" stroke-linecap="round"/>
        ${both(`<rect x="58" y="122" width="28" height="50" rx="12" fill="#2a2433"/><rect x="63" y="128" width="18" height="38" rx="8" fill="#8f7bbd"/>
        <rect x="66" y="132" width="12" height="30" rx="6" fill="#3a3148"/>`)}
        ${moonMark(222, 148, 0.6, "#e8d49c")}` },
    beret: { name: "ベレー帽", layer: "top",
      draw: () => `<path d="M86 76 C78 44 126 18 178 20 C224 24 242 50 230 74 C212 64 176 58 136 60 C114 62 98 66 86 76Z" fill="#3a2e4e"/>
        <path d="M90 74 C118 62 182 58 228 72" fill="none" stroke="#2a2038" stroke-width="5" stroke-linecap="round"/>
        <path d="M112 36 C142 24 190 24 214 40" fill="none" stroke="#54476a" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <path d="M166 21 C166 14 172 12 174 18" fill="none" stroke="#3a2e4e" stroke-width="4" stroke-linecap="round"/>
        ${moonMark(208, 52, 0.65, "#e8d49c")}` },
    catears: { name: "ねこ耳カチューシャ", layer: "top",
      draw: () => `<path d="M84 96 C88 70 104 54 150 50 C196 54 212 70 216 96" fill="none" stroke="#1f1a28" stroke-width="4.5"/>
        ${both(`<path d="M92 74 L84 26 L130 54Z" fill="#221c2c" stroke="#120e18" stroke-width="1.5" stroke-linejoin="round"/><path d="M96 64 L92 38 L118 54Z" fill="#7d5f8a" opacity=".75"/>`)}` },
    scarf: { name: "星空マフラー", layer: "neck",
      draw: () => `<path d="M108 238 C122 256 178 256 192 238 C202 248 204 262 196 272 C178 286 122 286 104 272 C96 262 98 248 108 238Z" fill="#33405f"/>
        <path d="M108 250 C126 264 174 264 192 250" fill="none" stroke="#25304a" stroke-width="2"/>
        <path d="M160 270 L178 340 L170 338 L166 344 L160 340 L154 344 L148 276Z" fill="#2c3854"/>
        <path d="M152 300 L174 296 M156 318 L178 314" stroke="#e0d1a4" stroke-width="2" opacity=".7"/>
        <path d="M156 342 L154 350 M162 342 L162 351 M168 342 L170 350 M174 340 L177 348" stroke="#2c3854" stroke-width="2" stroke-linecap="round"/>
        ${STAR(124, 262, .5, "#e8d49c")}${STAR(150, 268, .4, "#e8d49c")}${STAR(178, 260, .5, "#e8d49c")}` },
    book: { name: "月の本", layer: "hand" }
  };

  function book(sleeve) {
    const s = cloth(sleeve);
    // 萌え袖の手で本をかかえる
    const arm = `<path d="M48 318 C68 322 92 332 108 342 C118 348 120 364 112 372 C96 378 70 374 46 366Z" fill="${s.base}"/>
      <path d="M50 318 C70 324 90 334 102 344" fill="none" stroke="${s.hl}" stroke-width="2" opacity=".5"/>
      <path d="M100 346 C108 350 114 358 112 368" fill="none" stroke="${s.line}" stroke-width="1.3" opacity=".6"/>
      <path d="M74 358 C82 362 92 364 100 364" fill="none" stroke="${s.shade}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M110 346 C116 345 122 348 122 353 C122 357 117 358 113 356Z" fill="${SKIN.base}" stroke="${SKIN.line}" stroke-width=".9" stroke-opacity=".6"/>
      <path d="M111 356 C117 356 122 359 121 363 C120 366 115 366 112 364Z" fill="${SKIN.base}" stroke="${SKIN.line}" stroke-width=".9" stroke-opacity=".6"/>`;
    return `<g transform="rotate(-5 150 340)">
        <rect x="102" y="294" width="98" height="88" rx="4" fill="#1e2340"/>
        <path d="M102 298 C102 296 104 294 108 294 L112 294 L112 382 L108 382 C104 382 102 380 102 378Z" fill="#14172c"/>
        <rect x="118" y="300" width="76" height="76" rx="2" fill="none" stroke="#c9b27a" stroke-width="1.6"/>
        <rect x="122" y="304" width="68" height="68" rx="1" fill="none" stroke="#c9b27a" stroke-width=".7" opacity=".7"/>
        ${moonMark(158, 338, 1.5, "#e8d49c")}
        ${STAR(178, 316, .45, "#e8d49c")}${STAR(136, 360, .35, "#e8d49c")}
        <path d="M200 298 L204 300 L204 380 L200 382Z" fill="#e8e0cc"/>
      </g>
      ${arm}<g ${MIRROR}>${arm}</g>`;
  }

  /* ---------- 組み立て ---------- */
  let seq = 0;
  const VIEW = { full: "0 0 300 400", bust: "40 24 220 240", face: "70 50 160 160", torso: "40 150 220 220" };

  function svg(look, mood, opts) {
    look = Object.assign({ hair: "long", hairColor: "night", top: "hoodie", color: "violet", acc: [] }, look || {});
    opts = Object.assign({ crop: "full", anim: true }, opts || {});
    mood = mood || "sleepy";
    const id = "bl" + (++seq);
    const H = HAIR[look.hair] || HAIR.long;
    const hc = HAIR_COLORS[look.hairColor] || HAIR_COLORS.night;
    const cc = cloth((CLOTH_COLORS[look.color] || CLOTH_COLORS.violet).c);
    const T = drawTop(look.top in TOPS ? look.top : "hoodie", cc, id);
    const acc = (look.acc || []).filter(a => ACC[a]);
    const layer = n => acc.filter(a => ACC[a].layer === n && ACC[a].draw).map(a => ACC[a].draw()).join("");
    const IRIS = ["#2e2148", "#6e57ab", "#c4b0ee"];

    const defs = `<defs>
      <linearGradient id="${id}-hair" x1="0" y1="40" x2="0" y2="390" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${hc.base}"/><stop offset=".55" stop-color="${hc.base}"/><stop offset="1" stop-color="${hc.tip}"/></linearGradient>
      <linearGradient id="${id}-iris" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${IRIS[0]}"/><stop offset=".45" stop-color="${IRIS[1]}"/><stop offset="1" stop-color="${IRIS[2]}"/></linearGradient>
      <radialGradient id="${id}-blush"><stop offset="0" stop-color="#f19aae" stop-opacity=".55"/><stop offset="1" stop-color="#f19aae" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}-glow" cx=".5" cy=".42" r=".55"><stop offset="0" stop-color="#b9a3e6" stop-opacity=".22"/><stop offset="1" stop-color="#b9a3e6" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}-strand" x1="0" y1="84" x2="0" y2="124" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${hc.line}" stop-opacity="0"/><stop offset="1" stop-color="${hc.line}" stop-opacity=".8"/></linearGradient>
      <linearGradient id="${id}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0712" stop-opacity="0"/><stop offset="1" stop-color="#0a0712" stop-opacity=".35"/></linearGradient>
      <clipPath id="${id}-face"><path d="${FACE}"/></clipPath>
      <linearGradient id="${id}-mfade" x1="0" y1="0" x2="0" y2="1"><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <mask id="${id}-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="400"><rect x="0" y="${opts.crop === "bust" ? 24 : 0}" width="300" height="${opts.crop === "bust" ? 240 : 400}" fill="url(#${id}-mfade)"/></mask>
      ${T.defs}
    </defs>`;

    // 天使の輪（髪のつや）
    const shine = [[96, 98, 112, 86], [116, 84, 136, 78], [140, 77, 160, 77], [164, 78, 184, 84], [188, 86, 204, 98]].map(([x1, y1, x2, y2]) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 3;
      return `<path d="M${x1} ${y1} Q${mx} ${my - 3} ${x2} ${y2} Q${mx} ${my + 2} ${x1} ${y1}Z"/>`;
    }).join("");
    const hairFill = `url(#${id}-hair)`;
    const sideLocks = both(H.side.map(d => `<path d="${d}" fill="${hairFill}" stroke="${hc.line}" stroke-width="1" stroke-opacity=".5"/>`).join("") + `
      <path d="${H.lines}" fill="none" stroke="${hc.shade}" stroke-width="1.4" opacity=".8"/>`)
      + (H.tie ? both(`<path d="M80 192 C88 198 100 198 108 194 L108 202 C98 206 88 206 80 200Z" fill="#c9b27a"/>`) : "");

    const blink = opts.anim ? ` b-blink` : "";
    const body = `
      <g class="b-breath">
        <path d="${H.back}" fill="${hc.shade}"/>
        <path d="${H.back}" fill="${hc.tip}" opacity=".12"/>
        ${T.under}
        <!-- 首 -->
        <path d="M134 190 L133 240 C140 250 160 250 167 240 L166 190Z" fill="${SKIN.base}"/>
        <path d="M133 196 C140 214 160 214 167 196 L167 226 C156 234 144 234 133 226Z" fill="${SKIN.shade}"/>
        ${T.body}
        ${sideLocks}
        ${layer("neck")}
        ${acc.includes("book") ? book(T.sleeve || cc.base) : ""}
        <g class="b-head">
          <!-- 顔 -->
          <path d="${FACE}" fill="${SKIN.base}"/>
          <g clip-path="url(#${id}-face)">
            <path d="${BANGS}" transform="translate(0 7)" fill="${SKIN.shade}"/>
            <path d="M92 112 C92 150 100 172 112 186 C100 168 96 146 98 112Z" fill="${SKIN.shade}" opacity=".6"/>
          </g>
          <path d="M92 120 C92 146 98 168 111 185 C123 199 137 208 150 210 C163 208 177 199 189 185 C202 168 208 146 208 120" fill="none" stroke="${SKIN.line}" stroke-width="1.3" stroke-opacity=".7"/>
          <!-- ほっぺ -->
          <ellipse cx="114" cy="178" rx="15" ry="8" fill="url(#${id}-blush)"/><ellipse cx="186" cy="178" rx="15" ry="8" fill="url(#${id}-blush)"/>
          ${mood === "happy" ? both(`<path d="M108 176 L105 182 M113 176 L110 182 M118 176 L115 182" stroke="#e0889c" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>`) : ""}
          <g class="${blink}">${eyes(mood, id, IRIS)}</g>
          <path d="M150 172 L148.5 176" stroke="${SKIN.deep}" stroke-width="1.4" stroke-linecap="round"/>
          ${mouth(mood)}
          ${layer("face")}
          <!-- 前髪 -->
          <path d="${CAP}" fill="${hairFill}"/>
          ${CLUMPS.map(c => `<path d="${clump(c)}" fill="${hairFill}"/>`).join("")}
          <g fill="none" stroke="url(#${id}-strand)" stroke-width="1.1">${CLUMPS.map(c => `<path d="${clump(c).replace(/Z$/, "")}"/>`).join("")}</g>
          <path d="M146 42 C138 56 128 64 116 72 M154 42 C164 56 176 64 190 72" fill="none" stroke="${hc.shade}" stroke-width="1.5" opacity=".8"/>
          <g fill="${hc.hl}" opacity=".38">${shine}</g>
          ${brows(mood)}
          <!-- アホ毛 -->
          <path class="b-ahoge" d="M150 46 C152 30 166 18 180 22 C168 24 158 34 155 47Z" fill="${hairFill}" stroke="${hc.line}" stroke-width=".8" stroke-opacity=".5"/>
          ${layer("hair")}
          ${layer("top")}
        </g>
      </g>`;

    const inner = opts.crop === "bust" ? `<g mask="url(#${id}-mask)">${body}</g>` : body;
    return `<svg class="bulan-art" viewBox="${VIEW[opts.crop] || VIEW.full}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="司書の Bulan">${defs}${inner}</svg>`;
  }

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

  window.BulanArt = { svg, stage, HAIR, HAIR_COLORS, TOPS, CLOTH_COLORS, ACC };
})();

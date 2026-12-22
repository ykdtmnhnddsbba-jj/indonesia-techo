/* =========================================================
   絵を動かすしくみ（Live2D のように、1枚の絵に網目をかぶせて部分ごとに曲げる）
   - 絵は今までのもの（img/bulan・img/pets）をそのまま使う。追加の画像はない
   - どこが髪で、どこがしっぽか … js/live-setup.js。設定のない服・ペットは、今までどおり止まった絵
   - drawBulan() / drawPet() が <img> を出したあとに呼ばれ、用意ができたら <canvas> を上に重ねる
     （絵の表示は待たせない。WebGL2 が使えない・読めないときは <img> のまま）
   - 画面の Bulan は1人、ペットは1匹だけ動く。canvas は使いまわす
   - 見えていない間は止まる。ふだんは1秒30コマ、さわっている間だけ60コマ。設定の「動き」で止められる
   ========================================================= */
"use strict";
(() => {
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const toward = (v, to, step) => v < to ? Math.min(to, v + step) : Math.max(to, v - step);

const VS = `#version 300 es
in vec2 pos, rest; uniform vec4 view; out vec2 p;
void main(){ p = rest; gl_Position = vec4((pos - view.xy) * view.zw * vec2(1., -1.), 0., 1.); }`;

const FS = `#version 300 es
precision highp float;
in vec2 p; out vec4 o;
uniform sampler2D T, H, W, L;                  // ふつうの絵、笑顔の顔、驚きの顔、まぶたの線
uniform vec2 size, fo, gaze, rx[4];            // fo: 顔の位置のずれ、rx: 目の左はしと右はし
uniform vec4 fbox, eyeA, eyeB, mouth, he[7], we[7];
uniform vec3 skin; uniform vec2 eyeMix, restMix; // x: 笑顔, y: 驚き
uniform float shut, talk, lidF; uniform bool lids;
vec3 tex(int k, vec2 q){ return k == 0 ? texture(T, (q + fo) / size).rgb : texture(W, (q - fbox.xy) / fbox.zw).rgb; }
float ell(vec2 q, vec4 e){ return 1. - smoothstep(.78, 1.18, length((q - e.xy) / e.zw)); }
// まぶた：まつげの線を下へすべらせ、あいた所を肌の色でうめる。目玉は動かさない。下まぶたも少し上がる
vec3 eye(int k, int i, vec2 q){
  if (!lids) { vec4 e = i == 0 ? eyeA : eyeB; float r = length((q - e.xy) / e.zw); return tex(k, q - gaze * smoothstep(1., .35, r)); }
  float u = (q.x - rx[i].x) / (rx[i].y - rx[i].x);
  if (u <= 0. || u >= 1.) return tex(k, q);
  vec4 v = texture(L, vec2((u * 63. + .5) / 64., (float(i) + .5) / 4.));   // まつげの上・下、下まぶた、とじた位置
  float d = max(0., v.w - v.y) * shut, low = mix(v.z, min(v.z, v.w), shut);
  float fall = (1. - pow(abs(u * 2. - 1.), 3.)) * smoothstep(0., 3., v.z - q.y);
  vec2 g = q - gaze * fall; g.y = max(g.y, min(q.y, v.y));
  float on = smoothstep(0., .25, shut) * smoothstep(0., .08, u) * smoothstep(1., .92, u);
  vec3 dn = mix(tex(k, vec2(q.x, max(q.y, v.z + 2.5))), skin, smoothstep(v.z + 2.5, v.z + 2.5 - lidF, q.y));
  vec3 c = mix(tex(k, g), dn, on * smoothstep(low - .8, low + .8, q.y));
  c = mix(tex(k, vec2(q.x, q.y - d)), c, smoothstep(-.8, .8, q.y - v.y - d));
  vec3 up = mix(tex(k, vec2(q.x, min(q.y, max(v.x - 2.5, q.y - d)))), skin, smoothstep(v.x - 2.5, v.x - 2.5 + lidF, q.y));
  return mix(up, c, smoothstep(-1.6, .2, q.y - v.x - d));
}
vec3 eyes(int k, vec2 q){ return eye(k, (q.x < (eyeA.x + eyeB.x) * .5 ? 0 : 1) + k * 2, q); }
void main(){
  vec4 c = texture(T, p / size);
  vec2 f = p - fo, fu = (f - fbox.xy) / fbox.zw;
  if (all(greaterThan(fu, vec2(0.))) && all(lessThan(fu, vec2(1.)))) {
    float me = max(ell(f, eyeA), ell(f, eyeB)), mh = 0., mw = 0.;
    if (me > 0.) c.rgb = eyes(0, f);
    for (int i = 0; i < 7; i++) { mh = max(mh, ell(f, he[i])); mw = max(mw, ell(f, we[i])); }
    vec2 w = mix(restMix, eyeMix, me);
    if (!lids) w.x = max(w.x, me * shut);
    if (w.x * mh > .002) { vec4 h = texture(H, fu); if (lids) h.a = c.a; c = mix(c, h, mh * w.x); }   // ペットは口をあけると、りんかくも変わる
    if (w.y * mw > .002) c.rgb = mix(c.rgb, me > 0. ? eyes(1, f) : tex(1, f), mw * w.y);
    if (talk > .01) {
      vec2 r = clamp((f - mouth.xy) / vec2(mix(.8, 1., talk), mix(.3, 1., talk)), -mouth.zw, mouth.zw);
      c.rgb = mix(c.rgb, tex(1, mouth.xy + r), ell(f, mouth) * smoothstep(.0, .22, talk));
    }
  }
  o = c;
}`;

class Chain {   // 髪・しっぽ・紐：根もとから順に、少しおくれてついてくる骨
  constructor(c, i){ this.c = c; this.i = i; this.n = c.pts.length - 1; this.a = new Float32Array(this.n); this.v = new Float32Array(this.n); this.m = new Float32Array(this.n * 6); this.jx = new Float32Array(this.n + 1); }
  // 点 (x,y) がどの骨にどれだけついていくか
  bind(x, y){
    const P = this.c.pts; let best = [1e9, 0, 0];
    for (let i = 0; i < this.n; i++) {
      const [ax, ay] = P[i], bx = P[i + 1][0] - ax, by = P[i + 1][1] - ay, l2 = bx * bx + by * by;
      const raw = ((x - ax) * bx + (y - ay) * by) / l2, f = clamp(raw, i ? 0 : -1, i === this.n - 1 ? 2 : 1);
      const d = Math.hypot(x - ax - bx * clamp(f, 0, 1), y - ay - by * clamp(f, 0, 1));
      if (d < best[0]) best = [d, i, f];
    }
    return best;
  }
  step(dt, drive){
    const { k = 45, damp = 6 } = this.c;
    for (let i = 0; i < this.n; i++) {
      const to = i ? drive * .35 + this.a[i - 1] * .75 : drive;
      this.v[i] += ((to - this.a[i]) * k / (1 + i * .35) - this.v[i] * damp) * dt;
      this.a[i] += this.v[i] * dt;
    }
    this.pose();
  }
  pose(){
    const P = this.c.pts; let th = 0, x = P[0][0], y = P[0][1];
    for (let i = 0; i < this.n; i++) {
      th += this.a[i] / this.n;
      const c = Math.cos(th), s = Math.sin(th), ax = P[i][0], ay = P[i][1], o = i * 6, m = this.m;
      m[o] = c; m[o + 1] = -s; m[o + 2] = x - c * ax + s * ay; m[o + 3] = s; m[o + 4] = c; m[o + 5] = y - s * ax - c * ay;
      const bx = P[i + 1][0] - ax, by = P[i + 1][1] - ay; x += c * bx - s * by; y += s * bx + c * by; this.jx[i + 1] = x - P[i + 1][0];
    }
  }
}

const image = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const loadImg = async url => { const im = new Image(); im.src = url; await im.decode(); return im; };

class LivePic {
  constructor(){
    this.cv = document.createElement("canvas"); this.cv.setAttribute("aria-hidden", "true");
    this.key = null; this.ready = false; this.visible = true; this.mood = "normal"; this.look = [0, 0]; this.talking = 0; this.fun = 0; this.t = Math.random() * 20;
    this.h = { r: 0, vr: 0, x: 0, vx: 0, y: 0, vy: 0, hop: 0, vhop: 0 };
    this.shut = 0; this.eyeMix = [0, 0]; this.restMix = [0, 0]; this.mouth = 0; this.gz = [0, 0];
    this.blinkAt = 1.5; this.blinkT = -1; this.swap = null; this.ear = [0, 0]; this.earAt = 3; this.earT = [-9, -9];
    this.view = [512, 512, 1024]; this.busyUntil = 0; this.acts = []; this.act = null; this.actAt = 0; this.g = REST;
    this.frame = this.frame.bind(this);
    const gl = this.gl = this.cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) throw new Error("webgl2");
    this.setupGL();
    this.cv.addEventListener("webglcontextlost", e => { e.preventDefault(); this.ready = false; this.key = null; this.onlost && this.onlost(); });
    this.cv.addEventListener("webglcontextrestored", () => { this.setupGL(); this.onback && this.onback(); });
    new ResizeObserver(() => { if (this.ready && this.cv.isConnected) { this.resize(); this.kick(); } }).observe(this.cv);
    new IntersectionObserver(e => { this.visible = e[e.length - 1].isIntersecting; this.kick(); }).observe(this.cv);
    document.addEventListener("visibilitychange", () => this.kick());
  }
  setupGL(){
    const gl = this.gl, pr = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s);
    }
    ["pos", "rest"].forEach((n, i) => gl.bindAttribLocation(pr, i, n));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr) || "webgl2");
    gl.useProgram(pr);
    const u = this.U = {}; for (let i = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(pr, i).name; u[n.replace("[0]", "")] = gl.getUniformLocation(pr, n); }
    this.tx = [0, 1, 2, 3].map(k => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE);
      for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.LINEAR); return t; });
    gl.uniform1i(u.T, 0); gl.uniform1i(u.H, 1); gl.uniform1i(u.W, 2); gl.uniform1i(u.L, 3);
    this.ib = gl.createBuffer(); this.rb = gl.createBuffer(); this.pb = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib);
    [this.pb, this.rb].forEach((b, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 2, gl.FLOAT, false, 0, 0); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
  }
  put(k, src){ const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + k); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); }
  // 服・ペットをのせかえる。px: 画面での大きさに合わせた絵の横幅
  async prepare(key, S, url, px, stale){
    const im = await loadImg(url), w = Math.min(im.naturalWidth, px);
    const bmp = await createImageBitmap(im, { premultiplyAlpha: "premultiply", resizeWidth: w, resizeHeight: Math.round(w * im.naturalHeight / im.naturalWidth), resizeQuality: "high" });
    if (stale()) return false;
    const gl = this.gl, U = this.U, same = this.s === S;
    this.put(0, bmp); this.px = w; this.scale = w / S.size[0];
    if (!same) {
      this.s = S; this.faces = false; this.ready = false;
      const k = image(Math.ceil(S.size[0] / 8), Math.ceil(S.size[1] / 8)), x = k.getContext("2d", { willReadFrequently: true });
      x.drawImage(bmp, 0, 0, k.width, k.height); this.build(x.getImageData(0, 0, k.width, k.height));
      const pad = (l, n) => [...l, ...Array(n - l.length).fill([-9999, -9999, 1, 1])].flat();
      gl.uniform2fv(U.size, S.size); gl.uniform2fv(U.fo, S.face); gl.uniform4fv(U.fbox, S.fbox);
      gl.uniform4fv(U.eyeA, S.eyes[0]); gl.uniform4fv(U.eyeB, S.eyes[1]); gl.uniform4fv(U.mouth, S.mouth || [0, 0, 1, 1]);
      gl.uniform4fv(U.he, pad(S.happy, 7)); gl.uniform4fv(U.we, pad(S.wow || [], 7));
      gl.uniform1i(U.lids, S.lids ? 1 : 0);
      if (S.lids) {
        const D = new Float32Array(64 * 4 * 4);
        S.lids.forEach((l, r) => l.v.forEach((c, k) => { for (let i = 0; i < 64; i++) { const q = i / 63 * (c.length - 1), a = Math.min(c.length - 2, q | 0); D[(r * 64 + i) * 4 + k] = c[a] + (c[a + 1] - c[a]) * (q - a); } }));
        gl.activeTexture(gl.TEXTURE3); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 64, 4, 0, gl.RGBA, gl.FLOAT, D);
        gl.uniform2fv(U.rx, S.lids.flatMap(l => l.x)); gl.uniform3fv(U.skin, S.skin); gl.uniform1f(U.lidF, S.lidFade);
      }
      this.settle();
    }
    bmp.close(); this.key = key; this.ready = true;
    return true;
  }
  // 笑顔・驚きの絵から、顔のところだけを切りとって持つ
  async loadFaces(urls, stale){
    const S = this.s, ims = await Promise.all(urls.map(u => u && loadImg(u)));
    if (stale() || S !== this.s) return false;
    const [bx, by, bw, bh] = S.fbox, k = Math.min(1.4, Math.max(this.scale, .5));
    ims.forEach((im, i) => {
      if (!im) return;
      const c = image(Math.round(bw * k), Math.round(bh * k)), x = c.getContext("2d"), f = S.size[0] / im.naturalWidth;
      x.imageSmoothingQuality = "high";
      x.setTransform(k, 0, 0, k, -(bx + S.face[0]) * k, -(by + S.face[1]) * k);
      if (!i && S.fit) { const [a, c2, e, b, d, f2] = S.fit, D = a * d - b * c2; x.transform(d / D, -b / D, -c2 / D, a / D, (c2 * f2 - d * e) / D, (b * e - a * f2) / D); }
      x.drawImage(im, 0, 0, im.naturalWidth * f, im.naturalHeight * f);
      this.put(i + 1, c);
    });
    return this.faces = true;
  }
  // 絵に網目をかぶせ、点ごとの「どこにどれだけついていくか」を先に計算しておく
  build(A){
    const S = this.s, V = [], I = [], g = S.grid, [SW, SH] = S.size, nx = Math.ceil(SW / g), ny = Math.ceil(SH / g), id = new Int32Array((nx + 1) * (ny + 1)).fill(-1);
    const solid = (x, y) => { for (let j = Math.max(0, (y / 8 | 0) - 1); j <= Math.min(A.height - 1, ((y + g) / 8 | 0) + 1); j++) for (let i = Math.max(0, (x / 8 | 0) - 1); i <= Math.min(A.width - 1, ((x + g) / 8 | 0) + 1); i++) if (A.data[(j * A.width + i) * 4 + 3] > 1) return true; return false; };
    const at = (i, j) => { const k = j * (nx + 1) + i; if (id[k] < 0) { id[k] = V.length / 2; V.push(Math.min(SW, i * g), Math.min(SH, j * g)); } return id[k]; };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (solid(i * g, j * g)) { const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1); I.push(a, b, c, b, d, c); }
    const n = this.n = V.length / 2; this.rest = new Float32Array(V); this.pos = new Float32Array(V); this.count = I.length;
    // 骨（しっぽ・おさげ・リボンなど）と、左右の長い髪（体のふちの外がわ全部）
    this.chains = S.chains.map((c, i) => new Chain(c, i));
    this.sides = (S.sides || []).map((sd, i) => {
      const y0 = sd.edge[0][1], y1 = sd.end, k = 7, c = new Chain({ pts: Array.from({ length: k }, (_, j) => [0, y0 + (y1 - y0) * j / (k - 1)]), flex: S.hairFlex, speed: i ? .97 : 1.05, phase: i ? .9 : 0, lag: .55, lift: sd.dir * -.35 }, 0);
      const w = new Float32Array(n), kn = new Float32Array(n);
      for (let v = 0; v < n; v++) {
        const x = V[v * 2], y = V[v * 2 + 1], E = sd.edge; if (y < y0) continue;
        let q = 0; while (q < E.length - 2 && y > E[q + 1][1]) q++;
        const f = clamp((y - E[q][1]) / (E[q + 1][1] - E[q][1]), 0, 1), ex = E[q][0] + (E[q + 1][0] - E[q][0]) * f;
        w[v] = smooth(0, 60, (x - ex) * sd.dir) * (1 - smooth(y1 + 10, y1 + 50, y)); kn[v] = clamp((y - y0) / (y1 - y0), 0, .9999) * (k - 1);
      }
      return { c, w, kn };
    });
    // 髪に重なっている手や持ち物は、髪といっしょにゆらさない
    for (const [x0, y0, x1, y1] of S.keep || []) for (let v = 0; v < n; v++) {
      const x = V[v * 2], y = V[v * 2 + 1], d = Math.max(x0 - x, x - x1, y0 - y, y - y1), k = smooth(0, 30, d);
      for (const s of this.sides) s.w[v] *= k;
    }
    this.bones = [];
    for (let v = 0; v < n; v++) {
      const x = V[v * 2], y = V[v * 2 + 1], list = []; let sum = 0;
      for (const c of this.chains) {
        const [d, k, f] = c.bind(x, y); let w = 1 - smooth(c.c.r * .5, c.c.r, d);
        for (const [x0, y0, x1, y1] of c.c.keep || []) w *= smooth(0, 25, Math.max(x0 - x, x - x1, y0 - y, y - y1));
        if (!w) continue;
        sum += w; const put = (b, q) => { if (q > 0) list.push([c.i, b, w * q]); };
        if (f < .5) { put(k, k ? .5 + f : clamp(.5 + f, 0, 1)); if (k) put(k - 1, .5 - f); else put(-1, 1 - clamp(.5 + f, 0, 1)); }
        else if (k < c.n - 1) { put(k, 1.5 - f); put(k + 1, f - .5); } else put(k, 1);
      }
      if (sum > 1) for (const b of list) b[2] /= sum; else if (list.length) list.push([0, -1, 1 - sum]);
      this.bones.push(list.length ? list : null);
    }
    const arr = () => new Float32Array(n), W = this.w = { head: arr(), up: arr(), chest: arr(), sway: arr(), skirt: arr(), dep: arr(), ear: [arr(), arr()] };
    for (let i = 0; i < n; i++) {
      const x = V[i * 2], y = V[i * 2 + 1];
      W.head[i] = (1 - smooth(S.neck[0], S.neck[1], y)) * (1 - smooth(S.reach[0], S.reach[1], Math.abs(x - S.pivot[0])));
      W.up[i] = 1 - smooth(S.breath.top, S.breath.bottom, y);
      W.chest[i] = Math.exp(-(((y - S.breath.y) / S.breath.h) ** 2)) * clamp(x - S.breath.x, -170, 170);
      W.sway[i] = Math.pow(clamp((S.feet - y) / S.feet, 0, 1), S.swayPow || 1.5);
      if (S.skirt) W.skirt[i] = smooth(S.skirt[0], S.skirt[1], y) * (1 - smooth(S.skirt[1] + 15, S.skirt[1] + 85, y));
      for (const [cx, cy, rx, ry, a] of S.depth) W.dep[i] += a * Math.max(0, 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2);
      (S.ears || []).forEach((e, k) => {
        const dx = e[2] - e[0], dy = e[3] - e[1], l = Math.hypot(dx, dy), f = ((x - e[0]) * dx + (y - e[1]) * dy) / l / l, side = Math.abs((x - e[0]) * dy - (y - e[1]) * dx) / l;
        W.ear[k][i] = smooth(.15, .75, f) * (1 - smooth(1.15, 1.5, f)) * (1 - smooth(e[4], e[4] * 1.4, side));
      });
    }
    this.ears = (S.ears || []).length;
    const gl = this.gl;
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.rb); gl.bufferData(gl.ARRAY_BUFFER, this.rest, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferData(gl.ARRAY_BUFFER, this.pos, gl.DYNAMIC_DRAW);
  }
  resize(){
    const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(this.cv.clientWidth * d), h = Math.round(this.cv.clientHeight * d);
    if (w && h && (this.cv.width !== w || this.cv.height !== h)) { this.cv.width = w; this.cv.height = h; }
    this.fit && this.fit();
  }
  busy(sec){ this.busyUntil = Math.max(this.busyUntil, performance.now() + sec * 1000); }
  setMood(m, now){
    if (m === this.mood && !now) return;
    this.mood = m;
    if (now) { this.settle(); return; }
    this.swap = { t: 0 }; this.busy(1);
    if (m === "wow") this.h.vhop -= this.s.hop * 1.2; if (m === "happy") { this.h.vhop -= this.s.hop * .7; this.h.vr += this.s.nod * 5; }
    this.h.vhop = Math.max(this.h.vhop, -this.s.hop * 1.5); this.h.vr = Math.min(this.h.vr, this.s.nod * 6);   // つづけて呼ばれても、とびすぎない
    this.kick();
  }
  // しぐさをはじめる。wait 秒たってから
  play(name, wait){ if (ACTS[name]) { this.next = name; this.actAt = this.t + (wait || 0); this.kick(); } }
  gesture(){
    const t = this.t;
    if (!this.act && t > this.actAt && this.faces && (this.next || this.acts.length)) {
      this.act = { d: ACTS[this.next || this.acts[Math.random() * this.acts.length | 0]], at: t }; this.next = null;
    }
    if (!this.act) return this.g = REST;
    const { d, at } = this.act, e = t - at;
    if (e >= d.s) { this.act = null; if (!this.next) this.actAt = t + 14 + Math.random() * 16; return this.g = REST; }
    this.g = Object.assign({}, REST, d.f(e / d.s, e)); if (this.g.fun) this.fun = Math.max(this.fun, this.g.fun);
  }
  mix(){ return [this.mood === "happy" ? 1 : 0, this.mood === "wow" ? 1 : 0]; }
  settle(){ this.eyeMix = this.mix(); this.restMix = this.mix(); this.shut = 0; this.swap = null; this.blinkT = -1; }
  kick(){ if (this.ready && !this.raf && this.visible && !document.hidden && this.cv.isConnected) { this.last = 0; this.raf = requestAnimationFrame(this.frame); } }
  frame(now){
    this.raf = 0;
    if (!this.ready || !this.visible || document.hidden || !this.cv.isConnected) return;
    this.raf = requestAnimationFrame(this.frame);
    const gap = now - (this.last || now - 33);
    if (this.last && now > this.busyUntil && gap < 30) return;
    this.last = now;
    const dt = Math.min(gap, 60) / 1000, k = Math.ceil(dt / .017);
    for (let i = 0; i < k; i++) this.tick(dt / k);
    this.draw();
  }
  tick(dt){
    const S = this.s, h = this.h, t = this.t += dt, happy = this.mood === "happy", wow = this.mood === "wow";
    this.fun = toward(this.fun, 0, dt * .6); this.gesture();
    // 頭：ゆっくりした自然なゆれ＋見ている方へ
    const n1 = Math.sin(t * .53) * .6 + Math.sin(t * .31 + 2) * .4, n2 = Math.sin(t * .37 + 1) * .6 + Math.sin(t * .83) * .25;
    const spring = (k, to, K, C) => { h["v" + k] += ((to - h[k]) * K - h["v" + k] * C) * dt; h[k] += h["v" + k] * dt; };
    spring("r", S.nod * (n1 * .55 + this.look[0] * .8 + (happy ? .6 : 0) + (this.talking ? Math.sin(t * 5.1) * .22 : 0)), 26, 7);
    spring("x", n2 * .35 + this.look[0], 30, 9);
    spring("y", n1 * .25 + this.look[1] + (wow ? -.5 : 0) + (this.talking ? Math.sin(t * 6.3) * .3 : 0), 30, 9);
    spring("hop", 0, 160, 13);
    // 目線は頭より先に動く
    for (const i of [0, 1]) this.gz[i] += (this.look[i] - this.gz[i]) * Math.min(1, dt * 14);
    // まばたき・表情の切りかえ（目をとじた瞬間に入れかえる）
    const M = this.mix();
    if (this.swap) {
      const s = this.swap; s.t += dt; this.blinkT = -1;
      const from = !s.go && (!S.lids || this.eyeMix[0] > .99);
      if (!s.go) { this.shut = !S.lids ? 0 : from ? 1 : Math.min(1, this.shut + dt / .085); if (from || this.shut >= 1) s.go = s.t; }
      else {
        let done = true;
        for (const i of [0, 1]) { this.eyeMix[i] = toward(this.eyeMix[i], M[i], dt / .07); if (this.eyeMix[i] !== M[i]) done = false; }
        if (done) { this.shut = happy || !S.lids ? 0 : toward(this.shut, 0, dt / .16); if (!this.shut) { this.swap = null; this.blinkAt = t + 2 + Math.random() * 3; } }
      }
    } else if (this.blinkT >= 0) {
      this.blinkT += dt; const b = this.blinkT, q = S.blink || 1;
      this.shut = b < .08 * q ? b / (.08 * q) : b < .13 * q ? 1 : Math.max(0, 1 - (b - .13 * q) / (.17 * q));
      if (b > .3 * q) { this.blinkT = -1; this.shut = 0; this.blinkAt = t + (Math.random() < .18 ? .12 : 2.2 + Math.random() * 3.6); }
    } else if (t > this.blinkAt && !happy) this.blinkT = 0;
    if (this.blinkAt > t + 9) this.blinkAt = t + 2;
    for (const i of [0, 1]) this.restMix[i] += (M[i] - this.restMix[i]) * Math.min(1, dt * 9);
    // 口：声の大きさのかわりに、音節くらいの速さで開け閉め
    const open = this.talking ? clamp(.42 + .5 * Math.sin(t * 17) * Math.sin(t * 6.1 + 1) + .22 * Math.sin(t * 29), 0, 1) * this.talking : 0;
    this.mouth += (open - this.mouth) * Math.min(1, dt * 22);
    // 耳：ときどきピクッ
    if (this.ears) {
      if (t > this.earAt) { const k = Math.random() < .5 ? 0 : 1; this.earT[k] = t; if (Math.random() < .3) this.earT[1 - k] = t + .05; this.earAt = t + 2 + Math.random() * 5; }
      for (const k of [0, 1]) { const e = t - this.earT[k], sg = k ? 1 : -1; this.ear[k] = sg * ((e > 0 && e < .6 ? Math.sin(e * 26) * Math.exp(-e * 7) * .3 : 0) + this.restMix[0] * .1 + h.vx * .012 * sg); }
    }
    // 髪・しっぽ・リボン
    const move = c => {
      const C = c.c, fun = this.fun * (C.fun || 0), w = Math.sin(t * C.speed + this.wag * (C.fun ? 1 : 0) + C.phase) * .75 + Math.sin(t * C.speed * .43 + C.phase * 2) * .45;
      c.step(dt, clamp(C.flex * w * (1 + fun * .5) + (C.lean || 0) * this.restMix[0] - (h.vr * .8 + h.vx * .03) * (C.lag || 0) + clamp(h.vhop * .0012, -.12, .12) * (C.lift || 0), -C.flex * 2.2, C.flex * 2.2));
    };
    this.wag = (this.wag || 0) + dt * this.fun * 7;
    this.chains.forEach(move); for (const s of this.sides) move(s.c);
  }
  draw(){
    const gl = this.gl, S = this.s, R = this.rest, P = this.pos, W = this.w, h = this.h, t = this.t;
    const br = Math.sin(t * S.breath.speed), bu = S.breath.lift * (br * .5 + .5), bc = S.breath.swell * br, sw = S.sway * (Math.sin(t * .47 * (S.swaySpeed || 1)) * .7 + Math.sin(t * .79 * (S.swaySpeed || 1) + 1) * .3);
    const [px, py] = S.pivot, [ey, ep] = S.turn, E = S.ears || [], sd = this.sides, ec = this.ear.map(Math.cos), es = this.ear.map(Math.sin);
    const hop = h.hop, G = this.g;
    for (let i = 0; i < this.n; i++) {
      let x = R[i * 2], y = R[i * 2 + 1]; const b = this.bones[i];
      if (b) { let X = 0, Y = 0; for (const [c, k, w] of b) { if (k < 0) { X += x * w; Y += y * w; } else { const m = this.chains[c].m, o = k * 6; X += (m[o] * x + m[o + 1] * y + m[o + 2]) * w; Y += (m[o + 3] * x + m[o + 4] * y + m[o + 5]) * w; } } x = X; y = Y; }
      else for (let k = 0; k < E.length; k++) { const w = W.ear[k][i]; if (w) { const cx = E[k][0], cy = E[k][1], dx = x - cx, dy = y - cy; x += w * (ec[k] * dx - es[k] * dy - dx); y += w * (es[k] * dx + ec[k] * dy - dy); } }
      for (let k = 0; k < sd.length; k++) { const w = sd[k].w[i]; if (w) { const q = sd[k].kn[i], a = q | 0, J = sd[k].c.jx; x += w * (J[a] + (J[a + 1] - J[a]) * (q - a)); } }
      const wh = W.head[i];
      if (wh) { const a = (h.r + G.r) * wh, c = Math.cos(a), s = Math.sin(a), dx = x - px, dy = y - py; x = px + c * dx - s * dy + h.x * (ey * W.dep[i] + S.shift * wh); y = py + s * dx + c * dy + h.y * (ep * W.dep[i] + S.shift * .5 * wh) + G.dip * wh; }
      const sk = W.skirt[i];
      if (sk) x += sk * S.skirtMove * (Math.sin(t * 1.15 + x * .012) + .35 * Math.sin(t * 2.1 - x * .03)) - sk * h.vx * 2;
      P[i * 2] = x + bc * W.chest[i] + (sw + G.x) * W.sway[i];
      P[i * 2 + 1] = y - bu * W.up[i] + hop * W.sway[i] - G.up;
    }
    const [vx, vy, vh] = this.view, W2 = this.cv.width, H2 = this.cv.height;
    gl.viewport(0, 0, W2, H2); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, P);
    gl.uniform4f(this.U.view, vx, vy, 2 / vh * H2 / W2, 2 / vh);
    gl.uniform2f(this.U.gaze, this.gz[0] * S.gaze[0], this.gz[1] * S.gaze[1]);
    gl.uniform2fv(this.U.eyeMix, this.eyeMix); gl.uniform2fv(this.U.restMix, this.restMix);
    const e = Math.max(this.shut, G.shut); gl.uniform1f(this.U.shut, e * e * (3 - 2 * e)); gl.uniform1f(this.U.talk, this.mouth);
    gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0);
  }
}

/* ---------- ペットのしぐさ（なつき度でふえる。js/bond.js） ----------
   s: 長さ（秒）、f(p, t): p は 0→1、t は秒。返すもの … r 頭のかたむき、dip 頭を下げる、up とび上がり、x 体を横へ（足は動かない）、shut 目をとじる、fun しっぽ */
const env = (p, a, b) => smooth(0, a, p) * (1 - smooth(b, 1, p));
const ACTS = {
  tilt:   { s: 2.4, f: p => ({ r: .25 * env(p, .18, .8) }) },
  jump:   { s: 1.5, f: (p, t) => ({ up: 95 * Math.abs(Math.sin(t / 1.5 * Math.PI * 3)) * (1 - p * .45), fun: 1 }) },
  dance:  { s: 4.2, f: (p, t) => { const e = env(p, .12, .85), w = Math.sin(t * 5.2); return { x: 62 * e * w, r: -.13 * e * w, up: 26 * e * Math.abs(w), fun: 1.2 }; } },
  doze:   { s: 6.5, f: (p, t) => { const e = smooth(0, .3, p) * (1 - smooth(.86, .9, p)); return { dip: e * (28 + 7 * Math.sin(t * 2.2)), r: .13 * e, shut: smooth(.05, .2, p) * (1 - smooth(.86, .9, p)), up: p > .88 ? 45 * Math.sin((p - .88) / .12 * Math.PI) : 0 }; } },
  cuddle: { s: 4.6, f: (p, t) => { const e = env(p, .2, .82), w = Math.sin(t * 3.4); return { x: e * (50 + 20 * w), r: e * (.17 + .06 * w), dip: 14 * e, shut: env(p, .16, .86), fun: .8 }; } }
};
const REST = { r: 0, dip: 0, up: 0, x: 0, shut: 0 };

/* ---------- 画面とのつなぎ ---------- */
const CSS = `.live{position:absolute;inset:0;width:100%;height:100%;display:block}
canvas.live.pet{inset:auto;width:calc(38% * var(--ps,1));height:auto;aspect-ratio:1;filter:none;opacity:1;transition:none;pointer-events:auto;touch-action:pan-y;bottom:0}
.hero canvas.live.pet{left:-6%;width:calc(46% * var(--ps,1))}.stage canvas.live.pet{left:calc(6% + var(--px,0%));bottom:8%}
canvas.live.p{background:radial-gradient(closest-side,rgba(0,0,0,.42),transparent) 50% 100%/76% 12% no-repeat}
.live-heart{position:absolute;z-index:5;width:16px;height:16px;margin:-8px;pointer-events:none;fill:#e9a9c4;animation:liveUp 1.1s ease-out forwards}
@keyframes liveUp{from{transform:translateY(0) scale(.5);opacity:0}25%{opacity:1}to{transform:translateY(-46px) scale(1);opacity:0}}`;
document.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));

const CROP = { full: [1, 0, 0], bust: [1.7, -.35, -.04], face: [2.5, -.75, -.06] };   // .bimg の CSS と同じ [横幅, 左, 上]
const slots = { bulan: { tok: 0 }, pet: { tok: 0 } };
let broken = false;
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const wanted = () => !broken && (typeof S === "undefined" || !S.settings || S.settings.motion == null ? !calm.matches : !!S.settings.motion);

function leave(sl){   // canvas を外して、止まった絵にもどす
  if (sl.img) sl.img.style.visibility = "";
  sl.img = sl.host = null; if (sl.pic) sl.pic.cv.remove();
}
function place(sl, a){
  const L = sl.pic, cv = L.cv;
  if (sl.img && sl.img !== a.img) sl.img.style.visibility = "";
  sl.img = a.img; sl.host = a.host;
  cv.className = "live" + (a.cls || ""); cv.style.setProperty("--ps", a.ps || 1); cv.style.setProperty("--px", a.img.style.getPropertyValue("--px") || "0%");
  if (cv.parentNode !== a.host || cv.previousSibling !== a.img) a.img.after(cv);
  L.fit = () => {
    const w = cv.clientWidth, h = cv.clientHeight, [SW, SH] = L.s.size; if (!w || !h) return;
    const [k, l, t] = CROP[a.crop] || CROP.full, iw = a.crop === "full" ? Math.min(w, h * SW / SH) : w * k, f = SW / iw;
    const x0 = a.crop === "full" ? (w - iw) / 2 : w * l, y0 = a.crop === "full" ? h - iw * SH / SW : h * t;
    L.view = [(w / 2 - x0) * f, (h / 2 - y0) * f, h * f];
  };
  if (sl === slots.pet) {   // 勉強中の行（.mate-p）では、しぐさをしない。じゃまをしないように
    const quiet = !!a.host.closest(".mate-p"); L.acts = quiet || typeof bondActs !== "function" ? [] : bondActs(a.id);
    if (sl.on !== a.id + quiet) { sl.on = a.id + quiet; L.act = L.next = null; L.g = REST; L.actAt = L.t + 5 + Math.random() * 6; }
    if (sl.want && !quiet) L.play(sl.want, .9);
    sl.want = null;
  }
  L.visible = true; L.resize(); L.draw(); a.img.style.visibility = "hidden";
}
async function show(sl, a){
  sl.last = a; const tok = ++sl.tok, stale = () => tok !== sl.tok || !a.img.isConnected;
  if (!wanted() || !a.set) return leave(sl);
  try {
    if (!sl.pic) { sl.pic = new LivePic(); sl.pic.onlost = () => leave(sl); sl.pic.onback = () => sl.last && show(sl, sl.last); }
    const L = sl.pic, mood = a.mood === "happy" || (a.mood === "wow" && a.set.wow) ? a.mood : "normal";
    const iw = a.host.clientWidth * (CROP[a.crop] || CROP.full)[0], px = [256, 384, 512, 720, 1024].find(p => p >= iw * Math.min(devicePixelRatio || 1, 2) * 1.3) || 1024;
    const same = L.ready && L.key === a.id;
    if (!same) leave(sl);
    if (!same || L.px < Math.min(px, a.max || 1024)) {
      if (same && (mood === "normal" || L.faces)) { L.setMood(mood); place(sl, a); }
      if (!await L.prepare(a.id, a.set, a.urls[0], px, stale)) return;
      a.max = L.px; if (!same) L.faces = false;
    }
    if (mood === "normal" || L.faces) { if (same) L.setMood(mood); else L.setMood(mood, true); place(sl, a); L.kick(); }
    if (!L.faces) {
      if (!await L.loadFaces(a.urls.slice(1), stale)) return;
      if (mood !== "normal") L.setMood(mood, true);
      place(sl, a); L.kick();
    }
  } catch (e) { console.warn("live", e); if (/webgl2/.test(e.message)) broken = true; leave(sl); }
}
const lookOf = (sl, e, y) => { const L = sl.pic; if (!L || !L.cv.isConnected || !L.ready) return; const r = L.cv.getBoundingClientRect(), k = v => clamp(v, -1, 1); L.look = [k((e.clientX - r.left - r.width / 2) / (innerWidth * .4)), k((e.clientY - r.top - r.height * y) / (innerHeight * .4))]; L.busy(.6); clearTimeout(sl.off); sl.off = setTimeout(() => { L.look = [0, 0]; }, 1600); };
const onPoint = e => { lookOf(slots.bulan, e, .2); lookOf(slots.pet, e, .35); };
addEventListener("pointermove", onPoint, { passive: true }); addEventListener("pointerdown", onPoint, { passive: true });

// ペットをなでる
let stroke = 0, lastHeart = 0;
function pat(e){
  const sl = slots.pet, L = sl.pic; if (!L || !L.faces) return;
  L.fun = Math.min(1.5, L.fun + .5); L.setMood("happy"); L.busy(1); clearTimeout(sl.calm); sl.calm = setTimeout(() => L.setMood("normal"), 1500);
  if (performance.now() - lastHeart < 260) return; lastHeart = performance.now();
  const h = document.createElementNS("http://www.w3.org/2000/svg", "svg"); h.setAttribute("viewBox", "0 0 24 24"); h.setAttribute("class", "live-heart");
  h.innerHTML = '<path d="M12 21C5 15 2 11.500 2 7.500 2 4.500 4.300 2.500 7 2.500c2 0 3.900 1.100 5 3 1.100-1.900 3-3 5-3 2.700 0 5 2 5 5 0 4-3 7.500-10 13.500Z"/>';
  h.style.left = e.clientX + scrollX + "px"; h.style.top = e.clientY + scrollY - 14 + "px"; document.body.append(h); setTimeout(() => h.remove(), 1200);
}
// ペットの上に Bulan の枠が重なっていることがあるので、位置で見分ける
const onPet = e => {
  const L = slots.pet.pic; if (!L || !L.cv.isConnected || !e.target.closest || !e.target.closest(".home-room,.stage,.slot,.mate-p,.talk-pet,.r-pet") || e.target.closest(".edit,.h-chip")) return false;
  const r = L.cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; return x > .12 && x < .88 && y > .08 && y < 1;
};
addEventListener("click", e => { if (e.target.closest && e.target.closest(".who") && onPet(e)) e.stopPropagation(); }, true);
addEventListener("pointerdown", e => { if (onPet(e)) pat(e); }, { passive: true });
addEventListener("pointermove", e => { if (!onPet(e)) return; stroke += Math.hypot(e.movementX, e.movementY); if (stroke > 40) { stroke = 0; pat(e); } }, { passive: true });

window.Live = {
  slots, LivePic, on: wanted,
  // box: .bimg、img: いま出した絵、urls: [ふつう, 笑顔, 驚き]
  bulan(box, img, id, mood, crop, urls){ if (!box.closest("#modal")) show(slots.bulan, { host: box, img, id, mood, crop, urls, set: liveCoord(id) }); },
  pet(img, id, mood, urls, ps){ const slot = img.className === "hpet"; show(slots.pet, { host: img.parentNode, img, id, mood, crop: "full", urls, set: livePet(id), ps, cls: slot ? " p" : " p pet" }); },
  // ペットのしぐさ。絵の用意がまだなら、出たときに
  act(name){ const sl = slots.pet, L = sl.pic; if (!wanted()) return; if (L && L.ready && L.cv.isConnected && sl.img && sl.img.isConnected) L.play(name, .15); else sl.want = name; },
  // 口を動かす（ミリ秒を渡すと、その長さで止まる）
  talk(on, ms){ const L = slots.bulan.pic; if (!L) return; clearTimeout(L.mute); L.talking = on && L.faces ? 1 : 0; if (on) { L.busy((ms || 4000) / 1000); L.mute = setTimeout(() => { L.talking = 0; }, ms || 9000); } },
  refresh(){ for (const sl of Object.values(slots)) if (sl.last && sl.last.img.isConnected) show(sl, sl.last); }
};
})();

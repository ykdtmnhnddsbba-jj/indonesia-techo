/* =========================================================
   絵を動かすしくみ（Live2D のように、1枚の絵を部分ごとに曲げる）
   - 絵のパーツ … motion/assets/*.webp と rigs.js（tools/motion/build.py が作る）
   - 動きの設定 … motion/setup.js（髪やしっぽの骨、頭の中心など）
   - 使い方     … const L = new LivePic(canvas, rig, setup); await L.load(url); L.setMood("happy")
   見えていない間は止まる。ふだんは1秒30コマ、さわっている間だけ60コマ。
   ========================================================= */
(() => {
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const toward = (v, to, step) => v < to ? Math.min(to, v + step) : Math.max(to, v - step);

const VS = `#version 300 es
in vec2 pos, rest; in vec3 uvf; uniform vec4 view; out vec2 p, uv; flat out float face;
void main(){ p = rest; uv = uvf.xy; face = uvf.z; gl_Position = vec4((pos - view.xy) * view.zw * vec2(1., -1.), 0., 1.); }`;

const FS = `#version 300 es
precision highp float;
in vec2 p, uv; flat in float face; out vec4 o;
uniform sampler2D T, L;
uniform vec2 ts, offB, offH, offW, gaze;
uniform vec4 fbox, eyeA, eyeB, mouth;
uniform vec2 rx[4];                            // 目の左はしと右はし（ふつう2つ、驚き2つ）
uniform vec2 eyeMix, restMix;                  // x: 笑顔, y: 驚き
uniform vec3 skin[4]; uniform float shut, talk, lidF;
uniform int hasWow;
vec4 tex(vec2 q){ return texture(T, q / ts); }
float ell(vec2 q, vec4 e){ return 1. - smoothstep(.8, 1.15, length((q - e.xy) / e.zw)); }
// まぶた：まつげの線を下へすべらせ、あいた所を肌の色でうめる。目玉は動かさない。下まぶたも少し上がる
vec4 eye(int i, vec2 q, vec2 off){
  float u = (q.x - rx[i].x) / (rx[i].y - rx[i].x);
  if (u <= 0. || u >= 1.) return tex(q + off);
  vec4 v = texture(L, vec2((u * 63. + .5) / 64., (float(i) + .5) / 4.));   // まつげの上・下、下まぶた、とじた位置
  float d = max(0., v.w - v.y) * shut, low = mix(v.z, min(v.z, v.w), shut);
  float fall = (1. - pow(abs(u * 2. - 1.), 3.)) * smoothstep(0., 3., v.z - q.y);
  vec2 g = q - gaze * fall; g.y = max(g.y, min(q.y, v.y));
  vec4 c = tex(g + off), s = vec4(skin[i], 1.);
  float on = smoothstep(0., .25, shut) * smoothstep(0., .08, u) * smoothstep(1., .92, u);
  vec4 dn = mix(tex(vec2(q.x, max(q.y, v.z + 2.5)) + off), s, smoothstep(v.z + 2.5, v.z + 2.5 - lidF, q.y));
  c = mix(c, dn, on * smoothstep(low - .8, low + .8, q.y));
  c = mix(tex(vec2(q.x, q.y - d) + off), c, smoothstep(-.8, .8, q.y - v.y - d));
  vec4 up = mix(tex(vec2(q.x, min(q.y, max(v.x - 2.5, q.y - d))) + off), s, smoothstep(v.x - 2.5, v.x - 2.5 + lidF, q.y));
  return mix(up, c, smoothstep(-1.6, .2, q.y - v.x - d));
}
vec4 eyes(int i, vec2 q, vec2 off){ return eye(q.x < (eyeA.x + eyeB.x) * .5 ? i : i + 1, q, off); }
void main(){
  vec4 c = tex(uv);
  if (face > .5 && p.x > fbox.x && p.y > fbox.y && p.x < fbox.x + fbox.z && p.y < fbox.y + fbox.w) {
    c.rgb = eyes(0, p, offB).rgb;
    float me = max(ell(p, eyeA), ell(p, eyeB));
    vec2 w = mix(restMix, eyeMix, me);
    if (w.x > .002) { vec4 h = tex(p + offH); c.rgb = mix(c.rgb, h.rgb, h.a * w.x); }
    if (hasWow == 1 && w.y > .002) { vec4 h = eyes(2, p, offW); c.rgb = mix(c.rgb, h.rgb, tex(p + offW).a * w.y); }
    if (talk > .01) {
      vec2 off = hasWow == 1 ? offW : offH, r = p - mouth.xy;
      float a = tex(p + off).a * ell(p, vec4(mouth.xy, mouth.zw * 1.1));
      r.y /= mix(.3, 1., talk);
      r.x /= mix(.8, 1., talk);
      r = clamp(r, -mouth.zw, mouth.zw);
      c.rgb = mix(c.rgb, tex(mouth.xy + r + off).rgb, a * smoothstep(.0, .22, talk));
    }
  }
  o = vec4(c.rgb * c.a, c.a);
}`;

class Chain {   // 髪・しっぽ・紐：根もとから順に、少しおくれてついてくる骨
  constructor(c, i){ this.c = c; this.i = i; this.n = c.pts.length - 1; this.a = new Float32Array(this.n); this.v = new Float32Array(this.n); this.m = new Float32Array(this.n * 6); }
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
      const bx = P[i + 1][0] - ax, by = P[i + 1][1] - ay; x += c * bx - s * by; y += s * bx + c * by;
    }
  }
}

class LivePic {
  constructor(canvas, rig, setup){
    this.cv = canvas; this.rig = rig; this.s = setup; this.on = true; this.ready = false; this.visible = true;
    this.mood = "normal"; this.look = [0, 0]; this.talking = 0; this.fun = 0; this.t = Math.random() * 20;
    this.h = { r: 0, vr: 0, x: 0, vx: 0, y: 0, vy: 0, hop: 0, vhop: 0 };
    this.shut = 0; this.eyeMix = [0, 0]; this.restMix = [0, 0]; this.mouth = 0; this.gz = [0, 0];
    this.blinkAt = 1.5; this.blinkT = -1; this.swap = null; this.ear = [0, 0]; this.earAt = 3; this.earT = [-9, -9];
    this.view = null; this.viewTo = null; this.busyUntil = 0; this.stat = { n: 0, ms: 0, t0: 0, fps: 0, cost: 0 };
    this.frame = this.frame.bind(this);
  }
  async load(url){
    const im = new Image(); im.src = url; await im.decode();
    const gl = this.gl = this.cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) throw new Error("webgl2");
    this.img = im; this.setupGL(); this.build();
    this.cv.addEventListener("webglcontextlost", e => { e.preventDefault(); this.ready = false; });
    this.cv.addEventListener("webglcontextrestored", () => { this.setupGL(); this.upload(); this.ready = true; this.kick(); });
    new ResizeObserver(() => { this.resize(); this.kick(); }).observe(this.cv);
    new IntersectionObserver(e => { this.visible = e[e.length - 1].isIntersecting; this.kick(); }).observe(this.cv);
    document.addEventListener("visibilitychange", () => this.kick());
    this.resize(); this.ready = true; this.kick();
  }
  setupGL(){
    const gl = this.gl, R = this.rig, S = this.s, pr = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(pr, s);
    }
    ["pos", "rest", "uvf"].forEach((n, i) => gl.bindAttribLocation(pr, i, n));
    gl.linkProgram(pr); gl.useProgram(pr);
    const u = this.u = n => gl.getUniformLocation(pr, n), U = this.U = {};
    for (const n of ["view", "gaze", "eyeMix", "restMix", "shut", "talk"]) U[n] = u(n);
    const tex = (unit, f) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); f(); };
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    tex(0, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.img));
    const lids = [...R.lids.n, ...(R.lids.w || R.lids.n)], D = new Float32Array(64 * 4 * 4);
    lids.forEach((l, r) => { for (let i = 0; i < 64; i++) for (let k = 0; k < 4; k++) D[(r * 64 + i) * 4 + k] = l.v[k][i]; });
    tex(1, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 64, 4, 0, gl.RGBA, gl.FLOAT, D));
    gl.uniform1i(u("T"), 0); gl.uniform1i(u("L"), 1);
    const lay = n => R.layers.find(l => l.name === n), off = n => { const l = lay(n); return l ? [l.at[0] - l.box[0], l.at[1] - l.box[1]] : [0, 0]; };
    gl.uniform2fv(u("ts"), R.texSize); gl.uniform2fv(u("offB"), off("body")); gl.uniform2fv(u("offH"), off("happy")); gl.uniform2fv(u("offW"), off("wow"));
    gl.uniform4fv(u("fbox"), lay("happy").box); gl.uniform2fv(u("rx"), lids.flatMap(l => l.x));
    gl.uniform4fv(u("eyeA"), S.eyes[0]); gl.uniform4fv(u("eyeB"), S.eyes[1]); gl.uniform4fv(u("mouth"), S.mouth);
    gl.uniform1f(u("lidF"), S.lidFade); gl.uniform3fv(u("skin"), lids.flatMap(l => l.skin)); gl.uniform1i(u("hasWow"), lay("wow") ? 1 : 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
  }
  // 絵に網目をかぶせ、点ごとの「どこにどれだけついていくか」を先に計算しておく
  build(){
    const S = this.s, V = [], I = [], ST = []; this.chains = S.chains.map((c, i) => new Chain(c, i));
    this.chains.forEach(c => c.pose());
    this.bones = [];
    for (const l of this.rig.layers) {
      if (l.name === "happy" || l.name === "wow") continue;
      const [bx, by, bw, bh] = l.box, g = S.grid, nx = Math.ceil(bw / g), ny = Math.ceil(bh / g), base = V.length / 2;
      const cs = this.chains.filter(c => c.c.layer === l.name);
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
        const x = bx + bw * i / nx, y = by + bh * j / ny;
        V.push(x, y); ST.push(x, y, x - bx + l.at[0], y - by + l.at[1], l.name === "body" ? 1 : 0);
        const list = []; let sum = 0;
        for (const c of cs) {
          const [d, k, f] = c.bind(x, y), w = Math.exp(-((d / c.c.r) ** 2)) + 1e-5; sum += w;
          const put = (b, q) => { if (q > 0) list.push([c.i, b, w * q]); };
          if (f < .5) { put(k, k ? .5 + f : clamp(.5 + f, 0, 1)); if (k) put(k - 1, .5 - f); else put(-1, 1 - clamp(.5 + f, 0, 1)); }
          else if (k < c.n - 1) { put(k, 1.5 - f); put(k + 1, f - .5); } else put(k, 1);
        }
        for (const b of list) b[2] /= sum;
        this.bones.push(list.length ? list : null);
        if (i < nx && j < ny) { const a = base + j * (nx + 1) + i, b = a + nx + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
      }
    }
    const n = V.length / 2; this.n = n; this.rest = new Float32Array(V); this.pos = new Float32Array(V); this.st = new Float32Array(ST); this.idx = new Uint16Array(I);
    const W = this.w = { head: new Float32Array(n), up: new Float32Array(n), chest: new Float32Array(n), sway: new Float32Array(n), skirt: new Float32Array(n), dep: new Float32Array(n), ear: [new Float32Array(n), new Float32Array(n)] };
    for (let i = 0; i < n; i++) {
      const x = V[i * 2], y = V[i * 2 + 1];
      W.head[i] = 1 - smooth(S.neck[0], S.neck[1], y);
      W.up[i] = 1 - smooth(S.breath.top, S.breath.bottom, y);
      W.chest[i] = Math.exp(-(((y - S.breath.y) / S.breath.h) ** 2)) * (x - S.breath.x);
      W.sway[i] = Math.pow(clamp((S.feet - y) / S.feet, 0, 1), 1.5);
      if (S.skirt) W.skirt[i] = smooth(S.skirt[0], S.skirt[1], y) * (1 - smooth(S.skirt[2], S.skirt[3], y));
      for (const [cx, cy, rx, ry, a] of S.depth) W.dep[i] += a * Math.max(0, 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2);
      (S.ears || []).forEach((e, k) => {
        const dx = e.tip[0] - e.base[0], dy = e.tip[1] - e.base[1], l = Math.hypot(dx, dy), f = ((x - e.base[0]) * dx + (y - e.base[1]) * dy) / l / l;
        const side = Math.abs((x - e.base[0]) * dy - (y - e.base[1]) * dx) / l;
        W.ear[k][i] = smooth(.15, .75, f) * (1 - smooth(70, 100, side));
      });
    }
    this.upload();
  }
  upload(){
    const gl = this.gl, buf = (t, d, u) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, u); return b; };
    buf(gl.ELEMENT_ARRAY_BUFFER, this.idx, gl.STATIC_DRAW);
    buf(gl.ARRAY_BUFFER, this.st, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 20, 8);
    this.pb = buf(gl.ARRAY_BUFFER, this.pos, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }
  resize(){
    const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(this.cv.clientWidth * d), h = Math.round(this.cv.clientHeight * d);
    if (w && h && (this.cv.width !== w || this.cv.height !== h)) { this.cv.width = w; this.cv.height = h; }
  }
  // 画面にうつす範囲 [中心x, 中心y, 高さ]（絵の座標）
  setView(v, now){ this.viewTo = v; if (now || !this.view || !this.on) this.view = v.slice(); this.busy(.8); this.kick(); }
  // 画面の位置 → 絵の座標
  toPic(cx, cy){ const r = this.cv.getBoundingClientRect(), s = this.view[2] / r.height; return [this.view[0] + (cx - r.left - r.width / 2) * s, this.view[1] + (cy - r.top - r.height / 2) * s]; }
  busy(sec){ this.busyUntil = Math.max(this.busyUntil, performance.now() + sec * 1000); }
  setMood(m){
    if (m === this.mood) return;
    this.mood = m;
    if (!this.on) { this.settle(); this.kick(); return; }
    this.swap = { t: 0 }; this.busy(1);
    if (m === "wow") this.h.vhop -= this.s.hop * 1.2; if (m === "happy") { this.h.vhop -= this.s.hop * .7; this.h.vr += this.s.nod * 5; }
    this.kick();
  }
  mix(){ return [this.mood === "happy" ? 1 : 0, this.mood === "wow" ? 1 : 0]; }
  settle(){ this.eyeMix = this.mix(); this.restMix = this.mix(); this.shut = 0; this.swap = null; this.blinkT = -1; }
  setOn(v){
    this.on = v;
    if (!v) { this.settle(); this.mouth = 0; this.gz = [0, 0]; Object.keys(this.h).forEach(k => this.h[k] = 0); this.ear = [0, 0]; this.chains.forEach(c => { c.a.fill(0); c.v.fill(0); c.pose(); }); if (this.viewTo) this.view = this.viewTo.slice(); }
    this.kick();
  }
  kick(){ if (this.ready && !this.raf && this.visible && !document.hidden) { this.last = 0; this.raf = requestAnimationFrame(this.frame); } }
  frame(now){
    this.raf = 0;
    if (!this.ready || !this.visible || document.hidden) return;
    if (this.on) this.raf = requestAnimationFrame(this.frame);
    const gap = now - (this.last || now - 33);
    if (this.on && this.last && now > this.busyUntil && gap < 30) return;
    this.last = now;
    const a = performance.now(); if (this.on) this.step(Math.min(gap, 60) / 1000); this.draw();
    const s = this.stat; s.n++; s.ms += performance.now() - a;
    if (now - s.t0 > 1000) { s.fps = s.n * 1000 / (now - s.t0); s.cost = s.ms / s.n; s.n = s.ms = 0; s.t0 = now; }
  }
  step(dt){ for (let k = Math.ceil(dt / .017), i = 0; i < k; i++) this.tick(dt / k); }
  tick(dt){
    const S = this.s, h = this.h, t = this.t += dt, happy = this.mood === "happy", wow = this.mood === "wow";
    this.fun = toward(this.fun, 0, dt * .6);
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
      const from = this.eyeMix[0] > .99 && !s.go;
      if (!s.go) { this.shut = from ? 1 : Math.min(1, this.shut + dt / .085); if (this.shut >= 1) s.go = s.t; }
      else {
        let done = true;
        for (const i of [0, 1]) { this.eyeMix[i] = toward(this.eyeMix[i], M[i], dt / .07); if (this.eyeMix[i] !== M[i]) done = false; }
        if (done) { this.shut = happy ? 0 : toward(this.shut, 0, dt / .16); if (!this.shut) { this.swap = null; this.blinkAt = t + 2 + Math.random() * 3; } }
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
    if (S.ears) {
      if (t > this.earAt) { const k = Math.random() < .5 ? 0 : 1; this.earT[k] = t; if (Math.random() < .3) this.earT[1 - k] = t + .05; this.earAt = t + 2 + Math.random() * 5; }
      for (const k of [0, 1]) { const e = t - this.earT[k], sg = k ? 1 : -1; this.ear[k] = sg * ((e > 0 && e < .6 ? Math.sin(e * 26) * Math.exp(-e * 7) * .3 : 0) + this.restMix[0] * .1 + h.vx * .012 * sg); }
    }
    // 髪・しっぽ・紐
    for (const c of this.chains) {
      const C = c.c, w = Math.sin(t * C.speed * (1 + this.fun * (C.fun || 0)) + C.phase) * .75 + Math.sin(t * C.speed * .43 + C.phase * 2) * .45;
      c.step(dt, clamp(C.flex * w * (1 + this.fun * (C.fun || 0) * .5) + (C.lean || 0) * this.restMix[0] - (h.vr * .8 + h.vx * .03) * (C.lag || 0) + clamp(h.vhop * .0012, -.12, .12) * (C.lift || 0), -C.flex * 2, C.flex * 2));
    }
    if (this.viewTo) for (const i of [0, 1, 2]) this.view[i] += (this.viewTo[i] - this.view[i]) * Math.min(1, dt * 7);
  }
  draw(){
    const gl = this.gl, S = this.s, R = this.rest, P = this.pos, W = this.w, h = this.h, t = this.t, on = this.on ? 1 : 0;
    const br = on * Math.sin(t * S.breath.speed), bu = S.breath.lift * (br * .5 + .5) * on, bc = S.breath.swell * br, sw = on * S.sway * (Math.sin(t * .47) * .7 + Math.sin(t * .79 + 1) * .3);
    const [px, py] = S.pivot, [ey, ep] = S.turn, E = S.ears || [], ec = this.ear.map(Math.cos), es = this.ear.map(Math.sin);
    const hop = h.hop;
    for (let i = 0; i < this.n; i++) {
      let x = R[i * 2], y = R[i * 2 + 1]; const b = this.bones[i];
      if (b) { let X = 0, Y = 0; for (const [c, k, w] of b) { if (k < 0) { X += x * w; Y += y * w; } else { const m = this.chains[c].m, o = k * 6; X += (m[o] * x + m[o + 1] * y + m[o + 2]) * w; Y += (m[o + 3] * x + m[o + 4] * y + m[o + 5]) * w; } } x = X; y = Y; }
      else for (let k = 0; k < E.length; k++) { const w = W.ear[k][i]; if (w) { const [cx, cy] = E[k].base, dx = x - cx, dy = y - cy; x += w * (ec[k] * dx - es[k] * dy - dx); y += w * (es[k] * dx + ec[k] * dy - dy); } }
      const wh = W.head[i];
      if (wh) { const a = h.r * wh, c = Math.cos(a), s = Math.sin(a), dx = x - px, dy = y - py; x = px + c * dx - s * dy + h.x * (ey * W.dep[i] + S.shift * wh); y = py + s * dx + c * dy + h.y * (ep * W.dep[i] + S.shift * .5 * wh); }
      const sk = W.skirt[i];
      if (sk) x += on * sk * S.skirtMove * (Math.sin(t * 1.15 + x * .012) + .35 * Math.sin(t * 2.1 - x * .03)) - sk * h.vx * 2;
      P[i * 2] = x + bc * W.chest[i] + sw * W.sway[i];
      P[i * 2 + 1] = y - bu * W.up[i] + hop * W.sway[i];
    }
    if (!this.view) this.view = [this.rig.size[0] / 2, this.rig.size[1] / 2, this.rig.size[1]];
    const [vx, vy, vh] = this.view, W2 = this.cv.width, H2 = this.cv.height;
    gl.viewport(0, 0, W2, H2); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, P);
    gl.uniform4f(this.U.view, vx, vy, 2 / vh * H2 / W2, 2 / vh);
    gl.uniform2f(this.U.gaze, this.gz[0] * S.gaze[0], this.gz[1] * S.gaze[1]);
    gl.uniform2fv(this.U.eyeMix, this.eyeMix); gl.uniform2fv(this.U.restMix, this.restMix);
    const e = this.shut; gl.uniform1f(this.U.shut, e * e * (3 - 2 * e)); gl.uniform1f(this.U.talk, this.mouth);
    gl.drawElements(gl.TRIANGLES, this.idx.length, gl.UNSIGNED_SHORT, 0);
  }
}
window.LivePic = LivePic;
})();

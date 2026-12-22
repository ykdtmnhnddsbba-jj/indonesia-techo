/* 月下図書室：会話モードの「1語ずつの意味」。意味のデータと書き方は data/chat-gloss.js
   - chGloss(文, 訳) … 文を言葉（まとまり）に分けて、この文での意味をつける
   - chGlossHtml(文, 訳) … 言葉の下に意味を出す。上の「単語」ボタン（S.settings.chatWord）で、意味を出す・かくす
   - 言葉をタップすると音が出て、その文の下に、くわしい意味が出る（意味をかくしていても使える）
   会話の記録（S.chat.hist）は文と訳だけなので、前の会話にも意味が出る。新しい保存データは S.settings.chatWord だけ。 */
"use strict";
const chGNorm = s => String(s).toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "");
const chGHas = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
// 辞書の意味から、言葉の下に出す短い形を作る（かっこの中と「／」の後ろをとる）
const chGShort = ja => ja.replace(/（[^）]*）/g, "").replace(/～/g, "〜").split(/[／/]/)[0].replace(/^・|・$/g, "").trim() || ja;
let CH_GP = null;   // まとまり: 先頭の言葉 → [{ t: 言葉の配列, ja, head }]（長い順）
function chGPhrases(){
  if (CH_GP) return CH_GP;
  const m = new Map(), seen = new Set();
  const add = (key, ja, own) => {
    const t = key.replace("^", "").split(/\s+/).map(chGNorm);
    // 教材と辞書のまとまり（di sini など）は、数と、もう書いてあるものをのぞいて使う
    if (!own && (t.length < 2 || t.some(w => !w || CH_NUM_W.has(w)) || seen.has(t.join(" ")))) return;
    seen.add(t.join(" "));
    if (!m.has(t[0])) m.set(t[0], []);
    m.get(t[0]).push({ t, ja: own ? ja : chGShort(ja), head: key[0] === "^" });
  };
  for (const k in CHAT_GLOSS.p) add(k, CHAT_GLOSS.p[k], true);
  for (const l of DATA.lessons) for (const w of l.words) add(w.w, w.ja);
  (window.CHAT_DICT || []).forEach(([w, ja]) => add(w, ja));
  m.forEach(a => a.sort((x, y) => y.t.length - x.t.length));
  return CH_GP = m;
}
// 1語の意味 { ja: 短い意味, full: 辞書の意味, maybe: Bulan に教えた未確認の言葉, no: 辞書にない }
function chGWord(w){
  const own = chGHas(CHAT_GLOSS.w, w) ? CHAT_GLOSS.w[w] : null;
  const L = ((S.chat && S.chat.mem) || {}).learned || {}, lr = chGHas(L, w) ? L[w] : null;
  if (!own && lr) return { ja: chLrnJa(lr), full: chLrnJa(lr), maybe: !chLrnOk(lr) };
  const dict = chWordJa(w);
  if (own || dict) return { ja: own || chGShort(dict), full: dict || own };
  // 自分で打った文に出る形: -nya（その〜）・-ku（わたしの〜）・-mu（あなたの〜）と、くり返し（buku-buku）
  const m = w.match(/^(.{3,}?)(nya|ku|mu)$/), b = m && chGWord(m[1]);
  if (b && !b.no) { const ja = { nya: "その", ku: "わたしの", mu: "あなたの" }[m[2]] + b.ja; return { ja, full: ja, maybe: b.maybe }; }
  const r = w.match(/^(.+)-\1$/), c = r && chGWord(r[1]);
  if (c && !c.no) return { ja: c.ja, full: c.full + "（くり返した形）", maybe: c.maybe };
  return { ja: "？", full: "", no: true };
}
// 文 → [{ text: 見せる文字, k: 言葉（まとまりは空白区切り）, ja: この文での意味 }]
function chGloss(id, trans){
  const raw = String(id).trim().split(/\s+/).filter(Boolean);
  const T = raw.map((text, i) => ({ text, k: chGNorm(text), brk: /[.!?…,:;]$/.test(text), first: !i || /[.!?…]$/.test(raw[i - 1]) }));
  const out = [], me = chGNorm(((S.chat && S.chat.mem) || {}).name || "");
  const push = (i, n, ja) => { const a = T.slice(i, i + n); out.push({ text: a.map(t => t.text).join(" "), k: a.map(t => t.k).join(" "), ja }); };
  // "意味/意味" を言葉ごとに分ける。空は、前の言葉とまとめる
  const spread = (i, n, ja) => {
    const g = ja.split("/");
    if (g.length !== n) return push(i, n, ja);
    for (let j = 0; j < n;) { let e = j + 1; while (e < n && !g[e]) e++; push(i + j, e - j, g[j]); j = e; }
  };
  const isNum = i => !!T[i] && (CH_NUM_W.has(T[i].k) || /^\d+$/.test(T[i].k));
  const all = CHAT_GLOSS.s[raw.join(" ")];
  if (all) { spread(0, T.length, all); return out; }
  for (let i = 0; i < T.length;) {
    const { k, text, brk, first } = T[i], next = !brk && T[i + 1], prev = !first && !T[i - 1].brk && T[i - 1];
    if (!k) { out.push({ text, k: "" }); i++; continue; }
    // その文だけの意味（吹き出しに2文以上あっても、1文ずつ見る）
    if (first) {
      let e = i + 1; while (e < T.length && !T[e].first) e++;
      const s = e - i > 1 && CHAT_GLOSS.s[raw.slice(i, e).join(" ")];
      if (s) { spread(i, e - i, s); i = e; continue; }
    }
    // 名前（文の途中の大文字）。bulan Maret のような「〜月」はのぞく
    const cap = /^[^A-Za-z]*[A-Z]/.test(text), nm = cap && !first && chGHas(CHAT_GLOSS.names, k) && CHAT_GLOSS.names[k];
    if (nm && !(next && CH_MONTH[next.k])) { push(i, 1, nm); i++; continue; }
    // まとまり
    const ph = (chGPhrases().get(k) || []).find(p => (!p.head || first) && p.t.every((w, j) => T[i + j] && T[i + j].k === w && (j === p.t.length - 1 || !T[i + j].brk)));
    if (ph) { spread(i, ph.t.length, ph.ja); i += ph.t.length; continue; }
    // 数（dua puluh lima ＝ 25）。けたの言葉がないときは1つずつ（電話番号など）
    const numL = !!prev && isNum(i - 1), numR = !!next && isNum(i + 1);
    if (isNum(i) && !(k === "kosong" && !numL && !numR)) {
      let e = i + 1; while (isNum(e) && !T[e - 1].brk) e++;
      const ks = T.slice(i, e).map(t => t.k), v = ks.some(w => /^(belas|puluh|ratus|ribu|seratus|seribu)$/.test(w)) && chNumAt(ks, 0);
      if (v && v.n === ks.length) { push(i, ks.length, String(v.v)); i = e; continue; }
      const one = chNumAt([k], 0);
      push(i, 1, /^(belas|puluh|ratus|ribu)$/.test(k) ? chGWord(k).ja : String(one ? one.v : k)); i++; continue;
    }
    // 並びで意味が変わる、よく出る言葉
    const alone = first && !next, clock = T.some(t => t.k === "jam");
    let ja = null;
    if (k === "ya") ja = first ? "うん・はい" : "〜ね";
    else if (k === "tidak") ja = alone ? "ううん・いいえ" : "〜ない";
    else if (k === "bukan") ja = alone ? "ううん・ちがう" : "〜ではない";
    else if (k === "belum") ja = alone ? "まだ" : "まだ〜ない";
    else if (k === "itu") ja = prev && next ? (trans && !/[そあ]([のれこ]|んな)/.test(trans) ? "〜って・〜は" : "その") : prev ? "その・それ" : "それ";
    else if (k === "ini") ja = prev ? "この・これ" : "これ";
    else if (k === "jam") ja = numL ? "〜時間" : numR ? "〜時" : "時間・時計";
    else if (k === "tahun" && numL) ja = "〜歳・〜年";
    else if (k === "orang" && numL) ja = "〜人";
    else if (k === "setengah" && numR) { const v = chNumAt(T.slice(i + 1).map(t => t.k), 0); push(i, 1 + v.n, `${v.v > 1 ? v.v - 1 : 12}時半`); i += 1 + v.n; continue; }
    else if (numL && numR && k === "kurang") ja = clock ? "〜分前" : "ひく（−）";
    else if (numL && numR && k === "lewat") ja = "〜すぎ";
    else if (numL && numR && k === "kali") ja = "かける（×）";
    else if (numL && numR && k === "tambah") ja = "たす（＋）";
    if (!ja) {
      // 辞書にない大文字の言葉は名前。Bulan が覚えている名前も
      const g = chGWord(k);
      ja = g.no && (cap || k === me) ? "（名前）" : g.ja + (g.maybe ? "？" : "");
    }
    push(i, 1, ja); i++;
  }
  return out;
}
// 言葉をならべた HTML。mark: 直したところの言葉の番号（文を空白で区切った番号の Set）
function chGlossHtml(id, trans, mark){
  let n = 0;
  return `<div class="ch-ws">${chGloss(id, trans).map(g => {
    const from = n, ws = g.text.split(" "); n += ws.length;
    if (!g.k) return `<span>${esc(g.text)}</span>`;
    return `<button type="button" class="ch-w" data-w="${esc(g.k)}" data-ja="${esc(g.ja)}"><b>${ws.map((x, j) => mark && mark.has(from + j) ? `<i class="ch-new">${esc(x)}</i>` : esc(x)).join(" ")}</b><small>${esc(g.ja)}</small></button>`;
  }).join(" ")}</div>`;
}
/* ---------- タップしたとき ---------- */
function chGDetail(k, ja){
  const ps = k.split(" "), one = ps.length === 1, g = one ? chGWord(k) : null, name = /名前）$/.test(ja);
  const sub = [];
  if (g && g.maybe) sub.push("Bulan に教えてくれた意味だよ（未確認）");
  if (g && !g.no && !g.maybe && !name) { const full = g.full.replace(/～/g, "〜"); if (full !== ja) sub.push("辞書では：" + esc(full)); }
  if (!one) sub.push("1語ずつだと：" + ps.map(p => `<i>${esc(p)}</i> ${esc(chGWord(p).ja)}`).join(" ＋ "));
  if (one && !name && chGHas(CHAT_GLOSS.n, k)) sub.push(esc(CHAT_GLOSS.n[k]));
  const yomi = one && !name ? gdWord(k).yomi : "";
  return `<div class="ch-wd-h"><b>${esc(k)}</b>${yomi ? `<span>${esc(yomi)}</span>` : ""}</div>
    <div>${g && g.no && !name ? "まだ図書室の辞書にない言葉（未確認）" : esc(ja === "（名前）" ? "名前（人・ペット・場所など）" : ja)}</div>${sub.map(s => `<div class="ch-wd-s">${s}</div>`).join("")}`;
}
function chGTap(b){
  const box = b.closest(".ch-ws"), on = b.classList.contains("on");
  document.querySelectorAll(".ch-w.on").forEach(x => x.classList.remove("on"));
  document.querySelectorAll(".ch-wd").forEach(x => x.remove());
  if (on) return;   // 同じ言葉をもう一度タップしたら、とじる
  b.classList.add("on");
  box.insertAdjacentHTML("afterend", `<div class="ch-wd" role="status">${chGDetail(b.dataset.w, b.dataset.ja)}</div>`);
  speak(b.dataset.w);
  // 入力欄のうしろにかくれないように
  const inp = $("#c-input"), over = box.nextElementSibling.getBoundingClientRect().bottom - (inp ? inp.getBoundingClientRect().top : innerHeight);
  if (over > 0) scrollBy({ top: over + 10, behavior: "smooth" });
}

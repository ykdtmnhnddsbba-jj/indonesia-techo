/* 月下図書室：Bulan とおしゃべり（会話モード）
   ・「話題」… レッスンの言葉だけで作った決まった会話。Bulan の質問に入力で答える
   ・「自由におしゃべり」… 好きな文を打つと、知っている文・よくある質問に Bulan が答える
   ・入力のチェックはぜんぶブラウザの中だけ（外には何も送らない・APIキーなし・無料）
     1) そのまま合っているか → 2) つづりのまちがい → 3) よくある文法のまちがい（tidak/bukan/belum・語順・ぬけ・よけい）
     → 4) どれでもなければ「こういう意味？」と近い文をさがす（教材の確認ずみの文だけ）
   index.html / learn.js / record.js の共通部品（S, DATA, LESSONS, $, app, esc, shuffle, toast, speak, save,
   mountBulan, openModal, checkBadges, showBadges, today, go, cleared, recDay, GRAMMAR）を使う。 */
"use strict";

/* ========== 文字の整え ========== */
// 同じ意味としてあつかう言い方（ていねい・くだけた）。左を右に置きかえてから照合する
const CH_SAME = { anda: "kamu", aku: "saya", engkau: "kamu" };
// くだけた言い方（通じるけれど、ひとこと添える）
const CH_CASUAL = { nggak: "tidak", gak: "tidak", enggak: "tidak", ga: "tidak", udah: "sudah", gimana: "bagaimana", makasih: "terima kasih", trims: "terima kasih" };
// くっつけて書きがちな言葉（2語に分ける）
const CH_SPLIT = { terimakasih: "terima kasih", apakabar: "apa kabar", samasama: "sama-sama", sampaijumpa: "sampai jumpa", tidakapa: "tidak apa" };
const CH_NUM = { nol: 0, kosong: 0, satu: 1, dua: 2, tiga: 3, empat: 4, lima: 5, enam: 6, tujuh: 7, delapan: 8, sembilan: 9 };
const CH_NUM_W = new Set([...Object.keys(CH_NUM), "sepuluh", "sebelas", "belas", "puluh", "seratus", "ratus", "seribu", "ribu"]);
const CH_MONTH = { januari: "1月", februari: "2月", maret: "3月", april: "4月", mei: "5月", juni: "6月", juli: "7月", agustus: "8月", september: "9月", oktober: "10月", november: "11月", desember: "12月" };
const CH_WD = ["minggu", "senin", "selasa", "rabu", "kamis", "jumat", "sabtu"];     // getDay() の順
const CH_WD_JA = ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"];
const CH_COLOR = { merah: "赤", putih: "白", hitam: "黒", biru: "青", hijau: "緑", kuning: "黄色", ungu: "むらさき", "merah muda": "ピンク", cokelat: "茶色", "abu-abu": "灰色", oranye: "オレンジ" };
const CH_CLASS = { month: Object.keys(CH_MONTH), wd: CH_WD, color: Object.keys(CH_COLOR) };
// 文のどこに置いてもいい「時の言葉」（語順のまちがいにしない）
const CH_TIME = new Set(["besok", "kemarin", "lusa", "sekarang", "nanti", "tadi", "biasanya", "kadang-kadang", "selalu", "juga"]);
const CH_TIME2 = /\b(hari ini|setiap hari|minggu depan|minggu lalu|bulan depan|minggu ini|akhir pekan)\b/g;
const chNoTime = a => a.join(" ").replace(CH_TIME2, " ").split(/\s+/).filter(x => x && !CH_TIME.has(x));
// 似ているかを計算するとき軽く見る言葉
const CH_LIGHT = new Set(["saya", "kamu", "dia", "ini", "itu", "di", "ke", "dari", "ya", "yang", "dan", "apa", "juga"]);

function chTok(s){
  let t = String(s).normalize("NFKC").toLowerCase().replace(/[\u2010-\u2015\u2212\u2043\uFE63\u30FB]/g, "-").replace(/([a-z])\u30FC(?=[a-z])/g, "$1-").replace(/[’‘‛′´'`"“”]/g, "").replace(/[〜～~]/g, " ").replace(/[^a-z0-9\-\s]/g, " ")
    .replace(/\s*-\s*/g, m => /\s/.test(m) ? " " : "-");
  const a = t.split(/\s+/).map(w => w.replace(/^-+|-+$/g, "")).filter(Boolean);
  // 「buku buku」のように空白で入力された重複語も、辞書に buku-buku があれば同じ扱いにする
  if (typeof CH_DB !== "undefined" && CH_DB) for (let i = a.length - 2; i >= 0; i--) if (a[i] === a[i + 1] && CH_DB.vocab.has(a[i] + "-" + a[i])) a.splice(i, 2, a[i] + "-" + a[i]);
  return a;
}
// 照合用: 同じ意味の言い方をそろえる（くだけた言い方は別に記録する）
function chCanon(toks){
  const out = [], casual = [];
  for (const w of toks) {
    if (CH_SAME[w]) out.push(CH_SAME[w]);
    else if (CH_SPLIT[w]) { casual.push(w); out.push(...CH_SPLIT[w].split(" ")); }
    else if (CH_CASUAL[w]) { casual.push(w); out.push(...CH_CASUAL[w].split(" ")); }
    else out.push(w);
  }
  return { toks: out, casual };
}
const chJa = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s);

/* ---------- 数 ---------- */
function chNumAt(t, i){
  if (/^\d{1,4}$/.test(t[i])) return { v: +t[i], n: 1 };
  let j = i, total = 0, cur = 0;
  while (j < t.length && CH_NUM_W.has(t[j]) && j - i < 5) {
    const w = t[j];
    if (w in CH_NUM) cur += CH_NUM[w];
    else if (w === "sepuluh") cur += 10;
    else if (w === "sebelas") cur += 11;
    else if (w === "belas") cur += 10;
    else if (w === "puluh") cur *= 10;
    else if (w === "seratus") total += 100;
    else if (w === "ratus") { total += cur * 100; cur = 0; }
    else if (w === "seribu") total += 1000;
    else if (w === "ribu") { total = (total + cur) * 1000; cur = 0; }
    j++;
  }
  return j > i ? { v: total + cur, n: j - i } : null;
}
function chNumWord(n){
  const u = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"];
  if (n < 10) return u[n];
  if (n === 10) return "sepuluh";
  if (n === 11) return "sebelas";
  if (n < 20) return u[n - 10] + " belas";
  if (n < 100) return u[Math.floor(n / 10)] + " puluh" + (n % 10 ? " " + u[n % 10] : "");
  if (n < 1000) return (n < 200 ? "seratus" : u[Math.floor(n / 100)] + " ratus") + (n % 100 ? " " + chNumWord(n % 100) : "");
  return (n < 2000 ? "seribu" : chNumWord(Math.floor(n / 1000)) + " ribu") + (n % 1000 ? " " + chNumWord(n % 1000) : "");
}

/* ========== パターン ==========
   "nama saya *"            * は 1〜4語なんでも（名前など）
   "(halo) nama saya *"     ( ) はなくてもいい。(a|b c) はどれか
   "[sudah|belum]"          [ ] はどれか1つ（必ず）
   "#"                      数（数字でも言葉でも）
   "{color}" "{month}" "{wd}"  色・月・曜日 */
function chParse(src){
  const out = []; let i = 0;
  const words = s => s.trim().split(/\s+/).filter(Boolean).map(w => chCanon([w]).toks).flat();
  while (i < src.length) {
    const c = src[i];
    if (c === " ") { i++; continue; }
    if (c === "(" || c === "[") {
      // 対応するかっこをさがす（入れ子あり）。| も一番外のものだけで分ける
      let depth = 0, end = i; const cuts = [];
      for (let k = i; k < src.length; k++) {
        if ("([".includes(src[k])) depth++;
        else if (")]".includes(src[k])) { depth--; if (depth === 0) { end = k; break; } }
        else if (src[k] === "|" && depth === 1) cuts.push(k);
      }
      if (end === i) throw new Error("かっこが閉じていない: " + src);
      const bounds = [i, ...cuts, end];
      const opts = bounds.slice(0, -1).map((b, k) => chParse(src.slice(b + 1, bounds[k + 1])));
      out.push({ t: "alt", opts, opt: c === "(" }); i = end + 1; continue;
    }
    let j = i; while (j < src.length && !" ([".includes(src[j])) j++;
    const w = src.slice(i, j); i = j;
    if (w === "*") out.push({ t: "any" });
    else if (w === "#") out.push({ t: "num" });
    else if (/^\{\w+\}$/.test(w)) out.push({ t: "cls", c: w.slice(1, -1) });
    else for (const x of words(w)) out.push({ t: "lit", w: x });
  }
  return out;
}
function chLits(nodes, set){
  set = set || new Set();
  for (const n of nodes) { if (n.t === "lit") set.add(n.w); if (n.t === "alt") n.opts.forEach(o => chLits(o, set)); }
  return set;
}
let CH_BAN = null;
// 1語がパターンの言葉と合うか（fz のときは、辞書にない語のつづりちがいも合格にする）
function chFz(raw, lit, fz){
  if (raw === lit) return true;
  if (!fz || raw == null || raw.length < 3 || /^\d+$/.test(raw) || chDb().vocab.has(raw)) return false;
  return chLev(raw, lit) <= (raw.length <= 4 ? 1 : 2);
}
// nodes を toks の i から最後まで当てる。成功したら取り出したもの（caps）の配列。つづりを直した所は { k: "spell" }
function chMatch(nodes, toks, ni, ti, caps, fz){
  ni = ni || 0; ti = ti || 0; caps = caps || [];
  if (ni === nodes.length) return ti === toks.length ? caps : null;
  const n = nodes[ni];
  if (n.t === "lit") {
    if (!chFz(toks[ti], n.w, fz)) return null;
    return chMatch(nodes, toks, ni + 1, ti + 1, toks[ti] === n.w ? caps : caps.concat([{ k: "spell", from: toks[ti], to: n.w }]), fz);
  }
  if (n.t === "alt") {
    for (const o of n.opts) { const r = chMatch(o.concat(nodes.slice(ni + 1)), toks, 0, ti, caps, fz); if (r) return r; }
    return n.opt ? chMatch(nodes, toks, ni + 1, ti, caps, fz) : null;
  }
  if (n.t === "num") {
    const m = chNumAt(toks, ti); if (!m) return null;
    return chMatch(nodes, toks, ni + 1, ti + m.n, caps.concat([{ k: "num", v: m.v, w: toks.slice(ti, ti + m.n) }]), fz);
  }
  if (n.t === "cls") {
    for (const val of CH_CLASS[n.c]) {
      const vt = val.split(" ");
      if (vt.every((x, k) => chFz(toks[ti + k], x, fz))) {
        const sp = vt.map((x, k) => toks[ti + k] === x ? null : { k: "spell", from: toks[ti + k], to: x }).filter(Boolean);
        const r = chMatch(nodes, toks, ni + 1, ti + vt.length, caps.concat(sp, [{ k: n.c, v: val, w: vt }]), fz); if (r) return r;
      }
    }
    return null;
  }
  if (n.t === "any") {
    for (let len = 1; len <= 4 && ti + len <= toks.length; len++) {
      if (CH_BAN && CH_BAN.has(toks[ti + len - 1])) break;   // パターンにある言葉は * に入れない（Saya nama Hana を通さない）
      const r = chMatch(nodes, toks, ni + 1, ti + len, caps.concat([{ k: "any", w: toks.slice(ti, ti + len) }]), fz);
      if (r) return r;
    }
  }
  return null;
}

/* ========== 教材から作る辞書と文の一覧（確認ずみの文だけ） ========== */
let CH_DB = null;
function chDb(){
  if (CH_DB) return CH_DB;
  const vocab = new Map();      // 語 → { ja, n(出てきた回数) }
  const caseOf = {};            // 小文字 → 文の途中での書き方（Jepang など）
  const pool = new Map();       // そろえた文 → { id(インドネシア語), ja, lesson, g }
  const addV = (w, ja) => { const v = vocab.get(w) || { ja: null, n: 0 }; v.n++; if (ja && !v.ja) v.ja = ja; vocab.set(w, v); };
  const addS = (id, ja, lesson, g) => {
    if (!id || !ja || /[～〜]/.test(id)) return;
    const raw = String(id).split(/\s+/);
    raw.forEach((r, k) => { const c = r.replace(/[^A-Za-z\-]/g, ""); if (k > 0 && /^[A-Z]/.test(c)) caseOf[c.toLowerCase()] = c; });
    const toks = chCanon(chTok(id)).toks; toks.forEach(w => addV(w));
    if (!toks.length) return;
    const key = toks.join(" ");
    if (!pool.has(key)) pool.set(key, { id: String(id).trim(), ja: String(ja).replace(/^「|」$/g, "").trim(), lesson, g, toks });
  };
  for (const l of DATA.lessons) {
    for (const w of l.words) {
      const t = chCanon(chTok(w.w)).toks;
      if (t.length === 1) addV(t[0], w.ja); else t.forEach(x => addV(x));
      addS(w.ex, w.exJa, l.id);
      if (t.length > 1) addS(w.w, w.ja, l.id);
    }
    for (const g of l.grammar || []) for (const e of g.ex || []) if (e.id.trim().split(/\s+/).length > 1) addS(e.id, e.ja, l.id, g.id);
    for (const s of l.sentences || []) addS(s.tokens.join(" "), s.ja, l.id, s.g);
  }
  // 文法問題の「よくあるまちがい」→ 正しい文（ほかの正しい文と同じものはのぞく）
  const wrong = new Map();
  for (const l of DATA.lessons) for (const q of l.gq || []) {
    const a = chCanon(chTok(q.a)).toks; if (a.length < 2) continue;
    for (const w of q.wrong || []) {
      const t = chCanon(chTok(w)).toks; const k = t.join(" ");
      if (t.length < 2 || pool.has(k) || wrong.has(k)) continue;
      wrong.set(k, { right: q.a, g: q.g, lesson: l.id });
    }
  }
  // 会話モードで使う言葉も辞書に
  for (const sc of CHAT_SCENES) for (const t of sc.turns) { chTok(t.b).forEach(w => addV(w)); (t.ok || []).forEach(o => chLits(chParse(o.p)).forEach(w => addV(w))); }
  for (const it of CHAT_INTENTS) it.p.forEach(p => chLits(chParse(p)).forEach(w => addV(w)));
  [...CH_NUM_W, ...Object.keys(CH_MONTH), ...CH_WD, ...Object.keys(CH_COLOR).flatMap(c => c.split(" "))].forEach(w => addV(w));
  // 会話用の辞書（data/chat-dict.js）と、Bulan に教えてもらった言葉
  (window.CHAT_DICT || []).forEach(([w, ja]) => { addV(w, ja); w.split(" ").forEach(x => addV(x)); });
  const learned = (S.chat && S.chat.mem && S.chat.mem.learned) || {};
  Object.keys(learned).forEach(w => addV(w, chLrnJa(learned[w])));
  Object.keys(CH_MONTH).forEach(m => caseOf[m] = m[0].toUpperCase() + m.slice(1));
  CH_WD.forEach(m => caseOf[m] = m[0].toUpperCase() + m.slice(1));
  Object.assign(caseOf, { bulan: "Bulan", jepang: "Jepang", indonesia: "Indonesia", bali: "Bali", tokyo: "Tokyo", osaka: "Osaka", inggris: "Inggris", smp: "SMP", hp: "HP", pr: "PR" });
  return CH_DB = { vocab, caseOf, pool, wrong };
}
const chWordJa = w => { const v = chDb().vocab.get(w); return v && v.ja ? v.ja : null; };
// 表示用の文にする（先頭を大文字・固有名詞・最後に . か ?）
let CH_RAWCASE = {};   // いま見ている入力の書き方（名前の大文字など）
function chShow(toks, ask){
  const c = Object.assign({}, chDb().caseOf, CH_RAWCASE);
  let s = toks.map(w => c[w] || w).join(" ");
  s = s.charAt(0).toUpperCase() + s.slice(1);
  return s + (ask ? "?" : ".");
}

/* ---------- つづりのまちがい ---------- */
function chLev(a, b){
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);   // 入れかわり
  }
  return d[a.length][b.length];
}
const CH_SPELL_MEMO = new Map();
function chSpell(toks){
  const { vocab } = chDb();
  const fixes = [];
  const out = toks.map(w => {
    if (vocab.has(w) || /^\d+$/.test(w) || w.length < 3) return w;
    if (CH_SPELL_MEMO.has(w)) { const m = CH_SPELL_MEMO.get(w); if (m !== w) fixes.push({ type: "spell", from: w, to: m }); return m; }
    const lim = w.length <= 4 ? 1 : 2;
    let best = null, bd = 9, bn = 0;
    for (const [v, info] of vocab) {
      if (v.includes(" ") || Math.abs(v.length - w.length) > lim) continue;
      const d = chLev(w, v);
      if (d < bd || (d === bd && info.n > bn)) { best = v; bd = d; bn = info.n; }
    }
    const m = best && bd <= lim ? best : w;
    CH_SPELL_MEMO.set(w, m);
    if (m !== w) fixes.push({ type: "spell", from: w, to: m });
    return m;
  });
  return { toks: out, fixes };
}

/* ========== 判定 ==========
   targets: [{ nodes, ...好きな情報 }]（パターン）と、pool（そのまま一致の文）
   返り値: { kind: "ok"|"fix", tgt, caps, toks, fixes: [...] } か null */
function chPermute(a){
  if (a.length <= 1) return [a];
  const out = [];
  a.forEach((x, i) => chPermute(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => out.push([x].concat(p))));
  return out;
}
const chSame = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
/* R: 入力そのまま（パターン用。つづりはパターンの中でゆるく見る）、P: つづりを直したもの（教材の文用）。同じ位置どうし */
function chFind(R, P, targets, pool, fz){
  const spellRP = () => R.map((w, i) => w !== P[i] ? { type: "spell", from: w, to: P[i] } : null).filter(Boolean);
  const viaT = (list, useP) => {
    const T = useP ? P : R;
    for (const tg of list) {
      CH_BAN = tg.ban || null;
      const c = chMatch(tg.nodes, T, 0, 0, [], fz);
      CH_BAN = null;
      if (c) return { tgt: tg, caps: c.filter(x => x.k !== "spell"), spell: (useP ? spellRP() : []).concat(c.filter(x => x.k === "spell").map(x => ({ type: "spell", from: x.from, to: x.to }))), toks: chFixToks(T, c) };
    }
    return null;
  };
  const viaPool = () => {
    if (!pool) return null;
    const t = fz ? P : R, p = pool.get(t.join(" "));
    return p ? { tgt: { pool: p }, caps: [], spell: fz ? spellRP() : [], toks: t } : null;
  };
  // * のないパターン → 教材の文 → * のあるパターン の順
  const fixed = targets.filter(t => !t.wild), wild = targets.filter(t => t.wild);
  const tries = [() => viaT(fixed), viaPool, () => viaT(wild)];
  if (fz) tries.push(() => viaT(fixed, true), () => viaT(wild, true));
  for (const f of tries) { const r = f(); if (r) return r; }
  return null;
}
// つづりを直した語を入れた並び（表示用）
function chFixToks(R, caps){
  const sp = caps.filter(x => x.k === "spell"); if (!sp.length) return R;
  const out = R.slice(); for (const f of sp) { const i = out.indexOf(f.from); if (i >= 0) out[i] = f.to; }
  return out;
}
// 型の「必ずある言葉」（かっこの外の言葉）
function chNeed(tg){ return tg._need || (tg._need = tg.nodes.filter(n => n.t === "lit").map(n => n.w)); }
function chJudge(raw, targets, opts){
  opts = opts || {};
  const db = chDb();
  const pool = opts.pool ? db.pool : null;
  const base = chCanon(chTok(raw));
  const R0 = base.toks;
  const notes = base.casual.map(w => CH_SPLIT[w] ? { type: "split", from: w, to: CH_SPLIT[w] } : { type: "casual", from: w, to: CH_CASUAL[w] });
  if (!R0.length) return null;
  const P0 = chSpell(R0).toks;
  const done = (f, kind, extra) => Object.assign(f, { kind: kind || (f.spell.length ? "fix" : "ok"), fixes: notes.concat(f.spell, extra ? [extra] : []) });
  // 1) そのまま（呼びかけの Bulan は最初・最後にあってもいい）
  const pairs = [[R0, P0]];
  if (R0.length > 1 && R0[R0.length - 1] === "bulan") pairs.push([R0.slice(0, -1), P0.slice(0, -1)]);
  if (R0.length > 1 && R0[0] === "bulan") pairs.push([R0.slice(1), P0.slice(1)]);
  for (const fz of [false, true]) for (const [R, P] of pairs) { const f = chFind(R, P, targets, pool, fz); if (f) return done(f); }
  const [R, P] = pairs[pairs.length > 1 ? 1 : 0];
  // 2) 文法問題のよくあるまちがい
  for (const t of [R, P]) {
    const w = db.wrong.get(t.join(" "));
    if (!w) continue;
    const right = chCanon(chTok(w.right)).toks;
    const f = chFind(right, right, targets, pool, false) || (pool ? { tgt: { pool: { id: w.right, ja: (db.pool.get(right.join(" ")) || {}).ja || "", g: w.g } }, caps: [], spell: [], toks: right } : null);
    if (f) return done(f, "fix", { type: "gq", g: w.g });
  }
  // 3) 1か所だけ変えてみる（R と P に同じ変え方をする）
  const tryV = (r, p, fix) => { const f = chFind(r, p, targets, pool, true); return f ? done(f, "fix", fix) : null; };
  const at = (a, i, x) => a.slice(0, i).concat(x, a.slice(i + 1));
  const SW = { tidak: ["bukan", "belum"], bukan: ["tidak"], belum: ["tidak"] };
  for (let i = 0; i < R.length; i++) for (const to of SW[P[i]] || []) {
    const r = tryV(at(R, i, [to]), at(P, i, [to]), { type: "neg", from: P[i], to }); if (r) return r;
  }
  for (const from of Object.keys(SW)) if (P.filter(x => x === from).length > 1) for (const to of SW[from]) {
    const all = a => a.map((x, i) => P[i] === from ? to : x);
    const r = tryV(all(R), all(P), { type: "neg", from, to }); if (r) return r;
  }
  // 語順（時の言葉の場所だけがちがうなら、まちがいにしない）
  // 並べかえても、型の「必ずある言葉」が入力にない型は合わないので、先にのぞく（重さ対策）
  if (R.length >= 2 && R.length <= 6) {
    const idx = R.map((_, i) => i);
    const cand = targets.filter(tg => chNeed(tg).every(l => P.includes(l) || R.some(w => chFz(w, l, true))));
    for (const perm of chPermute(idx)) {
      if (perm.every((v, i) => v === i)) continue;
      const r = perm.map(i => R[i]), p = perm.map(i => P[i]);
      const f = chFind(r, p, cand, pool, true);
      if (!f) continue;
      if (chSame(chNoTime(p), chNoTime(P))) return done(f);
      return done(f, "fix", { type: "order" });
    }
  }
  // ここから下は、決まった会話（何を言うかわかっているとき）だけ
  if (!opts.loose) return null;
  const lits = new Set(); targets.forEach(tg => chLits(tg.nodes, lits));
  // tidak・bukan・belum を消すと意味が逆になるので、「なくても通じる」にはしない
  for (let i = 0; i < R.length; i++) { if (SW[P[i]]) continue; const r = tryV(at(R, i, []), at(P, i, []), { type: "extra", from: P[i] }); if (r) return r; }
  for (const w of lits) for (let i = 0; i <= R.length; i++) {
    const r = tryV(R.slice(0, i).concat([w], R.slice(i)), P.slice(0, i).concat([w], P.slice(i)), { type: "miss", to: w }); if (r) return r;
  }
  for (let i = 0; i < R.length; i++) for (const w of lits) {
    if (w === P[i]) continue;
    const r = tryV(at(R, i, [w]), at(P, i, [w]), { type: "swap", from: P[i], to: w }); if (r) return r;
  }
  return null;
}
// 直しの説明（中学生向け）
function chFixText(f){
  const ja = w => { const j = chWordJa(w); return j ? `（${j}）` : ""; };
  switch (f.type) {
    case "spell": return `つづり：<s>${esc(f.from)}</s> → <b>${esc(f.to)}</b>${esc(ja(f.to))}`;
    case "split": return `<b>${esc(f.to)}</b> は分けて書くよ（${esc(f.from)} → ${esc(f.to)}）`;
    case "casual": return `<b>${esc(f.from)}</b> は くだけた言い方（ていねいに言うと ${esc(f.to)}）。友だちどうしならOK`;
    case "neg":
      if (f.to === "bukan") return `名詞（人・もの）を打ち消すときは <b>bukan</b>。tidak は動詞・形容詞のとき`;
      if (f.to === "belum") return `「もう〜した？（sudah）」に「まだ」と答えるときは <b>belum</b>。tidak だと「しない」になっちゃう`;
      return `動詞・形容詞を打ち消すときは <b>tidak</b>。bukan は名詞（人・もの）のとき`;
    case "order": return `ならべる順番がちがうみたい。インドネシア語は、くわしくする言葉が<b>うしろ</b>（nama saya ＝ わたしの名前、rumah besar ＝ 大きい家）`;
    case "extra": return `<b>${esc(f.from)}</b> はなくても通じるよ`;
    case "miss": return `<b>${esc(f.to)}</b>${esc(ja(f.to))} がぬけてるかも`;
    case "swap": return `<s>${esc(f.from)}</s> のところは <b>${esc(f.to)}</b>${esc(ja(f.to))} かな`;
    case "gq": { const g = typeof GRAMMAR === "function" && GRAMMAR(f.g); return g ? `文法メモ「${esc(g.title)}」：${esc(g.body)}` : "よくあるまちがい"; }
  }
  return "";
}
const CH_FIX_G = { neg: f => f.to === "belum" || f.from === "belum" ? "g4-7a" : "g1-6a", order: () => "g1-3a", gq: f => f.g };
// 直した文の、ちがう言葉の番号（chGlossHtml が光らせる）
function chDiff(orig, fixed){
  const a = orig, b = fixed;
  const L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const keep = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { keep.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return new Set(b.map((w, k) => k).filter(k => !keep.has(k)));
}

/* ---------- 「こういう意味？」 ---------- */
function chSim(a, b){
  const wt = w => CH_LIGHT.has(w) ? .4 : 1;
  const cnt = arr => { const m = new Map(); arr.forEach(w => m.set(w, (m.get(w) || 0) + 1)); return m; };
  const A = cnt(a), B = cnt(b);
  let ov = 0, wa = 0, wb = 0;
  for (const [w, n] of A) { wa += wt(w) * n; if (B.has(w)) ov += wt(w) * Math.min(n, B.get(w)); }
  for (const [w, n] of B) wb += wt(w) * n;
  if (!wa || !wb) return 0;
  // 順番も少し見る
  const L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  return (2 * ov / (wa + wb)) * .8 + (L[0][0] / Math.max(a.length, b.length)) * .2;
}
const chBigr = s => { const t = String(s).replace(/[\s、。！？!?.,「」（）()・…ー〜～]/g, ""); const m = []; for (let i = 0; i < t.length - 1; i++) m.push(t.slice(i, i + 2)); return t.length === 1 ? [t] : m; };
function chSimJa(a, b){
  const A = chBigr(a), B = chBigr(b); if (!A.length || !B.length) return 0;
  const bs = B.slice(); let ov = 0;
  for (const x of A) { const k = bs.indexOf(x); if (k >= 0) { ov++; bs.splice(k, 1); } }
  return 2 * ov / (A.length + B.length);
}
// cands: [{ id, ja }]。似ている順に最大 n 個
function chGuess(raw, cands, n){
  const isJa = chJa(raw);
  let toks = null;
  if (!isJa) { const c = chCanon(chTok(raw)).toks; toks = chSpell(c).toks; }
  const seen = new Set();
  return cands.map(c => ({ c, s: isJa ? chSimJa(raw, c.ja) : chSim(toks, c.toks || chCanon(chTok(c.id)).toks) }))
    .filter(x => x.s >= (isJa ? .28 : .34))
    .sort((a, b) => b.s - a.s)
    .filter(x => { const k = x.c.id.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
    .slice(0, n || 3).map(x => x.c);
}
// 知らない言葉（辞書にない語）
function chUnknown(raw){
  const { vocab } = chDb();
  return chCanon(chTok(raw)).toks.filter(w => !vocab.has(w) && !/^\d+$/.test(w));
}

/* ========== 話題（決まった会話） ==========
   need: このレッスンを読んだらひらく
   turns: { b: Bulan のインドネシア語, ja: 訳, ask: 何を答えるか（日本語）, model: お手本, mja: お手本の訳,
            ok: [{ p: パターン, r: { id, ja } Bulan の返事 }], r: 返事（ok に r がないとき）, check: 中身の確認 }
   返事の {1} は * や # で取り出したもの。{ja1} はその意味 */
const CHAT_SCENES = [
  { id: "salam", need: "1-2", title: "夜のあいさつ", sub: "Salam", turns: [
    { b: "Selamat malam!", ja: "こんばんは！", ask: "夜のあいさつを返そう", model: "Selamat malam.", mja: "こんばんは。",
      ok: [{ p: "(halo) selamat malam" }, { p: "halo" }], ng: [{ p: "selamat [pagi|siang|sore]", why: "いまは夜の図書室。夜のあいさつは <b>Selamat malam</b>（pagi は朝、siang は昼、sore は夕方）", g: "g1-2a" }] },
    { b: "Apa kabar?", ja: "元気？", ask: "「元気だよ、ありがとう」と答えよう", model: "Baik, terima kasih.", mja: "元気だよ、ありがとう。",
      ok: [{ p: "(saya) baik (terima kasih (banyak))" }], r: { id: "Baik, terima kasih.", ja: "わたしも元気。……ちょっとねむいけど。" } },
    { b: "Sampai jumpa besok!", ja: "また明日ね！", ask: "「また明日ね」と返そう", model: "Sampai jumpa besok!", mja: "また明日ね！",
      ok: [{ p: "sampai jumpa (besok|lagi)" }, { p: "selamat malam" }] }
  ] },
  { id: "terima", need: "1-4", title: "ありがとう・ごめんね", sub: "Terima kasih", turns: [
    { b: "Silakan duduk.", ja: "どうぞすわって。", ask: "お礼を言おう", model: "Terima kasih.", mja: "ありがとう。",
      ok: [{ p: "terima kasih (banyak)" }] },
    { b: "Terima kasih sudah datang.", ja: "来てくれてありがとう。", ask: "「どういたしまして」と返そう", model: "Sama-sama.", mja: "どういたしまして。",
      ok: [{ p: "sama-sama" }], ng: [{ p: "terima kasih (banyak)", why: "「ありがとう」と言われたら <b>Sama-sama</b>（どういたしまして）", g: "g1-4a" }] },
    { b: "Maaf, saya mengantuk…", ja: "ごめん、ねむくて……", ask: "「大丈夫だよ」と言ってあげよう", model: "Tidak apa-apa.", mja: "大丈夫だよ。",
      ok: [{ p: "tidak apa-apa (kok)" }], r: { id: "Terima kasih.", ja: "……ありがと。やさしいね。" } }
  ] },
  { id: "kenal", need: "1-3", title: "はじめまして", sub: "Perkenalan", turns: [
    { b: "Halo! Nama saya Bulan. Siapa nama kamu?", ja: "こんにちは！わたしの名前は Bulan。あなたの名前は？", ask: "名前を言おう（本当の名前じゃなくてもいいよ）", model: "Nama saya ～.", mja: "わたしの名前は～です。",
      ok: [{ p: "(halo) (kenalkan) nama saya *" }, { p: "(halo) saya *" }, { p: "*", note: "名前だけでも通じる。Nama saya ～ と文で言うと、もっといいよ" }], r: { id: "Halo, {1}!", ja: "よろしくね、{1}。" } },
    { b: "Senang bertemu dengan kamu.", ja: "会えてうれしい。", ask: "「わたしも」と返そう", model: "Senang bertemu dengan kamu juga.", mja: "わたしも会えてうれしい。",
      ok: [{ p: "(ya) senang bertemu dengan kamu (juga)" }, { p: "(ya) saya juga (senang)" }, { p: "terima kasih" }] },
    { b: "Kamu orang Jepang?", ja: "あなたは日本人？", ask: "「はい、日本人です」と答えよう", model: "Ya, saya orang Jepang.", mja: "はい、わたしは日本人です。",
      ok: [{ p: "(ya) (betul) (saya orang jepang)" }, { p: "ya" }, { p: "bukan (saya orang *)", r: { id: "", ja: "そうなんだ。" } }, { p: "(bukan) saya bukan orang jepang (saya orang *)", r: { id: "", ja: "そうなんだ。" } }] },
    { b: "Kamu pelajar?", ja: "あなたは生徒？", ask: "「はい、生徒です」と答えよう", model: "Ya, saya pelajar.", mja: "はい、わたしは生徒です。",
      ok: [{ p: "ya" }, { p: "(ya) (betul) (saya [pelajar|murid] (smp))" }, { p: "(ya) saya kelas dua smp" }, { p: "bukan (saya *)" }], r: { id: "Saya juga suka belajar.", ja: "わたしも勉強は好き。……本を読むのはもっと好き。" } },
    { b: "Sampai jumpa!", ja: "またね！", ask: "「またね」と返そう", model: "Sampai jumpa!", mja: "またね！",
      ok: [{ p: "sampai jumpa (lagi|besok)" }] }
  ] },
  { id: "asal", need: "1-7", title: "どこから来たの？", sub: "Dari mana?", turns: [
    { b: "Kenalkan, nama saya Bulan.", ja: "はじめまして、Bulan です。", ask: "自己紹介を返そう", model: "Kenalkan, nama saya ～.", mja: "はじめまして、～です。",
      ok: [{ p: "(halo) (kenalkan) nama saya *" }, { p: "(halo) (kenalkan) saya *" }], r: { id: "Halo, {1}!", ja: "よろしく、{1}。" } },
    { b: "Kamu dari mana?", ja: "どこの出身？", ask: "出身を答えよう", model: "Saya dari Jepang.", mja: "わたしは日本出身です。",
      ok: [{ p: "(saya) dari *" }], r: { id: "Oh, dari {1}.", ja: "{1}から来たんだね。" } },
    { b: "Kamu tinggal di mana?", ja: "どこに住んでるの？", ask: "住んでいるところを答えよう", model: "Saya tinggal di Tokyo.", mja: "わたしは東京に住んでいます。",
      ok: [{ p: "(saya) tinggal di *" }, { p: "di *" }], r: { id: "Saya tinggal di perpustakaan.", ja: "わたしは図書室に住んでる。……本当だよ。" } },
    { b: "Kamu di rumah?", ja: "いまは家にいる？", ask: "いまいる場所を答えよう", model: "Ya, saya di rumah.", mja: "うん、家にいるよ。",
      ok: [{ p: "ya" }, { p: "(ya) (saya) di rumah" }, { p: "(tidak|bukan) (saya) (tidak) di *" }, { p: "tidak" }] },
    { b: "Sampai jumpa!", ja: "またね！", ask: "「またね」と返そう", model: "Sampai jumpa!", mja: "またね！",
      ok: [{ p: "sampai jumpa (lagi|besok)" }] }
  ] },
  { id: "umur", need: "2-6", title: "年れいと誕生日", sub: "Umur", turns: [
    { b: "Berapa umur kamu?", ja: "あなたは何歳？", ask: "年れいを答えよう", model: "Umur saya empat belas tahun.", mja: "わたしは14歳です。",
      ok: [{ p: "(umur saya) # (tahun)" }, { p: "saya # tahun" }], r: { id: "", ja: "{n}歳なんだね。" } },
    { b: "Kapan ulang tahun kamu?", ja: "誕生日はいつ？", ask: "誕生日の月を答えよう", model: "Ulang tahun saya bulan Maret.", mja: "わたしの誕生日は3月。",
      ok: [{ p: "(ulang tahun saya) (bulan) {month}" }, { p: "(ulang tahun saya) (tanggal) # (bulan) {month}" }], r: { id: "", ja: "{month}ね。……おぼえておく。" } },
    { b: "Hari ini hari apa?", ja: "今日は何曜日？", ask: "今日の曜日を答えよう", model: "Hari ini hari ～.", mja: "今日は～曜日。", check: "today",
      ok: [{ p: "(hari ini) (hari) {wd}" }] },
    { b: "Besok hari apa?", ja: "明日は何曜日？", ask: "明日の曜日を答えよう", model: "Besok hari ～.", mja: "明日は～曜日。", check: "tomorrow",
      ok: [{ p: "(besok) (hari) {wd}" }] }
  ] },
  { id: "suka", need: "3-8", title: "好きなもの", sub: "Suka apa?", turns: [
    { b: "Kamu suka apa?", ja: "何が好き？", ask: "好きなものを言おう", model: "Saya suka kucing.", mja: "ネコが好き。",
      ok: [{ p: "(saya) (paling) suka *" }], r: { id: "", ja: "{ja1}が好きなんだ。" } },
    { b: "Warna favorit kamu apa?", ja: "いちばん好きな色は？", ask: "好きな色を言おう", model: "Warna favorit saya ungu.", mja: "わたしのお気に入りの色はむらさき。",
      ok: [{ p: "(warna favorit saya) {color}" }, { p: "(saya) (paling) suka (warna) {color}" }], r: { id: "", ja: "{color}、いいね。わたしはむらさき。" } },
    { b: "Kamu suka kucing?", ja: "ネコは好き？", ask: "はい・いいえで答えよう", model: "Ya, saya suka kucing.", mja: "うん、ネコが好き。",
      ok: [{ p: "ya", r: { id: "Saya juga suka kucing.", ja: "わたしもネコが好き。" } }, { p: "(ya) (saya) (paling) suka (kucing) (karena lucu)", r: { id: "Saya juga suka kucing.", ja: "わたしもネコが好き。" } }, { p: "tidak", r: { id: "", ja: "……そっか。" } }, { p: "(tidak) (saya) tidak suka (kucing)", r: { id: "", ja: "……そっか。" } }, { p: "(ya|tidak) (saya) (paling) suka *", r: { id: "", ja: "{ja1}が好きなんだ。" } }] },
    { b: "Hewan favorit kamu apa?", ja: "いちばん好きな動物は？", ask: "好きな動物を言おう", model: "Saya paling suka kelinci.", mja: "ウサギがいちばん好き。",
      ok: [{ p: "(hewan favorit saya) *" }, { p: "(saya) (paling) suka *" }], r: { id: "", ja: "{ja1}、かわいいよね。" } }
  ] },
  { id: "rasa", need: "4-4", title: "いまの気分", sub: "Perasaan", turns: [
    { b: "Kamu capek?", ja: "つかれてる？", ask: "はい・いいえで答えよう", model: "Tidak, saya tidak capek.", mja: "ううん、つかれてない。",
      ok: [{ p: "ya", r: { id: "", ja: "……おつかれさま。" } }, { p: "(ya) (saya) (agak) capek (sekali)", r: { id: "", ja: "……おつかれさま。" } }, { p: "tidak" }, { p: "(tidak) (saya) tidak capek" }] },
    { b: "Kamu lapar?", ja: "おなかすいてる？", ask: "はい・いいえで答えよう", model: "Ya, saya lapar.", mja: "うん、おなかすいた。",
      ok: [{ p: "ya" }, { p: "(ya) (saya) (agak) lapar (sekali)" }, { p: "tidak" }, { p: "(tidak) (saya) tidak lapar" }] },
    { b: "Saya mengantuk. Kamu juga?", ja: "わたしはねむい。あなたも？", ask: "「わたしも」か「ねむくない」で答えよう", model: "Ya, saya juga mengantuk.", mja: "うん、わたしもねむい。",
      ok: [{ p: "ya" }, { p: "(ya) (saya) juga (mengantuk)" }, { p: "(ya) (saya) mengantuk (juga)" }, { p: "tidak", r: { id: "", ja: "……いいなあ。" } }, { p: "(tidak) (saya) tidak mengantuk", r: { id: "", ja: "……いいなあ。" } }] },
    { b: "Kamu takut anjing?", ja: "イヌはこわい？", ask: "はい・いいえで答えよう", model: "Tidak, saya tidak takut anjing.", mja: "ううん、イヌはこわくない。",
      ok: [{ p: "ya" }, { p: "(ya) (saya) (agak) takut (anjing)" }, { p: "tidak" }, { p: "(tidak) (saya) tidak takut (anjing)" }] }
  ] },
  { id: "sudah", need: "4-7", title: "もう？まだ？", sub: "Sudah? Belum?", turns: [
    { b: "Kamu sudah makan?", ja: "もうごはん食べた？", ask: "「もう食べた」か「まだ」で答えよう", model: "Belum. Saya belum makan.", mja: "まだ。まだ食べてない。",
      ok: [{ p: "(ya) sudah" }, { p: "(ya) (sudah) (saya) sudah makan" }, { p: "belum", r: { id: "Ayo makan!", ja: "食べよう！……わたしも、おなかすいた。" } }, { p: "(belum) (saya) belum makan", r: { id: "Ayo makan!", ja: "食べよう！……わたしも、おなかすいた。" } }] },
    { b: "Kamu sedang apa?", ja: "いま何してる？", ask: "いましていることを言おう", model: "Saya sedang belajar.", mja: "勉強しているところ。",
      ok: [{ p: "(saya) sedang *" }], r: { id: "", ja: "「{ja1}」してるところなんだ。" } },
    { b: "Kamu pernah ke Bali?", ja: "バリに行ったことある？", ask: "「ある」か「まだない」で答えよう", model: "Belum pernah.", mja: "まだ行ったことない。",
      ok: [{ p: "(ya) pernah" }, { p: "(ya) (pernah) (saya) pernah ke bali" }, { p: "belum (pernah)" }, { p: "(belum) (pernah) (saya) belum pernah (ke bali)" }, { p: "(saya) tidak pernah (ke bali)" }] },
    { b: "Besok kamu akan belajar?", ja: "明日は勉強するつもり？", ask: "はい・いいえで答えよう", model: "Ya, saya akan belajar.", mja: "うん、勉強するつもり。",
      ok: [{ p: "ya" }, { p: "(ya) (besok) (saya) (akan) belajar (besok)" }, { p: "tidak" }, { p: "(tidak) (besok) (saya) tidak (akan) belajar (besok)" }], r: { id: "", ja: "……図書室で待ってるね。" } }
  ] },
  { id: "hari", need: "5-7", title: "わたしの一日", sub: "Sehari-hari", turns: [
    { b: "Jam berapa kamu bangun?", ja: "何時に起きる？", ask: "起きる時間を言おう", model: "Saya bangun jam enam.", mja: "6時に起きる。",
      ok: [{ p: "(biasanya) (saya) bangun jam #" }, { p: "jam #" }], r: { id: "", ja: "{n}時……わたしはまだ寝てる時間。" } },
    { b: "Kamu sarapan apa?", ja: "朝ごはんに何を食べる？", ask: "朝ごはんを言おう", model: "Saya sarapan roti.", mja: "朝ごはんにパンを食べる。",
      ok: [{ p: "(biasanya) (saya) [sarapan|makan] *" }], r: { id: "", ja: "{ja1}、おいしそう。" } },
    { b: "Jam berapa kamu tidur?", ja: "何時に寝る？", ask: "寝る時間を言おう", model: "Saya tidur jam sebelas.", mja: "11時に寝る。",
      ok: [{ p: "(biasanya) (saya) tidur jam #" }, { p: "jam #" }], r: { id: "", ja: "{n}時ね。……夜は図書室の時間。" } },
    { b: "Kamu belajar setiap hari?", ja: "毎日勉強してる？", ask: "答えてみよう", model: "Ya, saya belajar setiap hari.", mja: "うん、毎日勉強してる。",
      ok: [{ p: "ya" }, { p: "(ya) (saya) belajar setiap hari" }, { p: "(ya) setiap hari" }, { p: "(saya) [kadang-kadang|biasanya|selalu] (belajar)" }, { p: "tidak (setiap hari)" }], r: { id: "Bagus!", ja: "えらい。……ちょっとずつで、いいからね。" } }
  ] },
  { id: "hobi", need: "6-1", title: "趣味と夢", sub: "Hobi dan cita-cita", turns: [
    { b: "Hobi kamu apa?", ja: "あなたの趣味は？", ask: "趣味を言おう", model: "Hobi saya membaca.", mja: "わたしの趣味は読書です。",
      ok: [{ p: "hobi saya *" }, { p: "saya suka *" }], r: { id: "", ja: "{ja1}、いいね。わたしは本を読むこと。" } },
    { b: "Kamu suka anime?", ja: "アニメは好き？", ask: "はい・いいえで答えよう", model: "Ya, saya suka anime.", mja: "うん、アニメが好き。",
      ok: [{ p: "ya" }, { p: "(ya) (saya) (paling) suka anime (jepang)" }, { p: "tidak" }, { p: "(tidak) (saya) tidak suka anime" }] },
    { b: "Cita-cita kamu apa?", ja: "あなたの夢は？", ask: "なりたいものを言おう", model: "Cita-cita saya menjadi penulis.", mja: "わたしの夢は作家になること。",
      ok: [{ p: "cita-cita saya (menjadi) *" }, { p: "saya [mau|ingin] menjadi *" }], r: { id: "Semangat!", ja: "がんばって。……応援してる。" } }
  ] },
  { id: "makan", need: "6-3", title: "レストランで", sub: "Di restoran", turns: [
    { b: "Selamat malam. Mau pesan apa?", ja: "こんばんは。何にしますか？", ask: "食べたいものを注文しよう", model: "Minta nasi goreng satu.", mja: "ナシゴレンをひとつください。",
      ok: [{ p: "(selamat malam) minta *" }, { p: "(selamat malam) saya (mau) pesan *" }, { p: "(selamat malam) saya mau *" }] },
    { b: "Minumnya apa?", ja: "飲み物は？", ask: "飲み物を注文しよう", model: "Minta teh manis.", mja: "あまいお茶をください。",
      ok: [{ p: "minta *" }, { p: "saya (mau) (pesan) *" }] },
    { b: "Pedas?", ja: "からくしますか？", ask: "からいのがいいか答えよう", model: "Tidak pedas, ya.", mja: "からくしないでね。",
      ok: [{ p: "tidak pedas (ya)" }, { p: "ya (pedas)" }, { p: "tidak" }, { p: "sedikit (pedas)" }] },
    { b: "Silakan makan.", ja: "どうぞ、めしあがれ。", ask: "お礼を言おう", model: "Terima kasih.", mja: "ありがとう。",
      ok: [{ p: "terima kasih (banyak)" }] }
  ] }
];

/* ========== 自由におしゃべり：Bulan が答えられる質問 ========== */
const chHourWord = () => { const h = new Date().getHours() % 12 || 12; return { n: h, w: chNumWord(h) }; };
const chGreetNow = () => { const h = new Date().getHours(); return h >= 4 && h < 11 ? "pagi" : h < 15 ? "siang" : h < 18 ? "sore" : "malam"; };
const CHAT_INTENTS = [
  { p: ["(halo) selamat [pagi|siang|sore|malam]"], r: (c, t) => {
      const w = t.find(x => ["pagi", "siang", "sore", "malam"].includes(x)), now = chGreetNow();
      return { id: `Selamat ${now}!`, ja: w === now ? "あいさつ、ばっちり。" : `……いまは「${now}」の時間かも（pagi 朝／siang 昼／sore 夕方／malam 夜）。` };
    } },
  { p: ["halo", "hai", "halo apa kabar"], r: () => ({ id: "Halo! Apa kabar?", ja: "こんにちは。元気？" }) },
  { p: ["apa kabar (kamu)", "kamu apa kabar", "bagaimana kabar (kamu)"], r: () => ({ id: "Baik, terima kasih.", ja: "元気だよ、ありがとう。……ちょっとねむいけど。" }) },
  { p: ["(saya) baik (terima kasih)", "baik baik saja"], r: () => ({ id: "", ja: "……よかった。" }) },
  { p: ["terima kasih (banyak)"], r: () => ({ id: "Sama-sama.", ja: "どういたしまして。" }) },
  { p: ["sama-sama", "terima kasih kembali", "kembali", "sama-sama kembali"], r: () => ({ id: "Sama-sama.", ja: "どういたしまして。……お互いさま、だね。" }) },
  { p: ["selamat (datang)", "selamat [ulang tahun|tahun baru|makan|jalan|istirahat]"], r: (c, t) => ({ id: "Terima kasih.", ja: "……ありがと。" }) },
  { p: ["sampai nanti", "sampai ketemu lagi", "selamat tinggal", "dah"], r: () => ({ id: "Sampai jumpa lagi!", ja: "またね。……待ってる。" }) },
  { p: ["maaf", "maaf saya *"], r: () => ({ id: "Tidak apa-apa.", ja: "大丈夫だよ。" }) },
  { p: ["permisi"], r: () => ({ id: "Silakan.", ja: "どうぞ。" }) },
  { p: ["siapa nama kamu", "nama kamu siapa", "kamu siapa"], r: () => ({ id: "Nama saya Bulan.", ja: "わたしの名前は Bulan。月って意味。" }) },
  { p: ["(halo) (kenalkan) nama saya *"], r: c => ({ id: `Halo, ${chCap(c[0])}! Senang bertemu dengan kamu.`, ja: `よろしくね、${chCap(c[0])}。会えてうれしい。` }) },
  { p: ["senang bertemu dengan kamu (juga)"], r: () => ({ id: "Saya juga.", ja: "わたしも。" }) },
  { p: ["kamu dari mana", "kamu orang mana"], r: () => ({ id: "Saya dari bulan.", ja: "わたしは月から来た。……なんてね。" }) },
  { p: ["saya dari *"], r: c => ({ id: "", ja: `${chCap(c[0])}から来たんだね。` }) },
  { p: ["kamu tinggal di mana"], r: () => ({ id: "Saya tinggal di perpustakaan.", ja: "わたしは図書室に住んでる。" }) },
  { p: ["saya tinggal di *"], r: c => ({ id: "", ja: `${chCap(c[0])}に住んでるんだね。` }) },
  { p: ["berapa umur kamu", "umur kamu berapa"], r: () => ({ id: "", ja: "……ひみつ。図書室の本と同じくらい、かも。" }) },
  { p: ["(umur saya) # tahun", "saya # tahun"], r: c => ({ id: "", ja: `${c[0].v}歳なんだね。` }) },
  { p: ["kamu suka apa", "kamu paling suka apa"], r: () => ({ id: "Saya suka buku.", ja: "本が好き。……あと、月と夜。" }) },
  { p: ["(saya) (paling) suka *"], r: c => ({ id: "Bagus!", ja: `いいね。${chCapJa(c[0])}が好きなんだ。` }) },
  { p: ["warna favorit kamu apa", "kamu suka warna apa"], r: () => ({ id: "Warna favorit saya ungu.", ja: "わたしのお気に入りの色は、むらさき。" }) },
  { p: ["warna favorit saya {color}"], r: c => ({ id: "", ja: `${CH_COLOR[c[0].v]}、いいね。` }) },
  { p: ["hobi kamu apa", "apa hobi kamu"], r: () => ({ id: "Hobi saya membaca.", ja: "わたしの趣味は読書。" }) },
  { p: ["hobi saya *"], r: c => ({ id: "Bagus!", ja: `${chCapJa(c[0])}、すてきな趣味。` }) },
  { p: ["kamu [mengantuk|capek|lapar|haus|sedih|senang|bosan|marah|takut]"], r: (c, t) => t[1] === "mengantuk" ? { id: "Ya, saya mengantuk.", ja: "うん、ねむい。……いつもだけど。" } : { id: `Tidak, saya tidak ${t[1]}.`, ja: `ううん、${chWordJa(t[1]) || ""}じゃない。……ねむいだけ。` } },
  { p: ["saya (agak) [mengantuk|capek|lapar|haus|sedih|senang|bosan|marah] (sekali)"], r: (c, t) => {
      const w = t.find(x => ["mengantuk", "capek", "lapar", "haus", "sedih", "senang", "bosan", "marah"].includes(x));
      const ja = { mengantuk: "……わかる。わたしも、ねむい。", capek: "……おつかれさま。少し休もう。", lapar: "なにか食べてきて。待ってる。", haus: "お水、飲んできて。", sedih: "……そばにいるよ。", senang: "うれしいなら、わたしもうれしい。", bosan: "……じゃあ、新しい本を読もう。", marah: "……深呼吸。ゆっくりね。" };
      return { id: "", ja: ja[w] };
    } },
  { p: ["kamu sudah makan", "sudah makan"], r: () => ({ id: "Belum.", ja: "まだ。……本を読んでたら忘れてた。" }) },
  { p: ["(saya) [sudah|belum] makan"], r: (c, t) => ({ id: t.includes("sudah") ? "" : "Ayo makan!", ja: t.includes("sudah") ? "えらい。" : "食べよう！" }) },
  { p: ["kamu sedang apa", "sedang apa", "lagi apa"], r: () => ({ id: "Saya sedang membaca.", ja: "本を読んでるところ。" }) },
  { p: ["(saya) sedang *"], r: c => ({ id: "", ja: `${chCapJa(c[0])}してるところなんだ。` }) },
  { p: ["hari ini hari apa"], r: () => { const d = new Date().getDay(); return { id: `Hari ini hari ${chCap({ w: [CH_WD[d]] })}.`, ja: `今日は${CH_WD_JA[d]}。` }; } },
  { p: ["besok hari apa"], r: () => { const d = (new Date().getDay() + 1) % 7; return { id: `Besok hari ${chCap({ w: [CH_WD[d]] })}.`, ja: `明日は${CH_WD_JA[d]}。` }; } },
  { p: ["(sekarang) jam berapa (sekarang)"], r: () => { const h = chHourWord(); return { id: `Sekarang jam ${h.w}.`, ja: `いまは${h.n}時ごろ。` }; } },
  { p: ["sampai jumpa (lagi|besok)", "selamat tidur", "dadah"], r: () => ({ id: "Sampai jumpa lagi!", ja: "またね。……待ってる。" }) },
  { p: ["(saya) suka kamu", "kamu lucu", "kamu cantik"], r: () => ({ id: "Terima kasih.", ja: "……ありがと。ちょっと、てれる。" }) },
  { p: ["ya", "tidak", "betul", "oke", "ok"], r: () => ({ id: "", ja: "……うん。" }) }
];
const chCap = c => { const s = (c.w || []).join(" "); return s.charAt(0).toUpperCase() + s.slice(1); };
const chCapJa = c => { const s = (c.w || []).join(" "); return chWordJa(s) || (c.w.length === 1 ? s : chCap(c)) || s; };
let CH_INTENT_T = null;
function chIntentTargets(){
  if (CH_INTENT_T) return CH_INTENT_T;
  CH_INTENT_T = CHAT_INTENTS.flatMap((it, i) => it.p.map(p => ({ nodes: chParse(p), intent: i, src: p, wild: p.includes("*") })));
  // * に入れない言葉は、そのパターン自身の言葉だけ（パターンが増えても * がせまくならないように）
  CH_INTENT_T.forEach(tg => tg.ban = chLits(tg.nodes));
  return CH_INTENT_T;
}

/* ========== 状態 ========== */
function chatState(){
  S.chat = S.chat || {};
  S.chat.done = S.chat.done || {};          // 話題ID → はじめて終えた日
  if (!S.chat.day || S.chat.day.d !== today()) S.chat.day = { d: today(), got: [], free: 0 };   // 今日しずくをもらった話題・自由会話
  if (S.settings.chatVoice == null) S.settings.chatVoice = true;
  if (S.settings.chatJa == null) S.settings.chatJa = true;
  if (S.settings.chatWord == null) S.settings.chatWord = true;   // 1語ずつの意味（js/chat-gloss.js）
  return S.chat;
}
const chSceneOpen = sc => typeof cleared === "function" ? (cleared(sc.need) || !!S.done[sc.need]) : !!S.done[sc.need];
const CHAT_DROPS = { turn: 3, scene: 15, again: 5, free: 2, freeMax: 20 };

/* ========== 画面 ========== */
let CH = null;   // いまの会話 { mode, sc, ti, log, tries, hint, ok, fixes, name }
function openChat(){
  chatState();
  document.body.classList.add("in-lesson", "in-chat");
  CH = null;
  renderChatMenu();
}
function exitChat(){ CH = null; document.body.classList.remove("in-lesson", "in-chat"); if (hasTTS) speechSynthesis.cancel(); go("home"); }
// 教えた言葉の「未確認メモ」一覧（辞書で確かめて、合ってたら正式に覚える）
function chLrnCard(){
  const L = (chatState().mem || {}).learned || {}, ws = Object.keys(L).filter(w => !chLrnOk(L[w]));
  if (!ws.length) return "";
  return `<div class="card"><div class="h2">教えた言葉の確認<small>Belum dicek</small></div>
    <p class="sub" style="margin-top:0">Bulan に教えた言葉は、まだ「たぶん」で覚えてるよ。辞書で確かめて、合ってたら押してね。</p>
    ${ws.map(w => `<div style="margin:10px 0"><b>${esc(w)}</b> ＝ ${esc(chLrnJa(L[w]))}${chLrnBtns(w)}</div>`).join("")}
    <button class="ch-chip" id="c-lcopy" type="button">${ic("clip")}未確認メモをコピー</button></div>`;
}
function renderChatMenu(){
  chatState();
  const items = CHAT_SCENES.map(sc => {
    const open = chSceneOpen(sc), done = S.chat.done[sc.id];
    const l = LESSONS[sc.need];
    return `<button class="lesson ${done ? "done" : ""}" data-scene="${sc.id}" ${open ? "" : "disabled"}>
      <span class="no">${ic(done ? "check" : "home")}</span><span class="grow"><span class="t">${esc(sc.title)}</span><br>
      <span class="s">${esc(sc.sub)}</span>${open ? "" : `<br><span class="sub" style="font-size:12px">「${esc(l ? l.title : sc.need)}」を読むとひらく</span>`}</span></button>`;
  }).join("");
  app.innerHTML = `<div class="topbar"><button class="close" id="x" aria-label="もどる">${ic("close")}</button><div class="grow h2" style="margin:0">Bulan とおしゃべり<small>Ngobrol</small></div></div>
    <div class="talk"><div id="c-bulan" class="bulan"></div><div class="bubble">……インドネシア語で、話そう。まちがえても、わたしが直すから。だいじょうぶ。</div></div>
    <button class="btn" id="c-free">${ic("chat")}自由におしゃべり<small style="display:block;font-weight:400;font-size:12px;opacity:.85">好きな文を打つと、Bulan が答える・直す</small></button>
    <div class="card"><div class="h2">話題をえらぶ<small>Topik</small></div>
      <p class="sub" style="margin-top:0">Bulan の質問に答える練習。本を読むと話題がふえるよ。</p>${items}</div>
    ${chLrnCard()}
    <p class="hint">入力した文は、この端末の中だけでチェックしてるよ（どこにも送らない）</p>`;
  mountBulan($("#c-bulan"), "happy");
  app.querySelectorAll("[data-lok],[data-lng]").forEach(b => b.addEventListener("click", () => { chLrnSet(b.dataset.lok || b.dataset.lng, !!b.dataset.lok); renderChatMenu(); }));
  chWkFill(app);
  const cp = $("#c-lcopy"); if (cp) cp.addEventListener("click", () => { const L = chatState().mem.learned, t = Object.keys(L).filter(w => !chLrnOk(L[w])).map(w => w + "\t" + chLrnJa(L[w])).join("\n"); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("コピーしたよ"), () => toast("コピーできなかった")); });
  $("#x").addEventListener("click", exitChat);
  $("#c-free").addEventListener("click", () => startChat(null));
  app.querySelectorAll("[data-scene]").forEach(b => b.addEventListener("click", () => startChat(CHAT_SCENES.find(s => s.id === b.dataset.scene))));
  scrollTo(0, 0);
}
function startChat(sc){
  chatState();
  CH = { mode: sc ? "scene" : "free", sc, ti: 0, log: [], tries: 0, hint: 0, ok: 0, perfect: 0, fixes: [], name: null, end: false, lines: 0 };
  renderChat();
  if (sc) chBulanTurn();
  else {
    const h = chatState().hist || [];
    if (h.length) {
      CH.restoring = true;
      h.forEach(m => m.w === "me" ? chPush(chMine(m.t), "me") : chBulan({ id: m.id, ja: m.ja, noRec: true }));
      CH.restoring = false;
      chPush(`<div class="ch-hist-sep">── ここまでが前の会話 ──</div>`, "sep");
    } else chBulan({ id: `Selamat ${chGreetNow()}!`, ja: "……いらっしゃい。なにか話して。下のボタンから選んでもいいよ。" });
  }
}

const CH_STARTERS = ["Halo!", "Apa kabar?", "Siapa nama kamu?", "Nama saya ", "Kamu dari mana?", "Hari ini hari apa?", "Jam berapa sekarang?", "Kamu suka apa?", "Saya suka ", "Hobi kamu apa?", "Kamu sedang apa?", "Terima kasih!", "Sampai jumpa!"];
function renderChat(){
  const sc = CH.sc;
  app.innerHTML = `<div class="topbar"><button class="close" id="x" aria-label="もどる">${ic("close")}</button>
      <div class="grow"><div class="h2" style="margin:0;font-size:16px">${sc ? esc(sc.title) : "自由におしゃべり"}<small>${sc ? esc(sc.sub) : "Ngobrol bebas"}</small></div>
      ${sc ? `<div class="bar" style="margin-top:4px"><i id="c-prog" style="width:0%"></i></div>` : ""}</div>
      <button class="close ch-tog ch-tog-w ${S.settings.chatWord ? "on" : ""}" id="c-word" aria-label="1語ずつの意味を出す" aria-pressed="${!!S.settings.chatWord}">単語</button>
      <button class="close ch-tog ${S.settings.chatJa ? "on" : ""}" id="c-ja" aria-label="訳を出す">訳</button>
      <button class="close ch-tog ${S.settings.chatVoice ? "on" : ""}" id="c-voice" aria-label="自動で読み上げ">${ic("speaker")}</button></div>
    <div id="c-log" class="ch-log ${S.settings.chatJa ? "" : "noja"} ${S.settings.chatWord ? "" : "noword"}"></div>
    <div class="ch-input" id="c-input">
      <div class="ch-tools" id="c-tools"></div>
      <form id="c-form" class="ch-form" autocomplete="off"><textarea id="c-text" rows="1" autocapitalize="sentences" spellcheck="false" placeholder="インドネシア語で入力（改行できるよ）" maxlength="300"></textarea>
        <button class="btn" id="c-send" type="submit">送る</button></form>
    </div>`;
  $("#x").addEventListener("click", () => { if (CH.mode === "scene" && !CH.end && CH.ti > 0) chQuitAsk(); else renderChatMenu(); });
  $("#c-ja").addEventListener("click", () => { S.settings.chatJa = !S.settings.chatJa; save(); $("#c-ja").classList.toggle("on", S.settings.chatJa); $("#c-log").classList.toggle("noja", !S.settings.chatJa); });
  $("#c-word").addEventListener("click", () => { const on = S.settings.chatWord = !S.settings.chatWord; save(); $("#c-word").classList.toggle("on", on); $("#c-word").setAttribute("aria-pressed", on); $("#c-log").classList.toggle("noword", !on); toast(on ? "言葉の下に意味を出すよ" : "かくしたよ。言葉をタップすると意味が出るよ"); });
  $("#c-voice").addEventListener("click", () => { S.settings.chatVoice = !S.settings.chatVoice; save(); $("#c-voice").classList.toggle("on", S.settings.chatVoice); });
  $("#c-form").addEventListener("submit", e => { e.preventDefault(); chSend(); });
  const ta = $("#c-text"); ta.addEventListener("input", () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 120) + "px"; });
  $("#c-log").addEventListener("click", chLogClick);
  chTools();
}
function chQuitAsk(){
  openModal(`<div class="h2">おしゃべりをやめる？</div><div class="sub">この話題のしずくはもらえないよ</div>
    <div class="row" style="margin-top:14px"><button class="btn ghost" data-close>つづける</button><button class="btn" id="quit">やめる</button></div>`);
  $("#quit").addEventListener("click", () => { $("#modal").classList.remove("show"); renderChatMenu(); });
}
function chTools(){
  const el = $("#c-tools"); if (!el) return;
  if (CH.end) { el.innerHTML = ""; $("#c-form").hidden = true; return; }
  if (CH.mode === "free") {
    el.innerHTML = `<div class="ch-chips">${CH_STARTERS.map(s => `<button type="button" class="ch-chip" data-fill="${esc(s)}">${esc(s.trim())}${/ $/.test(s) ? "…" : ""}</button>`).join("")}${(S.chat.hist || []).length ? `<button type="button" class="ch-chip" id="c-clr">${ic("trash")}履歴を消す</button>` : ""}</div>`;
    const clr = el.querySelector("#c-clr"); if (clr) clr.addEventListener("click", chClearHist);
  } else {
    const t = CH.sc.turns[CH.ti];
    el.innerHTML = `<div class="ch-ask">${esc(t.ask)}</div><div class="ch-btns">
      <button type="button" class="ch-chip" id="c-hint">${ic("bulb")}ヒント</button>
      <button type="button" class="ch-chip" id="c-again">${ic("speaker")}もう一度</button>
      <button type="button" class="ch-chip" id="c-skip">› とばす</button></div>`;
    $("#c-hint").addEventListener("click", chHint);
    $("#c-again").addEventListener("click", () => speak(t.b));
    $("#c-skip").addEventListener("click", chSkip);
  }
  el.querySelectorAll("[data-fill]").forEach(b => b.addEventListener("click", () => { const i = $("#c-text"); i.value = b.dataset.fill; i.focus(); i.setSelectionRange(i.value.length, i.value.length); }));
}
function chScroll(){ requestAnimationFrame(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" })); }
function chPush(html, cls){
  const log = $("#c-log"); if (!log) return;
  const d = document.createElement("div"); d.className = "ch-msg " + cls; d.innerHTML = html;
  log.appendChild(d); chScroll(); return d;
}
// 自分の吹き出し。下に文の和訳（js/chat-trans.js。「訳」ボタンで消える）。1語ずつの意味は、言葉をタップしたときだけ（日本語と、改行のある文はそのまま）
const chMine = t => `<div class="ch-u">${chJa(t) || /\n/.test(t) || !/[a-z]/i.test(t) ? esc(t) : chGlossHtml(t)}${chTransHtml(t)}</div>`;
// Bulan の吹き出し { id, ja, note }
function chBulan(r, extra){
  if (!r) return;
  if (!r.noRec) chRec({ w: "b", id: r.id || "", ja: r.ja || "" });
  const idPart = r.id ? `<div class="ch-id"><button class="speak sm" data-say="${esc(r.id)}" aria-label="読み上げ">${ic("speaker")}</button><div class="ch-line">${chGlossHtml(r.id, r.ja)}</div></div>` : "";
  const jaPart = r.ja ? `<div class="${r.id ? "ch-ja" : "ch-jaonly"}">${esc(r.ja)}</div>` : "";
  const d = chPush(`<div class="ch-face"></div><div class="ch-b">${idPart}${jaPart}${extra || ""}</div>`, "bulan");
  if (d && typeof drawBulan === "function") { migrateOutfit(S); drawBulan(d.querySelector(".ch-face"), S.outfit.coord, r.mood || "happy", "face"); }
  if (r.id && S.settings.chatVoice && !r.noRec) autoSpeak(r.id);
}
// 自由おしゃべりの履歴（S.chat.hist。Drive同期の対象）
function chRec(m){
  if (!CH || CH.mode !== "free" || CH.restoring) return;
  const h = chatState().hist = chatState().hist || [];
  h.push(m); if (h.length > 60) h.splice(0, h.length - 60);
  save();
}
function chClearHist(){
  openModal(`<div class="h2">おしゃべりの履歴を消す？</div><div class="sub">自由おしゃべりの、これまでの会話が消えるよ</div>
    <div class="row" style="margin-top:14px"><button class="btn ghost" data-close>やめる</button><button class="btn" id="hist-del">消す</button></div>`);
  $("#hist-del").addEventListener("click", () => { chatState().hist = []; save(); $("#modal").classList.remove("show"); startChat(null); });
}
function chBulanTurn(){
  const t = CH.sc.turns[CH.ti];
  chBulan({ id: t.b, ja: t.ja });
  const p = $("#c-prog"); if (p) p.style.width = (CH.ti / CH.sc.turns.length * 100) + "%";
  CH.tries = 0; CH.hint = 0;
  chTools();
}
function chLogClick(e){
  const s = e.target.closest("[data-say]"); if (s) return speak(s.dataset.say);
  const w = e.target.closest(".ch-w"); if (w) return chGTap(w);
  const cw = e.target.closest("[data-cw]");
  if (cw) {   // 「こういう意味？」の文の、1語ずつの意味をひらく
    const box = cw.parentNode; cw.setAttribute("aria-expanded", box.classList.toggle("open"));
    if (!box.querySelector(".ch-cand-g")) box.insertAdjacentHTML("beforeend", `<div class="ch-cand-g">${chGlossHtml(cw.dataset.cw, cw.dataset.t)}</div>`);
    return;
  }
  const u = e.target.closest("[data-use]");
  if (u) { const i = $("#c-text"); if (i) { i.value = u.dataset.use; i.focus(); } return; }
  const lk = e.target.closest("[data-lok],[data-lng]");
  if (lk) { const ok = !!lk.dataset.lok; chLrnSet(lk.dataset.lok || lk.dataset.lng, ok); lk.parentNode.innerHTML = `<span class="sub">${ok ? ic("check") + "確認ずみ。ちゃんと覚えたよ" : ic("close") + "忘れたよ。また教えてね"}</span>`; return; }
  const m = e.target.closest("[data-gmark]");
  if (m) { if (!isMarkedG(m.dataset.gmark)) toggleMark("g", m.dataset.gmark); m.disabled = true; m.innerHTML = ic("star") + "苦手ノートに入れた"; }
}

/* ---------- 送る ---------- */
function chSend(){
  const inp = $("#c-text"); const raw = inp.value.trim();
  if (!raw || CH.end) return;
  inp.value = ""; inp.style.height = "auto";
  chRec({ w: "me", t: raw });
  chPush(chMine(raw), "me");
  setTimeout(() => CH.mode === "scene" ? chAnswerScene(raw) : chAnswerFree(raw), 380);
}
// 直しの吹き出し
function chFixBox(raw, res, title){
  CH_RAWCASE = {};
  String(raw).split(/\s+/).forEach((w, k) => { const c = w.replace(/[^A-Za-z\-]/g, ""); if (k > 0 && /^[A-Z]/.test(c) && !chDb().vocab.has(c.toLowerCase())) CH_RAWCASE[c.toLowerCase()] = c; });
  const orig = chCanon(chTok(raw)).toks;
  const fixed = res.toks;
  const ask = /\?\s*$/.test(raw) || (res.tgt.pool && /\?$/.test(res.tgt.pool.id));
  const shown = res.tgt.pool && chSame(chCanon(chTok(res.tgt.pool.id)).toks, fixed) ? res.tgt.pool.id : null;
  const changed = !chSame(orig, fixed);
  const lines = res.fixes.map(chFixText).filter(Boolean);
  const gid = res.fixes.map(f => CH_FIX_G[f.type] && CH_FIX_G[f.type](f)).find(Boolean);
  const g = gid && typeof GRAMMAR === "function" ? GRAMMAR(gid) : null;
  const text = shown || chShow(fixed, ask);
  return `<div class="ch-fix"><div class="ch-fix-h">${title || ic("pencil") + "こう言うと、もっといいよ"}</div>
    ${changed ? `<div class="ch-fix-s"><button class="speak sm" data-say="${esc(text)}">${ic("speaker")}</button><div class="ch-line">${chGlossHtml(text, shown ? res.tgt.pool.ja : null, shown ? null : chDiff(orig, fixed))}</div></div>` : ""}
    ${lines.map(l => `<div class="ch-fix-w">・${l}</div>`).join("")}
    ${g && !isMarkedG(g.id) ? `<button class="ch-chip" data-gmark="${esc(g.id)}">${ic("star-o")}「${esc(g.title)}」を苦手ノートへ</button>` : ""}</div>`;
}
function chWeakG(res){
  const gid = res.fixes.map(f => CH_FIX_G[f.type] && CH_FIX_G[f.type](f)).find(Boolean);
  if (gid) S.weakG[gid] = (S.weakG[gid] || 0) + 1;
}
function chFill(r, caps){
  if (!r) return null;
  const c1 = caps.find(c => c.k === "any") || caps[0];
  const num = caps.find(c => c.k === "num"), month = caps.find(c => c.k === "month"), color = caps.find(c => c.k === "color");
  const rep = s => String(s || "")
    .replace(/\{1\}/g, c1 ? chCap(c1) : "")
    .replace(/\{ja1\}/g, c1 ? chCapJa(c1) : "")
    .replace(/\{n\}/g, num ? num.v : "")
    .replace(/\{month\}/g, month ? CH_MONTH[month.v] : "")
    .replace(/\{color\}/g, color ? CH_COLOR[color.v] : "");
  return { id: rep(r.id), ja: rep(r.ja) };
}

/* ---------- 話題の会話 ---------- */
function chTurnTargets(t){
  if (!t._tg) {
    t._tg = (t.ok || []).map(o => ({ nodes: chParse(o.p), o, wild: o.p.includes("*") }));
    const ban = new Set(); t._tg.forEach(tg => chLits(tg.nodes, ban));
    t._tg.forEach(tg => tg.ban = ban);
  }
  t._ng = t._ng || (t.ng || []).map(o => ({ nodes: chParse(o.p), o }));
  return t._tg;
}
function chAnswerScene(raw){
  const t = CH.sc.turns[CH.ti];
  const targets = chTurnTargets(t);
  CH.tries++;
  if (chJa(raw)) return chJaHelp(raw, t);
  // この話題で特別に気をつけるまちがい
  const ngT = chCanon(chTok(raw)).toks;
  const ng = t._ng.find(n => chMatch(n.nodes, ngT, 0, 0, [], true));
  if (ng) {
    if (ng.o.g) S.weakG[ng.o.g] = (S.weakG[ng.o.g] || 0) + 1;
    const g = ng.o.g && GRAMMAR(ng.o.g);
    chBulan({ id: "", ja: "……おしい。" }, `<div class="ch-fix"><div class="ch-fix-w">${ng.o.why}</div>
      <div class="ch-fix-s"><button class="speak sm" data-say="${esc(t.model)}">${ic("speaker")}</button><div class="ch-line">${chGlossHtml(t.model, t.mja)}</div></div>
      ${g && !isMarkedG(g.id) ? `<button class="ch-chip" data-gmark="${esc(g.id)}">${ic("star-o")}「${esc(g.title)}」を苦手ノートへ</button>` : ""}</div><div class="ch-jaonly">もう一度、打ってみて。</div>`);
    save(); return;
  }
  const res = chJudge(raw, targets, { loose: true });
  if (res) {
    // 中身の確認（曜日）
    if (t.check && !chCheckOk(t.check, res.caps)) {
      const d = new Date(); if (t.check === "tomorrow") d.setDate(d.getDate() + 1);
      const right = CH_WD[d.getDay()];
      chBulan({ id: "", ja: `文はばっちり。……でも、${t.check === "today" ? "今日" : "明日"}は ${right[0].toUpperCase() + right.slice(1)}（${CH_WD_JA[d.getDay()]}）だよ。` });
      return chNextTurn(res, false);
    }
    const first = CH.tries === 1 && res.kind === "ok" && CH.hint < 2;
    const softOnly = res.fixes.every(f => f.type === "casual" || f.type === "extra");
    if (res.kind === "fix" && !softOnly) { chWeakG(res); CH.fixes.push({ raw, fixed: chShow(res.toks, /\?$/.test(raw)) }); }
    const mainR = chFill(res.tgt.o.r || t.r, res.caps);
    const praise = res.kind === "ok" && !res.fixes.length ? chPraise(first) : null;
    let extra = "";
    if (res.fixes.length) extra = chFixBox(raw, res, softOnly ? ic("check") + "通じたよ" : ic("pencil") + "通じたよ。こう言うと、もっといい");
    if (res.tgt.o.note) extra += `<div class="ch-fix"><div class="ch-fix-w">${esc(res.tgt.o.note)}</div></div>`;
    if (praise || extra) chBulan(praise || { id: "", ja: softOnly ? "うん、わかる。" : "……言いたいこと、わかったよ。" }, extra);
    if (mainR && (mainR.id || mainR.ja)) setTimeout(() => chBulan(mainR), 500);
    return chNextTurn(res, first);
  }
  // わからなかった
  chNotUnderstood(raw, t);
}
function chCheckOk(kind, caps){
  const c = caps.find(x => x.k === "wd"); if (!c) return true;
  const d = new Date(); if (kind === "tomorrow") d.setDate(d.getDate() + 1);
  return CH_WD[d.getDay()] === c.v;
}
function chPraise(first){
  const ok = first ? ["Bagus!", "Betul!", "Bagus sekali!"] : ["Betul!", "Ya!"];
  const ja = first ? ["……ばっちり。", "うん、完ぺき。", "すごい。そのとおり。"] : ["うん、それでいい。", "できた。"];
  const i = Math.floor(Math.random() * ok.length);
  return { id: ok[i], ja: ja[Math.floor(Math.random() * ja.length)] };
}
function chNextTurn(res, first){
  recDay().q++; if (first) { recDay().c++; CH.perfect++; }
  CH.ok++;
  CH.ti++;
  save();
  if (CH.ti >= CH.sc.turns.length) return setTimeout(chFinishScene, 1100);
  setTimeout(chBulanTurn, 1100);
}
function chNotUnderstood(raw, t){
  const models = chTurnTargets(t).length ? [{ id: t.model, ja: t.mja }] : [];
  const unk = chUnknown(raw);
  const near = chGuess(raw, [...models, ...[...chDb().pool.values()]], 3);
  const list = near.length ? near : models;
  const say = CH.tries >= 2 ? "……むずかしい？ こういうことかな。" : near.length ? "……こういう意味？" : "……うーん、ちょっとわからなかった。";
  chBulan({ id: "", ja: say }, `${unk.length ? `<div class="ch-fix-w">「${unk.map(esc).join("、")}」は、まだ知らない言葉。意味を日本語で教えてくれたら覚えるよ。</div>` : ""}
    ${chCands(list)}<div class="ch-jaonly">${list === models || CH.tries >= 2 ? `お手本をまねして打ってみて。こまったら「› とばす」でもいいよ。` : "タップすると入力欄に入るよ。"}</div>`);
}
function chCands(list){
  return `<div class="ch-cands">${list.map(c => `<div class="ch-cand-b"><button class="ch-cand" data-use="${esc(c.id.replace(/～/g, ""))}"><span class="ch-id-s">${esc(c.id)}</span><span class="ch-ja-s">${esc(c.ja || "")}</span></button><button type="button" class="ch-cand-w" data-cw="${esc(c.id)}" data-t="${esc(c.ja || "")}" aria-expanded="false">単語</button></div>`).join("")}</div>`;
}
function chJaHelp(raw, t){
  const near = chGuess(raw, [...(t ? [{ id: t.model, ja: t.mja }] : []), ...chDb().pool.values()], 3);
  if (near.length) chBulan({ id: "", ja: "日本語だね。インドネシア語だと、こう言うよ。" }, chCands(near) + `<div class="ch-jaonly">タップすると入力欄に入るよ。</div>`);
  else chBulan({ id: "", ja: "……日本語だね。インドネシア語で書いてみて。わからない言葉は、ノートの単語帳で探せるよ。" });
}
function chHint(){
  const t = CH.sc.turns[CH.ti];
  CH.hint++;
  if (CH.hint === 1) {
    const first = t.model.split(/\s+/)[0].replace(/[,.!?]/g, "");
    chBulan({ id: "", ja: `ヒント：「${t.mja}」みたいに答えてみて。最初の言葉は「${first}」。` });
  } else chBulan({ id: "", ja: "お手本はこれ。まねして打ってみて。" }, chCands([{ id: t.model, ja: t.mja }]));
}
function chSkip(){
  const t = CH.sc.turns[CH.ti];
  chBulan({ id: "", ja: "……じゃあ、こう答えればよかったよ。" }, `<div class="ch-fix"><div class="ch-fix-s"><button class="speak sm" data-say="${esc(t.model)}">${ic("speaker")}</button><div class="ch-line">${chGlossHtml(t.model, t.mja)}</div></div><div class="ch-fix-w">${esc(t.mja)}</div></div>`);
  recDay().q++;
  CH.ti++; save();
  if (CH.ti >= CH.sc.turns.length) return setTimeout(chFinishScene, 900);
  setTimeout(chBulanTurn, 900);
}
function chFinishScene(){
  const sc = CH.sc, n = sc.turns.length;
  CH.end = true;
  const p = $("#c-prog"); if (p) p.style.width = "100%";
  chatState();
  const firstTime = !S.chat.done[sc.id];
  const again = S.chat.day.got.includes(sc.id);
  const drops = again ? (CH.ok ? CHAT_DROPS.again : 0) : (CH.ok ? CHAT_DROPS.scene + CHAT_DROPS.turn * CH.perfect : 0);
  if (CH.ok) {
    if (firstTime) S.chat.done[sc.id] = today();
    if (!again) S.chat.day.got.push(sc.id);
    S.stats.chats = (S.stats.chats || 0) + 1;
  }
  S.drops += drops; S.exp += CH.ok * 3;
  const bond = CH.ok ? bondStudy() : null;   // 連れているペットのなつき度（js/bond.js）
  save();
  const fixes = CH.fixes.length ? `<div class="ch-fix"><div class="ch-fix-h">きょうの直し</div>${CH.fixes.map(f => `<div class="ch-fix-w"><s>${esc(f.raw)}</s> → <b>${esc(f.fixed)}</b></div>`).join("")}</div>` : "";
  const endDef = { id: CH.perfect === n ? "Bagus sekali!" : "Terima kasih.", ja: CH.perfect === n ? "全部ひとりで言えた。……すごい。" : "おしゃべり、ありがとう。たのしかった。" };
  chBulan(typeof chFlowLine === "function" ? chFlowLine(CH.perfect === n ? "scene.perfect" : "scene.end", endDef) : endDef,
    `<div class="ch-sum"><div><b>${CH.perfect}</b> / ${n}<span>一回で言えた</span></div><div><b>${ic("drop")}${drops}</b><span>月のしずく${again ? "（今日2回目）" : ""}</span></div></div>${bondRow(bond)}${fixes}
     <div class="row" style="margin-top:10px"><button class="btn ghost" id="c-menu">ほかの話題</button><button class="btn" id="c-retry">もう一度</button></div>`);
  $("#c-menu").addEventListener("click", renderChatMenu);
  $("#c-retry").addEventListener("click", () => startChat(sc));
  chTools();
  const got = checkBadges();
  if (got.length) setTimeout(() => showBadges(got), 900);
}

/* ---------- 自由におしゃべり ---------- */
function chAnswerFree(raw){
  chatState();
  if (CH.pending && chJa(raw)) { if (chLearn(raw)) return; }
  CH.pending = null;
  if (chJa(raw)) return chJaHelp(raw, null);
  const res = chJudge(raw, chIntentTargets(), { pool: true });
  if (res) {
    const softOnly = res.fixes.every(f => f.type === "casual" || f.type === "extra");
    let extra = res.fixes.length ? chFixBox(raw, res, softOnly ? ic("check") + "通じたよ" : ic("pencil") + "言いたいこと、わかったよ。こう言うと、もっといい") : "";
    if (res.kind === "fix" && !softOnly) chWeakG(res);
    let r;
    if (res.tgt.intent != null) {
      const toks = res.toks;
      r = CHAT_INTENTS[res.tgt.intent].r(res.caps, toks);
    } else {
      const p = res.tgt.pool;
      r = { id: "", ja: `「${p.ja}」……だね。うん、ちゃんと通じる。` };
    }
    if (extra) chBulan({ id: "", ja: softOnly ? "うん。" : "……おしい。" }, extra);
    setTimeout(() => chBulan(r), extra ? 500 : 0);
    CH.lines++;
    S.stats.chatLines = (S.stats.chatLines || 0) + 1;
    recDay().q++; if (res.kind === "ok") recDay().c++;
    if (S.chat.day.free < CHAT_DROPS.freeMax) { S.chat.day.free += CHAT_DROPS.free; S.drops += CHAT_DROPS.free; }
    save();
    const got = checkBadges(); if (got.length) setTimeout(() => showBadges(got), 900);
    return;
  }
  // わからなかった → 近い文をさがす
  const unk = chUnknown(raw);
  const mean = chMeaningQ(raw); if (mean) return chBulan(mean);
  const near = chGuess(raw, [...chDb().pool.values(), ...chIntentCands()], 3);
  if (unk.length) CH.pending = unk[0];
  // 知っている言葉だけなら、1語ずつの意味を見せる（本にない文でも、正しいことがあるから）
  const toks = chSpell(chCanon(chTok(raw)).toks).toks;
  const gloss = !unk.length && toks.length > 1 ? `<div class="ch-gloss">${chGlossHtml(chShow(toks))}</div>
    <div class="ch-jaonly">ぜんぶ知ってる言葉。本にある文とはちがうけど、通じるかも。似た文とくらべてみて。</div>` : "";
  if (near.length) chBulan({ id: "", ja: gloss ? "……1つずつ見ると、こういう言葉。" : "……こういう意味？" }, `${gloss}${unk.length ? `<div class="ch-fix-w">「${unk.map(esc).join("、")}」は、まだ図書室の本にない言葉かも。</div>` : ""}${chCands(near)}<div class="ch-jaonly">タップすると入力欄に入るよ。</div>`);
  else chBulan({ id: "", ja: unk.length ? `……「${unk[0]}」って、どういう意味？日本語で教えて。そしたら覚えるよ。` : "……ごめん、まだうまく答えられない。下のボタンの文から話してみて。" });
}
// 教えてもらった意味を覚える（S.chat.mem.learned。Drive 同期の対象）
function chLearn(raw){
  const w = CH.pending; let ja = raw.trim().replace(/[。！!？?\s]+$/g, "").replace(/(という意味|って意味|の意味|だよ|です|だ)$/, "");
  if (!w || !ja || ja.length > 30 || /[？?]/.test(raw)) return false;
  const m = (chatState().mem = chatState().mem || { likes: [], name: "" });
  m.learned = m.learned || {}; m.learned[w] = { ja, ok: false, d: today() };   // ok:false = 未確認メモ（本人が辞書で確かめて「合ってた」を押すと true）
  const ks = Object.keys(m.learned); if (ks.length > 200) delete m.learned[ks.find(k => !m.learned[k].ok) || ks[0]];
  const v = chDb().vocab.get(w) || { ja: null, n: 0 }; v.ja = ja; v.n++; chDb().vocab.set(w, v); CH_SPELL_MEMO.delete(w);
  CH.pending = null; save();
  chBulan({ id: w, ja: pickOne(["「" + w + "」は「" + ja + "」って意味なんだね、たぶん。", "「" + ja + "」のことかな。……教えてくれてありがと。"]) + "まだ「未確認メモ」。辞書で確かめて、合ってたら教えて。" }, chLrnBtns(w));
  chWkFill($("#c-log"));
  return true;
}
const chLrnJa = x => typeof x === "string" ? x : x && x.ja;
const chLrnOk = x => !!(x && typeof x === "object" && x.ok);
// 辞書で確かめるリンクと「合ってた／ちがった」ボタン
// Wiktionary（無料・CORS対応の REST）でインドネシア語の項目を引く。最初の3義まで。見つからなければ null、つながらなければ "err"
const CH_WK = new Map();
function chWikt(w){
  if (CH_WK.has(w)) return CH_WK.get(w);
  const ctl = typeof AbortController === "function" ? new AbortController() : null, to = ctl && setTimeout(() => ctl.abort(), 7000);
  const pr = fetch("https://en.wiktionary.org/api/rest_v1/page/definition/" + encodeURIComponent(w), ctl ? { signal: ctl.signal } : {})
    .then(r => r.status === 404 ? null : r.ok ? r.json() : Promise.reject(new Error(r.status)))
    .then(j => {
      const out = [], tmp = document.createElement("div");
      ((j && j.id) || []).forEach(u => (u.definitions || []).forEach(d => {
        tmp.innerHTML = d.definition || ""; const t = (tmp.textContent || "").trim().split("\n")[0].replace(/\s+/g, " ").replace(/:$/, "");
        if (t && !/^(ellipsis|alternative|informal|obsolete|misspelling|clipping|abbreviation|synonym|nonstandard|dated)\b/i.test(t) && out.length < 3) out.push(t.length > 90 ? t.slice(0, 88) + "…" : t);
      }));
      return out.length ? out : null;
    }).catch(() => "err").then(r => { if (to) clearTimeout(to); return r; });
  CH_WK.set(w, pr); return pr;
}
const chWkHtml = w => `<div class="ch-wikt ch-jaonly" data-wk="${esc(w)}">${ic("open")}辞書をひいてるよ……</div>`;
function chWkFill(root){
  (root || document).querySelectorAll(".ch-wikt:not([data-done])").forEach(el => {
    el.dataset.done = "1"; const w = el.dataset.wk;
    chWikt(w).then(r => {
      if (r === "err") { CH_WK.delete(w); el.textContent = "いまは辞書につながらなかった。下のリンクから調べてみてね。"; }
      else if (!r) el.textContent = "Wiktionary には見つからなかった。つづりがちがうか、ふつうとちがう形かも。下のリンクで調べてみてね。";
      else el.innerHTML = ic("open") + "辞書にはこう書いてあるよ（英語）:<br>" + r.map((t, i) => (i + 1) + ") " + esc(t)).join("<br>") + "<br>これと合ってたら「合ってた」を押してね。";
    });
  });
}
function chLrnBtns(w){
  const e = encodeURIComponent(w);
  return chWkHtml(w) + `<div class="ch-btns" style="margin-top:8px;flex-wrap:wrap"><a class="ch-chip" target="_blank" rel="noopener" href="https://kbbi.kemdikbud.go.id/entri/${e}">${ic("open")}辞書(KBBI)で調べる</a>
    <a class="ch-chip" target="_blank" rel="noopener" href="https://en.wiktionary.org/wiki/${e}#Indonesian">${ic("globe")}Wiktionary</a>
    <button type="button" class="ch-chip" data-lok="${esc(w)}">${ic("check")}合ってた</button><button type="button" class="ch-chip" data-lng="${esc(w)}">${ic("close")}ちがった</button></div>`;
}
function chLrnSet(w, ok){
  const m = chatState().mem, L = m && m.learned; if (!L || !L[w]) return;
  if (ok) { if (typeof L[w] === "string") L[w] = { ja: L[w], d: today() }; L[w].ok = true; }
  else { delete L[w]; const v = chDb().vocab.get(w); if (v) { v.ja = null; } CH_SPELL_MEMO.delete(w); }
  save();
}
const pickOne = a => a[Math.floor(Math.random() * a.length)];
// 「X itu apa?」「apa arti X?」（辞書・教えてもらった言葉）
function chMeaningQ(raw){
  const t = chTok(raw).join(" "); const Lr = (chatState().mem || {}).learned || {}; let m = t.match(/^(?:apa itu|apa arti|apa artinya|arti) (.+)$/) || t.match(/^(.+) (?:itu apa|artinya apa|apa artinya|arti(?:nya)? apa)$/);
  if (!m) return null; const w = m[1], ja = chWordJa(w); if (!ja) return null;
  if (Lr[w] && !chLrnOk(Lr[w])) return { id: w, ja: "「" + w + "」は「" + ja + "」って教えてもらったよ、たぶん。まだ辞書で確かめてないけど。" };
  return { id: w, ja: pickOne(["「" + w + "」は「" + ja + "」だよ。", w + "……「" + ja + "」のこと。", "それは「" + ja + "」。"]) };
}
// 自由会話の「こういう意味？」に出すお手本（Bulan が答えられる質問）
const CH_INTENT_EX = [["Apa kabar?", "元気？"], ["Siapa nama kamu?", "あなたの名前は？"], ["Kamu dari mana?", "どこの出身？"], ["Kamu tinggal di mana?", "どこに住んでるの？"], ["Berapa umur kamu?", "何歳？"],
  ["Kamu suka apa?", "何が好き？"], ["Warna favorit kamu apa?", "いちばん好きな色は？"], ["Hobi kamu apa?", "趣味は何？"], ["Kamu sudah makan?", "もうごはん食べた？"], ["Kamu sedang apa?", "いま何してる？"],
  ["Hari ini hari apa?", "今日は何曜日？"], ["Besok hari apa?", "明日は何曜日？"], ["Jam berapa sekarang?", "いま何時？"], ["Kamu mengantuk?", "ねむい？"], ["Terima kasih.", "ありがとう。"], ["Sampai jumpa!", "またね！"]];
const chIntentCands = () => CH_INTENT_EX.map(([id, ja]) => ({ id, ja }));

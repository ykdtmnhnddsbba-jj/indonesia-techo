/* 月下図書室：会話モードで、自分が送った文の和訳を作る。言葉の表は data/chat-trans.js
   外には何も送らない（端末の中だけ）。順番は:
     1) 教材と話題のお手本にある文は、その訳をそのまま使う
     2) あいさつなどの決まった言い方
     3) 文の形（だれが・時・どこで・何を・する）を読んで組み立てる
   文の全部の言葉を読めたときだけ訳を出す。つづりを直した・知らない言葉がある・文法がずれているときは「たぶん」をつける。
   読めない文は、まちがった訳を出さずに null を返す。
   chTrans(文) → { ja, maybe } か null ／ chTransHtml(文) → 吹き出しの中に出す HTML */
"use strict";
const chTrans = (() => {
  const T = CHAT_TR, sp = s => new Set(s.split(" ")), AN = sp(T.an), BODY = sp(T.body), NO = sp(T.no);
  const PRON = { saya: "わたし", kamu: "あなた", dia: "あの人", kami: "わたしたち", kita: "わたしたち", mereka: "あの人たち", kalian: "きみたち" };
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  /* ---- 日本語の活用 ---- d:ふつう n:ない ta:た te:て a:名詞の前 st:ます形の前 vol:〜しよう nn:名詞・な形（「だ」がいる） */
  const ROW = { う: "わいお", く: "かきこ", ぐ: "がぎご", す: "さしそ", つ: "たちと", ぬ: "なにの", ぶ: "ばびぼ", む: "まみも", る: "らりろ" };
  const TE = { う: "って", つ: "って", る: "って", む: "んで", ぶ: "んで", ぬ: "んで", く: "いて", ぐ: "いで", す: "して" };
  const taOf = te => te.replace(/て$/, "た").replace(/で$/, "だ");
  function verb(ja, c){
    let s, n, te, vol, b = ja.slice(0, -1), z = ja.slice(-1);
    if (c === "s") { b = ja.slice(0, -2); s = b + "し"; n = s; te = b + "して"; vol = b + "しよう"; }
    else if (c === "k") return { d: "来る", n: "来ない", ta: "来た", te: "来て", a: "来る", st: "来", vol: "来よう", verb: 1 };
    else if (c === "1") { s = n = b; te = b + "て"; vol = b + "よう"; }
    else { s = b + ROW[z][1]; n = b + ROW[z][0]; te = /行く$/.test(ja) ? b + "って" : b + TE[z]; vol = b + ROW[z][2] + "う"; }
    return { d: ja, n: n + "ない", ta: taOf(te), te, a: ja, st: s, vol, verb: 1 };
  }
  const iAdj = ja => { const b = ja === "いい" ? "よ" : /[^かわ]いい$/.test(ja) || /かっこいい$/.test(ja) ? ja.slice(0, -2) + "よ" : ja.slice(0, -1); return { d: ja, n: b + "くない", ta: b + "かった", te: b + "くて", a: ja, st: b }; };
  const noun = (ja, a) => ({ d: ja, n: ja + "じゃない", ta: ja + "だった", te: ja + "で", a: ja + (a || "の"), st: ja, nn: 1 });
  const iru = p => Object.assign(verb(p.te + "いる", "1"), { base: p });
  const pre = (s, p) => { const o = Object.assign({}, p); for (const k of ["d", "n", "ta", "te", "a", "st", "vol"]) if (o[k] != null) o[k] = s + o[k]; if (p.base) o.base = pre(s, p.base); return o; };
  const HOT = sp("cuaca musim hari kamar bulan negara kota indonesia jepang jakarta tokyo bali osaka tempat rumah sekolah kelas malam pagi siang sore luar sini angin udara");
  function adj(w, hw){
    if (!own(T.a, w)) return null;
    let [ja, k, prt] = T.a[w].split("|"), p; if (hw != null) { if (w === "panas" && !HOT.has(hw)) ja = "熱い"; if (w === "dingin" && !HOT.has(hw)) ja = "冷たい"; if (w === "lama" && !/^(film|liburan|jam|waktu|pelajaran|jalan)?$/.test(hw)) ja = "古い"; if (w === "tinggi" && AN.has(hw)) ja = "背が高い"; }
    if (k === "i") p = iAdj(ja); else if (k === "n") p = noun(ja, "な"); else if (k === "no") p = noun(ja);
    else if (k[0] === "v") p = Object.assign(verb(ja, k[1]), { verb: 0 });
    else { const v = verb(ja, k[1]); p = k[0] === "t" ? iru(v) : { d: v.ta, n: v.te + "いない", ta: v.te + "いた", te: v.te + "いて", a: v.ta, st: v.st }; p.verb = 0; }
    p.adj = 1; p.prt = prt; return p;
  }
  /* ---- 読む ---- どの関数も [{ ..., i: 次の位置, c: 不自然さ }] を返す（全部の読み方をためす） */
  let K, W, memo;   // K: 言葉, W: { name, unk }
  const at = (i, s) => { const a = s.split(" "); return a.every((w, j) => K[i + j] === w) ? a.length : 0; };
  const longest = (i, tbl) => { for (let n = Math.min(4, K.length - i); n; n--) { const k = K.slice(i, i + n).join(" "); if (own(tbl, k)) return { k, v: tbl[k], n }; } return null; };
  // 数。「、」の前で切る。けたの言葉がない並び（電話番号など）は、1つずつならべる
  const num = i => {
    let e = i; while (K[e] && (CH_NUM_W.has(K[e]) || /^\d+$/.test(K[e])) && (e === i || !W[e - 1].brk)) e++;
    if (e === i) return null;
    const ks = K.slice(i, e);
    if (e - i > 1 && !ks.some(w => /^(belas|puluh|ratus|ribu|seratus|seribu)$/.test(w))) return { v: ks.map(w => chNumAt([w], 0).v).join(""), n: e - i };
    return chNumAt(ks, 0);
  };
  const fn = (name, f) => i => { const k = name + i; return memo[k] || (memo[k] = f(i)); };
  let PH = null;   // 2語以上の名詞（rumah sakit など）
  function phrases(){
    if (PH) return PH; PH = {};
    for (const [w, ja] of window.CHAT_DICT || []) if (/ /.test(w) && !own(T.v, w.split(" ")[0]) && !NO.has(w.split(" ")[0]) && !own(T.t, w) && !own(T.x, w) && !own(T.a, w) && !own(T.a, w.split(" ")[0]) && !/ saya$/.test(w)) { const s = chGShort(ja).split("・")[0]; if (!/[〜～]|[うくすつむる]$/.test(s)) PH[w] = s; }
    for (const w in T.n) if (/ /.test(w)) PH[w] = T.n[w];
    return PH;
  }
  // 名詞の1語 → { ja, unk, n }
  function word(i){
    const w = K[i]; if (!w) return null;
    if (W[i] && W[i].name) { let n = 1; while (W[i + n] && W[i + n].name && !W[i + n - 1].brk) n++; return { ja: W.slice(i, i + n).map(x => x.text).join(" "), n, name: 1, an: 1 }; }
    if (w === "kelas" && num(i + 1)) { const n = K.slice(0), m = num(i + 1), j = i + 1 + m.n, sc = { smp: "中学", sma: "高校", sd: "小学" }[n[j]]; return { ja: (sc || "") + m.v + "年生", n: 1 + m.n + (sc ? 1 : 0), an: 1, kl: 1 }; }
    const p = longest(i, phrases()); if (p && p.n > 1) return { ja: p.v, n: p.n, an: AN.has(K[i]) && !/rumah/.test(p.k) };
    if (own(PRON, w)) return { ja: PRON[w], n: 1, an: 1, pron: 1 };
    if (own(CH_MONTH, w)) return { ja: CH_MONTH[w], n: 1 };
    if (own(T.n, w)) return T.n[w] ? { ja: T.n[w], n: 1, an: AN.has(w), body: BODY.has(w), q: w === "apa" || w === "siapa" || w === "mana" } : null;
    if (NO.has(w) || own(T.v, w) || own(T.d, w) || own(T.t, w) || CH_NUM_W.has(w) || /^\d+$/.test(w)) return null;
    if (own(T.a, w)) { const s = CH_COLOR[w]; return s ? { ja: s, n: 1, color: 1 } : null; }
    // 〜nya（その）・〜ku（わたしの）・〜mu（あなたの）
    const m = w.match(/^(.{3,}?)(nya|ku|mu)$/);
    if (m && chDb().vocab.get(m[1])) { const o = K; K = [m[1]]; const oW = W; W = [{}]; const b = word(0); K = o; W = oW; if (b) return Object.assign({}, b, { nya: true, ja: { nya: "その", ku: "わたしの", mu: "あなたの" }[m[2]] + b.ja }); return null; }
    const g = chGWord(w);
    if (g.no) return W[i].unk && !/^(me|ber|ter|di|pe)|^ke.*an$/.test(w) ? { ja: `「${W[i].text}」`, n: 1, unk: 1 } : null;
    if (/[〜～]|の$/.test(g.ja) || (/[うくぐすつぬぶむるいな]$/.test(g.ja) && /[ぁ-ん]$/.test(g.ja) && !/^(におい|いい|あい)$/.test(g.ja) && !g.maybe)) return null;
    return { ja: g.ja.replace(/（[^）]*）/g, "").split("・")[0], n: 1, an: AN.has(w), body: BODY.has(w), unk: g.maybe };
  }
  const CNT = { orang: "人", ekor: "匹", buah: "個", menit: "分", jam: "時間", hari: "日", tahun: "年", bulan: "か月", minggu: "週間", kali: "回", gelas: "杯", piring: "皿", rupiah: "ルピア" };
  // 名詞のまとまり
  const np = fn("np", i0 => {
    const out = [], n0 = num(i0);
    const nya = N => { const m = (K[N.i] || "").match(/^(.{3,})nya$/), o = m && own(T.n, m[1]) ? T.n[m[1]] : m && { nama: "名前", umur: "年齢", warna: "色", rasa: "味", rumah: "家", harga: "値段" }[m[1]]; if (o && !N.num && !(W[N.i - 1] && W[N.i - 1].brk)) out.push(Object.assign({}, N, { ja: N.ja + "の" + o, i: N.i + 1, c: N.c + .5, an: AN.has(m[1]), pron: 0, hw: m[1], body: 0, part: "", poss: 1, bare: false })); };
    const go = (i, st) => {   // st: { head, mods(近い順), poss, dem, c }
      const ja = () => (st.dem || "") + (st.poss ? st.poss + "の" : "") + st.cnt + st.mods.slice().reverse().join("") + st.head;
      const N = { ja: ja(), i, c: st.c, an: st.an, body: st.body, pron: st.pron, q: st.q, hw: st.hw, unk: st.unk, bare: !st.poss && !st.dem, name: st.name, part: st.poss && st.body ? st.poss : "" };
      out.push(N); nya(N);
      const w = K[i]; if (!w || (W[i - 1] && W[i - 1].brk) || st.dem) return;
      if (w === "ini" || w === "itu") { go(i + 1, Object.assign({}, st, { dem: w === "ini" ? "この" : "その", c: st.c + (st.pron ? 5 : 0) })); return; }
      if (st.pron || st.q || st.nya) return;
      if (/^(jepang|indonesia|bali|tokyo|osaka|kyoto|jakarta|okinawa|hokkaido|nagoya)$/.test(K[i - 1]) && own(T.a, w)) return;
      if (w === "sendiri" && st.poss) return go(i + 1, Object.assign({}, st, { poss: "自分", c: st.c }));
      if ((w === "untuk" || w === "dari" || w === "di") && !st.poss && !st.wd) np(i + 1).forEach(x => { if (!x.q && !x.num) out.push(Object.assign({}, N, { ja: (st.dem || "") + x.ja + ({ untuk: "への", dari: "からの", di: "の" }[w]) + st.cnt + st.mods.slice().reverse().join("") + st.head, i: x.i, c: st.c + x.c + 3, unk: st.unk || x.unk })); });
      if (w === "bernama" && W[i + 1] && W[i + 1].name) { const m = word(i + 1); return go(i + 1 + m.n, Object.assign({}, st, { mods: st.mods.concat(m.ja + "という") })); }
      if (w === "yang") { rel(i + 1).forEach(r => go(r.i, Object.assign({}, st, { mods: st.mods.concat(r.p.a), c: st.c + r.c }))); return; }
      const tw = longest(i, T.t); if (tw && (tw.n > 1 || /^(sekarang|besok|kemarin)$/.test(tw.k)) && !st.poss && !st.name && !st.an) { go(i + tw.n, Object.assign({}, st, { poss: tw.v.split("|")[0], c: st.c + (/^(cuaca|pelajaran|ujian|rencana|pr|jam)$/.test(st.hw) ? 0 : 3) })); return; }
      const a = longest(i, T.a);
      if (a && !st.poss && !st.name && !/^(banyak|sedikit|sama|lama|cukup)$/.test(a.k)) { const p = adj(a.k, st.hw || ""); if (!p.prt) go(i + a.n, Object.assign({}, st, { mods: st.mods.concat(p.a), c: st.c + 2 })); if (a.k === "favorit" || a.k === "kesukaan") return; }
      const m = word(i);
      if (m && !st.poss && !st.name) {
        if ((m.pron || (m.name && !st.an)) && !st.wd) go(i + m.n, Object.assign({}, st, { poss: m.ja, unk: st.unk || m.unk, c: st.c + (m.name && st.hw === "nama" ? 9 : 0) }));
        else if (m.name) go(i + m.n, Object.assign({}, st, st.hw === "teman" ? { poss: m.ja } : { head: m.ja, mods: [st.head + "の"].concat(st.mods), name: 1, c: st.c + 2 }));
        else if (st.hw === "bahasa" && /^(indonesia|jepang|inggris|korea|china|mandarin)$/.test(K[i])) go(i + 1, Object.assign({}, st, { head: LANG[K[i]] + "語", hw: "lang" }));
        else if (st.hw === "orang" && !m.an && !m.q) go(i + m.n, Object.assign({}, st, { head: m.ja + "人", c: /^(jepang|indonesia|inggris|bali|jakarta|osaka|tokyo)$/.test(K[i]) ? st.c : st.c + 4 }));
        else if (st.hw === "apa" ) return;
        else if (m.q && K[i] === "apa") { if (!st.mods.length) go(i + 1, Object.assign({}, st, { mods: ["何の"], q: 1, c: st.c + 1 })); }
        else if (m.q) { go(i + 1, Object.assign({}, st, K[i] === "siapa" ? { poss: "だれ", q: 1 } : { mods: ["どの"], q: 1, c: st.c + 1 })); }
        else if (st.hw === "warna") go(i + m.n, Object.assign({}, st, { head: m.ja, hw: "", c: st.c + (m.color ? 0 : 3) }));
        else if (st.hw === "hari" && CH_WD.includes(K[i])) go(i + 1, Object.assign({}, st, { head: CH_WD_JA[CH_WD.indexOf(K[i])], hw: "", wd: 1 }));
        else go(i + m.n, Object.assign({}, st, { mods: st.mods.concat(m.ja + "の"), unk: st.unk || m.unk, c: st.c + 2 }));
      }
      const v = T.v[w]; if (v && /^(guru|tempat|waktu|kamar|buku|kelas|jam)$/.test(st.hw) && !st.poss) go(i + 1, Object.assign({}, st, { mods: st.mods.concat(v.split("|")[0]), c: st.c + 5 }));
    };
    const start = (i, cnt) => {
      const w = word(i); if (!w) return;
      const tm = longest(i, T.t); if (tm && tm.n > 1) return go(i + tm.n, { head: tm.v.split("|")[0], mods: [], cnt, c: 3, hw: "", wd: 1 });
      if (CH_WD.includes(K[i]) && !(K[i] === "minggu")) return go(i + 1, { head: CH_WD_JA[CH_WD.indexOf(K[i])], mods: [], cnt, c: 0, hw: "", wd: 1 });
      go(i + w.n, { head: w.ja, mods: [], cnt, c: 0, an: w.an, body: w.body, pron: w.pron, q: w.q, name: w.name, unk: w.unk, poss: w.nya ? "" : undefined, nya: w.nya, hw: w.n === 1 ? (w.nya ? K[i].replace(/(nya|ku|mu)$/, "") : K[i]) : w.kl ? "" : K.slice(i, i + w.n).join(" ") });
    };
    if (n0) {
      const i = i0 + n0.n, k = K[i], v = String(n0.v);
      out.push({ ja: v, i, c: 1, num: 1 });
      if (k && own(CNT, k)) {
        const o = { ja: v + (k === "tahun" && /umur/.test(K[0] + (K[1] || "")) ? "歳" : CNT[k]), i: i + 1, c: 0, cntOnly: k, an: k === "orang" };
        out.push(o);
        const b = o.i; if (/^(orang|ekor|buah|gelas|piring)$/.test(k)) start(b, o.ja + "の");
      }
      if (word(i) && !own(CNT, k)) start(i, v + (AN.has(k) ? (/^(teman|guru|murid|siswa|kakak|adik|anak|orang|saudara|sahabat|pelajar)$/.test(k) ? "人の" : "匹の") : "つの"));
    } else if (K[i0] === "berapa") {
      const k = K[i0 + 1]; if (/^(harga|umur|nomor|harganya|umurnya|banyak)$/.test(k)) return out; if (k && own(CNT, k)) out.push({ ja: "何" + CNT[k], i: i0 + 2, c: 0, q: 1 }); else if (k && word(i0 + 1)) start(i0 + 1, AN.has(k) ? "何人の" : "いくつの");
      out.push({ ja: "いくつ", i: i0 + 1, c: 2, q: 1, hm: 1 });
    } else if (K[i0] === "yang") {
      if (K[i0 + 1] === "ini" || K[i0 + 1] === "itu") out.push({ ja: K[i0 + 1] === "ini" ? "これ" : "それ", i: i0 + 2, c: 0 }); else if (K[i0 + 1] === "mana") out.push({ ja: "どれ", i: i0 + 2, c: 0, q: 1 });
      else { const a = longest(i0 + 1, T.a), p = a && adj(a.k); if (p && !p.prt) out.push({ ja: p.a.replace(/の$/, "") + "の", i: i0 + 1 + a.n, c: 1 }); }
    } else if (K[i0] === "ini" || K[i0] === "itu") out.push({ ja: K[i0] === "ini" ? "これ" : "それ", i: i0 + 1, c: 0 });
    else if (K[i0] === "semua" && word(i0 + 1)) start(i0 + 1, "すべての");
    else if (/^(banyak|beberapa)$/.test(K[i0])) start(i0 + 1, K[i0] === "banyak" ? "たくさんの" : "いくつかの");
    else start(i0, "");
    // A dan B ／ A atau B
    const more = [];
    for (const a of out) if ((K[a.i] === "dan" || K[a.i] === "atau") && a.i > i0) for (const b of np(a.i + 1)) more.push(Object.assign({}, a, { ja: a.ja + (K[a.i] === "dan" ? "と" : "か") + b.ja, i: b.i, c: a.c + b.c + (b.pron ? 3 : 0), pron: 0, unk: a.unk || b.unk, hw: "", part: "", list: 1 }));
    for (const a of out) if (a.i > i0 && W[a.i - 1].brk && K[a.i]) for (const b of np(a.i)) if (b.list) more.push(Object.assign({}, a, { ja: a.ja + "、" + b.ja, i: b.i, c: a.c + b.c, pron: 0, unk: a.unk || b.unk, hw: "", part: "", list: 1 }));
    return out.concat(more);
  });
  const LANG = { indonesia: "インドネシア", jepang: "日本", inggris: "英", korea: "韓国", china: "中国", mandarin: "中国" };
  // yang のうしろ（〜な・〜する）
  function rel(i){
    const r = vp(i).map(x => ({ p: x.p, i: x.i, c: x.c + 1 }));
    if (PRON[K[i]]) vp(i + 1).forEach(x => r.push({ p: pre(PRON[K[i]] + "が", x.p), i: x.i, c: x.c + 1 }));
    return r;
  }
  /* ---- 時・場所・ようす（どこに置いてもいいもの） ---- { k: time|pp|adv, ja, i, c } */
  function clock(i){
    let j = i + 1, s = "", h;
    if (K[i] === "setengah" && (h = num(i + 1))) j = i; else if (K[i] !== "jam") return null;
    if (K[j] === "berapa") { s = "何時"; j++; }
    else if (K[j] === "setengah" && (h = num(j + 1))) { s = (h.v > 1 ? h.v - 1 : 12) + "時半"; j += 1 + h.n; }
    else if (h = num(j)) {
      s = h.v + "時"; j += h.n; let m;
      if (K[j] === "lewat" && (m = num(j + 1))) { s += m.v + "分"; j += 1 + m.n; } else if (K[j] === "kurang" && (m = num(j + 1))) { s += m.v + "分前"; j += 1 + m.n; }
      if (K[j] === "menit") j++;
    } else return null;
    const d = { pagi: "朝の", siang: "昼の", sore: "夕方の", malam: "夜の" }[K[j]]; if (d) { s = d + s; j++; }
    return { ja: s, i: j };
  }
  const DAYP = { pagi: "朝", siang: "昼", sore: "夕方", malam: "夜" };
  function date(i){   // hari Senin・bulan Maret・tanggal 5 Mei → 名詞
    let j = i, x;
    if (K[i] === "hari" && CH_WD.includes(K[i + 1])) { j = i + 2; const d = DAYP[K[j]]; return { ja: CH_WD_JA[CH_WD.indexOf(K[i + 1])] + (d ? "の" + d : ""), i: j + (d ? 1 : 0) }; }
    if (K[i] === "bulan" && own(CH_MONTH, K[i + 1])) return { ja: CH_MONTH[K[i + 1]], i: i + 2 };
    if (K[i] === "tanggal" && (x = num(i + 1))) { j = i + 1 + x.n; if (K[j] === "bulan") j++; const m = own(CH_MONTH, K[j] || "") ? CH_MONTH[K[j]] : ""; return { ja: m + x.v + "日", i: j + (m ? 1 : 0) }; }
    if (own(CH_MONTH, K[i] || "")) return { ja: CH_MONTH[K[i]], i: i + 1 };
    if (CH_WD.includes(K[i]) && K[i] !== "minggu") return { ja: CH_WD_JA[CH_WD.indexOf(K[i])], i: i + 1 };
    return clock(i);
  }
  const adjunct = fn("aj", i => {
    const out = [], w = K[i]; if (!w) return out;
    const t = longest(i, T.t); if (w === "dulu" && i) out.push({ k: "adv", ja: "先に", i: i + 1, c: 0 }); else if (t) { const [ja, p] = t.v.split("|"); out.push({ k: "time", ja, past: !!p, i: i + t.n, c: 0, q: t.k === "kapan" }); }
    const on = w === "pada" ? 1 : 0, d = date(i + on); if (d) out.push({ k: "time", ja: d.ja + "に", bare: d.ja, i: d.i, c: 0, q: /^何/.test(d.ja) });
    if (own(DAYP, w) && !on) out.push({ k: "time", ja: DAYP[w], i: i + 1, c: 3 });
    const n = num(i); if (n && /^(jam|menit|hari|tahun|bulan|minggu|kali)$/.test(K[i + n.n])) { const ago = K[i + n.n + 1] === "lalu" ? 1 : K[i + n.n + 1] === "yang" && K[i + n.n + 2] === "lalu" ? 2 : 0; out.push({ k: "time", ja: n.v + CNT[K[i + n.n]] + (ago ? "前に" : ""), late: !ago, past: !!ago, i: i + n.n + 1 + ago, c: 1 }); }
    const a = longest(i, T.d);
    if (a && a.v) out.push({ k: "adv", ja: a.v, i: i + a.n, c: 0, q: /どう/.test(a.v), w: a.k });
    if (w === "banyak" || w === "sedikit") out.push({ k: "adv", ja: w === "banyak" ? "たくさん" : "少し", i: i + 1, c: .1 });
    if (w === "lama") out.push({ k: "adv", ja: "長いあいだ", i: i + 1, c: .6 });
    if (w === "terlambat") out.push({ k: "adv", ja: "おそく", i: i + 1, c: .6 });
    if (/^(dari|sampai|sejak)$/.test(w)) { const e = date(i + 1), t2 = longest(i + 1, T.t), x = e || (t2 && { ja: t2.v.split("|")[0], i: i + 1 + t2.n }); if (x) out.push({ k: "adv", late1: 1, ja: x.ja + (w === "sampai" ? "まで" : "から"), i: x.i, c: 0 }); }
    if (w === "cepat") out.push({ k: "adv", ja: "はやく", i: i + 1, c: .6 });
    if (w === "jalan" && K[i + 1] === "kaki") out.push({ k: "adv", ja: "歩いて", i: i + 2, c: .3 });
    if (w === "naik") np(i + 1).forEach(n => out.push({ k: "adv", ja: n.ja + "に乗って", i: n.i, c: n.c + .5, unk: n.unk }));
    if (w === "jarang") out.push({ k: "adv", ja: "めったに", rare: 1, i: i + 1, c: 0 });
    if (w === "juga" || w === "saja") out.push({ k: w, i: i + 1, c: 0 });
    const PP = { di: "di", kepada: "に", pada: "に", ke: "へ", dari: "から", dengan: "と", bersama: "と", sama: "と", sampai: "まで", tentang: "について", untuk: "のために", seperti: "みたいに", karena: "のせいで", selama: "の間", sejak: "から", antara: "の間に" };
    if (own(PP, w)) {
      if (/^(sini|situ|sana)$/.test(K[i + 1])) out.push({ k: "pp", pw: w, n: { sini: "ここ", situ: "そこ", sana: "あそこ" }[K[i + 1]], i: i + 2, c: 0 });
      const IN = { dalam: "中", luar: "外", atas: "上", bawah: "下", depan: "前", belakang: "うしろ", samping: "横", sebelah: "となり", dekat: "近く" };
      if (own(IN, K[i + 1] || "") && !/^(kiri|kanan|negeri)$/.test(K[i + 2])) { out.push({ k: "pp", pw: w, n: IN[K[i + 1]], i: i + 2, c: 1 }); np(i + 2).forEach(x => out.push({ k: "pp", pw: w, n: x.ja + "の" + IN[K[i + 1]], unk: x.unk, i: x.i, c: x.c })); }
      else np(i + 1).forEach(x => { if (!x.num) out.push({ k: "pp", pw: w, n: x.ja, an: x.an, pron: x.pron, q: x.q, unk: x.unk, i: x.i, c: x.c + (w === "sama" || w === "karena" ? 2 : 0) }); });
      if (w === "untuk") vp(i + 1).forEach(x => { if (x.p.verb) out.push({ k: "adv", ja: x.p.d + "ために", i: x.i, c: x.c + 1, unk: x.unk }); });
    }
    for (const [k, f] of [["sebelum", p => p.d + "前に"], ["setelah", p => p.ta + "あとで"], ["sesudah", p => p.ta + "あとで"], ["sambil", p => p.st + "ながら"]]) if (w === k) vp(i + 1).forEach(x => { if (x.p.verb) out.push({ k: "adv", ja: f(x.p), i: x.i, c: x.c + 1, unk: x.unk }); });
    return out;
  });
  const ppJa = (p, sty) => p.pw === "di" ? p.n + (sty === "l" ? "に" : "で") : p.pw === "dengan" && !p.an && !p.unk ? p.n + "で" : p.n + { kepada: "に", pada: "に", ke: "へ", dari: "から", dengan: "と", bersama: "と", sama: "と", sampai: "まで", tentang: "について", untuk: "のために", seperti: "みたいに", karena: "のせいで", selama: "の間", sejak: "から", antara: "の間に" }[p.pw];
  // 動詞のうしろに続くもの。目的語（1つまで）と、時・場所・ようす
  function tail(i, st, done, depth){
    done(i, st);
    if (depth > 5 || (st.i0 !== i && W[i - 1] && W[i - 1].brk)) return;
    for (const a of adjunct(i)) tail(a.i, Object.assign({}, st, { aj: st.aj.concat(a), c: st.c + a.c, i0: null }), done, depth + 1);
  }
  const uniq = a => { const m = new Map(); a.forEach(x => { const k = x.i + "|" + x.p.d + "|" + (x.also ? 1 : 0); if (!m.has(k) || m.get(k).c > x.c) m.set(k, x); }); return [...m.values()].sort((x, y) => x.c - y.c).slice(0, 14); };
  // 述語に、うしろの「時・場所・ようす」をつける
  function dress(p, st, sty){
    let s = "", late = "", also = false, only = false, q = false, past = false, time = "", rare = false, unk = false;
    for (const a of st.aj) {
      q = q || a.q; unk = unk || a.unk;
      if (a.k === "time") { if (a.late) late += a.ja; else time += a.ja; past = past || a.past; }
      else if (a.k === "pp") s = /^(dengan|bersama|sama)$/.test(a.pw) && a.an ? ppJa(a, sty) + s : s + ppJa(a, sty); else if (a.k === "adv") { s = a.late1 ? s + a.ja : a.ja + s; rare = rare || a.rare; }
      else if (a.k === "juga") also = true; else only = true;
    }
    return { p: pre(time + s, p), late, also, only, q, past, rare, unk };
  }
  const fin = (r, i, c, x) => { let p = r.p; if (r.rare) p = Object.assign({}, p, { d: p.n, a: p.n }); return Object.assign({ p, i, c: c + (r.rare ? 0 : 0), also: r.also, q: r.q, past: r.past, unk: r.unk }, x); };
  const PLAY = { game: "する", "sepak bola": "する", piano: "ひく", gitar: "ひく", bola: "する", basket: "する", tenis: "する", voli: "する", kartu: "する", catur: "する", bisbol: "する", "video game": "する", "bulu tangkis": "する", "tenis meja": "する" };
  /* ---- 述語 ---- [{ p, i, c, also, q, past, unk }] */
  const vp = fn("vp", i => {
    const out = [], w = K[i]; if (!w) return out;
    const push = (r, j, c, x) => out.push(fin(r, j, c, x));
    const sub = (j, f, c, x) => vp(j).forEach(v => { const p = f(v.p, v); if (p) out.push(Object.assign({}, v, { p, c: v.c + (c || 0) }, x)); });
    const lift = p => Object.assign({}, p, { base: null });
    // 打ち消し
    if (w === "tidak") {
      if (K[i + 1] === "boleh") sub(i + 2, p => p.verb ? iAdjX(p.te + "はいけない") : null);
      else if (/^(usah|perlu)$/.test(K[i + 1])) sub(i + 2, p => p.verb ? iAdj(p.n.slice(0, -1) + "くていい") : null);
      else if (/^(begitu|terlalu)$/.test(K[i + 1])) sub(i + 2, p => p.adj ? neg(pre("あまり", p)) : null);
      else { sub(i + 1, p => p.verb || p.adj || p.aux ? neg(p) : neg(p), 0); np(i + 1).forEach(n => out.push({ p: neg(noun(n.ja)), i: n.i, c: n.c + 4, odd: 1, unk: n.unk })); }
    }
    if (w === "belum") sub(i + 1, p => p.aux ? pre("まだ", neg(p)) : p.verb ? pre("まだ", { d: p.te + "いない", n: p.te + "いる", ta: p.te + "いなかった", te: p.te + "いなくて", a: p.te + "いない" }) : pre("まだ", neg(p)));
    if (w === "bukan") np(i + 1).forEach(n => out.push({ p: neg(noun(n.ja)), i: n.i, c: n.c, unk: n.unk }));
    if (w === "bukan") sub(i + 1, p => p.nn && !p.adj ? null : neg(p), 5, { odd: 1 });
    if (w === "jangan") sub(i + 1, p => p.verb ? { d: p.n + "で", n: p.d, ta: p.n + "で", te: p.n + "で", a: p.n, imp: 1 } : null);
    // 助動詞
    const aux = p => Object.assign(p, { aux: 1 });
    if (w === "masih") sub(i + 1, p => p.verb && !p.aux && !p.base ? pre("まだ", iru(p)) : null, -.3);
    if (w === "sudah") { sub(i + 1, p => p.verb ? pre("もう", { d: p.ta, n: p.te + "いない", ta: p.ta, te: p.te, a: p.ta }) : pre("もう", p)); if (!K[i + 1]) push(dress(noun("もう済んだ"), { aj: [] }), i + 1, 3); }
    if (w === "sedang" || (w === "lagi" && (own(T.v, K[i + 1] || "") || K[i + 1] === "apa"))) { sub(i + 1, p => p.verb && !p.aux ? aux(p.base ? p : iru(p)) : null); if (K[i + 1] === "liburan") out.push({ p: noun("休み中"), i: i + 2, c: 0 }); if (K[i + 1] === "apa") out.push({ p: verb("何をしている", "1"), i: i + 2, c: 0, q: 1 }); }
    if (w === "akan") sub(i + 1, p => p.verb && !p.nat ? aux(Object.assign(noun(p.d + "つもり"), { plan: p })) : p);
    if (w === "mau" || w === "ingin" || w === "pengen") {
      sub(i + 1, p => p.verb && p.st ? aux(iAdj(p.st + "たい")) : null);
      np(i + 1).forEach(n => tail(n.i, { aj: [], c: n.c }, (j, st) => push(dress(pre(n.ja + "が", iAdj("ほしい")), st), j, st.c, { unk: n.unk }), 0));
      if (!K[i + 1] || W[i].brk) out.push({ p: iAdj("したい"), i: i + 1, c: 1 });
    }
    if (w === "bisa" || w === "dapat") { sub(i + 1, p => p.verb && !p.aux ? aux(verb((p.d === "話す" || /[をと]話す$/.test(p.d) ? p.d.slice(0, -1).replace(/を$/, "が") + "せる" : p.d + "ことができる"), "1")) : null); if (w === "bisa" && (!K[i + 1] || W[i].brk)) out.push({ p: aux(verb("できる", "1")), i: i + 1, c: 1 }); if (w === "bisa" && K[i + 1] === "bahasa") np(i + 1).forEach(n => out.push({ p: aux(pre(n.ja + "が", verb("できる", "1"))), i: n.i, c: n.c })); }
    if (w === "harus" || w === "perlu") sub(i + 1, p => p.verb ? aux(iAdjX(p.n.slice(0, -1) + "きゃいけない")) : null);
    if (w === "baru") sub(i + 1, p => p.verb ? aux(noun((p.base || p).ta + "ところ")) : null);
    if (w === "boleh") sub(i + 1, p => p.verb ? aux(iAdj(p.te + "もいい")) : null);
    if (w === "pernah") { sub(i + 1, p => p.verb ? aux(Object.assign(verb(p.ta + "ことがある", "5"), { n: p.ta + "ことがない" })) : null); if (K[i + 1] === "ke") adjunct(i + 1).forEach(a => { if (a.k === "pp") out.push({ p: aux(Object.assign(verb(a.n + "へ行ったことがある", "5"), { n: a.n + "へ行ったことがない" })), i: a.i, c: a.c, unk: a.unk }); }); }
    if (w === "ayo" || w === "yuk" || w === "mari") for (const j of [i + 1, i + 2]) if (j === i + 1 || K[i + 1] === "kita") sub(j, p => p.verb && p.vol ? { d: p.vol, n: p.n, ta: p.ta, te: p.te, a: p.a, imp: 1 } : null);
    if (w === "tolong" || w === "silakan") sub(i + 1, p => p.verb ? { d: (w === "silakan" ? "どうぞ" : "") + p.te + (w === "silakan" ? "ください" : "ください"), n: p.n, ta: p.ta, te: p.te, a: p.a, imp: 1 } : null);
    if (w === "minta" || w === "mohon") np(i + 1).forEach(n => { const x = n.i; out.push({ p: { d: n.ja + "をください", n: "", ta: "", te: "", a: "", imp: 1 }, i: x, c: n.c, unk: n.unk }); const q = num(x); if (q) out.push({ p: { d: n.ja + "を" + q.v + "つください", imp: 1 }, i: x + q.n, c: n.c }); });
    // 前に置く「ようす」
    for (const a of adjunct(i)) if (a.k === "adv" || (a.k === "time" && a.i < K.length)) sub(a.i, p => { let r = p; if (a.rare) r = Object.assign({}, neg(p)); return pre(a.ja, r); }, a.c + .2, a.past || a.q ? Object.assign({}, a.past && { past: 1 }, a.q && { q: 1 }) : null);
    if (w === "juga") sub(i + 1, p => p, 0, { also: 1 });
    if (w === "hanya" || w === "cuma") sub(i + 1, p => p.nn && !p.adj ? noun(p.d + "だけ") : null, 1);
    // ある・いる ／ 持っている
    if (w === "ada") { np(i + 1).forEach(n => tail(n.i, { aj: [], c: n.c }, (j, st) => push(dress(pre(n.ja + (n.cntOnly ? "" : "が"), n.an ? verb("いる", "1") : ARU), st, "l"), j, st.c, { unk: n.unk, ex: 1 }), 0));
      tail(i + 1, { aj: [], c: 1 }, (j, st) => { push(dress(Object.assign(verb("いる", "1"), { exi: 1 }), st, "l"), j, st.c); }, 0); }
    if (w === "punya" || w === "mempunyai") np(i + 1).forEach(n => tail(n.i, { aj: [], c: n.c }, (j, st) => push(dress(n.an ? /^(kucing|anjing|hewan|binatang|ikan|burung|kelinci|hamster|kura-kura|peliharaan)$/.test(n.hw) ? pre(n.ja + "を", iru(verb("飼う", "5"))) : pre(n.ja + "が", verb("いる", "1")) : /^(waktu|rencana|mimpi|masalah|pr|ujian|ide|rahasia)$/.test(n.hw) ? pre(n.ja + "が", ARU) : pre(n.ja + "を", iru(verb("持つ", "5"))), st), j, st.c, { unk: n.unk, have: 1 }), 0));
    // 動詞
    if (own(T.v, w)) {
      const [ja, cls, prt0, fl0] = T.v[w].split("|"), prt = prt0 || "を", fl = fl0 || "", sty = /l/.test(fl) ? "l" : "";
      let b = verb(ja, cls); const mk = (s, bb) => { const v = pre(s, bb || b); return /t/.test(fl) ? Object.assign(iru(v), ja === "知る" ? { n: s + "知らない" } : {}, { base: v, st: v.st, vol: v.vol }) : v; };
      const done = (s, c, x, bb) => (j, st) => push(dress(mk(s, bb), st, sty), j, c + st.c, x);
      tail(i + 1, { aj: [], c: 0 }, done("", 0), 0);
      if (w === "tidur" && K[i + 1] === "siang") tail(i + 2, { aj: [], c: -1 }, done("", 0, null, verb("昼寝する", "s")), 0);
      const meal = w === "makan" && { pagi: "朝ごはん", siang: "昼ごはん", malam: "夜ごはん" }[K[i + 1]]; if (meal) tail(i + 2, { aj: [], c: -1 }, done(meal + "を", 0), 0);
      if (w === "sarapan") b = verb("食べる", "1");
      const k = /^(naik|bertemu|ketemu|jumpa)$/.test(w) && K[i + 1] === "dengan" ? i + 2 : i + 1;
      if (prt0 !== "の" && !(W[i].brk)) np(k).forEach(n => { if (n.num) return; tail(n.i, { aj: [], c: n.c }, done(prt0 === "of" ? n.ja + "の" : w === "sarapan" ? "朝ごはんに" + n.ja + "を" : n.cntOnly ? n.ja : n.ja + prt, 0, { unk: n.unk, q1: n.q }), 0); });
      if (/v/.test(fl)) sub(i + 1, p => p.verb && !p.aux ? mk(w === "belajar" ? p.d + "のを" : p.d + "のを") : null, 1);
    }
    if (w === "jalan" && K[i + 1] === "kaki") tail(i + 2, { aj: [], c: -1 }, (j, st) => push(dress(verb("歩く", "5"), st), j, st.c), 0);
    if (w === "naik") np(i + 1).forEach(n => { if (K[n.i] === "ke") adjunct(n.i).forEach(a => { if (a.k === "pp") tail(a.i, { aj: [], c: n.c + a.c - 1 }, (j, st) => push(dress(pre(n.ja + "に乗って" + a.n + "へ", verb("行く", "5")), st), j, st.c, { unk: n.unk || a.unk, q: a.q }), 0); }); });
    if (/^(jalan|berjalan)$/.test(w)) { const j = K[i + 1] === "kaki" ? i + 2 : i + 1; if (w === "berjalan" || j === i + 2) adjunct(j).forEach(a => { if (a.k === "pp" && a.pw === "ke") tail(a.i, { aj: [], c: a.c - 2 }, (e, st) => push(dress(pre("歩いて" + a.n + "へ", verb("行く", "5")), st), e, st.c, { unk: a.unk, q: a.q }), 0); }); }
    if (/^(ajari|mengajari|memberi|beri|kasih|mengajar)$/.test(w)) np(i + 1).forEach(a => { if (a.an) np(a.i).forEach(n => { if (!n.num) tail(n.i, { aj: [], c: a.c + n.c - 1 }, (e, st) => push(dress(pre(a.ja + "に" + n.ja + "を", verb(/ajar/.test(w) ? "教える" : "あげる", "1")), st), e, st.c, { unk: a.unk || n.unk }), 0); }); });
    // 遊ぶ・する・ひく
    if (w === "bermain" || w === "main") {
      const g = longest(i + 1, PLAY), v = g && verb(g.v, g.v === "する" ? "s" : "5");
      if (g) tail(i + 1 + g.n, { aj: [], c: 0 }, (j, st) => push(dress(pre((phrases()[g.k] || (word(i + 1) || {}).ja) + "を", v), st), j, st.c), 0);
      else { tail(i + 1, { aj: [], c: 0 }, (j, st) => push(dress(verb("遊ぶ", "5"), st), j, st.c), 0); np(i + 1).forEach(n => { if (!n.an && !n.num) tail(n.i, { aj: [], c: n.c + 2 }, (j, st) => push(dress(pre(n.ja + "で", verb("遊ぶ", "5")), st), j, st.c, { unk: n.unk }), 0); }); }
    }
    // 形容詞（sangat・agak・terlalu・paling・lebih … sekali・banget）
    const DEG = { sangat: "とても", agak: "ちょっと", terlalu: "すぎ", paling: "いちばん", lebih: "もっと", cukup: "わりと", benar: "" };
    const deg = own(DEG, w) && K[i + 1] ? w : "", ai = deg ? i + 1 : i, am = longest(ai, T.a);
    if (am) {
      const A = adj(am.k), prt = A.prt; let j = ai + am.n, up = deg ? DEG[deg] : "";
      if (!up && /^(sekali|banget)$/.test(K[j])) { up = "とても"; j++; }
      const b0 = up === "すぎ" ? Object.assign(verb(A.st + "すぎる", "1"), { adj: 1, verb: 0 }) : A;
      const mk = (s, j1) => { let u0 = up === "すぎ" ? "" : up, jj = j1; if (up !== "すぎ" && /^(sekali|banget)$/.test(K[jj])) { u0 = u0 || "とても"; jj++; }
        if (deg === "lebih" && s && K[jj] === "daripada") np(jj + 1).forEach(n => push({ p: Object.assign(pre(n.ja + "より" + s, b0), { adj: 1 }) }, n.i, mk.c + n.c));
        tail(jj, { aj: [], c: 0 }, (e, st) => {
          let s2 = s, st2 = st, u = u0; if (deg === "lebih") { const d = st.aj.find(a => a.k === "pp" && a.pw === "dari"); if (d) { s2 = d.n + "より" + s; u = ""; st2 = { aj: st.aj.filter(a => a !== d) }; } }
          push(dress(Object.assign(pre(s2 + u, b0), { adj: 1 }), st2, /^(senang|dekat)$/.test(am.k) ? "l" : ""), e, st.c + mk.c, { unk: mk.unk, sakit: am.k === "sakit" && !s, like: am.k === "suka" || am.k === "benci" });
        }, 0); };
      mk.c = 0; mk("", j);
      if (deg === "lebih" && K[j] === "daripada") np(j + 1).forEach(n => { mk.c = n.c; push({ p: Object.assign(pre(n.ja + "より", b0), { adj: 1 }) }, n.i, n.c); });
      if (prt && !W[j - 1].brk) {
        np(j).forEach(n => { if (n.num) return; mk.c = n.c; mk.unk = n.unk; mk(n.ja + prt, n.i); });
        mk.unk = 0; vp(j).forEach(v => { if (v.p.verb && !v.p.aux) { mk.c = v.c + .5; mk.unk = v.unk; mk((v.p.base || v.p).d + "の" + prt, v.i); } });
      }
      if (am.k === "senang") vp(j).forEach(v => { if (v.p.verb && !v.p.aux) { mk.c = v.c; mk.unk = v.unk; mk(v.p.te, v.i); } });
      if (am.k === "sakit") np(j).forEach(n => { if (n.body) { mk.c = -1; mk.unk = 0; mk(n.ja + "が", n.i); } });
    }
    // 場所（〜にいる・〜から来た・〜へ行く）
    for (const a of adjunct(i)) if (a.k === "pp") {
      if (a.pw === "di") tail(a.i, { aj: [], c: a.c + 1 }, (j, st) => push(dress(Object.assign(pre(a.n + "に", verb("いる", "1")), { exi: a.n }), st), j, st.c, { unk: a.unk, q: a.q }), 0);
      if (a.pw === "dari") out.push({ p: { d: a.n + "から来た", n: a.n + "から来たんじゃない", ta: a.n + "から来た", te: a.n + "から来て", a: a.n + "から来た", from: 1 }, i: a.i, c: a.c + 1, unk: a.unk, q: a.q });
      if (a.pw === "ke") tail(a.i, { aj: [], c: a.c + 1 }, (j, st) => push(dress(pre(a.n + "へ", verb("行く", "5")), st), j, st.c, { unk: a.unk, q: a.q }), 0);
      if (a.pw === "untuk") out.push({ p: noun(a.n + "のため"), i: a.i, c: a.c + 2, unk: a.unk });
    }
    if (w === "hujan") tail(i + 1, { aj: [], c: 1.2 }, (j, st) => push(dress(Object.assign(pre("雨が", verb("降る", "5")), { nat: 1 }), st), j, st.c), 0);
    if (w === "berasal" && K[i + 1] === "dari") np(i + 2).forEach(n => out.push({ p: noun(n.ja + "出身"), i: n.i, c: n.c, q: n.q, unk: n.unk }));
    return uniq(out);
  });
  const ARU = Object.assign(verb("ある", "5"), { n: "ない" });
  const toAru = p => JSON.parse(JSON.stringify(p), (k, v) => typeof v === "string" ? v.replace(/いる$/, "ある").replace(/いない$/, "ない").replace(/いた$/, "あった") : v);
  const iAdjX = ja => ({ d: ja, n: ja, ta: ja.slice(0, -1) + "かった", te: ja.slice(0, -1) + "くて", a: ja, aux: 1 });   // 〜いけない
  function neg(p){
    if (p.plan) return Object.assign(noun(p.plan.n + "つもり"), { aux: 1 });
    const n = p.n, b = n.slice(0, -1); return { d: n, n: p.d, ta: b + "かった", te: b + "くて", a: n, st: null, adj: p.adj, aux: p.aux, exi: p.exi, neg: 1 };
  }
  /* ---- 文（だれは・どうする） ---- */
  const clause = fn("cl", i0 => {
    const out = [];
    const add = (s, x, j, c) => out.push({ p: s ? pre(s, x.p) : x.p, i: j, c, q: x.q, odd: x.odd, unk: x.unk, past: x.past, sh: x.sh });
    const heads = [{ i: i0, ja: "", c: 0 }];
    for (const a of adjunct(i0)) { if (a.k === "time" && !a.late || a.k === "adv") { const h = { i: a.i, ja: a.k === "time" ? (a.bare || a.ja) : a.ja, adv: a.k === "adv", c: a.c, past: a.past, q: a.q, rare: a.rare, w: a.w, raw: a }; heads.push(h); if (a.k === "time") for (const b of adjunct(a.i)) if (b.k === "time" && !b.late) heads.push({ i: b.i, ja: a.ja + (b.bare || b.ja), c: a.c + b.c, past: a.past || b.past, q: a.q || b.q }); } }
    // 場所が先に来る形（di sekolah saya belajar …）
    for (const h of heads.slice()) if (!h.adv && !h.loc) for (const a of adjunct(h.i)) if (a.k === "pp" && a.pw === "di" && !a.q && a.i < K.length && K[a.i] !== "ada") heads.push({ i: a.i, ja: (h.ja ? h.ja + "、" : "") + a.n + "で", loc: 1, c: h.c + a.c + .6, past: h.past });
    for (const h of heads) {
      const T0 = h.ja ? h.ja + "、" : "", T1 = h.ja ? (h.loc ? h.ja + "は" : h.adv || h.q ? h.ja : h.ja + "は") : "";
      const setP = (x) => (h.past || x.past) && !x.p.imp && x.p.ta ? Object.assign({}, x, { p: Object.assign({}, x.p, { d: x.p.ta, a: x.p.ta }) }) : x;
      if (/^(bagaimana)$/.test(h.w)) for (const n of np(h.i)) add("", { p: noun(n.ja + "はどう"), q: 1, unk: n.unk }, n.i, n.c);
      // 主語なし
      if (!(h.q && h.i >= K.length)) for (const x0 of vp(h.i)) { if (h.rare) continue; let x = setP(x0); if (x.p.exi === 1) x = Object.assign({}, x, { p: toAru(x.p) }); let p = x; if (x.p.exi && x.p.exi !== 1) p = x; add(T1, p, x.i, x.c + h.c + (h.adv ? .3 : 0) + (h.i > i0 && !h.adv ? 0 : .5)); }
      // 今日は月曜日 など（時 ＋ 名詞）
      if (h.ja && !h.adv && !h.loc) { const e = date(h.i); if (e) add(h.ja + "は", { p: noun(e.ja + (h.past ? "だった" : "")), q: /何/.test(e.ja) }, e.i, 0);
        if (at(h.i, "hari apa")) add(h.ja + "は", { p: noun("何曜日"), q: 1 }, h.i + 2, 0); if (at(h.i, "tanggal berapa")) add(h.ja + "は", { p: noun("何日"), q: 1 }, h.i + 2, 0);
        if (K[h.i] === "hujan") add(h.ja + "は", { p: noun(h.past ? "雨だった" : "雨") }, h.i + 1, 0); }
      for (const s of np(h.i)) {
        if (s.num || s.cntOnly && !s.an) continue;
        if (s.q && s.hw !== "siapa" && K[s.i] !== "yang") continue;
        const c = s.c + h.c, mid = [[s.i, false]]; if (K[s.i] === "juga") mid.push([s.i + 1, true]);
        for (const [j, also0] of mid) {
          for (const x0 of vp(j)) {
            const x = setP(x0); x.sh = s.an ? "" : s.hw; x.past = x.past || h.past; let p = x.p, wa = (also0 || x.also) ? "も" : s.q ? "が" : "は", sj = s.ja, cc = c + x.c;
            if (p.exi && !s.an && !s.name) p = toAru(p);
            if (p.from && !s.an) p = noun(p.d.replace("から来た", "から"));
            if (x.sakit) { if (s.body) { sj = s.part || ""; const b = s.part ? s.ja.replace(s.part + "の", "") : s.ja; add(T0 + (sj ? sj + wa : ""), Object.assign({}, x, { p: pre(b + "が", p) }), x.i, cc); continue; } if (s.an) p = x.p.neg ? neg(noun("病気")) : pre(/^とても/.test(p.d) ? "ひどい" : "", noun("病気")); if (h.past || x.past) p = Object.assign({}, p, { d: p.ta }); }
            if (x.p.plan && !s.an) p = x.p.plan;
            // 趣味は〜すること
            if (/^(hobi|cita-cita|pekerjaan|kegiatan|rencana|mimpi)$/.test(s.hw) && p.verb) { const kd = (p.base || p).d; p = Object.assign(noun(kd + "こと"), { koto: kd }); }
            if (!s.an) { const h = x.p.adj && /暑|寒/.test(p.d) && !HOT.has(s.hw) && s.hw; if (h !== false && h !== "" && h) p = JSON.parse(JSON.stringify(p), (k, v) => typeof v === "string" ? v.replace("暑", "熱").replace("寒", "冷た") : v); }
            else if (x.p.adj && /^(とても|ちょっと|いちばん|もっと|わりと)?(いい|よくない|高い|高くない)$/.test(p.d)) p = JSON.parse(JSON.stringify(p), (k, v) => typeof v === "string" ? v.replace(/いい$/, "やさしい").replace(/よくない$/, "やさしくない").replace("高", "背が高") : v);
            if (!s.an && s.hw && !/film|libur|waktu|pelajaran/.test(s.hw) && /長(い|くない|かった)$/.test(p.d) && K.includes("lama")) p = JSON.parse(JSON.stringify(p), (k, v) => typeof v === "string" ? v.replace("長", "古") : v);
            if (s.hw === "warna" && x.p.adj && !x.p.prt) cc += 3;
            if (s.hw === "harga" && p.d === "高い") cc -= .1;
            if (x.p.imp && s.pron && s.ja !== "わたしたち") continue;
            add(T0 + (x.p.imp ? "" : sj + wa), Object.assign({}, x, { p, unk: x.unk || s.unk, q: x.q || s.q }), x.i, cc);
          }
          if (s.pron) for (const q of ["umur berapa", "berapa umur", "berapa tahun", "usia berapa"]) if (at(j, q)) add(T0 + s.ja + "は", { p: noun("何歳"), q: 1 }, j + 2, c - 1);
          // A は B（名詞どうし。adalah があってもいい）
          const k = K[j] === "adalah" || K[j] === "ialah" ? j + 1 : j;
          if (k < K.length && (!W[j - 1].brk)) {
            const e = date(k); if (e) add(T0 + s.ja + (also0 ? "も" : "は"), { p: noun(e.ja), q: /何/.test(e.ja), unk: s.unk }, e.i, c);
            for (const n of np(k)) {
              if (n.pron && s.pron) continue; let ja = n.ja;
              if (n.num && !/umur|usia|nomor|harga/.test(s.hw)) continue; if (n.num && /umur|usia/.test(s.hw)) ja += "歳"; if (n.hm) ja = s.hw === "umur" ? "何歳" : s.hw === "harga" ? "いくら" : /^nomor/.test(s.hw) ? "何番" : ja;
              if (n.hw === "siapa" && s.hw === "nama") ja = "何"; if (n.q && n.ja === "どこ") continue;
              if (n.cntOnly && s.pron && n.cntOnly === "tahun") ja = n.ja.replace("年", "歳"); if (/umur|usia/.test(s.hw) && n.cntOnly) ja = n.ja.replace("年", "歳");
              const strange = n.hw === "nama" || (n.pron && !s.bare === false);
              add(T0 + s.ja + (also0 ? "も" : "は"), { p: noun(ja), q: n.q, unk: s.unk || n.unk, odd: strange }, n.i, c + n.c + 1 + (strange ? 4 : 0) + (s.name || s.pron || s.hw === "ini" || s.poss ? 0 : s.bare ? 1.5 : 0));
            }
            const cl = K[j] === "berapa" ? null : 0;
          }
        }
        if (K[s.i] === "yang" && s.q && s.hw !== "siapa" && !s.pron) for (const x of rel(s.i + 1)) add(T0, { p: noun(x.p.a + "のは" + s.ja), q: 1 }, x.i, c + x.c - 1);
        // だれが〜？（siapa yang）
        if (K[s.i] === "yang" && s.q) for (const x0 of vp(s.i + 1)) { const x = setP(x0); add(T0 + s.ja + "が", Object.assign({}, x, { q: 1 }), x.i, c + x.c - 1); }
      }
      // 場所 ＋ ada（家にはネコがいる）
      if (!h.adv) for (const a of adjunct(h.i)) if (a.k === "pp" && a.pw === "di" && K[a.i] === "ada") for (const x of vp(a.i)) if (x.ex || !x.p.exi) add(T0 + a.n + "には", setP(x), x.i, x.c + a.c + h.c);
    }
    // 聞く言葉が先に来る形
    const w = K[i0];
    if (w === "kapan") for (const n of np(i0 + 1)) add("", { p: noun(n.ja + "はいつ"), q: 1, unk: n.unk }, n.i, n.c - .5);
    if (w === "apa" || w === "siapa" || w === "berapa") for (const n of np(i0 + (w === "berapa" && K[i0 + 1] === "banyak" ? 2 : 1))) if (!n.q) {
      const u = n.hw === "umur" || n.hw === "usia";
      if (w !== "berapa" || !own(CNT, K[i0 + 1])) add("", { p: noun(n.ja + "は" + (w === "berapa" ? (u ? "何歳" : n.hw === "harga" ? "いくら" : /^nomor/.test(n.hw) ? "何番" : "いくつ") : w === "siapa" ? (n.hw === "nama" ? "何" : "だれ") : "何")), q: 1, unk: n.unk }, n.i, n.c + (n.pron && w === "apa" ? 6 : 0));
      if (w === "berapa" && /^(harga|umur|nomor)$/.test(n.hw)) out[out.length - 1].c -= 3;
    }
    if (w === "apa" && /^(itu|ini)$/.test(K[i0 + 1])) for (const n of np(i0 + 2)) add("", { p: noun(n.ja + "って何"), q: 1, unk: n.unk }, n.i, n.c - 1);
    if (w === "apa" && K[i0 + 1] === "yang") for (const x of rel(i0 + 2)) add("", { p: noun(x.p.a + "のは何"), q: 1 }, x.i, x.c - 1);
    if ((w === "boleh" || w === "bisa" || w === "bolehkah" || w === "bisakah") && (own(PRON, K[i0 + 1]))) for (const x of vp(i0 + 2)) if (x.p.verb) out.push(Object.assign({}, x, { p: pre(PRON[K[i0 + 1]] + "は", w[1] === "o" ? iAdj(x.p.te + "もいい") : verb(x.p.d + "ことができる", "1")), q: 1 }));
    if (w === "apa" || w === "apakah") for (const x of clause(i0 + 1)) out.push(Object.assign({}, x, { q: 1, c: x.c + (w === "apa" ? .5 : 0) }));
    if (/^(ke|di|dari)$/.test(w) && K[i0 + 1] === "mana" && K[i0 + 2]) for (const n of np(i0 + 2)) add("", { p: pre(n.ja + "はどこ", { ke: verb("へ行く", "5"), di: n.an ? verb("にいる", "1") : noun(""), dari: { d: "から来た", ta: "から来た", n: "", te: "", a: "" } }[w]), q: 1, unk: n.unk }, n.i, n.c);
    const m = new Map(); out.forEach(x => { const k = x.i + "|" + x.p.d; if (!m.has(k) || m.get(k).c > x.c) m.set(k, x); });
    return [...m.values()].sort((a, b) => a.c - b.c).slice(0, 24);
  });
  /* ---- 文をつなぐ ---- */
  const da = p => p.d + (p.nn ? "だ" : "");
  const CONJ = {
    karena: (a, b) => da(b) + "から、" + a.d, tapi: (a, b) => da(a) + "けど、" + b.d, tetapi: (a, b) => da(a) + "けど、" + b.d, jadi: (a, b) => da(a) + "から、" + b.d, dan: (a, b) => a.te + "、" + b.d, lalu: (a, b) => a.te + "、それから" + b.d,
    kalau: (a, b) => b.ta + "ら、" + a.d, ketika: (a, b) => b.a + "とき、" + a.d, saat: (a, b) => b.a + "とき、" + a.d, sebelum: (a, b) => b.d + "前に、" + a.d, setelah: (a, b) => b.ta + "あとで、" + a.d
  };
  const HEADC = { kalau: p => p.ta + "ら、", karena: p => da(p) + "から、", ketika: p => p.a + "とき、", saat: p => p.a + "とき、", sebelum: p => p.d + "前に、", setelah: p => p.ta + "あとで、" };
  function whole(i){   // i から最後まで。{ p, c, q }
    const n = K.length, res = [];
    for (const x of clause(i)) {
      if (x.i === n) res.push(x);
      else if (own(CONJ, K[x.i])) { for (let y of clause(x.i + 1).concat(/^(kalau|ketika|saat|sebelum|setelah)$/.test(K[x.i]) ? [] : whole(x.i + 1).filter(z => z.long).map(z => Object.assign({}, z, { i: n })))) { if (/^(dan|lalu)$/.test(K[x.i])) { let q = y.p; if (x.past && !y.past && q.ta) q = Object.assign({}, q, { d: q.ta }); if (x.sh && !HOT.has(x.sh) && /[暑寒]/.test(q.d)) q = Object.assign({}, q, { d: q.d.replace("暑", "熱").replace("寒", "冷た") }); y = Object.assign({}, y, { p: q }); } if (y.i === n && x.p.te && (y.p.ta || !/kalau|setelah/.test(K[x.i])) && !(K[x.i] === "dan" && x.p.imp)) { const d = K[x.i] === "dan" && x.p.koto && y.p.verb ? x.p.d + "と、" + y.p.d + "こと" : CONJ[K[x.i]](x.p, y.p), last = /^(karena|kalau|ketika|saat|sebelum|setelah)$/.test(K[x.i]) ? x : y; res.push({ p: Object.assign({}, last.p, { d }), c: x.c + y.c + 1, q: x.q || y.q, odd: x.odd || y.odd, unk: x.unk || y.unk, long: 1 }); } } }
      else if (W[x.i - 1].brk) for (const y of whole(x.i)) res.push(Object.assign({}, y, { p: Object.assign({}, y.p, { d: x.p.d + "、" + y.p.d }), c: x.c + y.c + 2, odd: x.odd || y.odd, unk: x.unk || y.unk }));
    }
    if (own(HEADC, K[i])) for (const x of clause(i + 1)) { if (x.i < n && x.p.ta && (W[x.i - 1].brk || PRON[K[x.i]])) for (const y of clause(x.i)) if (y.i === n) res.push({ p: Object.assign({}, y.p, { d: HEADC[K[i]](x.p) + y.p.d }), c: x.c + y.c + (W[x.i - 1].brk ? 0 : 1), q: y.q, odd: x.odd || y.odd, unk: x.unk || y.unk }); if (x.i === n && K[i] === "karena") res.push({ p: { d: da(x.p) + "から" }, c: x.c + 1, unk: x.unk, odd: x.odd }); }
    // 名詞だけ・場所だけ・時だけの答え
    for (const x of np(i)) if (x.i === n) res.push({ p: noun(x.ja), c: x.c + (x.bare && !x.unk ? .4 : .8), q: 0, unk: x.unk });
    const e = date(i); if (e && e.i === n) res.push({ p: noun(e.ja), c: 0 });
    for (const x of adjunct(i)) if (x.i === n && x.k !== "juga" && x.k !== "saja") res.push({ p: noun(x.k === "pp" ? x.pw === "di" ? x.n + "に（で）" : ppJa(x) : x.bare || x.ja), c: x.c + (x.k === "pp" ? .5 : 0), q: x.q, unk: x.unk });
    if (num(i) && i + num(i).n === n) res.push({ p: noun(String(num(i).v)), c: 0 });
    return res.sort((a, b) => a.c - b.c);
  }
  /* ---- 1文 ---- */
  let GOLD = null;
  const key = s => chCanon(chTok(s)).toks.join(" ");
  function gold(){   // 確認ずみの訳（教材・話題のお手本）
    if (GOLD) return GOLD; GOLD = new Map();
    const add = (id, ja) => { if (id && ja && !/[～〜{]/.test(id + ja)) { const k = key(id); if (k && !GOLD.has(k)) GOLD.set(k, ja.split("／")[0].replace(/[。.]$/, "")); } };
    for (const sc of CHAT_SCENES) for (const t of sc.turns) { add(t.model, t.mja); add(t.b, t.ja); }
    CH_INTENT_EX.forEach(([a, b]) => add(a, b));
    for (const p of chDb().pool.values()) add(p.id, p.ja);
    return GOLD;
  }
  const GREET = /^(halo|hai|hei|selamat|terima|maaf|permisi|ya|iya|tidak|bukan|belum|oke|ok|oh|wah|wow|hmm|hm|eh|haha|hehe|hihi|wkwk|wkwkwk|sampai|dadah|dah|betul|benar|baiklah|baik|kenalkan|perkenalkan|apa|sama-sama|sip|mantap|tentu|omong-omong|syukurlah|sudah|pernah|senang|kabar|bagus|hebat|setuju)$/;
  function one(toks, end){
    // toks: [{ text, k, brk, name, unk }]
    const ask = /\?/.test(end), bang = /!/.test(end), mark = ja => (/[？！。]$|（笑）$/.test(ja) ? "" : ask ? "？" : bang ? "！" : "。");
    const k0 = toks.map(t => t.k).join(" "), G = gold();
    if (G.has(k0) && !chTrans.raw) { const ja = G.get(k0).replace(/[。]$/, ""); return { ja: ja + (/[？！…）ｗ]$/.test(ja) ? "" : ask ? "？" : "。") }; }
    // 最初と最後の、あいさつ・返事・呼びかけ
    let a = 0, z = toks.length, head = "", tailJa = "";
    const X = (i, n) => { const s = toks.slice(i, i + n).map(t => t.k).join(" "); return own(T.x, s) ? T.x[s] : null; };
    if (z > 1 && /^(yuk|ayo)$/.test(toks[z - 1].k)) toks = [Object.assign({}, toks[z - 1], { brk: false })].concat(toks.slice(0, z - 1).map((t, i) => i === z - 2 ? Object.assign({}, t, { brk: false }) : t));
    if (toks[0].k === "ayo" && z > 1) toks[0].brk = false;
    if (z > 1 && toks[z - 1].k === "bulan" && (toks[z - 2].brk || X(0, z - 1))) { tailJa = "、Bulan"; z--; }
    if (z > 1 && /^(ya|kan|dong|sih|kok|deh|lho|loh|nih|wkwk|haha|hehe|hihi)$/.test(toks[z - 1].k) && !X(0, z)) { const q = { ya: "ね", kan: "でしょ", wkwk: "（笑）", haha: "、あはは", hehe: "、えへへ", hihi: "、ふふ", dong: "よ", kok: "よ", lho: "よ", loh: "よ" }[toks[z - 1].k] || ""; tailJa = q + tailJa; z--; }
    if (k0.startsWith("terima kasih ") && !X(0, z)) {   // terima kasih sudah ～（〜してくれてありがとう）・terima kasih atas/untuk ～
      const b = toks.slice(2, z); K = b.map(t => t.k); W = b; memo = {};
      const s0 = K[0] === "sudah" || K[0] === "telah" ? 1 : 0, v = vp(s0).filter(x => x.i === K.length && x.p.verb && x.c < 5)[0], n = /^(atas|untuk)$/.test(K[0]) && np(1).filter(x => x.i === K.length)[0];
      if (v) return { ja: v.p.te + "くれてありがとう" + tailJa + mark(""), maybe: !!v.unk }; if (n) return { ja: n.ja + "をありがとう" + tailJa + mark(""), maybe: !!n.unk };
    }
    for (let j = z - 2; j >= 0; j--) if (toks[j].brk) { const v = !X(0, z) && X(j + 1, z - j - 1); if (v) { tailJa = "、" + v + tailJa; z = j + 1; } break; }   // 、のうしろのあいさつ
    if (z > 1 && toks[0].k === "bulan" && (toks[0].brk || toks[1].k === "kamu")) { head = "Bulan、"; a = 1; }   // 呼びかけ
    for (let guard = 0; guard < 4 && a < z; guard++) {
      let hit = 0;
      if (/^(tapi|tetapi|jadi|lalu|dan)$/.test(toks[a].k) && a === 0 && z > 1 && !X(0, z)) { head += { tapi: "でも、", tetapi: "でも、", jadi: "だから、", lalu: "それから、", dan: "そして、" }[toks[a].k]; a++; continue; }
      for (let n = Math.min(6, z - a); n && !hit; n--) {
        const v = X(a, n); if (!v) continue;
        const last = a + n === z, brk = toks[a + n - 1].brk;
        if (last || brk || (GREET.test(toks[a].k) && !/^(tidak|bukan|belum|sudah|pernah|apa|baik|bagus|hebat|betul|benar|setuju|ya|senang|tentu)$/.test(toks[a + n - 1].k)) || (n === 1 && toks[a].k === "ya")) { head += v + (last ? "" : "、"); a += n; hit = 1; }
      }
      if (!hit && head && a < z && toks[a].k === "bulan" && (toks[a].brk || a + 1 === z)) { head += "Bulan" + (a + 1 === z ? "" : "、"); a++; hit = 1; }
      if (!hit && head && a < z && /^(pak|bu|kak)$/.test(toks[a].k)) { a++; hit = 1; if (a === z) head = head.replace(/、$/, ""); }
      if (!hit) break;
    }
    if (a >= z && /^(よ|ね)$/.test(tailJa) && (tailJa === "よ" || /ね$/.test(head))) tailJa = "";
    if (a >= z) return { ja: head + tailJa + mark(head + tailJa) };
    const body = toks.slice(a, z), k1 = body.map(t => t.k).join(" ");
    if (G.has(k1) && !chTrans.raw && tailJa !== "でしょ") { const s = G.get(k1).replace(/[。！？]$/, ""); return { ja: head + s + tailJa + mark(s + tailJa) }; }
    K = body.map(t => t.k); W = body; memo = {};
    if (K.length > 18) return null;
    // 名前（nama saya ～ のうしろ）
    const nm = K.findIndex((x, i) => x === "nama" && /^(saya|kamu|dia)$/.test(K[i + 1])); 
    if (nm >= 0 && K[nm + 2] && !/^(siapa|adalah|itu|ini|bukan|juga|yang)$/.test(K[nm + 2])) for (let j = nm + 2; j < K.length && j < nm + 6 && !/^(dan|tapi|umur)$/.test(K[j]); j++) W[j].name = 1;
    const ok = f => { const m = whole(f).filter(x => x.p.d)[0]; return m && m.c <= 9 ? m : null; };
    if (K[0] === "semoga" && K[1]) { const m = ok(1); if (m) return { ja: head + da(m.p) + "といいな" + mark(""), maybe: !!(m.odd || m.unk) }; }
    const r = whole(0).filter(x => x.p.d)[0];
    if ((!r || r.c > 9) && body.length > 1) {   // 読めないときは、最後や最初の bulan を呼びかけとして読む
      if (toks[z - 1].k === "bulan" && !tailJa) { const q = one(toks.slice(0, z - 1), end); if (q) return Object.assign(q, { ja: q.ja.replace(/([？！。]?)$/, "、Bulan$1") }); }
      if (a === 0 && toks[0].k === "bulan") { const q = one(toks.slice(1), end); if (q) return Object.assign(q, { ja: "Bulan、" + q.ja }); }
    }
    if (!r || r.c > 9) return null;
    const s = r.p.d + (tailJa === "でしょ" || !r.p.nn || !/^[ねよ]/.test(tailJa) ? "" : "だ") + tailJa;
    return { ja: head + s + (r.q && !ask && !tailJa ? "？" : mark(s)), maybe: !!(r.odd || r.unk) };
  }
  const known = k => chDb().vocab.has(k) || /^\d+$/.test(k) || [T.v, T.a, T.x, T.n, T.d, T.t, CHAT_GLOSS.w].some(o => own(o, k)) || NO.has(k) || !chGWord(k).no;
  function sent(raw, end){   // raw: 1文の言葉
    const me = (((S.chat && S.chat.mem) || {}).name || "").toLowerCase(), base = [];
    for (const t of raw) {
      const text = t.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ""), ks = chCanon(chTok(t).map(k => own(T.c, k) ? T.c[k] : k)).toks.map(k => k.replace(/^(bisa|boleh|mau|sudah|pernah|ada|suka)kah$/, "$1"));
      ks.forEach((k, j) => {
        const first = !base.length, cap = /^[A-Z]/.test(text), kn = known(k), o = { text, k, brk: /[,;:]$/.test(t) && j === ks.length - 1 }, n = base.length;
        if ((k === me && me && !own(T.v, k)) || (cap && !first && (kn ? own(CHAT_GLOSS.names, k) : true))) o.name = 1;
        else if (!kn && n > 1 && base[n - 1].k === "saya" && base[n - 2].k === "nama") o.name = 1;
        else if (!kn) { o.unk = 1; const m = chSpell([k]).toks[0]; if (m !== k && !cap && chLev(k, m) <= (k.length < 7 ? 1 : 2)) o.to = m; }
        if (first && k === "bulan" && cap && ks.length === 1 && /^(suka|mau|ingin|ada|sedang|sudah|belum|punya|bisa|tidak|pernah|di|dari|juga|takut|makan|minum|tidur|membaca|sayang|capek|lapar|mengantuk|sedih|senang|marah|lucu|baik|siapa|umur)$/.test(chCanon(chTok(raw[1] || "")).toks[0] || "")) o.name = 1;
        if (o.name && !/[A-Z]/.test(text)) o.text = text.charAt(0).toUpperCase() + text.slice(1);
        base.push(o);
      });
    }
    if (!base.length) return null;
    // つづりを直して読む → だめなら、知らない言葉のまま読む
    const fix = base.filter(o => o.to);
    if (fix.length) { const r = base.filter(o => o.unk && !o.to).length < 2 && one(base.map(o => o.to ? Object.assign({}, o, { k: o.to, unk: 0 }) : Object.assign({}, o)), end); if (r) return Object.assign(r, { maybe: true, fix: fix.map(o => [o.k, o.to]) }); }
    const u = base.filter(o => o.unk).length;
    return u > 1 || (u && base.length < 2) ? null : one(base.map(o => Object.assign({}, o)), end);
  }
  function lineTr(line){
    const parts = [], fix = []; let cur = [], maybe = false;
    const flush = end => { if (!cur.some(t => /[a-z0-9]/i.test(t))) { cur = []; return; } const r = sent(cur, end); cur = []; parts.push(r ? r.ja : null); if (r) { maybe = maybe || !!r.maybe; if (r.fix) fix.push(...r.fix); } };
    for (const t of line.split(/\s+/).filter(Boolean)) { cur.push(t); const end = (t.match(/[.!?…]+["')]*$/) || [""])[0]; if (end) flush(end); }
    flush("");
    return parts.length ? { parts, maybe, fix } : null;
  }
  return src => {
    const s = String(src).trim();
    if (!s || chJa(s) || !/[a-z]/i.test(s)) return null;
    let maybe = false, miss = 0, n = 0; const fix = [];
    try {
      const ja = s.split(/\n+/).filter(l => /[a-z0-9]/i.test(l)).map(l => { const r = lineTr(l); if (!r) return ""; maybe = maybe || r.maybe; fix.push(...r.fix); return r.parts.map(p => { n++; if (p == null) { miss++; return "（……）"; } return p; }).join(""); }).filter(Boolean).join("\n");
      return !n || miss === n ? null : { ja, maybe, part: miss > 0, fix };
    } catch (e) { console.warn("chTrans", e); return null; }
  };
})();
function chTransHtml(t){
  if (chJa(t) || !/[a-z]/i.test(t)) return "";
  const r = chTrans(t);
  if (!r) return `<div class="ch-ja ch-ja-no">うまく訳せなかった……。言葉をタップすると、意味が出るよ</div>`;
  return `<div class="ch-ja">${r.maybe ? `<span class="ch-ja-m">たぶん</span>` : ""}${esc(r.ja)}${r.part ? `<div class="ch-ja-no">（……）は、うまく訳せなかったところ</div>` : ""}${r.fix.length ? `<div class="ch-ja-no">${r.fix.map(f => `${esc(f[0])} は ${esc(f[1])} のことかな、と思って訳したよ`).join("<br>")}</div>` : ""}</div>`;
}

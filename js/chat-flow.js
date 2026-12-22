/* 月下図書室：会話の流れ（js/chat-more2.js のあとに読み込む）
   ・返事を「反応・中身・つなぎ」の部品から組み立てる。台本は data/chat-lines.js・data/chat-words.js
   ・一度出した言い回しは、しばらく出さない（S.chat.said）。返事の型（相づち・自分の話・聞き返し…）も2回続けない
   ・Bulan が質問したら、その答えを文脈で読む（ya / tidak / kamu? / 単語だけ）
   ・娘さんの答えを日付つきで覚えて（S.chat.mem.facts）、別の日にひとことだけ触れる
   ・Bulan から話しかける（話し始め・話題）。機嫌で表情（sleepy / happy / wow）が変わる
   ・オウム返し（相手の言葉を言い直すだけの返事）はしない
   ぜんぶブラウザの中だけ。外には何も送らない。 */
"use strict";
(() => {
  const LN = window.CHAT_LINES || {}, WD = window.CHAT_WORDS || {}, CT = window.CHAT_CATS || {}, WC = window.CHAT_WORD_CAT || {};
  const TP = window.CHAT_TOPICS || [], OP = window.CHAT_OPEN || {}, RC = window.CHAT_RECALL || [], IV = window.CHAT_IVAR || {};
  const SL = window.CHAT_SCENE_LINES || {}, SB = window.CHAT_SCENE_B || {}, QI = window.CHAT_QINTENTS || [];
  const DAY = 86400, nowS = () => Math.floor(Date.now() / 1000);
  // 型ごとの「出さない期間」（react は会話の中の直近8回で見る）
  const COOL = { self: 14 * DAY, fact: 14 * DAY, ask: 7 * DAY, memory: 7 * DAY, topic: 3 * DAY, open: 7 * DAY, fixed: DAY, end: 3 * DAY };
  const cap = s => s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : "";
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const dayN = d => Math.round(new Date(d + "T00:00:00") / 864e5);
  const ageOf = d => d ? dayN(today()) - dayN(d) : 9999;

  /* ========== 保存する状態 ========== */
  function st(){
    const c = chatState();
    c.said = c.said || {};
    const m = c.mem = c.mem || { likes: [], name: "" };
    m.facts = m.facts || {}; m.recall = m.recall || {}; m.asked = m.asked || {};
    if (!m.facts.like && Array.isArray(m.likes) && m.likes.length) m.facts.like = m.likes.map(v => ({ v, d: today() }));   // 前の版の「好きなもの」を移す
    c.last = c.last || {};
    return c;
  }
  const facts = () => st().mem.facts;
  const LIST_F = new Set(["like", "dislike"]);
  function setFact(k, v){
    if (!k || v == null || v === "") return;
    const F = facts(), d = today();
    if (LIST_F.has(k)) {
      const a = F[k] = (F[k] || []).filter(x => x.v !== v); a.push({ v, d }); if (a.length > 12) a.shift();
      if (k === "like") { const m = st().mem; m.likes = a.map(x => x.v).slice(-10); }      // chat-more2 と同じ形も残す
      if (k === "like" && F.dislike) F.dislike = F.dislike.filter(x => x.v !== v);
      if (k === "dislike" && F.like) F.like = F.like.filter(x => x.v !== v);
    } else F[k] = { v, d };
  }
  const getFact = k => { const f = facts()[k]; return Array.isArray(f) ? f[f.length - 1] : f; };
  let STAMP = 0;
  function stamp(){ const t = Math.max(nowS(), STAMP + 1); STAMP = t; return t; }
  function pruneSaid(){
    const s = st().said, ks = Object.keys(s); if (ks.length < 900) return;
    ks.sort((a, b) => s[a] - s[b]).slice(0, 250).forEach(k => delete s[k]);
  }

  /* ========== この会話の中だけの状態 ========== */
  function fx(){
    if (!CH) return newFx();
    return CH.fx || (CH.fx = newFx());
  }
  function newFx(){
    const h = new Date().getHours();
    return { ctx: { topic: null, expect: null, n: 0, quiet: 0 }, shapes: [], rx: [], texts: [], recall: 0, turn: 0, icount: {},
      bm: { sleepy: h >= 22 || h < 6 ? 3 : h < 10 ? 2 : 1, joy: 1 }, wowAt: -9, topics: 0, opened: false };
  }

  /* ========== 条件（台本の when） ========== */
  const slot = h => h >= 4 && h < 6 ? "dawn" : h >= 6 && h < 10 ? "morning" : h >= 10 && h < 16 ? "day" : h >= 16 && h < 19 ? "evening" : h >= 19 && h < 22 ? "night" : "late";
  function cond(t){
    const d = new Date(), h = d.getHours(), wd = d.getDay(), mo = d.getMonth() + 1, F = fx();
    switch (t) {
      case "dawn": case "morning": case "day": case "evening": case "night": case "late": return slot(h) === t;
      case "dark": return h >= 19 || h < 5;
      case "light": return h >= 6 && h < 18;
      case "weekend": return wd === 0 || wd === 6;
      case "weekday": return wd > 0 && wd < 6;
      case "fri": return wd === 5;
      case "mon": return wd === 1;
      case "sun": return wd === 0;
      case "winter": return mo === 12 || mo <= 2;
      case "spring": return mo >= 3 && mo <= 5;
      case "summer": return mo >= 6 && mo <= 8;
      case "autumn": return mo >= 9 && mo <= 11;
      case "pet": return !!S.pet;
      case "rain": return S.theme === "theme-rain";
      case "sakura": return S.theme === "theme-sakura";
      case "stars": return S.theme === "theme-stars";
      case "sleepy": return F.bm.sleepy >= 2;
      case "joy": return F.bm.joy >= 2;
      case "full": return typeof Talk === "object" && Talk.moonPhase && Talk.moonPhase() === "full";
      case "newmoon": return typeof Talk === "object" && Talk.moonPhase && Talk.moonPhase() === "new";
      case "streak3": return !!(S.streak && S.streak.count >= 3);
      case "name": return !!st().mem.name;
    }
    if (t.startsWith("fact:")) return !!getFact(t.slice(5));
    if (t.startsWith("camp:")) return campList().some(c => campKey(c) === t.slice(5));
    return true;
  }
  const whenOk = w => !w || String(w).split(/\s+/).every(k => k[0] === "!" ? !cond(k.slice(1)) : cond(k));

  /* ========== 置きかえ ========== */
  const PETS_ = () => typeof PETS !== "undefined" ? PETS : [];
  const petOf_ = () => PETS_().find(p => p.id === S.pet);
  const G = {
    pet: () => { const p = petOf_(); return p ? p.name : ""; },
    petid: () => S.pet ? cap(String(S.pet).replace(/^pet-/, "")) : "",
    coord: () => { try { return typeof itemOf === "function" && S.outfit ? itemOf(S.outfit.coord).name || "" : ""; } catch (e) { return ""; } },
    name: () => st().mem.name || "",
    streak: () => S.streak ? S.streak.count : 0,
    day: () => CH_WD_JA[new Date().getDay()],
    wd: () => cap(CH_WD[new Date().getDay()])
  };
  const fill = (s, v) => String(s || "").replace(/\{(\w+)\}/g, (m, k) => v && v[k] != null ? v[k] : G[k] ? G[k]() : m);

  /* ========== 言い回しをえらぶ（くり返しの抑制はここ） ==========
     src: [[キー, 配列, 既定の型, 重み], ...]  配列の要素は [id, ja, 型, 表情, when] か { id, ja, shape, mood, when, ex, then } */
  // 配列は [id, ja, 型, 表情, when, ex（答えを待つ）, then（次の話題ID）]
  const norm = x => !x ? null : Array.isArray(x) ? { id: x[0] || "", ja: x[1] || "", shape: x[2] || "", mood: x[3] || "", when: x[4] || "", ex: x[5], then: x[6] } : Object.assign({ id: "", ja: "" }, x);
  function pick(src, o){
    o = o || {};
    const F = fx(), said = st().said, t = nowS();
    const all = [];
    for (const [key, list, shape, w] of src) (list || []).forEach((x, i) => {
      const n = norm(x); if (!n || !whenOk(n.when)) return;
      const sh = n.shape || shape || "self";
      const id = fill(n.id, o.v), ja = fill(n.ja, o.v);
      if (/\{\w+\}/.test(id + ja)) return;                  // 埋められない置きかえがあるものは使わない
      all.push({ n, k: key + "#" + i, sh, id, ja, w: w || 1 });
    });
    if (!all.length) return null;
    const txt = c => c.ja + "|" + c.id;
    const coolOf = c => o.cool != null ? o.cool : COOL[c.sh] != null ? COOL[c.sh] : 14 * DAY;
    const fresh = c => !F.texts.includes(txt(c)) && (c.sh === "react" ? !F.rx.includes(c.k) && !(said[c.k] && t - said[c.k] < 1800) : !(said[c.k] && t - said[c.k] < coolOf(c)));
    let c1 = all.filter(fresh);
    if (o.ban) c1 = c1.filter(c => !o.ban(c));
    if (o.avoid) { const c2 = c1.filter(c => c.sh !== o.avoid); if (c2.length) c1 = c2; }
    if (!c1.length) {
      if (o.strict) return null;
      c1 = all.filter(c => !F.texts.includes(txt(c)) && (!o.ban || !o.ban(c)));
      if (!c1.length) c1 = all;
      const mn = Math.min(...c1.map(c => said[c.k] || 0));
      c1 = c1.filter(c => (said[c.k] || 0) === mn);
    }
    const face = curFace();
    let best = null, bs = -1;
    for (const c of c1) { const s = Math.random() * c.w + (said[c.k] ? 0 : .6) + (c.n.mood && c.n.mood === face ? .4 : 0); if (s > bs) { bs = s; best = c; } }
    said[best.k] = stamp();
    if (best.sh === "react") { F.rx.push(best.k); if (F.rx.length > 8) F.rx.shift(); }
    if (Math.random() < .05) pruneSaid();
    return { id: best.id, ja: best.ja, shape: best.sh, mood: best.n.mood || "", ex: best.n.ex != null && best.n.ex !== "" ? best.n.ex : best.sh === "ask" ? true : undefined, then: best.n.then || undefined, fact: best.n.fact, mode: best.n.mode, key: best.k };
  }
  const line = (key, o) => pick([[key, LN[key], (o && o.shape) || ""]], o);

  /* ========== 機嫌と表情 ========== */
  function curFace(){
    const F = CH && CH.fx; if (!F) return "happy";
    if (F.bm.sleepy >= 3 && F.bm.joy < 2) return "sleepy";
    return "happy";
  }
  const joy = n => { const b = fx().bm; b.joy = Math.max(0, Math.min(3, b.joy + n)); };

  /* ========== 吹き出しを出す ========== */
  // parts を1つの吹き出しにまとめる（2文くらいまで）
  function join(parts){
    parts = parts.filter(p => p && (p.id || p.ja));
    if (!parts.length) return null;
    const id = parts.map(p => p.id).filter(Boolean).reduce((a, x) => !a ? x : /,$/.test(a) && !/^(Bulan|Malam|Jepang|Indonesia)\b/.test(x) ? a + " " + x.charAt(0).toLowerCase() + x.slice(1) : a + " " + x, "");
    const ja = parts.map(p => p.ja).filter(Boolean).join("");
    const last = parts[parts.length - 1];
    const mood = parts.map(p => p.mood).filter(Boolean).pop() || "";
    return { id, ja, shape: last.shape, mood, ex: last.ex, then: last.then };
  }
  function out(r, extra, delay){
    if (!r) return;
    const F = fx();
    let mood = r.mood || curFace();
    if (mood === "wow") { if (F.turn - F.wowAt < 5) mood = "happy"; else F.wowAt = F.turn; }   // 驚きの顔は、ときどきだけ
    const go = () => { chBulan({ id: r.id, ja: r.ja, mood }, extra); };
    F.texts.push(r.ja + "|" + r.id); if (r.parts) r.parts.forEach(p => F.texts.push(p.ja + "|" + p.id));
    while (F.texts.length > 40) F.texts.shift();
    F.shapes.push(r.shape || ""); if (F.shapes.length > 6) F.shapes.shift();
    if (delay) setTimeout(go, delay); else go();
  }
  // 外から台本の1行を使う（chat.js の話題の終わりなど）
  window.chFlowLine = (key, def) => pick([[key, LN[key], "end"]]) || def;

  /* ========== 単語のカードと「なかま」 ========== */
  const lc = s => String(s || "").toLowerCase().trim();
  const wordOf = c => c && c.w ? c.w.join(" ") : "";
  const catOf = w => (WD[w] && WD[w].cat) || WC[w] || null;
  function wordJa(w){ return (WD[w] && WD[w].ja) || (typeof chWordJa === "function" && chWordJa(w)) || null; }
  const wv = w => ({ w: wordJa(w) || w, wid: (chDb().caseOf[w]) || cap(w) });
  // 単語についての返事（オウム返しにしない: 相手の言葉で始めない・言い直すだけにしない）
  // mode: like / dislike / have / want / eat / do / me / why / place / ans
  function wordReply(w, mode, o){
    o = o || {};
    const card = WD[w], cat = catOf(w), C = cat && CT[cat], F = fx(), v = wv(w);
    const src = [];
    const add = (key, list, shape, wt) => { if (list && list.length) src.push([key, list, shape, wt]); };
    if (mode === "like" || mode === "ans" || mode === "do") {
      if (card) { add("w." + w + ".like", card.like, "fact", 1.2); add("w." + w + ".fact", card.fact, "fact"); add("w." + w + ".ask", card.ask, "ask"); add("w." + w + ".me", card.me, "self", .7); }
      if (C) { add("c." + cat + ".like", C.like, "self", card ? .5 : 1); add("c." + cat + ".ask", C.ask, "ask", card ? .4 : 1); }
    } else if (mode === "dislike") {
      if (card && card.dis) add("w." + w + ".dis", card.dis, "self");
      if (C) add("c." + cat + ".dis", C.dis, "self");
      add("gen.dislike", LN["gen.dislike"], "self");
    } else if (mode === "have") {
      if (card && card.have) add("w." + w + ".have", card.have, "fact");
      if (C) add("c." + cat + ".have", C.have, "ask");
      if (card) add("w." + w + ".ask", card.ask, "ask", .6);
    } else if (mode === "want" || mode === "eat") {
      if (C) add("c." + cat + "." + mode, C[mode], "self");
      if (card) add("w." + w + ".like", card.like, "fact", .6);
    } else if (mode === "me") {
      if (card) add("w." + w + ".me", card.me, "self");
      if (C) add("c." + cat + ".me", C.me, "self", card ? .3 : 1);
    } else if (mode === "why") {
      if (card) add("w." + w + ".why", card.why, "self");
    } else if (mode === "place") {
      add("gen.place." + (o.sub || "go"), LN["gen.place." + (o.sub || "go")], "self");
    }
    if (!src.length) {
      if (!wordJa(w) && /^[a-z][a-z\-]*$/.test(w) && w.length > 2 && !o.noTeach) {   // 知らない言葉 → 意味を教えてもらう
        CH.pending = w;
        return pick([["gen.unk", LN["gen.unk"], "ask"]], { v });
      }
      const k = mode === "me" ? "gen.me" : mode === "why" ? "gen.why" : mode === "dislike" ? "gen.dislike" : "gen.known";
      return pick([[k, LN[k], mode === "me" || mode === "why" ? "self" : "ask"]], { v, avoid: lastShape() });
    }
    // 相手の言葉で始まる文・「〜なんだ」で終わる言い直しは使わない（オウム返しの最後の守り）
    const ja = v.w;
    const ban = c => (o.noAsk && c.sh === "ask") || (!!ja && ja.length > 1 && (c.ja.replace(/^[……「」\s]+/, "").startsWith(ja) && /(なんだ|なんだね|んだね|いいね)。?$/.test(c.ja)));
    return pick(src, { v, avoid: lastShape(), ban });
  }
  let myTargets = () => [];
  const lastShape = () => { const s = fx().shapes; return s[s.length - 1] || ""; };
  // 聞き返しの行なら、その答えを待つ
  function setAsk(r){
    if (!r || !r.ex) return false;
    fx().ctx.expect = { w: r.ex === true ? null : r.ex, tp: null, ask: true, fact: r.fact, mode: r.mode };
    return true;
  }

  /* ========== 話題（Bulan からの質問） ========== */
  const topicOpen = tp => !tp.need || (typeof chSceneOpen === "function" ? chSceneOpen({ need: tp.need }) : true);
  function topicOk(tp){
    if (!topicOpen(tp) || !whenOk(tp.when)) return false;
    if (tp.skipIf && getFact(tp.skipIf)) return false;
    const a = st().mem.asked[tp.id];
    if (a && ageOf(a) < (tp.again || 3)) return false;
    return true;
  }
  function nextTopic(pref){
    const F = fx(); const cur = F.ctx.topic;
    let c = TP.filter(tp => tp.id !== cur && topicOk(tp));
    if (!c.length) return null;
    const pr = pref && pref.length ? c.filter(tp => pref.includes(tp.id)) : [];
    const ev = c.filter(tp => tp.when && /camp:/.test(tp.when));
    if (pr.length && Math.random() < .7) c = pr; else if (ev.length && Math.random() < .5) c = ev;
    return rnd(c);
  }
  function askTopic(tp, delay, lead){
    if (!tp) return false;
    const q = pick([["t." + tp.id + ".ask", tp.ask, "topic"]], { cool: 0 });
    if (!q) return false;
    const F = fx();
    st().mem.asked[tp.id] = today();
    F.ctx.topic = tp.id; F.ctx.expect = { tp, chips: tp.chips }; F.ctx.n = 0; F.topics++;
    const r = lead ? join([lead, q]) : q;
    r.shape = "topic";
    out(r, "", delay || 0);
    setTimeout(() => chTools(), (delay || 0) + 30);
    return true;
  }
  // 答えの型（話題ごと）＋共通の短い答え
  const COMMON = [
    { p: "[ya|iya|betul|benar|tentu|tentu saja|ya betul|ya benar|pernah|sudah|ada|suka|mau|boleh|oke|ok]", k: "yes" },
    { p: "(saya) [ya|iya] (saya) [suka|punya|pernah|sudah|mau|bisa]", k: "yes" },
    { p: "[tidak|bukan|belum|nggak|gak|enggak|tidak ada|belum pernah|tidak pernah|tidak suka|tidak mau|tidak juga|kurang suka]", k: "no" },
    { p: "(saya) [tidak|belum] [suka|punya|pernah|mau|bisa] (juga)", k: "no" },
    { p: "[kamu|kalau kamu|dan kamu|kamu bagaimana|bagaimana dengan kamu|kamu sendiri|kamu juga|bagaimana kamu]", k: "me" },
    { p: "[kenapa|mengapa|kenapa begitu]", k: "why" },
    { p: "(saya) [tidak tahu|lupa|tidak ingat|belum tahu|rahasia|entahlah]", k: "dunno" },
    { p: "[biasa saja|lumayan|begitu saja|sedikit|kadang-kadang|sama saja]", k: "mid" }
  ];
  let COMMON_T = null;
  const compile = list => { const tg = list.map(o => ({ nodes: chParse(o.p), o, wild: o.p.includes("*") })); const ban = new Set(); tg.forEach(t => chLits(t.nodes, ban)); tg.forEach(t => t.ban = ban); return tg; };
  function expectTargets(tp){
    if (!COMMON_T) COMMON_T = compile(COMMON);
    if (tp && !tp._tg) tp._tg = compile(tp.expect || []);
    return tp ? tp._tg.concat(COMMON_T) : COMMON_T;
  }
  const isQuestion = raw => /\?\s*$/.test(raw) || /^(apa|siapa|kapan|berapa|bagaimana|di mana|ke mana|dari mana|mana|apakah|boleh|bisa|kamu)\b/i.test(raw.trim());
  // Bulan が待っている答えを読む。読めたら { res, r } を返す
  function answerExpect(raw){
    const F = fx(), E = F.ctx.expect; if (!E) return null;
    const tp = E.tp;
    const res = chJudge(raw, expectTargets(tp), {});
    if (!res) {
      // 質問なら答えを待つのをやめて、ふつうの返事へ（話題は残す）
      if (isQuestion(raw)) { F.ctx.expect = null; return null; }
      // 単語だけ（1〜3語）の答え → その話題の答えとして読む
      const toks = chCanon(chTok(raw)).toks;
      if (toks.length && toks.length <= 3 && ((tp && tp.word) || E.ask)) {
        if (chJudge(raw, chIntentTargets(), {})) { F.ctx.expect = null; return null; }   // ふつうの文なら、ふつうに答える
        const w = toks.join(" ").replace(/^(saya|ya|tidak|itu) /, "").replace(/ (saja|ya|sekali)$/, "");
        if (/\b(tidak|bukan|belum)\b/.test(w)) { F.ctx.expect = null; return null; }   // 打ち消しの文は「好きなもの」などとして覚えない（ふつうの判定で直す）
        if (tp) return { res: null, r: topicWord(tp, w, E) };
        if (E.fact) setFact(E.fact, w);
        const r = wordReply(w, E.mode || "ans") || line("gen.ack", { shape: "react" });
        endExpect(r); return { res: null, r };
      }
      F.ctx.expect = null; return null;
    }
    const o = res.tgt.o;
    if (o.k) return { res, r: topicCommon(tp, o.k, E) };
    // 話題の型に合った
    const c = res.caps.find(x => x.k === "any") || res.caps[0];
    if (o.fact && o.fact.includes("=")) { const [k, v] = o.fact.split("="); setFact(k, v); }
    else if (o.fact && c) setFact(o.fact, c.k === "any" ? wordOf(c) : c.v);
    let r = null;
    if (o.say) r = pick([["t." + tp.id + "." + o.say, tp[o.say] || LN[o.say], "self"]], { v: c && c.k === "any" ? wv(wordOf(c)) : c ? { n: c.v } : {}, avoid: lastShape() });
    if (!r && c && c.k === "any") r = wordReply(wordOf(c), o.mode || tp.mode || "ans");
    if (!r && c && c.k === "num") r = numReply(tp.num || "gen", c.v);
    if (!r && c && c.k === "color") r = wordReply(c.v, "ans");
    if (!r) r = pick([["t." + tp.id + ".yes", tp.yes, "self"]]) || line("gen.ack", { shape: "react" });
    endExpect(r);
    return { res, r };
  }
  function topicWord(tp, w, E){
    if (tp.word && tp.word !== true) setFact(tp.word, w);
    const r = wordReply(w, tp.mode || "ans") || line("gen.ack", { shape: "react" });
    endExpect(r); return r;
  }
  function topicCommon(tp, k, E){
    const F = fx();
    let r = null;
    if (tp) {
      if (k === "yes" && tp.yesFact) setFact(...tp.yesFact.split("="));
      if (k === "no" && tp.noFact) setFact(...tp.noFact.split("="));
      r = pick([["t." + tp.id + "." + k, tp[k], k === "me" || k === "why" ? "self" : ""]], { avoid: lastShape() });
    } else if (E.w) {
      r = k === "me" ? wordReply(E.w, "me") : k === "why" ? wordReply(E.w, "why") : null;
    }
    if (!r && tp && k === "why") r = line("gen.whyAsk", { shape: "self" });
    if (!r) r = line("gen." + k, { shape: k === "yes" || k === "no" ? "react" : "self" }) || line("gen.ack", { shape: "react" });
    endExpect(r);
    return r;
  }
  function endExpect(r){
    const F = fx();
    F.ctx.expect = null; F.ctx.n++;
    if (r && r.then) { const tp = TP.find(t => t.id === r.then); if (tp) F.ctx.next = tp; }
    else setAsk(r);
  }

  /* ========== 数字の返事（年れい・時刻・人数） ========== */
  function numReply(kind, n, noAsk){
    const tbl = (LN["num." + kind] || []).filter(x => !noAsk || x.shape !== "ask");
    const list = tbl.filter(x => { const r = x.n || [0, 999]; return n >= r[0] && n <= r[1]; });
    return pick([["num." + kind, list.length ? list : tbl, "self"]], { v: { n } });
  }

  /* ========== 思い出し ========== */
  function recallLine(opts){
    opts = opts || {};
    const F = fx(), mem = st().mem;
    if (F.recall >= 2) return null;
    const c = [];
    for (let i = 0; i < RC.length; i++) {
      const e = RC[i], f = facts()[e.fact]; if (!f) continue;
      const items = Array.isArray(f) ? f.slice(-3) : [f];
      for (const it of items) {
        if (e.v && it.v !== e.v) continue;
        if (e.not && it.v === e.not) continue;
        const age = ageOf(it.d), [a, b] = e.age || [1, 30];
        if (age < a || age > b) continue;
        const rk = e.fact + ":" + it.v;
        if (mem.recall[rk] && ageOf(mem.recall[rk]) < (e.cool || 7)) continue;
        if (opts.cat && catOf(it.v) !== opts.cat) continue;
        if (opts.skip && it.v === opts.skip) continue;
        c.push({ e, i, it, rk });
      }
    }
    if (!c.length) return null;
    const x = rnd(c);
    const v = typeof x.it.v === "number" ? { n: x.it.v } : wv(x.it.v);
    const r = pick([["rc." + x.i, x.e.say, "memory"]], { v });
    if (!r) return null;
    mem.recall[x.rk] = today(); F.recall++;
    if (x.e.ex) r.ex = x.e.ex;
    if (x.e.topic) r.then = x.e.topic;
    return r;
  }

  /* ========== 話し始め ========== */
  const campList = () => typeof campActive === "function" ? campActive() : [];
  const campKey = c => String(c.id).replace(/\d+$/, "");
  function opener(){
    const c = st(), L = c.last, td = today(), d = new Date();
    const md = String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const src = [];
    const add = (k, w) => { if (OP[k] && OP[k].length) src.push(["op." + k, OP[k], "open", w]); };
    if (L.d === td) add("again.today", 3);
    else if (L.d && ageOf(L.d) >= 3) add("return", 4);
    if (L.d !== td) { const r = recallLine(); if (r) return r; }
    for (const cp of campList()) { const k = "camp." + campKey(cp); if (OP[k]) { if (cp.day === td || Math.random() < .4) add(k, cp.day === td ? 6 : 2); } }
    add("md." + md, 6);
    if (L.coord && S.outfit && L.coord !== S.outfit.coord) add("coord", 2.5);
    if (S.pet && Math.random() < .3) add("pet", 1.5);
    if (!src.length || Math.random() < .5) { add("time." + slot(d.getHours()), 1); add("weekday." + d.getDay(), .6); add("season", .5); add("theme", .4); }
    if (!src.length) add("time." + slot(d.getHours()), 1);
    // 重みの大きいものを優先して1行
    src.sort((a, b) => b[3] - a[3]);
    for (const s of src) { const r = pick([s], { strict: true }); if (r) return r; }
    return pick(src) || { id: `Selamat ${chGreetNow()}!`, ja: "……いらっしゃい。", shape: "open" };
  }
  function remember(){
    const c = st();
    c.last = { d: today(), coord: S.outfit ? S.outfit.coord : "", mood: curFace() };
  }

  /* ========== 自由おしゃべり：はじめる ========== */
  startChat = function(sc){
    chatState();
    CH = { mode: sc ? "scene" : "free", sc, ti: 0, log: [], tries: 0, hint: 0, ok: 0, perfect: 0, fixes: [], name: null, end: false, lines: 0 };
    CH.fx = newFx();
    renderChat();
    if (sc) return chBulanTurn();
    const h = chatState().hist || [];
    if (h.length) {
      CH.restoring = true;
      h.forEach(m => m.w === "me" ? chPush(`<div class="ch-u">${esc(m.t)}</div>`, "me") : chBulan({ id: m.id, ja: m.ja, noRec: true }));
      CH.restoring = false;
      chPush(`<div class="ch-hist-sep">── ここまでが前の会話 ──</div>`, "sep");
    }
    const r = opener();
    out(r);
    const F = fx();
    if (setAsk(r)) setTimeout(() => chTools(), 30);
    else if (r.then) askTopic(TP.find(t => t.id === r.then), 900);
    else if (!/[?？]\s*$/.test(r.ja + r.id) && Math.random() < .55) askTopic(nextTopic(), 1000);
    else if (!h.length) setTimeout(() => out(line("open.hint", { shape: "react" })), 700);
    remember(); save();
  };

  /* ========== 自由おしゃべり：答える ========== */
  // 返事の設計図をつくる → { parts:[...], follow, expect }
  function intentPlan(res, raw){
    const F = fx(), idx = res.tgt.intent;
    if (idx == null) {
      const p = res.tgt.pool;
      const s = String(p.ja).replace(/[。．.!！?？]+$/, "");
      return { main: pick([["pool.ok", LN["pool.ok"], "react"]], { v: { s } }) || { id: "", ja: `「${s}」……うん、通じる。` } };
    }
    const it = CHAT_INTENTS[idx];
    const cnt = F.icount[idx] = (F.icount[idx] || 0) + 1;
    if (it.plan) {
      let pl = it.plan(res.caps, res.toks, res, raw);
      if (pl) {
        if (pl.id != null || pl.ja != null) pl = { main: pl };
        // 同じ会話で同じ文になってしまうときは「さっきも…」を前につける
        if (pl.main && !it.noAgain && F.texts.includes(pl.main.ja + "|" + pl.main.id)) { const pre = pick([["again", LN.again, "react"]]); if (pre) pl.main = join([pre, pl.main]); }
        return pl;
      }
    }
    const key = it.p[0];
    let main = null;
    if (IV[key] && !it.dyn) main = pick([["iv." + key, IV[key], "fixed"]], { avoid: lastShape() });
    if (!main) {
      let r = null;
      for (let k = 0; k < 4; k++) { r = it.r(res.caps, res.toks); if (!F.texts.includes(r.ja + "|" + r.id)) break; }
      main = { id: r.id || "", ja: r.ja || "", shape: "fixed", mood: r.mood || "" };
    }
    const pre = cnt > 1 && !it.noAgain ? pick([["again", LN.again, "react"]]) : null;
    return { main: pre ? join([pre, main]) : main };
  }
  chAnswerFree = function(raw){
    chatState();
    const F = fx(); F.turn++;
    if (F.turn % 10 === 0) F.bm.sleepy = Math.min(3, F.bm.sleepy + 1);
    if (CH.pending && chJa(raw)) { if (chLearn(raw)) { F.ctx.expect = null; joy(1); return finish(null); } }
    CH.pending = null;
    if (chJa(raw)) { F.ctx.expect = null; return chJaHelp(raw, null); }
    // 1) Bulan の質問への答え
    if (F.ctx.expect) {
      const a = answerExpect(raw);
      if (a && a.r) {
        let extra = "";
        if (a.res && a.res.fixes.length) { const soft = a.res.fixes.every(f => f.type === "casual" || f.type === "extra"); if (!soft) chWeakG(a.res); extra = chFixBox(raw, a.res, soft ? ic("check") + "通じたよ" : ic("pencil") + "通じたよ。こう言うと、もっといい"); }
        if (extra) chBulan({ id: "", ja: pick([["fix.lead", LN["fix.lead"], "react"]]).ja, mood: "happy" }, extra);
        out(a.r, "", extra ? 500 : 0);
        follow(a.r, extra ? 1100 : 700);
        return finish(a.res || { kind: "ok", fixes: [] });
      }
    }
    // 2) ふつうの判定
    // ここで足した型を先に見る。並べかえ・否定語の入れかえで合ったものは使わない（質問を答えとまちがえないため）
    let res = chJudge(raw, myTargets(), {});
    if (res && res.fixes.some(f => f.type === "order" || f.type === "neg" || f.type === "gq")) res = null;
    res = res || chJudge(raw, chIntentTargets(), { pool: true });
    if (res) {
      const soft = res.fixes.every(f => f.type === "casual" || f.type === "extra");
      const extra = res.fixes.length ? chFixBox(raw, res, soft ? ic("check") + "通じたよ" : ic("pencil") + "言いたいこと、わかったよ。こう言うと、もっといい") : "";
      if (res.kind === "fix" && !soft) chWeakG(res);
      const pl = intentPlan(res, raw);
      const aiz = res.tgt.intent != null && CHAT_INTENTS[res.tgt.intent].aiz;
      F.ctx.quiet = aiz ? F.ctx.quiet + 1 : 0;
      if (extra) chBulan({ id: "", ja: (pick([["fix.lead" + (soft ? "s" : ""), LN["fix.lead" + (soft ? "s" : "")], "react"]]) || { ja: "……おしい。" }).ja, mood: "happy" }, extra);
      const d0 = extra ? 500 : 0;
      if (pl.main) out(pl.main, "", d0);
      setAsk(pl.main);
      if (pl.expectTp) { F.ctx.topic = pl.expectTp.id; F.ctx.expect = { tp: pl.expectTp, chips: pl.expectTp.chips }; }
      follow(pl.main, d0 + 700, pl);
      return finish(res);
    }
    // 3) わからなかった
    F.ctx.expect = null;
    notUnderstood(raw);
  };
  // つなぎ: 次の話題・思い出し
  function follow(r, delay, pl){
    const F = fx();
    if (pl && pl.follow) { out(pl.follow, "", delay); return; }
    if (F.ctx.expect) { setTimeout(() => chTools(), delay); return; }
    if (F.ctx.next) { const tp = F.ctx.next; F.ctx.next = null; if (topicOk(tp)) { askTopic(tp, delay); return; } }
    const isQ = r && (r.shape === "ask" || r.shape === "topic" || /[?？]\s*$/.test(r.ja || r.id || ""));
    if (isQ) return;
    if (F.recall < 2 && F.turn >= 4 && F.turn % 5 === 0 && Math.random() < .5) { const m = recallLine(); if (m) { out(m, "", delay); setAsk(m); setTimeout(() => chTools(), delay + 30); return; } }
    const need = F.ctx.quiet >= 2 || F.ctx.n >= 3 || F.turn <= 2 && F.topics === 0 || (F.turn % 4 === 0 && Math.random() < .6);
    if (need) {
      const tp = nextTopic(F.ctx.topic && (TP.find(t => t.id === F.ctx.topic) || {}).next);
      if (tp) { F.ctx.quiet = 0; F.ctx.n = 0; const lead = F.turn > 2 ? line("bridge", { shape: "react" }) : null; askTopic(tp, delay, lead); }
    } else setTimeout(() => chTools(), delay);
  }
  function finish(res){
    const F = fx();
    CH.lines++;
    S.stats.chatLines = (S.stats.chatLines || 0) + 1;
    if (res) { recDay().q++; if (res.kind === "ok") { recDay().c++; if (F.turn % 3 === 0) joy(1); } }
    if (S.chat.day.free < CHAT_DROPS.freeMax) { S.chat.day.free += CHAT_DROPS.free; S.drops += CHAT_DROPS.free; }
    remember(); save();
    const got = checkBadges(); if (got.length) setTimeout(() => showBadges(got), 900);
  }
  function notUnderstood(raw){
    const unk = chUnknown(raw);
    const mean = chMeaningQ(raw); if (mean) return out(mean);
    const near = chGuess(raw, [...chDb().pool.values(), ...chIntentCands()], 3);
    if (unk.length) CH.pending = unk[0];
    const toks = chSpell(chCanon(chTok(raw)).toks).toks;
    const gloss = !unk.length && toks.length > 1 ? `<div class="ch-gloss">${toks.map(w => `<span><b>${esc(chDb().caseOf[w] || w)}</b>${esc(chWordJa(w) || "")}</span>`).join("")}</div>
      <div class="ch-jaonly">ぜんぶ知ってる言葉。本にある文とはちがうけど、通じるかも。似た文とくらべてみて。</div>` : "";
    const F = fx();
    if (near.length) {
      const lead = pick([[gloss ? "nu.gloss" : "nu.near", LN[gloss ? "nu.gloss" : "nu.near"], "react"]]) || { ja: "……こういう意味？" };
      chBulan({ id: "", ja: lead.ja, mood: "happy" }, `${gloss}${unk.length ? `<div class="ch-fix-w">「${unk.map(esc).join("、")}」は、まだ図書室の本にない言葉かも。</div>` : ""}${chCands(near)}<div class="ch-jaonly">タップすると入力欄に入るよ。</div>`);
    } else if (unk.length) out(pick([["gen.unk", LN["gen.unk"], "ask"]], { v: { wid: unk[0], w: unk[0] } }) || { id: "", ja: `……「${unk[0]}」って、どういう意味？日本語で教えて。` });
    else out(pick([["nu.none", LN["nu.none"], "react"]]) || { id: "", ja: "……ごめん、まだうまく答えられない。" });
    F.texts.push("nu");
  }

  /* ========== 日本語の入力・ヒントなど（言い方を毎回かえる） ========== */
  chJaHelp = function(raw, t){
    const near = chGuess(raw, [...(t ? [{ id: t.model, ja: t.mja }] : []), ...chDb().pool.values()], 3);
    if (near.length) chBulan({ id: "", ja: (line("ja.near", { shape: "react" }) || { ja: "日本語だね。インドネシア語だと、こう言うよ。" }).ja }, chCands(near) + `<div class="ch-jaonly">タップすると入力欄に入るよ。</div>`);
    else chBulan({ id: "", ja: (line("ja.none", { shape: "react" }) || { ja: "……日本語だね。インドネシア語で書いてみて。" }).ja });
  };
  chPraise = function(first){
    const r = line(first ? "praise.first" : "praise.ok", { shape: "react" });
    if (r && first) joy(.5);
    const mood = r && r.mood === "wow" && Math.random() < .6 ? "happy" : r && r.mood;
    return r ? { id: r.id, ja: r.ja, mood: mood || (first ? "happy" : "") } : { id: "Bagus!", ja: "……ばっちり。" };
  };

  /* ========== 入力ボタン：Bulan が質問しているときは答え方を先に出す ========== */
  const toolsOrig = chTools;
  chTools = function(){
    toolsOrig();
    if (!CH || CH.mode !== "free" || CH.end) return;
    const E = CH.fx && CH.fx.ctx.expect, box = document.querySelector("#c-tools .ch-chips");
    if (!box) return;
    box.querySelectorAll(".ch-ans").forEach(b => b.remove());
    const chips = E && (E.chips || (E.tp && E.tp.chips) || (E.ask ? ["Ya.", "Tidak.", "Kalau kamu?"] : null));
    if (!chips) return;
    const html = chips.slice(0, 3).map(s => `<button type="button" class="ch-chip ch-ans" data-fill="${esc(s)}">${esc(s.trim())}${/ $/.test(s) ? "…" : ""}</button>`).join("");
    box.insertAdjacentHTML("afterbegin", html);
    box.querySelectorAll(".ch-ans").forEach(b => b.addEventListener("click", () => { const i = $("#c-text"); i.value = b.dataset.fill; i.focus(); i.setSelectionRange(i.value.length, i.value.length); }));
  };

  /* ========== 話題モード：返事を毎回かえる・答えを覚える ========== */
  const SCENE_MAP = window.CHAT_SCENE_MAP || {};
  const fillOrig = chFill;
  chFill = function(r, caps){
    const key = CH && CH.sc ? CH.sc.id + "." + CH.ti : "";
    const m = SCENE_MAP[key];
    if (m) {
      const c = caps.find(x => x.k === "any") || caps.find(x => x.k !== "spell") || null;
      const val = c ? (c.k === "any" ? wordOf(c) : c.v) : null;
      if (m.fact === "name" && val) st().mem.name = chCap(c);
      else if (m.fact && val != null) setFact(m.fact, val);
      let o = null;
      if (m.num && c && c.k === "num") o = numReply(m.num, c.v, true);
      else if (m.mode && c && (c.k === "any" || c.k === "color")) o = wordReply(val, m.mode, { noTeach: true, noAsk: true });
      else if (m.say) o = pick([["sl." + key + "." + m.say, SL[key + "." + m.say], "self"]], { v: c ? (c.k === "num" ? { n: c.v } : wv(val)) : {} });
      if (o) { CH.pending = null; return { id: o.id, ja: o.ja, mood: o.mood }; }
    }
    if (SL[key] && SL[key].length) { const o = pick([["sl." + key, SL[key], "fixed"]], { v: (() => { const c = caps.find(x => x.k === "any"); return c ? wv(wordOf(c)) : {}; })() }); if (o) return { id: o.id, ja: o.ja, mood: o.mood }; }
    if (!r) return null;
    const o = fillOrig(r, caps);
    // 古い台本の「{ja1}が好きなんだ」型は使わない
    if (/\{|^(.{1,12})(が好きなんだ|、いいね|なんだね)/.test(r.ja || "")) return o && o.id ? { id: o.id, ja: "" } : null;
    return o;
  };
  // 質問の言い方を変える（答え方は同じ）。「もう一度」は出した言い方で読む
  const turnOrig = chBulanTurn;
  chBulanTurn = function(){
    const t = CH.sc.turns[CH.ti], key = CH.sc.id + "." + CH.ti;
    if (!SB[key]) { CH.curB = null; return turnOrig(); }
    const q = pick([["sb." + key, [[t.b, t.ja]].concat(SB[key]), "fixed"]], { cool: 2 * DAY });
    CH.curB = q.id;
    chBulan({ id: q.id, ja: q.ja });
    const p = $("#c-prog"); if (p) p.style.width = (CH.ti / CH.sc.turns.length * 100) + "%";
    CH.tries = 0; CH.hint = 0;
    chTools();
    const ag = $("#c-again"); if (ag) { const n = ag.cloneNode(true); ag.replaceWith(n); n.addEventListener("click", () => speak(CH.curB || t.b)); }
  };

  /* ========== 新しい型を足す（前に入れる） ========== */
  // chat-more2 の「好き・きらい・Bulan の好み・なんで・覚えてる?」は、ここの型にまとめるので外す
  const OLD = /^\(saya\) \(paling\|sangat\) suka \[nasi goreng\||^saya \(agak\) tidak suka \[nasi goreng\||^kamu suka \[nasi goreng\||^kenapa$|^saya suka apa$|^kamu ingat nama saya$/;
  for (let i = CHAT_INTENTS.length - 1; i >= 0; i--) if (CHAT_INTENTS[i].p.some(p => OLD.test(p))) CHAT_INTENTS.splice(i, 1);

  const KNOWN = [...new Set(Object.keys(WD).concat(Object.keys(WC)))].filter(w => /^[a-z][a-z \-]*$/.test(w)).sort((a, b) => b.length - a.length);
  CH_CLASS.kw = KNOWN;                                    // 知っている言葉（{kw} で取り出す）
  const VERBS = Object.keys(WD).filter(w => WD[w].cat === "act").sort((a, b) => b.length - a.length);
  CH_CLASS.kv = VERBS;                                    // すること（{kv}）
  const ALT = "{kw}", ALTV = VERBS.length ? "{kv}" : null;
  const capW = c => !c ? "" : c.k === "any" ? wordOf(c) : c.v;
  const capOf = c => c.find(x => x.k === "kw" || x.k === "kv" || x.k === "any" || x.k === "color");
  const P = (p, plan, more) => Object.assign({ p, plan, r: () => ({ id: "", ja: "" }) }, more || {});
  const likePlan = (c, t) => {
    const w = capW(capOf(c)); if (!w) return null;
    const known = facts().like && facts().like.some(x => x.v === w);
    setFact("like", w);
    let main = known ? (pick([["gen.likeAgain", LN["gen.likeAgain"], "memory"]], { v: wv(w), strict: true }) || wordReply(w, "like")) : wordReply(w, "like");
    let follow = null;
    if (!known && fx().recall < 2 && Math.random() < .35 && main && main.shape !== "ask") {
      const cat = catOf(w);
      if (cat) { follow = recallLine({ cat, skip: w }); }
    }
    return { main, follow };
  };
  const NEW = [
    // 好き（知っている言葉 → 語ごとの返事。知らない言葉 → 意味を聞く）
    P([`(saya) (paling|sangat|juga) suka ${ALT} (sekali|banget|juga)`, `${ALT} (adalah) (kesukaan|favorit) saya`, `(kesukaan|favorit) saya (adalah) ${ALT}`, `saya suka (makan|minum) ${ALT} (sekali)`], likePlan),
    P(["(saya) (paling|sangat|juga) suka * (sekali|banget)"], likePlan),
    P([`[makanan|minuman|warna|hewan|pelajaran|olahraga|lagu|buku|film|game|musim|buah] (favorit|kesukaan) saya (adalah) *`], (c, t) => {
      const w = capW(capOf(c)); const k = { makanan: "food", minuman: "drink", warna: "color", hewan: "animal", pelajaran: "subject", olahraga: "sport", musim: "season", buah: "food" }[t[0]];
      if (k) setFact(k, w); setFact("like", w); return { main: wordReply(w, "like") };
    }),
    // きらい
    P([`saya (agak|kurang|sangat) tidak suka ${ALT} (sekali)`, `saya benci ${ALT}`, `saya kurang suka ${ALT}`], (c) => { const w = capW(capOf(c)); setFact("dislike", w); return { main: wordReply(w, "dislike") }; }),
    P(["saya (agak|sangat) tidak suka *", "saya benci *", "saya kurang suka *"], (c) => { const w = capW(capOf(c)); setFact("dislike", w); return { main: wordReply(w, "dislike") }; }),
    // Bulan の好み
    P([`(apakah) kamu suka ${ALT} (tidak|juga)`, `bagaimana dengan ${ALT}`, `kalau ${ALT} bagaimana`, `kamu suka makan ${ALT}`], (c) => { const w = capW(capOf(c)); fx().ctx.expect = { w, tp: null, ask: true, chips: ["Kenapa?", "Saya juga suka.", "Saya tidak suka."] }; return { main: wordReply(w, "me") }; }),
    // なんで？（直前の話の理由）
    P(["kenapa", "mengapa", "kenapa begitu", "kenapa kamu suka", "kenapa kamu tidak suka", "kenapa kamu suka itu", "kenapa bisa", "kenapa ya"], () => {
      const E = fx().ctx; const w = E.lastW;
      const r = w ? wordReply(w, "why") : null;
      return { main: r || pick([["gen.why", LN["gen.why"], "self"]]) };
    }, { noAgain: true }),
    // 持っている
    P([`saya punya ${ALT}`, `saya punya (satu|dua|tiga|banyak) ${ALT}`], (c) => { const w = capW(capOf(c)); if (catOf(w) === "animal") setFact("pet", w); return { main: wordReply(w, "have") }; }),
    P(["saya punya *"], (c) => { const w = capW(capOf(c)); return { main: wordReply(w, "have") }; }),
    // ～したい・食べた・飲んだ
    P([`saya [mau|ingin] [makan|minum] ${ALT}`, `saya [mau|ingin] [makan|minum] *`], (c) => { const w = capW(capOf(c)); return { main: wordReply(w, "want") }; }),
    P([`(tadi) (saya) (sudah) [makan|minum] ${ALT} (tadi)`, `(tadi) (saya) (sudah) [makan|minum] * tadi`, `tadi saya [makan|minum] *`], (c) => { const w = capW(capOf(c)); return { main: wordReply(w, "eat") }; }),
    // いましていること
    ...(ALTV ? [P([`(saya) (sedang|lagi|baru) ${ALTV} (sekarang)`, `(saya) suka ${ALTV}`, `hobi saya ${ALTV}`], (c, t) => {
      const w = capW(capOf(c)); if (t.includes("hobi") || t.includes("suka")) { setFact("hobby", w); setFact("like", w); }
      return { main: wordReply(w, "do") };
    })] : []),
    P(["(saya) [sedang|lagi] *"], (c) => ({ main: wordReply(capW(capOf(c)), "do") })),
    P(["hobi saya *"], (c) => { const w = capW(capOf(c)); setFact("hobby", w); return { main: wordReply(w, "do") }; }),
    // 出身・住んでいるところ・行く場所（言い直さない）
    P(["(saya) (berasal) dari *"], (c) => { setFact("from", capW(capOf(c))); return { main: wordReply(capW(capOf(c)), "place", { sub: "from", noTeach: true }) }; }),
    P(["(saya) tinggal di *"], (c) => { setFact("live", capW(capOf(c))); return { main: wordReply(capW(capOf(c)), "place", { sub: "live", noTeach: true }) }; }),
    P(["saya [mau|ingin|akan] pergi ke *", "saya pergi ke *", "(besok) saya [mau|akan] ke *"], () => ({ main: pick([["gen.place.go", LN["gen.place.go"], "self"]], { avoid: lastShape() }) })),
    P(["(tadi) saya (sudah) pergi ke *", "kemarin saya pergi ke *", "saya baru pulang dari *"], () => ({ main: pick([["gen.place.went", LN["gen.place.went"], "ask"]], { avoid: lastShape() }) })),
    // 年れい・時刻・誕生日（数字を言い直さない）
    P(["(umur saya) # tahun", "saya # tahun", "umur saya #"], (c) => { const n = (c.find(x => x.k === "num") || {}).v; setFact("age", n); return { main: numReply("age", n) }; }),
    P(["saya bangun jam #", "biasanya saya bangun jam #"], (c) => { const n = (c.find(x => x.k === "num") || {}).v; setFact("wake", n); return { main: numReply("wake", n) }; }),
    P(["saya tidur jam #", "biasanya saya tidur jam #"], (c) => { const n = (c.find(x => x.k === "num") || {}).v; setFact("sleep", n); return { main: numReply("sleep", n) }; }),
    P(["ulang tahun saya (bulan) {month}", "saya lahir (pada) (bulan) {month}", "ulang tahun saya (pada) (tanggal) # (bulan) {month}", "saya lahir (pada) (tanggal) # (bulan) {month}"], (c) => {
      const m = (c.find(x => x.k === "month") || {}).v; setFact("bday", m);
      const mi = Object.keys(CH_MONTH).indexOf(m) + 1, now = new Date().getMonth() + 1;
      const k = mi === now ? "bday.now" : ((mi - now + 12) % 12) <= 2 ? "bday.soon" : "bday.far";
      return { main: pick([[k, LN[k], "self"]]) };
    }),
    P(["warna favorit saya {color}", "(saya) (paling) suka warna {color}"], (c) => { const v = (c.find(x => x.k === "color") || {}).v; setFact("color", v); setFact("like", v); return { main: wordReply(v, "like") }; }),
    // 名前
    P(["(halo) (kenalkan|perkenalkan) nama saya *", "(halo) [kenalkan|perkenalkan] (nama) saya *"], (c) => {
      const nm = chCap(c.find(x => x.k === "any")); const m = st().mem; const known = m.name && m.name.toLowerCase() === nm.toLowerCase(); m.name = nm;
      return { main: pick([[known ? "name.again" : "name.new", LN[known ? "name.again" : "name.new"], "self"]], { v: { name: nm } }) };
    }, { noAgain: true }),
    // 覚えていること
    P(["saya suka apa", "apa yang saya suka", "kamu ingat apa yang saya suka", "kamu ingat saya suka apa", "kamu ingat saya", "apa yang kamu ingat (tentang saya)"], () => {
      const l = (facts().like || []).slice(-4).map(x => "「" + (wordJa(x.v) || x.v) + "」");
      if (!l.length) return { main: pick([["mem.none", LN["mem.none"], "self"]]) };
      return { main: pick([["mem.likes", LN["mem.likes"], "memory"]], { v: { list: l.join("、") } }) };
    }),
    P(["kamu ingat nama saya", "siapa nama saya", "nama saya siapa"], () => {
      const n = st().mem.name; return { main: pick([[n ? "mem.name" : "mem.noname", LN[n ? "mem.name" : "mem.noname"], "memory"]], { v: { name: n } }) };
    }),
    // 調子・気分（覚えておいて、次の日に触れる）
    P(["saya (agak|sangat) [mengantuk|capek|lapar|haus|sedih|senang|bosan|marah|takut|sakit|lelah|bahagia|gembira|kesal|semangat] (sekali|banget)", "saya [mengantuk|capek|lapar|haus|sedih|senang|bosan|marah|takut|sakit|lelah|bahagia|gembira|kesal|semangat]"], (c, t) => {
      const FEEL = ["mengantuk", "capek", "lapar", "haus", "sedih", "senang", "bosan", "marah", "takut", "sakit", "lelah", "bahagia", "gembira", "kesal", "semangat"];
      const w = t.find(x => FEEL.includes(x)); setFact("mood", w);
      if (["senang", "bahagia", "gembira", "semangat"].includes(w)) joy(1);
      return { main: pick([["feel." + w, LN["feel." + w], "self"]], { avoid: lastShape() }) || pick([["feel.gen", LN["feel.gen"], "self"]]) };
    }),
    // 相づち（続いたら Bulan が話題を出す）
    P(["oh", "oh begitu", "begitu ya", "begitu", "oke", "ok", "baiklah", "ya", "iya", "hmm", "hm", "wah", "wow", "ya ya", "oh ya", "oh gitu", "sip"], () => ({ main: pick([["aiz", LN.aiz, "react"]], { avoid: lastShape() }) }), { aiz: true, noAgain: true }),
    P(["haha", "hehe", "hihi", "wkwk", "wkwkwk", "lucu", "lucu sekali"], () => ({ main: pick([["laugh", LN.laugh, "react"]]) }), { aiz: true, noAgain: true })
  ];
  // Bulan への質問（data/chat-words.js の CHAT_QINTENTS）
  const QN = QI.map(q => P(q.p, () => {
    const r = pick([["q." + q.id, q.r, q.shape || "self"]], { avoid: lastShape() });
    if (r && q.ex) r.ex = q.ex;
    if (q.w) fx().ctx.lastW = q.w;
    return { main: r };
  }, { noAgain: false }));
  CHAT_INTENTS.unshift(...NEW, ...QN);
  const MINE = NEW.length + QN.length;
  let MY_T = null;
  // ここで足した型だけ（教材の文より先に見る。「Saya tinggal di Tokyo.」を教材の文として返さないため）
  const QW = ["kamu", "apa", "siapa", "mana", "kapan", "berapa", "bagaimana", "kenapa", "mengapa", "apakah"];
  myTargets = () => MY_T || (MY_T = chIntentTargets().filter(tg => tg.intent < MINE).map(tg => { if (tg.wild && !QI.some(q => q.p.includes(tg.src))) QW.forEach(w => tg.ban.add(w)); return tg; }));

  // 名前を変えない型（数・日付など毎回ちがう答えのもの）は dyn にして、くり返し対策だけする
  CHAT_INTENTS.forEach(it => { if (!it.plan && it.p.some(p => /jam berapa|hari apa|tanggal berapa|bulan apa|tambah|kurang|kali|hari ini \(hari\)/.test(p))) it.dyn = true; });

  // 単語に触れたら「なんで？」に答えられるよう覚えておく
  const wrOrig = wordReply;
  wordReply = function(w, mode, o){ const r = wrOrig(w, mode, o); if (w) fx().ctx.lastW = w; return r; };

  // 古い返事のうち、オウム返しになっている型を差しかえる（chat.js / chat-more.js）
  const REPL = {
    "(umur saya) # tahun": "umur", "saya [bangun|tidur] jam #": "jam", "[ayah|ibu] saya *": "parent", "keluarga saya (ada) # orang": "family",
    "pelajaran favorit saya *": "subject", "saya [mau|ingin] belajar *": "study", "saya ikut klub *": "club", "makanan favorit saya *": "food", "minuman favorit saya *": "drink",
    "saya [mau|ingin] makan *": "want", "saya [mau|ingin] minum *": "want", "saya [mau|ingin] pergi ke *": "go", "(sekarang) jam #": "now"
  };
  CHAT_INTENTS.forEach(it => {
    const k = REPL[it.p[0]]; if (!k || it.plan) return;
    it.plan = (c, t) => {
      const any = c.find(x => x.k === "any"), num = c.find(x => x.k === "num"), w = any ? wordOf(any) : null;
      switch (k) {
        case "umur": setFact("age", num && num.v); return { main: numReply("age", num ? num.v : 0) };
        case "jam": setFact(t[1] === "bangun" ? "wake" : "sleep", num && num.v); return { main: numReply(t[1] === "bangun" ? "wake" : "sleep", num ? num.v : 0) };
        case "now": return { main: pick([["gen.now", LN["gen.now"], "self"]]) };
        case "family": return { main: numReply("family", num ? num.v : 0) };
        case "parent": return { main: pick([["gen.parent", LN["gen.parent"], "ask"]], { avoid: lastShape() }) };
        case "subject": setFact("subject", w); return { main: wordReply(w, "like", { noTeach: true }) || pick([["c.subject.like", (CT.subject || {}).like, "self"]]) };
        case "study": return { main: pick([["gen.study", LN["gen.study"], "self"]], { avoid: lastShape() }) };
        case "club": setFact("club", w); return { main: pick([["gen.club", LN["gen.club"], "ask"]], { avoid: lastShape() }) };
        case "food": setFact("food", w); setFact("like", w); return { main: wordReply(w, "like") };
        case "drink": setFact("drink", w); setFact("like", w); return { main: wordReply(w, "like") };
        case "want": return { main: wordReply(w, "want") };
        case "go": return { main: pick([["gen.place.go", LN["gen.place.go"], "self"]], { avoid: lastShape() }) };
      }
      return null;
    };
  });
})();

/* 月下図書室：月刊・月下図書室（1か月の記録が1冊の雑誌になる）
   - 中身は、開くたびに記録から組み立てる（雑誌そのものは保存しない）。もとの記録は S.hist・S.learned・S.gold・S.badges・S.bm・S.scores と js/maglog.js
   - 発売日はその月の最後の日。それまでは「編集中」で、表紙だけのぞける
   - 創刊から12冊で1巻。背表紙を12冊ならべると1枚の絵になる
   - お休みの月も「おやすみ号」が出るので、巻はかならずそろう。少ししかできなかった月は、数字のページをへらして読みものを出す（責めない）
   - S.magRead = { "YYYY-MM": はじめて開いた日 }
   - ほかの機能のページを足すとき: MAG_EXTRA.push(m => ({ t: 目次の題名, h: 中身のHTML }))。のせるものがない月は null を返す */
"use strict";
const MAG_EXTRA = [];
const MAG_PIC = f => f.startsWith("theme/") ? themePic("theme-" + f.slice(6)) : roomPic(f.slice(5));   // ?v= をほかの画面とそろえる（ちがうと sw.js が読み直す）
/* 月ごとの表紙: 背景・背景の位置・表紙の文字の色・中のページの差し色・形（a 横の題字／b たての題字／c 大きな月の数字） */
const MAG_COVER = [
  ["room/sky-attic-asa",   "50% 30%", "#2c2348", "#8a4a5c", "a"],
  ["room/trophy-salon",    "50% 20%", "#ffe3e6", "#9a3f58", "b"],
  ["room/sky-nook-yuu",    "50% 50%", "#ffe9d6", "#8d3f6e", "c"],
  ["theme/sakura",         "100% 0",  "#ffe6ee", "#a2486c", "a"],
  ["room/trophy-green",    "50% 10%", "#e4f3dc", "#3c6b50", "b"],
  ["theme/rain",           "0 50%",   "#dff0ee", "#2f6670", "c"],
  ["theme/stars",          "55% 50%", "#e6ecff", "#39509a", "a"],
  ["room/trophy-nusa",     "50% 10%", "#ffe6c4", "#9a4a2c", "b"],
  ["room/sky-vault-yoru",  "60% 50%", "#f4e8c4", "#5a4a8c", "c"],
  ["theme/candle",         "0 50%",   "#ffe2b4", "#90521f", "a"],
  ["room/trophy-hall",     "50% 10%", "#f2e4ff", "#6a4a8e", "b"],
  ["room/trophy-tower",    "50% 0",   "#eee6c8", "#40508c", "c"]
];
/* 創刊号だけは、図書室そのもの */
const MAG_FIRST_COVER = ["room/dress-room", "50% 40%", "#f6e6bc", "#6a4a8e", "a"];
/* 背表紙をならべた絵（巻ごと）。横:たて = 2.5:1 */
const MAG_SPINES = ["stars", "sakura", "candle", "dawn", "silver", "rain", "night"];
/* 月のコラム。行事と日付は、インドネシアの新聞・公式の案内で確かめたものだけ */
const MAG_COLUMN = [
  ["Januari", "ジャヌアリ", "雨の季節のまんなか", "1月のインドネシアは、だいたい雨の季節。musim hujan（ムシム・フジャン）という。日本は冬だけど、あっちに雪の季節はない。……窓の外、想像してみて。"],
  ["Februari", "フェブルアリ", "傘のいる国", "2月も雨の季節がつづく。hujan は「雨」。ざあっと降って、また晴れる。……雨の日の本って、どうしてあんなに進むんだろう。"],
  ["Maret", "マレッ", "季節は2つ", "インドネシアの季節は、大きく分けて2つ。雨の季節 musim hujan と、かわいた季節 musim kemarau（ムシム・クマラウ）。3月はまだ雨の季節。"],
  ["April", "アプリル", "カルティニの日", "4月21日は Hari Kartini。女の人が学ぶ道をひらいた、カルティニの日。手紙をたくさん書いた人なんだって。……ことばって、遠くまでとどく。"],
  ["Mei", "メイ", "学びの日", "5月2日は Hari Pendidikan Nasional。「国の教育の日」。……今月も本をひらいたあなたに、ぴったりの日だと思う。"],
  ["Juni", "ジュニ", "かわいた季節へ", "日本は梅雨。でもインドネシアの多くの場所は、このころ、かわいた季節 musim kemarau に入っている。同じ月でも、空がちがう。"],
  ["Juli", "ジュリ", "子どもの日", "7月23日は Hari Anak Nasional。「国の子どもの日」。anak は「子ども」。日本の5月5日と、日にちがちがうの、おもしろいよね。"],
  ["Agustus", "アグストゥス", "赤と白の月", "8月17日は独立記念日。1945年のこと。旗は merah（赤）と putih（白）。町じゅうが、この2色になるんだって。"],
  ["September", "セプテンブル", "ひとつちがい", "September は、つづりが英語とまったく同じ。読み方は、ローマ字みたいに「セプテンブル」。……月の名前、もうほとんど読めるでしょ。"],
  ["Oktober", "オクトブル", "布とことばの月", "10月2日はバティックの日。28日は Hari Sumpah Pemuda、「青年の誓いの日」。1928年に若い人たちが集まって、インドネシア語をみんなのことばにしようと誓った日。"],
  ["November", "ノフェンブル", "先生ありがとうの日", "11月25日は Hari Guru。先生の日。guru は「先生」。……わたしにも、ちょっとだけ言ってくれていいよ。Terima kasih って。"],
  ["Desember", "デセンブル", "12月の、お母さんの日", "インドネシアの「母の日」は12月22日。Hari Ibu という。ibu は「お母さん」。1928年に、女の人たちの大きな会議がひらかれたのが、この日だったんだって。"]
];

/* ---------- 号の計算 ---------- */
const magYm = n => { const [y, m] = magFirst().split("-").map(Number); return ymd(new Date(y, m - 1 + n, 1)).slice(0, 7); };
const magIdx = ym => { const [a, b] = magFirst().split("-").map(Number), [y, m] = ym.split("-").map(Number); return (y - a) * 12 + m - b; };
const magLast = ym => { const [y, m] = ym.split("-").map(Number); return ymd(new Date(y, m, 0)); };   // その月の最後の日＝発売日
const magOut = ym => today() >= magLast(ym);
/* 創刊の月: いちばん古い記録の月 */
function magFirst(){
  let d = today();
  for (const o of [S.visits, S.hist]) for (const k in o || {}) if (k < d) d = k;
  for (const k in S.learned) if (typeof S.learned[k] === "string" && S.learned[k] < d) d = S.learned[k];
  return d.slice(0, 7);
}
const magCoord = id => ITEMS.find(i => i.id === id) || (typeof campOutfit === "function" && campOutfit(id)) || ITEMS[0];
/* 端末ごとの記録を合わせる（点は足す・合計は大きい方） */
function magSum(ym){
  const out = { wear: {}, pet: {}, w: {}, up: {}, ls: {}, ts: {}, tot: {} };
  for (const g of Object.values((S.mlog || {})[ym] || {})) for (const k in out) for (const [id, v] of Object.entries(g[k] || {}))
    out[k][id] = k === "ls" || k === "ts" || k === "tot" ? Math.max(out[k][id] || 0, v) : (out[k][id] || 0) + v;
  return out;
}
const magTop = o => Object.entries(o).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
function magIssue(ym){
  recState(); ensureCollect();
  const [y, mo] = ym.split("-").map(Number), idx = magIdx(ym), log = magSum(ym), inM = d => typeof d === "string" && d.slice(0, 7) === ym;
  const m = { ym, y, mo, idx, first: idx === 0, vol: Math.floor(idx / 12) + 1, no: idx + 1, log };
  /* 日ごと */
  const n = new Date(y, mo, 0).getDate();
  m.days = [...Array(n)].map((_, i) => { const k = `${ym}-${String(i + 1).padStart(2, "0")}`, h = S.hist[k]; return { k, d: i + 1, ph: phaseOf(h), min: Math.round((h ? h.t || 0 : 0) / 60), q: h ? h.q || 0 : 0, c: h ? h.c || 0 : 0 }; });
  m.on = m.days.filter(d => d.ph); m.full = m.on.filter(d => d.ph === 4).length;
  const sum = k => m.days.reduce((a, d) => a + d[k], 0);
  m.min = sum("min"); m.q = sum("q"); m.c = sum("c");
  m.best = m.on.slice().sort((a, b) => b.min - a.min || b.q - a.q)[0];
  let run = 0; m.run = 0; for (const d of m.days) { run = d.ph ? run + 1 : 0; m.run = Math.max(m.run, run); }
  /* 単語 */
  const all = ALL_WORDS(), seen = new Set(), uniq = all.filter(w => !seen.has(w.w) && seen.add(w.w));
  m.words = uniq.filter(w => inM(S.learned[w.w]));
  m.gold = uniq.filter(w => inM(S.gold[w.w]));
  m.total = Object.values(S.learned).filter(d => typeof d !== "string" || d.slice(0, 7) <= ym).length;
  if (m.first) {   // 記録を始める前（創刊の月のはじめ）の正解も数える: 全部の数から、あとの月の分をひく
    const later = {}; for (const k in S.mlog || {}) if (k > ym) for (const [w, v] of Object.entries(magSum(k).w)) later[w] = (later[w] || 0) + v;
    for (const w in S.wc) log.w[w] = Math.max(log.w[w] || 0, S.wc[w] - (later[w] || 0));
  }
  const top = magTop(log.w).filter(([, v]) => v >= 2)[0];
  m.top = top && uniq.find(w => w.w === top[0]); m.topN = top ? top[1] : 0;
  /* 本とテスト */
  const ids = new Set(Object.entries(log.ls).filter(([, p]) => p >= PASS_RATE * 100).map(([id]) => id));
  for (const [id, d] of Object.entries(S.done)) if (d.pass !== false && inM(d.at)) ids.add(id);
  for (const s of S.scores) if (s.k === "lesson" && inM(s.d) && s.p >= PASS_RATE * 100) { const l = DATA.lessons.find(l => l.title === s.n); if (l) ids.add(l.id); }
  m.lessons = DATA.lessons.filter(l => ids.has(l.id));
  const ts = new Set(Object.entries(log.ts).filter(([, p]) => p >= PASS_RATE * 100).map(([id]) => id));
  for (const [id, t] of Object.entries(S.tests || {})) if (t.passed && inM(t.at)) ts.add(id);
  m.tests = DATA.chapters.filter(c => ts.has(String(c.id)));
  /* 苦手をへらした */
  m.up = magTop(log.up).map(([k, v]) => ({ k, v, w: uniq.find(w => w.w === k), g: k.slice(0, 2) === "g:" && GRAMMAR(k.slice(2)) })).filter(x => x.w || x.g);
  /* 合計ののび（前の月の終わりとくらべる） */
  const prev = {}; for (const k in S.mlog || {}) if (k < ym) for (const [id, v] of Object.entries(magSum(k).tot)) prev[id] = Math.max(prev[id] || 0, v);
  const grow = id => Math.max(0, (log.tot[id] || 0) - (prev[id] || 0));
  m.lines = grow("lines"); m.conquer = Math.max(grow("conquer"), m.up.reduce((a, x) => a + x.v, 0));
  m.lv1 = levelOf(Math.max(log.tot.exp || 0, prev.exp || 0)); m.lv0 = levelOf(prev.exp || 0);
  /* なかま（ジャンル）ごと */
  const gen = {}; for (const w of m.words) gen[w.gen] = (gen[w.gen] || 0) + 1;
  m.gen = magTop(gen).map(([id, v]) => ({ g: genreOf(id), v }));
  /* 集めたもの */
  m.bms = BOOKMARKS.filter(b => inM(S.bm[b.id])); m.badges = BADGES.filter(b => inM(S.badges[b.id]));
  /* 服とペット */
  m.wear = magTop(log.wear).filter(([id]) => ITEMS.some(i => i.id === id) || (typeof campOutfit === "function" && campOutfit(id)));
  m.coord = m.wear.length ? m.wear[0][0] : m.on.length ? S.outfit.coord : "coord-pajama";
  const bond = {}; for (const [id, ds] of Object.entries(S.bond || {})) { const c = Object.keys(ds).filter(inM).length; if (c) bond[id] = c; }   // いっしょに勉強した日（js/bond.js）
  m.pet = (magTop(bond)[0] || magTop(log.pet)[0] || [])[0]; if (m.pet && !petOf(m.pet)) m.pet = null;
  m.petN = bond[m.pet] || 0;
  m.rest = !m.on.length && !m.words.length;
  m.art = m.first ? MAG_FIRST_COVER : MAG_COVER[mo - 1];
  m.pick = (arr, salt) => arr[hashStr(ym + salt) % arr.length];
  m.day = s => { const d = dOf(s); return `${d.getMonth() + 1}月${d.getDate()}日`; };
  return m;
}

/* ---------- 表紙 ---------- */
/* 見出しの | は、折りかえしてよい場所 */
/* バーコードは、その月の日の数だけ線がある。勉強した日は太い線 */
const magBar = m => `<span class="mg-bar" aria-hidden="true">${m.days.map(d => `<i class="p${d.ph}"></i>`).join("")}</span>`;
function magHead(m){
  if (m.rest) return "おやすみ号";
  if (m.first) return "ようこそ、|月下図書室へ";
  if (m.tests.length) return `第${m.tests[m.tests.length - 1].id}章、|合格のよる`;
  if (m.words.length >= 5 && m.gen.length) return `「${m.gen[0].g.name.split("・")[0]}」の|ことば`;
  if (m.full >= 3) return "満月のよる、|つづく";
  if (m.up.length >= 3) return "にがてが、|とくいになる";
  return m.pick(["しずかな夜の|読書", "ページを|めくる音", "月あかりの|ノート"], "head");
}
function magCover(m, soon){
  const [pic, pos, col, , form] = m.art, lines = [];
  if (m.words.length) lines.push(`<b>${m.words.length}</b>語のことばが本棚に`);
  if (m.lessons.length) lines.push(`読みおえた本 <b>${m.lessons.length}</b>冊`);
  if (m.full) lines.push(`満月の夜が <b>${m.full}</b>回`);
  else if (m.on.length) lines.push(`月がのぼった夜 <b>${m.on.length}</b>回`);
  if (!lines.length) lines.push("Bulan のひとりごと", `${MAG_COLUMN[m.mo - 1][0]} のコラム`);
  const id = m.coord, dir = typeof IMG_DIR !== "undefined" ? IMG_DIR : "img/bulan/";
  return `<div class="mg-cover f-${form} m${m.mo} ${m.first ? "first" : ""}" style="--ink:${col};background-image:url(${MAG_PIC(pic)});background-position:${pos}">
    <div class="mg-name"><small>月刊</small><b>月下図書室</b></div>
    <img class="mg-girl" src="${dir}${id}_happy.webp?v=${IMG_VER}" onerror="this.onerror=null;this.src='${dir}${id}.webp?v=${IMG_VER}'" alt="" decoding="async" loading="lazy">
    <div class="mg-shade"></div>
    <div class="mg-mon"><b>${m.mo}</b><span>月号<small>${m.y}</small></span></div>
    ${m.first ? `<div class="mg-seal"><span>創刊号</span></div>` : ""}
    <div class="mg-copy"><strong>${esc(magHead(m)).replace(/\|/g, "<wbr>")}</strong>${soon ? `<span>編集中</span>` : lines.slice(0, 3).map(l => `<span>${l}</span>`).join("")}</div>
    ${magBar(m)}</div>`;
}

/* ---------- 中のページ ---------- */
const magSay = (w, cls) => `<button class="mg-say ${cls || ""}" data-say="${esc(w)}" aria-label="${esc(w)} を聞く">${ic("speaker")}</button>`;
function magPages(m){
  const P = [], p = m.pick, add = (t, h, cls) => P.push({ t, h, cls: cls || "" });
  const head = (t, lead) => `<h3>${t}</h3>${lead ? `<p class="mg-lead">${lead}</p>` : ""}`;
  /* 創刊特集 */
  if (m.first && !m.rest) {
    const d0 = Object.keys(S.visits || {}).concat(m.on.map(d => d.k)).sort()[0], fd = m.words.map(w => S.learned[w.w]).sort()[0];
    const fw = m.words.filter(w => S.learned[w.w] === fd), fb = m.badges.slice().sort((a, b) => S.badges[a.id] < S.badges[b.id] ? -1 : 1)[0], fl = m.lessons[0];
    add("はじまりの夜", head("はじまりの夜", "この図書室に、あなたが来た日のこと。") + `<ol class="mg-first">
      ${d0 ? `<li><small>とびらが開いた日</small><b>${m.day(d0)}</b><span>${p(["ノックの音が聞こえた。めずらしいなって思った。", "ランタンをひとつ、多めにつけておいた夜。"], "f1")}</span></li>` : ""}
      ${fl ? `<li><small>さいしょに読んだ本</small><b>${esc(fl.title)}</b><span>まっしろな本棚に、1冊目。</span></li>` : ""}
      ${fw.length ? `<li><small>さいしょに覚えたことば</small><b>${esc(fw[0].w)}${magSay(fw[0].w)}</b><span>「${esc(fw[0].ja)}」。${fw.length > 1 ? `この日だけで${fw.length}語。` : ""}ここから全部はじまった。</span></li>` : ""}
      ${fb ? `<li><small>さいしょの実績</small><b>${esc(fb.n)}</b><span>${esc(fb.d)}</span></li>` : ""}</ol>`, "dark");
  }
  /* 数字 */
  if (!m.rest) {
    const cells = [];
    if (m.words.length) cells.push([m.words.length, "語", "覚えたことば", `これまでに覚えたことばは、ぜんぶで${m.total}語`]);
    if (m.q) cells.push([m.q, "問", "といた問題", m.c ? `正解は${m.c}問。ひとつずつ、自分でえらんだ答え` : "ひとつずつ、自分でえらんだ答え"]);
    if (m.min) cells.push([m.min, "分", "本をひらいた時間", m.min >= 240 ? `映画なら、だいたい${Math.floor(m.min / 120)}本ぶん` : m.min >= 12 ? `紅茶をいれるのを待つ3分が、${Math.floor(m.min / 3)}回ぶん` : "みじかい夜も、ちゃんと1ページ"]);
    if (m.lessons.length) cells.push([m.lessons.length, "冊", "読みおえた本", esc(m.lessons.slice(-2).map(l => `「${l.title}」`).join("")) + (m.lessons.length > 2 ? "など" : "")]);
    if (m.lines) cells.push([m.lines, "回", "Bulan に話しかけた数", "ぜんぶ、インドネシア語で。……うれしかった"]);
    if (m.lv1 > m.lv0) cells.push([m.lv1, "", "Bulan のレベル", m.first ? "ふたりで、ここまで来た" : `先月は${m.lv0}。あなたのおかげで育った`]);
    if (cells.length) add("数字で見る" + m.mo + "月", head(`数字で見る${m.mo}月`) + `<div class="mg-nums">${cells.slice(0, 5).map(([n, u, t, s], i) => `<div class="${i ? "" : "lead"}"><small>${t}</small><b>${n}<i>${u}</i></b><span>${s}</span></div>`).join("")}</div>`);
  }
  /* ことば */
  if (m.words.length) {
    const g = m.gen[0], star = m.top || m.words[hashStr(m.ym) % m.words.length];
    add("今月のことば", head("今月のことば", g && g.v >= 3 ? `いちばんふえたのは「${esc(g.g.name)}」。${g.v}語、仲間になった。` : `${m.words.length}語、本棚にしまった。`)
      + `<div class="mg-star"><small>${m.top ? `いちばん正解したことば・${m.topN}回` : "Bulan のお気に入り"}</small><b>${esc(star.w)}${magSay(star.w)}</b><span>${esc(star.ja)}</span>${ZK_PIC[star.w] ? `<div class="mg-art">${zkArt(star, "", false)}</div>` : ""}</div>
      <ul class="mg-words">${m.words.map(w => `<li><button data-say="${esc(w.w)}"><b>${esc(w.w)}</b><span>${esc(w.ja)}</span></button></li>`).join("")}</ul><p class="mg-cap">ことばをタップすると、声が聞けるよ。</p>`);
  } else if (Object.keys(S.learned).length) {
    const old = ALL_WORDS().filter(w => S.learned[w.w]), o = shufflePick(old, m.ym, 4);
    add("ひさしぶりのことば", head("ひさしぶりのことば", "本棚から、前に覚えたことばを出してみた。……まだ、ちゃんといるよ。")
      + `<div class="mg-old">${o.map(w => `<div><b>${esc(w.w)}${magSay(w.w)}</b><span>${esc(w.ja)}</span></div>`).join("")}</div>`);
  }
  /* 言えるようになった文 */
  const sent = []; for (const l of m.lessons) for (const s of l.sentences || []) sent.push(Object.assign({ l }, s));
  if (sent.length) {
    const pick = shufflePick(sent, m.ym, 5);
    add("もう、言える", head("もう、言える", (m.first ? "ここに来る前" : "先月まで") + "は、まだ知らなかった文。……声に出してみて。") + `<div class="mg-sent">${pick.map((s, i) => { const t = s.tokens.join(" "); return `<div class="${i % 2 ? "r" : ""}"><p><b>${esc(t)}</b>${magSay(t)}</p><span>${esc(s.ja)}</span></div>`; }).join("")}</div>`);
  }
  /* 得意になったこと */
  const aw = [];
  for (const c of m.tests) aw.push(["第" + c.id + "章 合格", `「${esc(c.title)}」の章末テストに合格。章ひとつぶん、まるごと身についた`]);
  if (m.up.length) { const u = m.up[0]; aw.push(["にがて克服", `${u.w ? `「${esc(u.w.w)}」（${esc(u.w.ja)}）` : `文法「${esc(u.g.title)}」`}。前にまちがえたところを、正解でとりもどした${m.up.length > 1 ? `。ほかにも${m.up.length - 1}こ` : ""}`]); }
  else if (m.conquer) aw.push(["にがて克服", `前にまちがえた問題を、${m.conquer}回、正解でとりもどした`]);
  if (m.gold.length) aw.push(["月光カード", `${m.gold.slice(0, 3).map(w => `「${esc(w.w)}」`).join("")}${m.gold.length > 3 ? `など${m.gold.length}枚` : ""}。5回も正解したことば。もう、忘れない`]);
  if (m.gen[0] && m.gen[0].v >= 5) aw.push([esc(m.gen[0].g.name), `このなかまのことばを、いちばんたくさん覚えた`]);
  const pf = S.scores.filter(s => s.d.slice(0, 7) === m.ym && s.p === 100).length;
  if (pf) aw.push(["ぜんぶ正解", `100点が${pf}回。……見まちがいかと思って、2回たしかめた`]);
  if (m.q >= 20 && m.c / m.q >= .8) aw.push(["正確なペン", `正解率${Math.round(m.c / m.q * 100)}%。落ちついて読めている`]);
  if (m.run >= 3) aw.push(["つづける力", `${m.run}日つづけて、本をひらいた`]);
  if (aw.length) add("得意になったこと", head("得意になったこと", "編集部（わたしひとり）が選んだ、今月の賞。") + `<div class="mg-aw">${aw.slice(0, 5).map(([t, d]) => `<div>${ic("star")}<b>${t}</b><p>${d}。</p></div>`).join("")}</div>`);
  /* がんばった日 */
  if (m.on.length) {
    const b = m.best;
    add("月がのぼった夜", head("月がのぼった夜", m.on.length >= 20 ? `${m.on.length}日。ほとんど毎晩、あかりがついていた。` : m.on.length >= 8 ? `${m.on.length}日、来て勉強してくれた。` : `${m.on.length}日。その夜のことは、ちゃんと覚えてる。`)
      + `<div class="mg-moons">${m.on.map((d, i) => `<span>${moonSvg(d.ph, 36, "mg" + d.k)}<small>${d.d}</small></span>`).join("")}</div>
      <div class="mg-best"><small>いちばん長くいた夜</small><b>${m.day(b.k)}<i>${WD[dOf(b.k).getDay()]}曜日</i></b><p>${b.min ? `${b.min}分${b.q ? `、${b.q}問` : ""}。` : b.q ? `${b.q}問。` : ""}${p(["ろうそくが、いつもより短くなってた。", "ページをめくる音、ずっと聞いてた。", "気がついたら、月がずいぶん動いてた。"], "best")}</p></div><div class="mg-photo" style="background-image:url(${MAG_PIC("room/sky-attic-yoru")})"></div>`, "dark");
  }
  /* 着こなしと集めたもの */
  if (!m.rest) {
    const ws = (m.wear.length ? m.wear : [[m.coord, 1]]).slice(0, 4);
    const got = m.bms.length || m.badges.length;
    add("今月の着こなし", head("今月の着こなし", ws.length > 1 ? "いちばんよく着た服が、今月の表紙。" : "今月は、ずっとこれ。……気に入ってる。") + `<div class="mg-snap n${ws.length}">${ws.map(([id], i) => `<figure><img src="${i ? "img/bulan/t/" : IMG_DIR}${id}.webp?v=${IMG_VER}" alt="" decoding="async"><figcaption>${esc(magCoord(id).name)}</figcaption></figure>`).join("")}</div>
      ${m.pet ? `<div class="mg-pet"><img src="${petThumb(m.pet)}" alt=""><p>となりには<b>${esc(petOf(m.pet).name)}</b>。${m.petN > 1 ? `いっしょに勉強した日が、${m.petN}日。` : ""}原稿を書いてる間、ずっと足もとにいた。</p></div>` : ""}`);
    if (got) add("集めたもの", head("集めたもの") + `${m.bms.length ? `<h4>しおり ${m.bms.length}枚</h4><div class="mg-bms">${m.bms.slice(0, 8).map(b => `<span>${bmPic(b)}<small>${esc(b.name)}</small></span>`).join("")}</div>` : ""}
      ${m.badges.length ? `<h4>実績 ${m.badges.length}こ</h4><ul class="mg-bd">${m.badges.slice(0, 12).map(b => `<li>${icOf(b.ic)}<span>${esc(b.n)}</span></li>`).join("")}</ul>${m.badges.length > 12 ? `<p class="mg-cap">ほか ${m.badges.length - 12}こ</p>` : ""}` : ""}`);
  }
  for (const f of MAG_EXTRA) { try { const x = f(m); if (x) add(x.t, head(x.t) + x.h); } catch (e) { console.warn(e); } }
  /* コラム */
  const [w, yo, t, tx] = MAG_COLUMN[m.mo - 1];
  add(t, `<div class="mg-col"><p class="mg-mw"><b>${w}</b>${magSay(w)}<span>${yo}・${m.mo}月</span></p><h3>${t}</h3><p>${tx}</p></div><div class="mg-photo" style="background-image:url(${MAG_PIC(m.art[0])});background-position:${m.art[1]}"></div>`);
  return P;
}
/* 月ごとに決まった選び方（開くたびに変わらない） */
function shufflePick(arr, seed, n){ return arr.map((x, i) => [hashStr(seed + i + (x.w || x.ja)), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]); }
function magLetter(m){
  const p = m.pick;
  if (m.rest) return ["この月は、図書室もおやすみ。", "ページは少ないけど、ちゃんと1冊つくっておいた。本って、読まない日も本棚にいるものだから。", "またここで会えたら、それがいちばんうれしい。"];
  const a = m.first ? "はじめての号。……雑誌をつくるなんて、思ってなかった。でも、あなたの来た夜を数えていたら、書きたくなった。"
    : p(["今月も、1冊にまとまった。原稿を書くの、じつはけっこう楽しみにしてる。", "月末は、いつもよりインクがへる。書くことがあるって、いいことだね。", "窓の外を見て、月を数えて、それからこれを書いてる。"], "l1");
  const b = m.on.length >= 15 ? "うしろのページまで、あなたの来た夜でいっぱい。ゆっくりめくって。" : m.words.length >= 20 ? `${m.words.length}語って、書きうつすと、ほんとうに長い。……手がつかれた。いい意味で。`
    : m.on.length >= 4 ? "少しずつでも、ならべてみると、ちゃんと道になってる。" : "ページの数は少なめ。でも、どのページもほんとうにあったこと。わたしは、こういう薄い本も好き。";
  return [a, b, p(["紅茶でも飲みながら、どうぞ。", "読みおわったら、本棚にしまっておいて。", "……照れるから、わたしの前では読まないで。"], "l3")];
}

/* ---------- 読む画面 ---------- */
let MAG_OPEN = null;
function magOpen(ym){
  const m = magIssue(ym), pages = magPages(m), n = pages.length, next = magYm(m.idx + 1), nd = dOf(magLast(next));
  const toc = `<h3>もくじ</h3><ol class="mg-toc">${pages.map((p, i) => `<li><button data-to="${i + 2}"><span>${p.t}</span><i>${i + 3}</i></button></li>`).join("")}</ol>
    <div class="mg-let"><h4>編集長より</h4>${magLetter(m).map(t => `<p>${t}</p>`).join("")}<em>Bulan</em></div>`;
  const back = `<div class="mg-back"><p>${m.rest ? "おやすみなさい。<br>いい夢を。" : m.pick(["読んでくれて、ありがとう。", "この1冊は、あなたがつくった本。"], "bk")}</p>
    <div class="mg-next"><small>つぎの号</small><b>${+next.slice(5)}月号</b><span>${nd.getMonth() + 1}月${nd.getDate()}日 発売</span></div>
    ${magBar(m)}<small class="mg-colo">月刊・月下図書室 第${m.vol}巻 第${m.idx % 12 + 1}号<br>${m.y}年${m.mo}月号　編集・発行 Bulan</small></div>`;
  const el = document.createElement("div");
  el.className = "mg-read"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", `${m.y}年${m.mo}月号`);
  const pg = (h, cls, i) => `<section class="mg-page ${cls}"><div class="mg-in">${h}</div>${i ? `<footer><span>${m.y}年${m.mo}月号</span><b>${i}</b></footer>` : ""}</section>`;
  el.innerHTML = `<div class="mg-bar1"><button class="mg-x">とじる</button><span id="mg-no"></span></div>
    <div class="mg-flow" tabindex="0" style="--ac:${m.art[3]}"><section class="mg-page cover">${magCover(m)}</section>${pg(toc, "", 2)}${pages.map((p, i) => pg(p.h, p.cls, i + 3)).join("")}${pg(back, "dark back", 0)}</div>
    <div class="mg-bar2"><button class="mg-pv" aria-label="前のページ">‹</button><i><b></b></i><button class="mg-nx" aria-label="次のページ">›</button></div>`;
  document.body.append(el); document.body.classList.add("mg-on");
  const flow = el.querySelector(".mg-flow"), secs = [...flow.children], last = secs.length - 1;
  let cur = 0;
  const paint = () => { el.querySelector("#mg-no").textContent = cur === 0 ? "表紙" : cur === last ? "裏表紙" : `${cur + 1} / ${last + 1}`; el.querySelector(".mg-bar2 b").style.width = `${cur / last * 100}%`; el.querySelector(".mg-pv").disabled = cur === 0; el.querySelector(".mg-nx").disabled = cur === last; };
  const to = i => flow.scrollTo({ left: secs[Math.max(0, Math.min(last, i))].offsetLeft - secs[0].offsetLeft, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  let tick = 0;
  flow.addEventListener("scroll", () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; const c = Math.round(flow.scrollLeft / (secs[1].offsetLeft - secs[0].offsetLeft)); if (c !== cur) { cur = c; paint(); } }); }, { passive: true });
  el.querySelector(".mg-pv").addEventListener("click", () => to(cur - 1));
  el.querySelector(".mg-nx").addEventListener("click", () => to(cur + 1));
  el.querySelectorAll("[data-to]").forEach(b => b.addEventListener("click", () => to(+b.dataset.to)));
  el.querySelectorAll("[data-say]").forEach(b => b.addEventListener("click", () => speak(b.dataset.say)));
  el.querySelector(".mg-x").addEventListener("click", () => history.back());
  const key = e => { if (e.key === "Escape") history.back(); if (e.key === "ArrowRight") to(cur + 1); if (e.key === "ArrowLeft") to(cur - 1); };
  addEventListener("keydown", key);
  const from = document.activeElement;
  MAG_OPEN = () => { MAG_OPEN = null; removeEventListener("keydown", key); el.remove(); document.body.classList.remove("mg-on"); if (hasTTS) speechSynthesis.cancel(); magRead(ym, from); };
  history.pushState({ mag: 1 }, "");   // スマホの「もどる」で雑誌がとじるように
  paint(); flow.focus({ preventScroll: true });
}
addEventListener("popstate", () => { if (MAG_OPEN) MAG_OPEN(); });
/* 読みおえたとき。はじめての号なら、実績もたしかめる */
function magRead(ym){
  S.magRead = S.magRead || {};
  if (S.magRead[ym]) return;
  S.magRead[ym] = today(); save();
  const y = scrollY; VIEWS[CUR_VIEW](); scrollTo(0, y);
  showBadges(checkBadges());
}

/* ---------- 棚（12冊の背表紙で1枚の絵になる） ---------- */
let MAG_VOL = null;
function magShelf(big){
  const cur = magIdx(today().slice(0, 7)), vols = Math.floor(cur / 12) + 1, v = Math.min(MAG_VOL == null ? vols - 1 : MAG_VOL, vols - 1);
  const pic = MAG_SPINES[v % MAG_SPINES.length], read = S.magRead || {};
  let have = 0, latest = null;
  const sp = [...Array(12)].map((_, i) => {
    const k = v * 12 + i, ym = magYm(k), mo = +ym.slice(5), out = k <= cur && magOut(ym);
    if (out) { have++; latest = ym; }
    return out ? `<button class="mg-sp ${read[ym] ? "" : "new"}" data-mag="${ym}" aria-label="${ym.slice(0, 4)}年${mo}月号を読む" style="background-image:url(${MAG_PIC("theme/" + pic)});background-position:${i / 11 * 100}% 0"><b>${mo}<small>月号</small></b><i>${k + 1}</i></button>`
      : k === cur ? `<button class="mg-sp now" data-magnow="${ym}" aria-label="${mo}月号は編集中"><b>${mo}<small>月号</small></b><i>編集中</i></button>`
      : `<span class="mg-sp none"><b>${mo}</b></span>`;
  }).join("");
  const y0 = magYm(v * 12).slice(0, 4), left = 12 - have, ymNow = today().slice(0, 7), now = !magOut(ymNow);
  return `<div class="card mg-shelf"><div class="h2">月刊・月下図書室<small>Majalah Bulanan</small></div>
    ${vols > 1 ? `<div class="mg-vols"><button data-mvol="${v - 1}" ${v ? "" : "disabled"} aria-label="前の巻">‹</button><span>第${v + 1}巻（${y0}年〜）</span><button data-mvol="${v + 1}" ${v < vols - 1 ? "" : "disabled"} aria-label="次の巻">›</button></div>` : ""}
    <div class="mg-rack">${sp}</div>
    <p class="sub mg-note">${left ? `12冊そろうと、背表紙が1枚の絵になるよ（いま ${have} 冊）` : "12冊、ぜんぶそろった。……きれいでしょ。"}</p>
    ${big ? `<div class="mg-big">${latest ? magTile(magYm(v * 12 + have - 1)) : ""}${now && v === vols - 1 ? magSoon(ymNow) : ""}</div>
      ${have > 1 ? `<div class="mg-covers">${[...Array(have - 1)].map((_, i) => magTile(magYm(v * 12 + have - 2 - i), true)).join("")}</div>` : ""}` : ""}</div>`;
}
const magTile = (ym, small) => { const m = magIssue(ym); return `<button class="mg-tile" data-mag="${ym}">${magCover(m)}<span><b>${m.y}年${m.mo}月号</b>${small ? "" : `<small>${(S.magRead || {})[ym] ? "もう一度読む" : "読む"}</small>`}</span></button>`; };
const magSoon = ym => { const m = magIssue(ym), n = dayDiff(today(), magLast(ym)); return `<div class="mg-tile soon">${magCover(m, true)}<span><b>${m.mo}月号は編集中</b><small>${m.day(magLast(ym))}に発売（あと${n}日）</small></span></div>`; };
function magBind(root){
  root.querySelectorAll("[data-mag]").forEach(b => b.addEventListener("click", () => magOpen(b.dataset.mag)));
  root.querySelectorAll("[data-magnow]").forEach(b => b.addEventListener("click", () => magPeek(b.dataset.magnow)));
  root.querySelectorAll("[data-mvol]").forEach(b => b.addEventListener("click", () => { MAG_VOL = +b.dataset.mvol; const y = scrollY; VIEWS[CUR_VIEW](); scrollTo(0, y); }));
}
function magPeek(ym){
  const m = magIssue(ym);
  openModal(`<div class="mg-peek">${magCover(m, true)}</div><div class="h2" style="margin:12px 0 4px">${m.mo}月号は編集中</div>
    <div class="sub">${m.day(magLast(ym))}に発売。表紙は、今月いちばんよく着た服になるよ。<br>いまのところ「${esc(magCoord(m.coord).name)}」</div>
    <button class="btn" style="margin-top:14px" data-close>とじる</button>`);
}
/* きろくのタブ（js/record.js から） */
const magTabHtml = () => magShelf(true);
/* 本棚の画面: 章の棚の下に、雑誌の棚 */
{
  const _r = renderLessons;
  renderLessons = function(){
    _r.apply(this, arguments);
    const sh = app.querySelector(".shelf"), card = sh && sh.closest(".card"); if (!card) return;
    card.insertAdjacentHTML("afterend", magShelf()); magBind(card.nextElementSibling);
  };
}
/* ホーム: まだ読んでいない号があるときだけ、お知らせを1つ */
{
  const _h = renderHome;
  renderHome = function(){
    _h.apply(this, arguments);
    const cur = today().slice(0, 7), ym = magOut(cur) ? cur : magIdx(cur) > 0 ? magYm(magIdx(cur) - 1) : null, say = app.querySelector(".logo");
    if (!ym || !say || (S.magRead || {})[ym]) return;
    const m = magIssue(ym);
    say.insertAdjacentHTML("afterend", `<button class="mg-news" data-mag="${ym}">${magCover(m)}<span><b>${m.first ? "創刊号" : `${m.mo}月号`}がとどいたよ</b><small>月刊・月下図書室。${m.mo}月のあなたの記録が、1冊の本になった</small></span></button>`);
    magBind(say.parentNode);
  };
}
/* 実績 */
function magBadges(){
  const n = s => Object.keys(s.magRead || {}).length;
  return [["mag1", "📖", "創刊号の読者", "月刊・月下図書室を1冊読む", "bronze", 1], ["mag3", "📚", "定期購読", "月刊・月下図書室を3冊読む", "bronze", 3],
    ["mag6", "📚", "半年ぶんの月", "月刊・月下図書室を6冊読む", "silver", 6], ["mag12", "🌌", "12冊でひとつの絵", "月刊・月下図書室を12冊読む", "gold", 12]]
    .map(([id, ic, nm, d, t, k]) => ({ id, ic, n: nm, d, t, cat: "collect", p: s => [n(s), k], ok: s => n(s) >= k }));
}

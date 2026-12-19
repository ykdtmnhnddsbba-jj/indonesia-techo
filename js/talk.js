/* =========================================================
   Bulan の台詞えらび
   台詞は data/bulan-lines.js（window.BULAN_LINES）。
   - 一度出た台詞は 30 日たつまで出さない（S.talk.seen に「いつ出したか」を秒で保存）
   - 全部出しきったカテゴリは、いちばん前に出したものから出す
   - ホームは「日常・時間帯・曜日・月・行事・月の満ち欠け・連続日数・進み具合」から重みつきでえらぶ
   - 行事の日（1日だけのもの）／久しぶりに来た日／連続日数の記念日は、その日の最初のホームで必ず出す
   使い方: Talk.say("correct") / Talk.home() / Talk.tap() / Talk.login(bonus)
   ========================================================= */
(function () {
  "use strict";
  const MIN = 60000, KEEP = 30 * 86400, DROP = 60 * 86400;

  // { "time.night": [...], "events.12-25": [...], ... } に平らにする
  const POOL = {};
  (function flat(o, pre) {
    for (const k in o) Array.isArray(o[k]) ? (POOL[pre + k] = o[k]) : flat(o[k], pre + k + ".");
  })(window.BULAN_LINES || {}, "");

  const nowSec = () => Math.floor(Date.now() / 1000);
  const dayStartSec = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return Math.floor(d / 1000); };
  // 出した順がわかるよう、同じ秒でも1ずつずらす
  function stamp() { const T = store(), t = Math.max(nowSec(), (T.last || 0) + 1); T.last = t; return t; }
  function store() {
    if (!S.talk || typeof S.talk.seen !== "object") S.talk = { seen: {} };
    return S.talk;
  }
  function prune() {
    const T = store(), lim = nowSec() - DROP;
    for (const id in T.seen) if (T.seen[id] < lim) delete T.seen[id];
  }

  // {streak} などを今の数字に置きかえる
  function fill(t) {
    const learned = S.learned ? Object.keys(S.learned).length : 0;
    const done = S.done ? Object.values(S.done).filter(d => d && d.pass !== false).length : 0;
    const coord = typeof itemOf === "function" && S.outfit ? itemOf(S.outfit.coord).name : "";
    return t.replace(/\{(\w+)\}/g, (m, k) => ({
      streak: S.streak ? S.streak.count : 0, best: S.streak ? S.streak.best : 0,
      words: learned, done, lv: typeof levelOf === "function" ? levelOf(S.exp || 0) : 1,
      drops: S.drops || 0, coord
    })[k] ?? m);
  }

  function lines(cats) {
    const out = [];
    for (const c of cats) (POOL[c] || []).forEach((t, i) => out.push({ id: c + "." + i, t }));
    return out;
  }
  function pickFrom(cats, freshOnly) {
    const cand = lines(cats);
    if (!cand.length) return null;
    const T = store(), now = nowSec();
    const fresh = cand.filter(x => !(x.id in T.seen) || now - T.seen[x.id] >= KEEP);
    let x;
    if (fresh.length) x = fresh[Math.floor(Math.random() * fresh.length)];
    else if (freshOnly) return null;
    else {
      const min = Math.min(...cand.map(c => T.seen[c.id]));
      const old = cand.filter(c => T.seen[c.id] === min);
      x = old[Math.floor(Math.random() * old.length)];
    }
    T.seen[x.id] = stamp();
    if (Math.random() < 0.05) prune();
    return fill(x.t);
  }
  // 今日そのカテゴリの台詞をもう出したか
  function shownToday(cats) {
    const T = store(), d0 = dayStartSec();
    return lines(cats).some(x => T.seen[x.id] >= d0);
  }

  /* ---------- いまの状況 ---------- */
  function slot(h) {
    return h >= 4 && h < 6 ? "dawn" : h < 10 && h >= 6 ? "morning" : h >= 10 && h < 16 ? "day"
      : h >= 16 && h < 19 ? "evening" : h >= 19 && h < 22 ? "night" : "late";
  }
  // 月齢（2000-01-06 18:14 UTC の新月から）
  function moonPhase() {
    const age = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588853 + 29.530588853) % 29.530588853;
    return age < 1.5 || age >= 28 ? "new" : age < 6.5 ? "crescent" : age < 8.5 ? "half" : age < 13.5 ? "waxing"
      : age < 16 ? "full" : age < 21.5 ? "waning" : age < 23.5 ? "half" : "old";
  }
  const md = d => String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  // events.MM-DD または events.MM-DD~MM-DD（年をまたぐ範囲も可）
  function eventCats() {
    const t = md(new Date()), out = [];
    for (const k in POOL) {
      if (!k.startsWith("events.")) continue;
      const [a, b] = k.slice(7).split("~");
      const hit = !b ? t === a : a <= b ? t >= a && t <= b : t >= a || t <= b;
      if (hit) out.push(k);
    }
    // 1日だけの行事は「必ず出す」、何日も続くもの（夏休みなど）は「出やすい」だけ
    return { must: out.filter(k => !k.includes("~")), soft: out.filter(k => k.includes("~")) };
  }
  function streakCats() {
    const n = S.streak ? S.streak.count : 0, gap = window.TALK_GAP || 0;
    if (gap >= 2 && n <= 1) return { must: ["streak.return"] };
    if (POOL["streak.day" + n]) return { must: ["streak.day" + n] };
    return { soft: [n <= 1 ? "streak.first" : n < 7 ? "streak.low" : n < 30 ? "streak.mid" : "streak.high"] };
  }
  function progressCats() {
    const t = typeof nextTask === "function" ? nextTask() : null;
    if (t && t.redo) return { must: ["progress.redo"] };
    const done = S.done ? Object.keys(S.done).length : 0;
    if (!t) return { soft: ["progress.allread"] };
    if (t.type === "test") return { soft: ["progress.testready"] };
    if (done === 0) return { must: ["progress.start"] };
    const w = S.learned ? Object.keys(S.learned).length : 0;
    return { soft: [w >= 100 ? "progress.words100" : w >= 30 ? "progress.words30" : "progress.early"] };
  }

  let homeMemo = null;
  function home(fresh) {
    if (!fresh && homeMemo && Date.now() - homeMemo.at < 10 * MIN) return homeMemo.t;
    const d = new Date(), ph = moonPhase();
    const st = streakCats(), pr = progressCats(), ev = eventCats();
    let t = null;
    // 今日まだ出していない「必ず出す」もの
    for (const must of [pr.must, st.must, ev.must.length ? ev.must : null]) {
      if (must && !t && !shownToday(must)) t = pickFrom(must, true);
    }
    if (pr.must && pr.must[0] === "progress.redo" && !t) t = pickFrom(pr.must);
    if (!t) {
      const harvest = ph === "full" && (d.getMonth() === 8 || d.getMonth() === 9);
      const groups = [
        [["everyday"], 6],
        [["time." + slot(d.getHours())], 3],
        [["weekday." + d.getDay()], 0.8],
        [["month." + (d.getMonth() + 1)], 1.6],
        [["moon." + ph], ph === "full" || ph === "new" ? 2 : 0.5],
        [st.soft || st.must, 1],
        [pr.soft || pr.must, 1.4]
      ];
      if (harvest) groups.push([["moon.harvest"], 3]);
      if (ev.must.length) groups.push([ev.must, 3]);
      if (ev.soft.length) groups.push([ev.soft, 1.5]);
      const use = groups.filter(g => g[0] && lines(g[0]).length);
      let r = Math.random() * use.reduce((a, g) => a + g[1], 0);
      const g = use.find(g => (r -= g[1]) < 0) || use[0];
      // そのカテゴリを出しきっていたら、日常から
      t = pickFrom(g[0], true) || pickFrom(["everyday"]);
    }
    homeMemo = { t: t || "……", at: Date.now() };
    save();
    return homeMemo.t;
  }
  function tap() {
    const t = (Math.random() < 0.55 && pickFrom(["tap"], true)) || (homeMemo = null, home(true));
    homeMemo = { t, at: Date.now() };
    save();
    return t;
  }
  function login(b) {
    const cats = b && b.used ? ["login.ticket"] : b && b.day === 7 ? ["login.day7"] : ["login.normal"];
    return pickFrom(cats) || "今夜も来てくれたね";
  }
  // 1つのカテゴリから言う（保存は呼ぶ側の save にまかせる）
  function say(cat, fallback) { return pickFrom([cat]) || fallback || ""; }

  window.Talk = { say, home, tap, login, moonPhase, count: () => Object.values(POOL).reduce((a, l) => a + l.length, 0), POOL };
})();

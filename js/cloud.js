/* 月下図書室：クラウド保存（娘の Google ドライブ）
   共通ライブラリ ../portal/lib/techo-google.js（リダイレクト方式のログイン・drive.file）を使う。
   ・読み込めないときは保存しない（他の端末の記録を消さないため）
   ・端末ごとの設定（つないだか・ファイルID・前回同期した時点の数値）は localStorage "indonesia.cloud" に置き、記録には入れない
   ・Google のログイン（アクセストークン）は1時間で切れる決まりなので、画面を動かさずに裏の小さな枠で取り直す（renewToken）。
     取り直せないときも記録は端末に残り、次につながったときに合流する
   ここは関数の定義だけ。起動は index.html の最後で cloudStartup() を呼ぶ。 */
"use strict";

const CLOUD_KEY = "indonesia.cloud";
const DRIVE_NAME = "indonesia-progress.json";
const CLIENT_ID = "568813131190-9pb3hf0f3g3rbiglkq4nbk88g4eltk9p.apps.googleusercontent.com"; // 手帖共通の OAuth クライアント（公開されても安全）
let GA = null, cloudMsg = "", syncing = false, syncTimer = null, cloudState = "off", cloudErr = "";

function cloudConf(){ try { return JSON.parse(localStorage.getItem(CLOUD_KEY) || "null") || {}; } catch (e) { return {}; } }
function setCloudConf(patch){ const c = Object.assign(cloudConf(), patch); localStorage.setItem(CLOUD_KEY, JSON.stringify(c)); return c; }

/* ---------- 2つの記録をまとめる ----------
   ・数が増えていくもの（しずく・経験値・正解数など）は「前回同期してから、この端末で増えた（減った）分」を足す
   ・クリア・実績・覚えた単語・持っているきせかえは、どちらかにあれば残す
   ・苦手の印は、新しくつけた／外した方
   ・それ以外は、最後に保存した方 */
const COUNTERS = [["drops"], ["exp"], ["stats", "answered"], ["stats", "correct"], ["stats", "perfect"], ["stats", "lessons"], ["stats", "drills"], ["stats", "bookTests"], ["stats", "conquer"], ["stats", "missions"], ["stats", "chats"], ["stats", "chatLines"]];
const getP = (o, p) => p.reduce((a, k) => (a && a[k] != null ? a[k] : 0), o);
function setP(o, p, v){ let a = o; for (const k of p.slice(0, -1)) a = a[k] = a[k] || {}; a[p[p.length - 1]] = v; }
const clone = o => JSON.parse(JSON.stringify(o));
const markTime = v => (typeof v === "string" ? v.replace(/^-/, "") : "");
function mergeState(L, R, B){
  if (!R || !R.v || !R.streak) return clone(L);
  B = B || {};
  const newer = (R.updated_at || "") > (L.updated_at || "") ? R : L;
  const out = Object.assign(clone(L), clone(newer));
  for (const p of COUNTERS) setP(out, p, Math.max(0, getP(R, p) + getP(L, p) - getP(B, p)));
  // 連続日数: 最後に来た日が新しい方。最長は大きい方
  const sl = L.streak || {}, sr = R.streak || {};
  const pick = (sr.last || "") > (sl.last || "") ? R : (sl.last || "") > (sr.last || "") ? L : ((sr.count || 0) > (sl.count || 0) ? R : L);
  out.streak = Object.assign({}, pick.streak, { best: Math.max(sl.best || 0, sr.best || 0) });
  out.tickets = pick.tickets || 0;
  // レッスン: クリアした方を残す
  out.done = {};
  for (const id of new Set([...Object.keys(L.done || {}), ...Object.keys(R.done || {})])) {
    const a = (L.done || {})[id], b = (R.done || {})[id];
    if (!a || !b) { out.done[id] = clone(a || b); continue; }
    const pass = a.pass !== false || b.pass !== false;
    out.done[id] = { pass, best: Math.max(a.pass !== false ? a.best || 0 : 0, b.pass !== false ? b.best || 0 : 0), rate: Math.max(a.rate || 0, b.rate || 0), times: Math.max(a.times || 0, b.times || 0), at: (a.at || "") > (b.at || "") ? a.at : b.at };
  }
  // どちらかにあれば残すもの（日付は早い方）
  for (const k of ["learned", "badges", "failed", "visits", "gold", "bm", "magRead", "guest", "omi"]) {
    out[k] = {};
    for (const src of [R[k] || {}, L[k] || {}]) for (const [id, v] of Object.entries(src)) {
      const cur = out[k][id];
      out[k][id] = cur == null || cur === false ? v : (v && typeof v === "string" && typeof cur === "string" && v < cur ? v : cur);
    }
  }
  // 単語ごとの正解の回数: 多い方（図鑑のふちが下がらないように）
  out.wc = {};
  for (const src of [R.wc || {}, L.wc || {}]) for (const [w, n] of Object.entries(src)) out.wc[w] = Math.max(out.wc[w] || 0, n || 0);
  // ペットといっしょに勉強した日: どちらかにあれば残す
  if (L.bond || R.bond) {
    out.bond = {};
    for (const src of [R.bond || {}, L.bond || {}]) for (const [id, days] of Object.entries(src)) out.bond[id] = Object.assign(out.bond[id] || {}, days);
  }
  out.owned = [...new Set([...(R.owned || []), ...(L.owned || [])])];
  out._owl = !!(L._owl || R._owl);
  // 外伝: 読んだ話はどちらかにあれば残す。点は高い方、日付ははじめて読んだ日
  if (L.gd || R.gd) out.gd = mergeGaiden(L.gd, R.gd);
  // 呼び名: 新しく変えた方
  const nk = [L.nick, R.nick].filter(Boolean).sort((a, b) => (b.at || 0) - (a.at || 0))[0];
  if (nk) out.nick = clone(nk);
  // 章末テスト
  out.tests = {};
  for (const id of new Set([...Object.keys(L.tests || {}), ...Object.keys(R.tests || {})])) {
    const a = (L.tests || {})[id] || {}, b = (R.tests || {})[id] || {};
    out.tests[id] = { passed: !!(a.passed || b.passed), best: Math.max(a.best || 0, b.best || 0), tries: Math.max(a.tries || 0, b.tries || 0), at: (a.at || "") > (b.at || "") ? a.at : b.at };
  }
  // 読み直し: 合格した章・クリアし直した本は外す
  out.redo = Object.assign({}, newer.redo || {});
  for (const id of Object.keys(out.redo)) { const ch = typeof chapterOf === "function" ? chapterOf(id) : null; if (ch && out.tests[ch.id] && out.tests[ch.id].passed) delete out.redo[id]; }
  // 苦手の印: 新しく操作した方（外したときは "-時刻"）
  out.marks = { w: {}, g: {} };
  for (const kind of ["w", "g"]) for (const src of [L.marks && L.marks[kind] || {}, R.marks && R.marks[kind] || {}]) for (const [key, v] of Object.entries(src)) {
    const cur = out.marks[kind][key];
    if (cur == null || markTime(v) > markTime(cur)) out.marks[kind][key] = v;
  }
  // きろく: 日ごとに大きい方／点数は両方（同じ時刻は1つ）／日記は両方
  // キャンペーンの受けとり: どちらかで受けとった分を残す
  out.camp = {};
  for (const src of [L.camp || {}, R.camp || {}]) for (const [id, v] of Object.entries(src)) {
    const cur = out.camp[id] || { got: [] };
    out.camp[id] = { got: [...new Set([...(cur.got || []), ...((v && v.got) || [])])].sort((a, b) => a - b), shown: (v && v.shown) > (cur.shown || "") ? v.shown : cur.shown };
  }
  // 実績とショップのそっくりさん（返金ずみの印）: どちらかにあれば残す
  if (L.twin || R.twin) out.twin = Object.assign({}, R.twin, L.twin);
  // Bulan とおしゃべり: 終えた話題はどちらかにあれば残す
  if (L.chat || R.chat) out.chat = Object.assign({}, newer.chat || L.chat || R.chat, { done: Object.assign({}, (R.chat || {}).done, (L.chat || {}).done) });
  out.hist = {};
  for (const src of [L.hist || {}, R.hist || {}]) for (const [d, h] of Object.entries(src)) {
    const cur = out.hist[d] || {};
    out.hist[d] = { t: Math.max(cur.t || 0, h.t || 0), q: Math.max(cur.q || 0, h.q || 0), c: Math.max(cur.c || 0, h.c || 0) };
    if (cur.m || h.m) out.hist[d].m = 1;
  }
  const seenSc = new Set();
  out.scores = [...(L.scores || []), ...(R.scores || [])].filter(x => { const k = x.at + "|" + x.n; if (seenSc.has(k)) return false; seenSc.add(k); return true; }).sort((a, b) => b.at - a.at).slice(0, 300);
  out.diary = Object.assign({}, R.diary || {}, L.diary || {});
  // 月刊誌の記録: 端末ごと・月ごとに、大きい方（js/maglog.js）
  if (L.mlog || R.mlog) out.mlog = mergeMlog(L.mlog, R.mlog);
  out.updated_at = new Date().toISOString();
  return out;
}
const counterSnap = s => { const o = {}; for (const p of COUNTERS) setP(o, p, getP(s, p)); return o; };

/* ---------- ログインの更新（画面は動かない） ----------
   見えない枠で prompt=none の認証を開く。Google のログインと許可が生きていれば、新しいトークンがすぐ返る。
   戻り先はこのサイト自身。枠の中では index.html の先頭のスクリプトが結果を親に渡して、そこで止まる。 */
const TOKEN_KEY = "techo_gauth_tok", STATE_KEY = "indonesia_gauth_state";   // 共通ライブラリと同じ置き場
const RENEW_BEFORE = 10 * 60000, RENEW_WAIT = 10 * 60000;
let renewing = null, renewRetryAt = 0, renewFail = "", timeouts = 0, savedDuringSync = false;
function authUrl(state, prompt){
  const q = new URLSearchParams({ client_id: CLIENT_ID, redirect_uri: location.origin + location.pathname.replace(/index\.html$/, ""), response_type: "token", scope: GA.DRIVE, state, include_granted_scopes: "true" });
  if (prompt) q.set("prompt", prompt);
  const hint = cloudConf().hint;       // 端末に Google アカウントが2つ以上あるとき、どれを使うか
  if (hint) q.set("login_hint", hint);
  return "https://accounts.google.com/o/oauth2/v2/auth?" + q;
}
const newState = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
function renewToken(){
  if (renewing) return renewing;
  if (Date.now() < renewRetryAt) return Promise.resolve(false);
  if (navigator.onLine === false) { renewFail = "offline"; return Promise.resolve(false); }
  renewing = new Promise(done => {
    const state = newState(), f = document.createElement("iframe");
    let timer;
    const finish = (ok, why) => { clearTimeout(timer); removeEventListener("message", onMsg); f.remove(); renewFail = ok ? "" : why; timeouts = why === "timeout" ? timeouts + 1 : 0; if (ok) setCloudConf({ frameOk: true }); renewRetryAt = ok ? 0 : Date.now() + (why === "timeout" ? 60000 : RENEW_WAIT); done(ok); };
    const onMsg = e => {
      if (e.origin !== location.origin || e.source !== f.contentWindow || !e.data || e.data.type !== "gekka-auth") return;
      const p = new URLSearchParams(String(e.data.hash).slice(1));
      if (p.get("state") !== state) return;
      const t = p.get("access_token");
      if (!t) return finish(false, p.get("error") || "error");
      localStorage.setItem(TOKEN_KEY, JSON.stringify({ t, e: Date.now() + (+p.get("expires_in") || 3600) * 1000, scope: p.get("scope") || GA.DRIVE }));
      finish(true);
    };
    addEventListener("message", onMsg);
    timer = setTimeout(() => finish(false, "timeout"), 10000);
    f.hidden = true; f.style.display = "none"; f.title = "Google ログインの更新"; f.src = authUrl(state, "none");
    document.body.append(f);
  }).finally(() => { renewing = null; });
  return renewing;
}
/* 使えるトークンを用意する。残り時間が少なければ早めに取り直す */
async function ensureToken(){
  const t = GA && GA.token();
  if (t && t.e - Date.now() > RENEW_BEFORE) return true;
  return (await renewToken()) || tokenOk();
}
function dropToken(){ try { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); } catch (e) {} }
/* つなげなかったときの表示: 通信のせいなら「保存待ち」（あとで自動）、ログインのせいなら「再接続」 */
const waitState = () => setCloud(renewFail === "offline" || (renewFail === "timeout" && timeouts < 3) ? "dirty" : "need");
/* 見えない枠では取り直せないブラウザ（サードパーティ Cookie を止めているなど）のための予備。
   開いた直後に、ホームで何も開いていないときだけ、画面ごと無言でログインし直す。だめだったら半日はくり返さない */
function topLevelRenew(){
  if (cloudConf().frameOk || renewFail === "offline" || Date.now() - (cloudConf().topTryAt || 0) < 12 * 3600000) return;
  const until = Date.now() + 30000;
  const t = setInterval(() => {
    if (Date.now() > until || tokenOk() || document.hidden) return clearInterval(t);
    if (inLesson() || CUR_VIEW !== "home" || document.querySelector("#modal.show")) return;
    clearInterval(t);
    if (!GA.silentOk()) return;
    setCloudConf({ topTryAt: Date.now() });
    const state = newState();
    localStorage.setItem(STATE_KEY, state); sessionStorage.setItem(STATE_KEY, state);
    location.href = authUrl(state, "none");
  }, 500);
}
/* 押してつなぎ直す。前に使ったアカウントが分かっていれば、えらぶ画面を飛ばす */
function reconnect(){
  if (!cloudConf().hint) { GA.redirect("select_account", GA.DRIVE); return; }
  const state = newState();
  localStorage.setItem(STATE_KEY, state); sessionStorage.setItem(STATE_KEY, state);
  location.href = authUrl(state, "");
}
async function rememberAccount(){
  if (cloudConf().hint) return;
  try { const r = await GA.fetch("https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)"); const j = r.ok && await r.json(); if (j && j.user && j.user.emailAddress) setCloudConf({ hint: j.user.emailAddress }); } catch (e) {}
}
/* 開いているあいだの見回り: 切れる前に取り直し、保存待ちがあれば送る */
async function cloudTick(){
  if (!GA || !cloudConf().linked || document.hidden || syncing) return;
  if (!(await ensureToken())) { waitState(); return; }
  if (cloudState === "dirty" || cloudState === "need") cloudSync(false);
}

/* ---------- 同期 ---------- */
function tokenOk(){ const t = GA && GA.token(); return !!(t && Date.now() < t.e - 60000); }
function setCloud(state, err){ cloudState = state; cloudErr = err || ""; paintCloudChip(); if (typeof CUR_VIEW !== "undefined" && CUR_VIEW === "settings" && !inLesson()) renderSettings(); }
const inLesson = () => (typeof L !== "undefined" && !!L) || (typeof CH !== "undefined" && !!CH) || document.body.classList.contains("in-lesson");
function paintCloudChip(){
  const c = document.getElementById("cloudChip"); if (!c) return;
  const conf = cloudConf();
  const map = { off: ["", ""], need: ["再接続", "bad"], ok: ["保存ずみ", "ok"], dirty: ["保存待ち", ""], busy: ["同期中…", ""], bad: ["エラー", "bad"] };
  const [t, cls] = conf.linked ? (map[cloudState] || map.ok) : map.off;
  c.innerHTML = t && ic("cloud") + esc(t); c.className = "cloud-chip " + cls; c.hidden = !t;
}
async function cloudSync(interactive, retried){
  if (syncing || !GA) return false;
  syncing = true; savedDuringSync = false; setCloud("busy");
  let again = false;
  try {
    if (interactive) renewRetryAt = 0;
    if (!(await ensureToken())) {
      waitState();
      if (interactive && renewFail === "offline") toast("いまは通信できないみたい。記録はこの端末に残っているよ");
      else if (interactive) reconnect();
      return false;
    }
    const conf = cloudConf();
    let merged = null, sent = null;
    if (conf.topTryAt) setCloudConf({ topTryAt: 0 });
    // 読めなければ syncFile が例外を出す → 書かない
    const id = await GA.syncFile(DRIVE_NAME, conf.fileId || null, remote => {
      // 前回、書きこめたのに返事だけ届かなかったとき（電波が切れたなど）は、送った時点の数を基準にする
      const base = conf.sentAt && remote && remote.updated_at === conf.sentAt ? conf.sentBase : conf.base;
      merged = mergeState(S, remote, base || {});
      S = Object.assign(freshState(), merged);
      ensureLearnState();
      if (typeof migrateOutfit === "function") migrateOutfit(S);
      localStorage.setItem(KEY, JSON.stringify(S));
      // ここで合流ずみ。書きこみに失敗しても、次に同じ分を二重に足さない
      if (remote && remote.v && remote.streak) setCloudConf({ base: counterSnap(remote) });
    }, () => { sent = counterSnap(S); setCloudConf({ sentAt: S.updated_at, sentBase: sent }); return JSON.stringify(S, null, 1); });
    // 送っている間に増えた分は、次の同期で送る（base は送った時点の数）
    setCloudConf({ linked: true, pending: false, fileId: id, base: sent, sentAt: null, sentBase: null, lastSync: new Date().toISOString() });
    const more = savedDuringSync;
    setCloud(more ? "dirty" : "ok");
    rememberAccount();
    if (!inLesson() && typeof CUR_VIEW !== "undefined" && CUR_VIEW !== "settings") VIEWS[CUR_VIEW]();
    savedDuringSync = more;   // 描き直しの中の保存では、くり返し同期しない
    return true;
  } catch (e) {
    console.warn(e);
    if (e && e.forget) setCloudConf({ fileId: null });
    if (e && e.status === 401) { dropToken(); if (!retried) { again = true; return false; } }
    const net = !(e && e.status) || e.status >= 500 || e.status === 429;
    const msg = e && e.status === 403 ? "Google ドライブに入れませんでした（403）。ファミリーリンクの許可か、テストユーザーの登録を確認してね"
      : net ? "いまは同期できなかったよ。記録はこの端末に残っていて、あとで自動で送るよ" : (e && e.message) || "同期できませんでした";
    setCloud(net || (e && e.forget) ? "dirty" : e && e.status === 401 ? "need" : "bad", msg);
    if (interactive) toast(msg);
    return false;
  } finally {
    syncing = false;
    if (again) return cloudSync(interactive, true);
    if (savedDuringSync) queueSync();
  }
}
/* 保存のたびに呼ばれる（少し待ってまとめて同期） */
function queueSync(){ clearTimeout(syncTimer); syncTimer = setTimeout(() => cloudSync(false), 3000); }
function cloudOnSaved(){
  if (!cloudConf().linked) return;
  if (syncing) { savedDuringSync = true; return; }
  setCloud("dirty");
  queueSync();
}
function cloudUnlink(){ clearTimeout(syncTimer); setCloudConf({ linked: false, hint: "" }); setCloud("off"); toast("この端末のクラウド保存を止めたよ（ドライブのファイルはそのまま）"); }
function cloudStartup(){
  GA = window.TechoGoogle ? TechoGoogle.create({ site: "indonesia", clientId: () => CLIENT_ID }) : null;
  const chip = document.getElementById("cloudChip"); if (chip) chip.addEventListener("click", () => cloudSync(true).then(ok => ok && toast("同期したよ")));
  cloudMsg = GA ? GA.message() : "";
  if (cloudMsg) setTimeout(() => toast(cloudMsg), 600);
  const conf = cloudConf();
  if (!GA) { if (conf.linked) setCloud("bad", "共通ファイルを読み込めませんでした。通信を確認してね"); return; }
  setInterval(cloudTick, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) cloudTick(); });
  addEventListener("online", () => { renewRetryAt = 0; cloudTick(); });
  if (conf.pending && !conf.linked) { setCloudConf({ pending: false }); if (tokenOk()) cloudSync(false); return; }
  if (conf.linked) cloudSync(false).then(ok => { if (!ok && !tokenOk()) topLevelRenew(); }); else paintCloudChip();
}
function cloudConnect(){
  if (!GA) return toast("共通ファイルを読み込めませんでした。通信を確認してね");
  setCloudConf({ pending: true });
  if (tokenOk()) return cloudSync(true).then(ok => ok && toast("ドライブに保存したよ"));
  GA.redirect("select_account", GA.DRIVE);
}
/* 設定画面のカード */
function cloudCardHtml(){
  const conf = cloudConf();
  const last = conf.lastSync ? new Date(conf.lastSync).toLocaleString("ja-JP") : "まだ";
  const status = !GA ? "共通ファイルを読み込めませんでした（通信を確認してね）"
    : !conf.linked ? "この端末はまだつないでいないよ"
    : { ok: "つながっています", busy: "同期中…", dirty: "保存待ち（数秒で保存されるよ）", need: "Google のログインをもう一度してね。「今すぐ同期」を押すだけ（記録はこの端末に残っているよ）", bad: "エラー：" + cloudErr }[cloudState] || "つながっています";
  return `<div class="card"><div class="h2">クラウド保存<small>Google Drive</small></div>
    <p class="sub" style="margin-top:0">記録を自分の Google ドライブ（${DRIVE_NAME}）に保存して、スマホとタブレットで同じ記録を使えるようにするよ。どちらの端末でも、同じ Google アカウントでつないでね。</p>
    <p style="margin:6px 0">状態：<b style="color:${cloudState === "bad" || cloudState === "need" ? "var(--bad)" : "var(--moon)"}">${esc(status)}</b><br><span class="sub">前回の同期：${esc(last)}</span></p>
    ${conf.linked
      ? `<div class="row"><button class="btn" id="c-sync">今すぐ同期</button><button class="btn ghost" id="c-off">止める</button></div>`
      : `<button class="btn" id="c-on">Google でつなぐ</button>`}
    <p class="hint" style="text-align:left;margin-top:10px">「このアプリは Google で確認されていません」と出たら「詳細」→「（安全ではないページ）に移動」で進めてOK（家族用の手作りサイトなので）。つなげないときは、おうちの人にファミリーリンクの設定を確認してもらってね。</p></div>`;
}
function bindCloudCard(){
  const on = $("#c-on"), sy = $("#c-sync"), off = $("#c-off");
  on && on.addEventListener("click", cloudConnect);
  sy && sy.addEventListener("click", () => cloudSync(true).then(ok => ok && toast("同期したよ")));
  off && off.addEventListener("click", cloudUnlink);
}

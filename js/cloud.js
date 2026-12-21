/* 月下図書室：クラウド保存（娘の Google ドライブ）
   共通ライブラリ ../portal/lib/techo-google.js（リダイレクト方式のログイン・drive.file）を使う。
   ・読み込めないときは保存しない（他の端末の記録を消さないため）
   ・端末ごとの設定（つないだか・ファイルID・前回同期した時点の数値）は localStorage "indonesia.cloud" に置き、記録には入れない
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
  for (const k of ["learned", "badges", "failed", "visits", "gold", "bm"]) {
    out[k] = {};
    for (const src of [R[k] || {}, L[k] || {}]) for (const [id, v] of Object.entries(src)) {
      const cur = out[k][id];
      out[k][id] = cur == null || cur === false ? v : (v && typeof v === "string" && typeof cur === "string" && v < cur ? v : cur);
    }
  }
  out.owned = [...new Set([...(R.owned || []), ...(L.owned || [])])];
  out._owl = !!(L._owl || R._owl);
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
  out.updated_at = new Date().toISOString();
  return out;
}
const counterSnap = s => { const o = {}; for (const p of COUNTERS) setP(o, p, getP(s, p)); return o; };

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
async function cloudSync(interactive){
  if (syncing || !GA) return false;
  if (!tokenOk()) { if (interactive) { GA.redirect("select_account", GA.DRIVE); return false; } setCloud("need"); return false; }
  syncing = true; setCloud("busy");
  try {
    const conf = cloudConf();
    let merged = null;
    // 読めなければ syncFile が例外を出す → 書かない
    const id = await GA.syncFile(DRIVE_NAME, conf.fileId || null, remote => {
      merged = mergeState(S, remote, conf.base || {});
      S = Object.assign(freshState(), merged);
      ensureLearnState();
      if (typeof migrateOutfit === "function") migrateOutfit(S);
      localStorage.setItem(KEY, JSON.stringify(S));
    }, () => JSON.stringify(S, null, 1));
    setCloudConf({ linked: true, pending: false, fileId: id, base: counterSnap(S), lastSync: new Date().toISOString() });
    setCloud("ok");
    if (!inLesson() && typeof CUR_VIEW !== "undefined" && CUR_VIEW !== "settings") VIEWS[CUR_VIEW]();
    return true;
  } catch (e) {
    if (e && e.forget) setCloudConf({ fileId: null });
    const msg = e && e.status === 403 ? "Google ドライブに入れませんでした（403）。ファミリーリンクの許可か、テストユーザーの登録を確認してね" : (e && e.message) || "同期できませんでした";
    setCloud(interactive ? "bad" : "need", msg);
    if (interactive) toast(msg);
    console.warn(e);
    return false;
  } finally { syncing = false; }
}
/* 保存のたびに呼ばれる（少し待ってまとめて同期） */
function cloudOnSaved(){
  if (!cloudConf().linked || syncing) return;
  setCloud("dirty");
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { if (tokenOk()) cloudSync(false); else setCloud("need"); }, 3000);
}
function cloudUnlink(){ setCloudConf({ linked: false }); setCloud("off"); toast("この端末のクラウド保存を止めたよ（ドライブのファイルはそのまま）"); }
function cloudStartup(){
  GA = window.TechoGoogle ? TechoGoogle.create({ site: "indonesia", clientId: () => CLIENT_ID }) : null;
  const chip = document.getElementById("cloudChip"); if (chip) chip.addEventListener("click", () => cloudSync(true).then(ok => ok && toast("同期したよ")));
  cloudMsg = GA ? GA.message() : "";
  if (cloudMsg) setTimeout(() => toast(cloudMsg), 600);
  const conf = cloudConf();
  if (!GA) { if (conf.linked) setCloud("bad", "共通ファイルを読み込めませんでした。通信を確認してね"); return; }
  if (tokenOk()) { if (conf.linked || conf.pending) { setCloudConf({ pending: false }); cloudSync(false); } return; }
  if (!conf.linked) { paintCloudChip(); return; }
  if (!GA.silentOk()) { setCloud("need"); return; }
  GA.redirect("none", GA.DRIVE);  // 無言で再ログイン（5分に1回まで）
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
    : { ok: "つながっています", busy: "同期中…", dirty: "保存待ち（数秒で保存されるよ）", need: "ログインが切れています。「今すぐ同期」でつなぎ直してね", bad: "エラー：" + cloudErr }[cloudState] || "つながっています";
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

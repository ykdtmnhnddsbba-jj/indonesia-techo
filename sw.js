/* 月下図書室：2回目からすぐ開くためのキャッシュ
   - index.html … いつも新しいものを取りにいく。つながらない・3秒たっても来ないときだけ、とっておいたものを出す
   - ?v= のついたファイル（js・絵・フォント）… 一度読んだら端末から出す。?v= を上げると新しいものを取り、古いものは消す
   - それ以外（ログイン・Google ドライブ・../portal/ など）… さわらない */
const CACHE = "gekka-1";
const ROOT = new URL("./", self.location).href;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("gekka-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

async function page(){
  const c = await caches.open(CACHE);
  const net = fetch(ROOT, { cache: "no-cache" }).then(async r => { if (r.ok) await c.put(ROOT, r.clone()); return r; });
  const old = await c.match(ROOT);
  if (!old) return net;
  const late = new Promise(r => setTimeout(() => r(old), 3000));
  return Promise.race([net.then(r => r.ok ? r : old, () => old), late]);
}
async function asset(req){
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok && r.status === 200) {
    await c.delete(req, { ignoreSearch: true });
    await c.put(req, r.clone());
  }
  return r;
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !u.href.startsWith(ROOT)) return;
  if (e.request.mode === "navigate") { if (u.origin + u.pathname === ROOT || u.origin + u.pathname === ROOT + "index.html") e.respondWith(page()); return; }
  if (u.searchParams.has("v")) e.respondWith(asset(e.request));
});

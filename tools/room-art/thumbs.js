// 部屋の作り（床・壁紙など）の一覧用の小さい絵を、サイトの部屋の絵から切り出す
//   node thumbs.js <サイトのURL> <書き出し先フォルダー> [種類…]   （種類は shelf2 など。書かなければ全部）   （png で出る。webp には post.py thumbs で変える）
const { chromium } = require("playwright");
const [url, out, ...only] = process.argv.slice(2);
const VB = { ceiling: [22, -18, 56, 46.6], shelf: [-8, 6, 88, 73.3], shelf2: [40, 2, 60, 50], wall: [48, 14, 52, 43.3], floor: [10, 76, 52.8, 44], curtain: [17, 3, 66, 55], window: [17, 3, 66, 55], light: [22, 0, 56, 46.6], rug: [0, 76, 100, 46] };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 264, height: 220 } });
  await p.goto(url); await p.waitForLoadState("networkidle");
  const list = (await p.evaluate(() => HOME_LAYERS.filter(l => !l.id.endsWith("-none")).map(l => [l.id, l.cat]))).filter(([, c]) => !only.length || only.includes(c));
  await p.evaluate(() => { document.documentElement.dataset.time = "yoru"; });
  for (const [id, cat] of list) {
    await p.evaluate(([id, cat, [x, y, w]]) => {
      const L = Object.assign({}, HOME_ROOMS[0].def, { light: "hl-light-none", rug: "hl-rug-none", rug2: "hl-rug-none" }, ["wall", "light", "window", "ceiling"].includes(cat) ? { curtain: "hl-cur-none" } : {}, { [cat]: id });
      const W = 26400 / w, right = cat === "shelf2";   // W = 部屋のはば（px）
      document.body.innerHTML = `<div style="position:fixed;inset:0;z-index:99;background:#1a1226;overflow:hidden"><div id="t" style="position:absolute;width:${W}px;left:${-x * W / 100}px;top:${-(y + HOME_TOP) * W / 100}px">${roomHtml("study", L, {}, null, null, "", "")}</div></div><style>.hr-who,.hr-go,.hr-dots{display:none}.home-room{margin:0!important;border:0!important;border-radius:0!important}.home-room::after{display:none}</style>`;
      if (cat === "wall" || cat === "ceiling") document.querySelectorAll("#t .home-bg g, #t img[src*='shelf-']").forEach(e => { if (cat === "wall" || e.tagName !== "IMG") e.remove(); });
      ROOM.cam = right ? 100 : 0; ROOM.goal = null; roomMotion(document.querySelector("#t .home-room"));
      return Promise.all([...document.querySelectorAll("#t image, #t img")].map(e => { const i = new Image(); i.src = e.getAttribute("href") || e.src; return i.decode().catch(() => 0); }));
    }, [id, cat, VB[cat]]);
    await p.waitForTimeout(60);
    await p.screenshot({ path: `${out}/${id.slice(3)}.png` });
  }
  await b.close();
})();

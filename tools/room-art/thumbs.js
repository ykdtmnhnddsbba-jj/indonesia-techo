// 部屋の作り（床・壁紙など）の一覧用の小さい絵を、サイトの部屋の絵から切り出す
//   node thumbs.js <サイトのURL> <書き出し先フォルダー>   （png で出る。webp には post.py thumbs で変える）
const { chromium } = require("playwright");
const [url, out] = process.argv.slice(2);
const VB = { ceiling: [22, 0, 40, 33.3], shelf: [-8, 6, 88, 73.3], wall: [48, 14, 52, 43.3], floor: [10, 76, 52.8, 44], curtain: [17, 3, 66, 55], window: [17, 3, 66, 55], light: [22, 0, 56, 46.6], rug: [0, 76, 100, 46] };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 264, height: 220 } });
  await p.goto(url); await p.waitForLoadState("networkidle");
  const list = await p.evaluate(() => HOME_LAYERS.filter(l => !l.id.endsWith("-none")).map(l => [l.id, l.cat]));
  await p.evaluate(() => { document.documentElement.dataset.time = "yoru"; });
  for (const [id, cat] of list) {
    await p.evaluate(([id, cat, vb]) => {
      const L = Object.assign({}, HOME_ROOMS[0].def, { light: "hl-light-none", rug: "hl-rug-none" }, cat === "wall" || cat === "light" || cat === "window" ? { curtain: "hl-cur-none" } : {}, cat === "ceiling" ? { curtain: "hl-cur-none" } : {}, { [cat]: id });
      document.body.innerHTML = '<div id="t" style="position:fixed;inset:0;z-index:99;background:#1a1226"></div>';
      const svg = homeBg("study", L).replace('viewBox="0 0 100 120" preserveAspectRatio="none"', `viewBox="${vb.join(" ")}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;position:static"`);
      document.querySelector("#t").innerHTML = svg;
      if (cat === "wall") document.querySelectorAll("#t g, #t image[x='0'][width='36']").forEach(e => e.remove());
      if (cat === "ceiling") document.querySelectorAll("#t g").forEach(e => e.remove());
      return Promise.all([...document.querySelectorAll("#t image")].map(e => { const i = new Image(); i.src = e.getAttribute("href"); return i.decode().catch(() => 0); }));
    }, [id, cat, VB[cat]]);
    await p.waitForTimeout(60);
    await p.screenshot({ path: `${out}/${id.slice(3)}.png` });
  }
  await b.close();
})();

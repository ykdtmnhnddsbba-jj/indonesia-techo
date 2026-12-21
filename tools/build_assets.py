#!/usr/bin/env python3
"""絵とフォントの軽い版を作る（公開前に1回）。

  python3 tools/build_assets.py          # 絵＋フォント
  python3 tools/build_assets.py images   # 絵だけ（服・ペットを足したとき）
  python3 tools/build_assets.py fonts    # フォントだけ（見出しに新しい漢字を使ったとき）

絵:   img/bulan/<ID>.webp から img/bulan/m/（スマホ用・横720）と img/bulan/t/（きせかえの小さい絵）
      img/pets/<ID>.webp  から img/pets/t/
      作り忘れてもサイトは元の絵にもどって表示する（少し重いだけ）。
フォント: Shippori Mincho Bold と Cormorant Garamond Italic（どちらも SIL OFL 1.1）から、
      サイトで使う文字だけを抜き出して fonts/ に置く。
      mincho-a = はじめに開く画面と本の題名の文字 / mincho-b = そのほか（使う画面でだけ読みこむ）。
      index.html の unicode-range も書きかえる。
必要なもの: pip install pillow fonttools brotli
"""
import glob, hashlib, re, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
read = lambda p: (ROOT / p).read_text(encoding="utf-8")


def images():
    from PIL import Image
    def out(src, dst, make, q):
        if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
            return
        dst.parent.mkdir(exist_ok=True)
        make(Image.open(src).convert("RGBA")).save(dst, "WEBP", quality=q, alpha_quality=90, method=6)
    for p in sorted((ROOT / "img/bulan").glob("*.webp")):
        out(p, p.parent / "m" / p.name, lambda im: im.resize((720, im.height * 720 // im.width), Image.LANCZOS), 86)
        if not re.search(r"_(happy|wow)$", p.stem):
            # .bimg.thumb と同じ切り取り（横幅の半分・左から25%・上から2%）
            out(p, p.parent / "t" / p.name, lambda im: im.crop((im.width // 4, im.width // 50, im.width * 3 // 4, im.width // 50 + im.width // 2)).resize((240, 240), Image.LANCZOS), 82)
    for p in sorted((ROOT / "img/pets").glob("*.webp")):
        if not p.stem.endswith("_happy"):
            out(p, p.parent / "t" / p.name, lambda im: im.resize((240, 240), Image.LANCZOS), 82)


def fonts():
    from fontTools import subset
    jp = lambda s: {c for c in s if ord(c) >= 0x2010}
    strip = lambda s: re.sub(r"/\*.*?\*/|(?<!:)//[^\n]*", "", s, flags=re.S)
    code = {Path(f).name: strip(Path(f).read_text(encoding="utf-8")) for f in [*glob.glob(str(ROOT / "js/*.js")), str(ROOT / "index.html")]}
    lessons = read("data/lessons.js")
    first = jp("".join(re.findall(r'"title":\s*"([^"]*)"', lessons)))
    for f in ("index.html", "learn.js", "home.js", "campaign.js", "record.js"):
        for m in re.findall(r'class="(?:h2|btn|cb-n|label|plate|ja)[^>]*>(.*?)</(?:div|button|span)>', code[f], flags=re.S):
            first |= jp(m)
    first |= jp("第章読み直しつづきを章末テストに挑戦準備中本棚月下図書室陽だまりの読書室星見の屋根裏ろうそくの地下書庫月の書斎〜")
    every = first | jp(lessons) | set().union(*(jp(s) for s in code.values()))
    tmp = Path(tempfile.gettempdir()) / "techo-fonts"
    tmp.mkdir(exist_ok=True)
    css = subprocess.check_output(["curl", "-sSf", "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@700&family=Cormorant+Garamond:ital,wght@1,500;1,600"], text=True)
    src = {}
    for fam, wt, url in re.findall(r"font-family: '([^']+)'.*?font-weight: (\d+).*?url\(([^)]+)\)", css, flags=re.S):
        p = tmp / f"{fam.split()[0]}-{wt}.ttf"
        if not p.exists():
            subprocess.check_call(["curl", "-sSf", "-o", str(p), url])
        src[f"{fam.split()[0]}-{wt}"] = p
    def cut(font, chars, name, feats):
        o = subset.Options(); o.flavor = "woff2"; o.layout_features = feats; o.hinting = False; o.desubroutinize = True
        f = subset.load_font(str(font), o); s = subset.Subsetter(o)
        have = set(f.getBestCmap())
        cps = sorted(ord(c) for c in chars if ord(c) in have)
        s.populate(unicodes=cps); s.subset(f)
        dst = ROOT / "fonts" / name; subset.save_font(f, str(dst), o)
        print(name, len(cps), "文字", dst.stat().st_size // 1024, "KB")
        return cps
    latin = {chr(c) for c in range(0x20, 0x7F)} | set("éè×・–—’“”…›‹")
    cut(src["Cormorant-500"], latin, "cormorant-500i.woff2", ["kern", "liga", "lnum"])
    cut(src["Cormorant-600"], latin, "cormorant-600i.woff2", ["kern", "liga", "lnum"])
    ascii_ = {chr(c) for c in range(0x20, 0x7F)}
    a = cut(src["Shippori-700"], first | ascii_, "mincho-a.woff2", ["kern", "vert"])
    b = cut(src["Shippori-700"], every - first, "mincho-b.woff2", ["kern", "vert"])
    def ur(cps):
        out, i = [], 0
        while i < len(cps):
            j = i
            while j + 1 < len(cps) and cps[j + 1] == cps[j] + 1: j += 1
            out.append(f"U+{cps[i]:X}" + (f"-{cps[j]:X}" if j > i else "")); i = j + 1
        return ",".join(out)
    html = read("index.html")
    for k, cps in (("a", a), ("b", b)):
        html, n = re.subn(rf"(mincho-{k}\.woff2[^}}]*?unicode-range:)[^}}]*", lambda m: m.group(1) + ur(cps), html)
        if not n: print("index.html に mincho-" + k + " の @font-face がない")
    for f in (ROOT / "fonts").glob("*.woff2"):   # 中身が変わったら ?v= も変わる
        html = re.sub(rf"{re.escape(f.name)}\?v=\w+", f"{f.name}?v={hashlib.md5(f.read_bytes()).hexdigest()[:8]}", html)
    (ROOT / "index.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    what = sys.argv[1:] or ["images", "fonts"]
    if "images" in what: images()
    if "fonts" in what: fonts()

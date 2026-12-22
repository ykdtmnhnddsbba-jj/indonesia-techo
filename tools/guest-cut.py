# お客さまの絵（無地の明るいグレー背景）を切り抜いて、img/guest/<ID>[_happy].webp（800×1200）にする
# 使い方: python3 tools/guest-cut.py 元の絵.png img/guest/pelita.webp   （Pillow・numpy・scipy）
# 腕のすきまなど、囲まれた背景は、うしろに 横,縦 を書くと抜ける（例: 462,492）
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

def cut(im, holes=()):
    a = np.asarray(im.convert("RGB")).astype(np.float32)
    edge = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3)])
    bg = np.median(edge, 0)
    d = np.abs(a - bg).max(2)
    lab, _ = nd.label(d < 13)                                   # 外からつながった背景と、広いすきま
    size = np.bincount(lab.ravel())
    out = np.zeros(len(size), bool); out[np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])] = True
    flat = nd.mean(d, lab, np.arange(len(size)))
    out |= (size > 250) & (np.nan_to_num(flat, nan=99) < 3.5)
    for x, y in holes: out[np.unique(lab[y - 12:y + 13, x - 6:x + 7])] = True
    out[0] = False
    back = out[lab]
    fig = nd.binary_erosion(~back)                              # 写しの白いにじみを1px落とす
    lb, n = nd.label(fig); s = np.bincount(lb.ravel()); s[0] = 0; fig &= s[lb] > 400   # ごみを消す
    alpha = np.where(fig, 1.0, 0.0)
    ring = fig & nd.binary_dilation(~fig, iterations=2)         # ふちだけ、背景がまざった分をすかす
    alpha[ring] = np.clip(d[ring] / 90, 0.25, 1)
    alpha = np.maximum(alpha * fig, 0)
    k = np.maximum(alpha, .25)[..., None]
    col = np.clip((a - bg * (1 - k)) / k, 0, 255)
    return Image.fromarray(np.dstack([np.where(ring[..., None], col, a), alpha * 255]).round().astype(np.uint8), "RGBA")

if __name__ == "__main__":
    im = cut(Image.open(sys.argv[1]), [tuple(map(int, p.split(","))) for p in sys.argv[3:]]).resize((800, 1200), Image.LANCZOS)
    im.save(sys.argv[2], quality=88, method=6)

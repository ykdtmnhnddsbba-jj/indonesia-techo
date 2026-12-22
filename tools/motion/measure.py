#!/usr/bin/env python3
"""js/live-setup.js に書く数字をはかる。新しい服・ペットを足したときに使う。
  python3 tools/motion/measure.py coord-xmas …   → 顔の位置のずれ face:[x,y]（基準は黒パーカー）
  python3 tools/motion/measure.py pet-kado:x0,y0,x1,y1 …  → 笑顔の絵を、ふつうの絵の頭に重ねる数字 fit（x0… は頭の範囲）
必要なもの: pip install pillow numpy opencv-python-headless
"""
import sys, pathlib, cv2, numpy as np
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2]
def gray(p):
    im = Image.open(R / p).convert("RGBA"); b = Image.new("RGBA", im.size, (90, 90, 90, 255)); b.alpha_composite(im)
    return cv2.cvtColor(np.array(b.convert("RGB")), cv2.COLOR_RGB2GRAY)
base = gray("img/bulan/coord-hoodie.webp")[215:270, 420:560]
for a in sys.argv[1:]:
    if a.startswith("coord-"):
        r = cv2.matchTemplate(gray(f"img/bulan/{a}.webp")[150:340, 350:640], base, cv2.TM_CCOEFF_NORMED)
        _, s, _, p = cv2.minMaxLoc(r); print(a, "face:", [p[0] - 70, p[1] - 65], "一致", round(s, 2))
    else:
        n, box = a.split(":"); x0, y0, x1, y1 = map(int, box.split(",")); A, B = gray(f"img/pets/{n}.webp"), gray(f"img/pets/{n}_happy.webp")
        m = np.zeros_like(A); m[y0:y1, x0:x1] = 255; best = None
        t = A[y0:y1, x0:x1]; r = cv2.matchTemplate(B, t, cv2.TM_CCOEFF_NORMED); p = cv2.minMaxLoc(r)[3]
        try: s, M = cv2.findTransformECC(A, B, np.array([[1, 0, p[0] - x0], [0, 1, p[1] - y0]], np.float32), cv2.MOTION_EUCLIDEAN, (3, 300, 1e-6), m, 7)
        except cv2.error: s, M = 0, np.array([[1, 0, p[0] - x0], [0, 1, p[1] - y0]], float)
        print(n, "fit:", [round(float(v), 4 if i % 3 < 2 else 1) for i, v in enumerate(M.ravel())], "一致", round(s, 3))

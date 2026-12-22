#!/usr/bin/env python3
"""うごく Bulan・ペット用のパーツ絵を作る（motion/assets/*.webp と rigs.js）。
もとの絵を「後ろ髪・体・前髪と紐」「しっぽ・体・首かざり」に切り分け、かくれていた部分を近くの色でうめて、1枚にまとめる。
使い方:  pip install pillow numpy opencv-python-headless scipy  →  python3 tools/motion/build.py
"""
import json, pathlib
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "motion/assets"
OUT.mkdir(parents=True, exist_ok=True)

def load(p): return np.array(Image.open(ROOT / p).convert("RGBA")).astype(np.float32)
def poly(shape, pts):
    m = np.zeros(shape[:2], np.uint8); cv2.fillPoly(m, [np.array(pts, np.int32)], 1); return m > 0
def soft(m, s=0.8): return np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), s), 0, 1)
def fill_from(img, good):
    """good でない所を、いちばん近い good の色でうめる"""
    i = ndi.distance_transform_edt(~good, return_distances=False, return_indices=True)
    return img[i[0], i[1]]
def inpaint(img, m, r=4):
    rgb = cv2.inpaint(img[..., :3].astype(np.uint8), m.astype(np.uint8) * 255, r, cv2.INPAINT_TELEA)
    o = img.copy(); o[..., :3] = rgb; return o
def pack(layers, w):
    """layers: [(名前, RGBA, (x,y,w,h))] を棚づめで1枚に"""
    x = y = rowh = 0; pos = {}
    for n, im, (bx, by, bw, bh) in sorted(layers, key=lambda l: -l[2][3]):
        if x + bw + 4 > w: x, y, rowh = 0, y + rowh, 0
        pos[n] = [x + 2, y + 2]; x += bw + 4; rowh = max(rowh, bh + 4)
    H = -(-(y + rowh) // 4) * 4
    A = np.zeros((H, w, 4), np.float32); rig = []
    for n, im, (bx, by, bw, bh) in layers:
        px, py = pos[n]; A[py:py+bh, px:px+bw] = im[by:by+bh, bx:bx+bw]
        rig.append({"name": n, "box": [bx, by, bw, bh], "at": [px, py]})
    return A, rig
def save(A, name):
    # 透明部分の色も近くの色にしておく（ふちに黒や白がにじまないように）
    A[..., :3] = fill_from(A[..., :3], A[..., 3] > 40)
    A[..., :3][A[..., 3] == 0] *= 1
    Image.fromarray(np.clip(A, 0, 255).astype(np.uint8)).save(OUT / name, quality=88, alpha_quality=95, method=6, exact=True)
def lid(top, bot, low, deep, skin, n=64):
    """まぶたの線（まつげの上・下、下まぶた、とじたときの位置）を x 方向 n 点の表に。deep: とじた線のたるみ、skin: まぶたの色"""
    x0 = max(c[0][0] for c in (top, bot, low)); x1 = min(c[-1][0] for c in (top, bot, low))
    xs = np.linspace(x0, x1, n)
    f = lambda c: PchipInterpolator(*zip(*c))(xs)
    t, b, l = f(top), f(bot), f(low); u = np.linspace(0, 1, n)
    shut = np.maximum(b, b[0] + (b[-1] - b[0]) * u + deep * 4 * u * (1 - u))
    return {"x": [x0, x1], "v": [[round(float(v), 2) for v in c] for c in (t, b, l, np.minimum(shut, np.maximum(b, l - 1)))], "skin": [round(c / 255, 3) for c in skin]}
def face_patch(base, other, box, regions):
    """ほかの表情の絵から、顔のちがう所だけをふんわり切りぬく"""
    m = np.zeros(base.shape[:2], np.float32)
    for (cx, cy, rx, ry) in regions: cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 1, -1)
    m = cv2.GaussianBlur(m, (0, 0), 3)
    o = other.copy(); o[..., 3] = m * 255; return o

SKIN = (251, 234, 219)
def bulan():
    A = load("img/bulan/coord-hoodie.webp"); H, W = A.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W]; r, g, b, al = [A[..., i] for i in range(4)]
    lum = A[..., :3].mean(2)
    # --- 体の外がわの線（およその位置 → 近くのいちばん暗い線に合わせる）
    L = [(318,374),(330,384),(343,393),(353,405),(363,414),(384,413),(390,410),(400,401),(416,394),(446,389),(486,382),(514,378),(570,372),(630,367),(640,366),(680,368),(720,370),(740,370),(760,365),(780,361),(790,364),(805,370),(838,371),(848,377),(860,376),(878,371)]
    R = [(317,642),(328,636),(338,627),(345,632),(352,632),(362,625),(368,632),(378,643),(390,652),(400,657),(415,661),(440,665),(475,667),(530,668),(570,668),(600,667),(620,667),(650,663),(670,659),(700,660),(730,667),(760,673),(782,676),(800,668),(815,665),(835,664),(850,660),(870,663),(878,665)]
    def edge(pts, sgn):
        ys = np.arange(pts[0][0], pts[-1][0]); g0 = np.interp(ys, *zip(*pts)); out = []
        for y, x in zip(ys, g0):
            xs = np.arange(int(round(x)) - 2, int(round(x)) + 3); c = lum[y, xs] + 1.6 * abs(xs - x) + (255 - al[y, xs])
            out.append(xs[c.argmin()])
        return ys, ndi.median_filter(np.array(out), 5) + 2 * sgn
    body = al > 0; hairzone = np.zeros_like(body)
    for pts, sgn in ((L, -1), (R, 1)):
        ys, xs = edge(pts, sgn)
        for y, x in zip(ys, xs):
            s = slice(0, x) if sgn < 0 else slice(x + 1, W)
            body[y, s] = False; hairzone[y, s] = True
    bs = soft(body, .7)
    # --- 後ろ髪：切りぬきのときに残った白いもやを消し、体の下まで髪をのばす
    hair = A.copy()
    haze = np.clip((A[..., :3].min(2) - 150) / 40, 0, 1) * hairzone
    good = hairzone & (al > 230) & (lum > 60) & (haze == 0)
    hair[..., :3] += (cv2.GaussianBlur(fill_from(A[..., :3], good), (0, 0), 2) - hair[..., :3]) * haze[..., None]
    hair[..., 3] = al * hairzone * (1 - .45 * haze)
    # 体のかげは、ふちの外の髪を鏡うつしにしてうめる（ゆれて見えても髪の流れになるように）
    src = hair.copy()
    for pts, sgn in ((L, -1), (R, 1)):
        for y, x in zip(*edge(pts, sgn)):
            k = np.arange(0, 44); inside = x - sgn * k; outside = np.clip(x + sgn * (k + 3), 0, W - 1)
            hair[y, inside, :3] = src[y, outside, :3] * .9; hair[y, inside, 3] = src[y, outside, 3]
    # --- 前の髪とパーカーの紐
    purple = (b > g + 7) & (b >= r) & (lum > 58)
    zone = poly(A.shape, [(409,318),(437,318),(441,400),(462,462),(456,492),(405,492),(404,400)]) \
         | poly(A.shape, [(552,318),(581,318),(580,400),(556,455),(562,498),(538,498),(524,470),(524,400),(550,385)]) \
         | poly(A.shape, [(470,386),(485,386),(480,460),(474,562),(456,562),(456,480)]) \
         | poly(A.shape, [(530,386),(545,386),(541,564),(521,564),(522,440)])
    fm = ndi.binary_dilation(purple & zone, iterations=3) & (ndi.binary_dilation(zone, iterations=2))
    front = A.copy(); front[..., 3] = al * soft(fm, .7) * np.clip((yy - 322) / 6, 0, 1)
    B = inpaint(A, ndi.binary_dilation(fm, iterations=1) & (yy > 336), 5)
    B[..., 3] = al * bs
    # --- 表情
    fbox = (408, 186, 164, 140)
    eyes = [(445, 252, 25, 23), (531, 236, 31, 24)]
    happy = face_patch(A, load("img/bulan/coord-hoodie_happy.webp"), fbox, eyes + [(456, 276, 26, 17), (532, 260, 24, 19), (500, 299, 18, 9)])
    wow = face_patch(A, load("img/bulan/coord-hoodie_wow.webp"), fbox, eyes + [(456, 272, 26, 17), (532, 260, 24, 19), (499, 300, 18, 14), (445, 212, 24, 10), (520, 203, 24, 10)])
    layers = [("hair", hair, (262, 318, 542, 556)), ("body", B, (342, 54, 358, 1452)), ("front", front, (400, 318, 186, 250)),
              ("happy", happy, fbox), ("wow", wow, fbox)]
    T, rig = pack(layers, 908); save(T, "bulan-hoodie.webp")
    return {"size": [W, H], "tex": "bulan-hoodie.webp", "texSize": [T.shape[1], T.shape[0]], "layers": rig, "lids": {
        "n": [lid([(424,253),(428,247),(435,242),(443,239.5),(450,238.5),(457,238.5),(462,240.5),(467,245)],
                  [(424,255),(430,254),(436,249),(442,246),(450,245.5),(458,245.5),(463,247),(467,248)],
                  [(424,256),(430,259),(436,263),(443,266),(450,266.5),(458,265.5),(464,262),(467,259)], 10, SKIN),
              lid([(508,231),(514,226.5),(520,223.5),(528,221.5),(537,220.5),(545,222),(551,224.5),(557,228)],
                  [(508,238),(513,234),(519,230.5),(528,228.5),(537,228.5),(545,229.5),(551,231.5),(557,232)],
                  [(508,240),(514,246),(521,250.5),(530,251),(540,250.5),(546,248.5),(551,243),(557,236)], 9, SKIN)],
        "w": [lid([(425,255),(430,246),(435,240),(441,236),(448,234),(455,235),(461,238.5),(467,245)],
                  [(425,257),(430,257),(434,249),(440,243),(447,241),(454,242),(460,244),(467,249)],
                  [(425,258),(432,263),(438,267),(446,270),(454,270),(461,267),(467,261)], 10, SKIN),
              lid([(507,234),(512,226.5),(519,220.5),(527,217.5),(535,217.5),(543,220.5),(550,226),(556,231)],
                  [(507,238),(512,232),(518,227.5),(526,224.5),(534,224.5),(542,228),(549,233),(556,236)],
                  [(507,240),(513,248),(520,253),(529,254.5),(538,253.5),(544,250.5),(550,244),(556,238)], 10, SKIN)]}}

def madu():
    A = load("img/pets/pet-madu.webp"); Hp = load("img/pets/pet-madu_happy.webp"); H, W = A.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W]; al = A[..., 3]
    # 笑顔の絵の頭を、ふつうの絵の頭に重ねる（鼻・額・ほおの形で位置合わせ）
    gray = lambda I: cv2.cvtColor(I[..., :3].astype(np.uint8), cv2.COLOR_RGB2GRAY)
    m = np.zeros((H, W), np.uint8); m[150:470, 200:540] = 255
    for c in ((333, 330, 50, 42), (463, 325, 40, 42), (420, 415, 60, 40)): cv2.ellipse(m, c[:2], c[2:], 0, 0, 360, 0, -1)
    M = np.array([[1, 0, 8], [0, 1, 3]], np.float32)
    cc, M = cv2.findTransformECC(gray(A), gray(Hp), M, cv2.MOTION_AFFINE, (3, 200, 1e-6), m, 5)
    print("madu 位置合わせ", round(cc, 4), M.round(3).tolist())
    Hp = cv2.warpAffine(Hp, M, (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    # しっぽ：体のふちの線の外がわ
    E = [(690, 676), (700, 689), (720, 697), (745, 701), (770, 703), (790, 703), (815, 698), (840, 690), (862, 686), (880, 688)]
    ys = np.arange(E[0][0], E[-1][0]); xs = np.interp(ys, *zip(*E)); lum = A[..., :3].mean(2)
    out = []
    for y, x in zip(ys, xs):
        c = np.arange(int(x) - 5, int(x) + 6); out.append(c[(lum[y, c] + 3 * abs(c - x)).argmin()])
    out = ndi.gaussian_filter1d(np.array(out, float), 2) + 1.5
    tz = poly(A.shape, [(692, 520), (860, 520), (860, 700), (712, 700), (704, 620), (692, 590)])
    for y, x in zip(ys, out):
        x = int(round(x if y > 764 else max(x + 3, 706))); tz[y, :x] = False; tz[y, x:860] = True
    tz[862:] = False
    tail = A.copy(); tail[..., 3] = al * tz
    good = tz & (al > 240) & (lum > 120)
    under = ~tz & (xx > 655) & (xx < 712) & (yy > 772) & (yy < 848) & (al > 200)
    tail[under, :3] = cv2.GaussianBlur(fill_from(A[..., :3], good), (0, 0), 2)[under]; tail[under, 3] = 255
    # 首かざりの本
    cz = poly(A.shape, [(341,524),(356,524),(362,546),(372,552),(364,592),(350,608),(312,592),(312,582),(330,546),(338,540)])
    charm = A.copy(); charm[..., 3] = al * soft(cz, .8)
    B = A.copy(); hole = ndi.binary_dilation(cz, iterations=3) & (yy > 530)
    B = inpaint(B, hole, 6); B[..., 3] = al * soft(~tz, .5) * ~tz
    fbox = (280, 276, 224, 180)
    happy = face_patch(A, Hp, fbox, [(333, 330, 44, 36), (463, 325, 34, 36), (418, 415, 44, 30)])
    layers = [("tail", tail, (652, 520, 200, 356)), ("body", B, (178, 140, 540, 832)), ("charm", charm, (306, 518, 72, 96)), ("happy", happy, fbox)]
    T, rig = pack(layers, 776); save(T, "pet-madu.webp")
    return {"size": [W, H], "tex": "pet-madu.webp", "texSize": [T.shape[1], T.shape[0]], "layers": rig, "lids": {
        "n": [lid([(297,325),(302,316),(310,307.5),(320,301.5),(332,299.5),(344,301.5),(354,308.5),(362,320),(371,342)],
                  [(297,331),(302,329),(306,319),(312,312),(320,308),(332,306),(344,308),(353,314),(360,328),(371,347)],
                  [(297,335),(304,346),(312,353),(322,358),(333,359.5),(344,358),(354,353),(362,347),(371,349)], 11, (243, 216, 182)),
              lid([(436,325),(440,310),(447,300),(456,295.5),(464,294.5),(472,297),(480,303),(486,312),(490,325)],
                  [(436,340),(440,322),(445,310),(453,303),(461,301),(470,302.5),(478,308),(484,319),(490,331)],
                  [(436,342),(441,346),(450,350),(461,352),(472,350),(480,345),(486,338),(490,332)], 10, (243, 216, 182))]}}

if __name__ == "__main__":
    rigs = {"bulan": bulan(), "madu": madu()}
    (OUT / "rigs.js").write_text("/* tools/motion/build.py が作るファイル。手で直さない */\nwindow.MOTION_RIGS = " + json.dumps(rigs, separators=(",", ":")) + ";\n")
    for f in sorted(OUT.iterdir()): print(f.name, f.stat().st_size // 1024, "KB")

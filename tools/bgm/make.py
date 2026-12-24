"""月下図書室の BGM をつくる台本。音はぜんぶ計算で作っている（録音・素材・音楽生成 AI は使っていない）。

    python3 make.py 出力フォルダ [曲の名前 ...]      # numpy だけで動く。WAV（48kHz ステレオ）を書き出す

曲は「和音の表」と「メロディの表」でできている。直したいときは、下の TRACKS の関数を書きかえる。
WebM への変換と音量のそろえ方は README.md。
"""
import re, sys, wave
from functools import lru_cache
import numpy as np

SR = 48000
STEP = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def midi(name):
    m = re.fullmatch(r"([A-G])([#b]?)(-?\d)", name)
    return 12 * (int(m[3]) + 1) + STEP[m[1]] + {"#": 1, "b": -1, "": 0}[m[2]]


def hz(m):
    return 440 * 2 ** ((m - 69) / 12)


def fade(n, a, r):
    """立ち上がり a 秒・終わり r 秒のなめらかなふち"""
    e = np.ones(n)
    na, nr = min(n, max(1, int(a * SR))), min(n, max(1, int(r * SR)))
    e[:na] *= .5 - .5 * np.cos(np.pi * np.arange(na) / na)
    e[-nr:] *= .5 + .5 * np.cos(np.pi * np.arange(nr) / nr)
    return e


# ---------- 楽器（1音 = ステレオの波形） ----------
def pan(x, p):
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)])


@lru_cache(None)
def piano(m, v, dur):
    """フェルトをはさんだような、こもった小さなピアノ"""
    f = hz(m); ring = min(7.0, dur + 1.2); t = np.arange(int(ring * SR)) / SR
    rng = np.random.default_rng(m * 7 + 1)
    B = 0.0003 * 2 ** ((m - 60) / 14)              # 弦の硬さ（倍音がわずかに高くなる）
    base = 5.5 * 2 ** ((60 - m) / 20)              # 低い音ほど長くのびる
    cut = 900 + 1500 * v + f * .7
    out = np.zeros((2, len(t)))
    for k in range(1, 15):
        fk = f * k * np.sqrt(1 + B * k * k)
        if fk > 7000: break
        a = k ** -1.15 * np.exp(-(fk / cut) ** 1.1) * (.35 + .65 * abs(np.sin(np.pi * k / 7.6)))
        d = base / (1 + .55 * (k - 1))
        env = .72 * np.exp(-t / (d * .28)) + .28 * np.exp(-t / d)    # 速い減りと、長い余韻
        for s, det in ((0, -.35), (1, .4)):
            fd = fk * 2 ** (det / 1200)
            out[s] += a * env * np.sin(2 * np.pi * fd * t + rng.uniform(0, .6))
            out[1 - s] += .45 * a * env * np.sin(2 * np.pi * fd * t + rng.uniform(0, .6))
    n = int(.05 * SR)                              # ハンマーのやわらかい「こと」
    thump = np.convolve(rng.standard_normal(n), np.hanning(90) / 45, "same") * np.exp(-np.arange(n) / (.010 * SR))
    out[:, :n] += .05 * thump
    out *= fade(len(t), .006, min(1.1, ring * .6)) * v
    p = np.clip((m - 64) / 60, -.35, .35)
    return out * np.array([[np.cos((p + 1) * np.pi / 4)], [np.sin((p + 1) * np.pi / 4)]]) * 1.2


@lru_cache(None)
def musicbox(m, v, dur):
    """オルゴール。高い金属の響きは早く消える"""
    f = hz(m); t = np.arange(int(3.6 * SR)) / SR
    x = np.zeros(len(t))
    for r, a, d in ((1, 1, 1.5), (2.0, .16, .9), (3.01, .07, .5), (5.4, .10 * v, .16), (8.9, .035 * v, .06)):
        if f * r < 9000: x += a * np.exp(-t / (d * 2 ** ((72 - m) / 30))) * np.sin(2 * np.pi * f * r * t)
    return pan(x * fade(len(t), .003, .8) * v * .7, np.clip((m - 76) / 30, -.45, .45))


@lru_cache(None)
def epiano(m, v, dur):
    """やわらかいエレピ。強くひくほど、すこしだけ金属っぽくなる"""
    f = hz(m); ring = min(6, dur + .5); t = np.arange(int(ring * SR)) / SR
    d = 2.6 * 2 ** ((60 - m) / 26)
    body = np.sin(2 * np.pi * f * t + (.75 * v + .15) * np.exp(-t / .7) * np.sin(2 * np.pi * f * t))
    tine = .07 * v * np.exp(-t / .10) * np.sin(2 * np.pi * f * 7 * t) if f * 7 < 7000 else 0
    x = (body + tine) * np.exp(-t / d) * fade(len(t), .008, .4) * v * .6
    tr = .13 * np.sin(2 * np.pi * 1.6 * t)          # 左右にゆっくりゆれる
    return np.stack([x * (1 + tr), x * (1 - tr)]) * .7


@lru_cache(None)
def pad(m, v, dur):
    """息のように出入りする、うすい弦の音"""
    f = hz(m); rel = 2.4; t = np.arange(int((dur + rel) * SR)) / SR
    rng = np.random.default_rng(m)
    out = np.zeros((2, len(t)))
    bright = 750 + 250 * np.sin(2 * np.pi * .07 * t + m)
    for s in (0, 1):
        for det in (-6, 1, 7):
            fd = f * 2 ** ((det + (1.5 if s else -1.5)) / 1200); ph = rng.uniform(0, 6.28, 9)
            vib = .8 * np.sin(2 * np.pi * (.17 + .05 * s) * t + ph[0])
            for k in range(1, 9):
                if fd * k < 3500:
                    out[s] += np.exp(-(fd * k / bright)) / k ** .8 * np.sin(2 * np.pi * fd * k * t + ph[k] + vib * .5 * k ** .5)
    return out * fade(len(t), min(1.8, dur * .5), rel) * v * .3


@lru_cache(None)
def bass(m, v, dur):
    f = hz(m); t = np.arange(int((dur + .25) * SR)) / SR
    # スマホの小さいスピーカーでも低音の動きがわかるよう、倍音を少し足す
    x = np.sin(2 * np.pi * f * t) + .32 * np.sin(4 * np.pi * f * t) + .12 * np.sin(6 * np.pi * f * t) * np.exp(-t / .5)
    return pan(x * np.exp(-t / 2.6) * fade(len(t), .018, .22) * v * .6, 0)


@lru_cache(None)
def drum(kind, v, seed):
    rng = np.random.default_rng(seed)
    if kind == "kick":
        t = np.arange(int(.35 * SR)) / SR
        x = np.sin(2 * np.pi * (52 * t + 2.2 * (1 - np.exp(-t / .03)))) * np.exp(-t / .11)
        return pan(x * fade(len(t), .004, .1) * v, 0)
    n = int((.22 if kind == "rim" else .09) * SR); t = np.arange(n) / SR
    w = rng.standard_normal(n + 64)
    if kind == "rim":                               # ブラシでなでるような、こもった音
        x = np.convolve(w, np.hanning(17) / 8, "same")[:n] * np.exp(-t / .055) + .5 * np.sin(2 * np.pi * 210 * t) * np.exp(-t / .03)
        return pan(x * fade(n, .006, .1) * v * .5, .08)
    x = (np.convolve(w, np.hanning(5) / 2, "same") - np.convolve(w, np.hanning(15) / 7, "same"))[:n]
    return pan(x * np.exp(-t / .022) * fade(n, .004, .04) * v * .4, -.25)


# ---------- 部屋の響き ----------
def reverb(x, secs, dark, seed=5, pre=.028):
    """高い音ほど早く消える、広い図書室の響き（ノイズでつくった残響をかけあわせる）"""
    n = int(secs * 1.3 * SR); t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    N = 1 << int(np.ceil(np.log2(x.shape[1] + n)))
    out = np.zeros((2, x.shape[1] + n))
    fr = np.fft.rfftfreq(n, 1 / SR)
    edges = [120, 300, 700, 1500, 3000, 6000, 11000]
    times = [secs * .9, secs, secs * .9, secs * .7, secs * .45, secs * .25]
    for ch in (0, 1):
        ir = np.zeros(n); W = np.fft.rfft(rng.standard_normal(n))
        for (lo, hi), rt in zip(zip(edges, edges[1:]), times):
            ir += np.fft.irfft(W * ((fr >= lo) & (fr < hi)) * np.exp(-lo / dark), n) * np.exp(-6.9 * t / rt)
        ir *= 1 - np.exp(-t / .03)                  # はじめはふわっと
        ir = np.roll(ir, int(pre * SR)); ir[:int(pre * SR)] = 0
        ir /= np.sqrt((ir ** 2).sum())
        out[ch] = np.fft.irfft(np.fft.rfft(x[ch], N) * np.fft.rfft(ir, N), N)[:out.shape[1]]
    return out


def eq(x, lowcut, soft, air=1.8):
    """低すぎる音をけずり、高い音をまるくする。スマホのスピーカーでもメロディが聞こえるよう、700Hz あたりから上を少し持ち上げる"""
    N = 1 << int(np.ceil(np.log2(x.shape[1] + SR)))
    f = np.fft.rfftfreq(N, 1 / SR); f[0] = 1e-3
    H = (1 / np.sqrt(1 + (lowcut / f) ** 4)) / np.sqrt(1 + (f / soft) ** 4)
    H *= 1 + (air - 1) / (1 + (700 / f) ** 2)
    return np.fft.irfft(np.fft.rfft(x, N) * H, N)[:, :x.shape[1]]


# ---------- 楽譜 ----------
class Song:
    def __init__(self, bpm, beats_per_bar, seed):
        self.b, self.bar, self.rng = 60 / bpm, beats_per_bar, np.random.default_rng(seed)
        self.notes, self.swing, self.rit = [], 0, None

    def time(self, beat):
        whole, frac = divmod(beat, 1)
        if self.swing and abs(frac - .5) < 1e-6: beat = whole + .5 + self.swing
        if self.rit and beat > self.rit[0]:         # おわりはだんだんゆっくり
            d = beat - self.rit[0]; beat += self.rit[1] * d * d
        return beat * self.b + 1.0

    def add(self, inst, m, beat, dur, v, wet, human=.012):
        m = midi(m) if isinstance(m, str) and m[0] in STEP else m
        t = self.time(beat) + self.rng.normal(0, human)
        v = round(float(np.clip(v * (1 + self.rng.normal(0, .07)), .02, 1)), 2)
        self.notes.append((max(0, t), inst, m, v, dur, wet))

    def melody(self, inst, start, text, v, wet, oct=0):
        """ "A4:1 C5:1.5 -:2" … 音の名前:拍。- は休み。山のところを少し強く"""
        beat = start
        seq = [(p.split(":")[0], float(p.split(":")[1])) for p in text.replace("|", " ").split()]
        tops = [midi(n) for n, _ in seq if n != "-"]; lo, hi = min(tops), max(tops)
        for n, d in seq:
            if n != "-":
                m = midi(n) + oct
                self.add(inst, m, beat, d * self.b, v * (.8 + .25 * (midi(n) - lo) / max(1, hi - lo)), wet)
            beat += d
        return beat

    def render(self, wet_secs, dark, wet_gain, lowcut=62, soft=7500):
        end = max(t + (d if isinstance(d, float) else 1) for t, *_, d, _ in self.notes) + 10
        dry, send = np.zeros((2, int(end * SR))), np.zeros((2, int(end * SR)))
        for t, inst, m, v, dur, wet in self.notes:
            w = inst(m, v, dur if inst is drum else round(dur, 2)); i = int(t * SR); w = w[:, :dry.shape[1] - i]
            dry[:, i:i + w.shape[1]] += w * (1 - .45 * wet); send[:, i:i + w.shape[1]] += w * wet
        r = reverb(send, wet_secs, dark)
        dry = np.pad(dry, ((0, 0), (0, r.shape[1] - dry.shape[1]))) + wet_gain * r
        x = eq(dry, lowcut, soft)
        x = np.tanh(x / np.abs(x).max() * 1.1) / np.tanh(1.1)      # 山をほんの少しまるめる
        loud = np.where(np.abs(x).max(0) > 10 ** (-58 / 20))[0]
        x = x[:, :min(x.shape[1], loud[-1] + SR // 2)]
        return x * fade(x.shape[1], .02, 2.5) * .7


# ---------- 曲 ----------
def lamp():
    """1. ランプのとなり … ゆれるエレピと、くぐもった小さなビート。変ホ長調・ハ短調"""
    s = Song(70, 4, 33); s.swing = .11
    Ab, Gm, Cm, Bbm, Eb = ("Ab1", "G3 C4 Eb4 G4"), ("G1", "F3 Bb3 D4 G4"), ("C2", "Eb3 Bb3 D4 G4"), ("Bb1", "F3 Ab3 Db4 F4"), ("Eb2", "G3 Db4 F4 G4")
    Fm, Bb7, EbM, G7 = ("F1", "Eb3 Ab3 C4 G4"), ("Bb1", "D3 Ab3 C4 G4"), ("Eb2", "D3 G3 Bb3 F4"), ("G1", "F3 B3 Eb4 G4")
    A = [Ab, Gm, Cm, (Bbm, Eb), Ab, G7, Cm, Cm]
    B = [Fm, Bb7, EbM, Cm, Fm, Gm, Ab, (Bb7, G7)]
    form = [Ab, Gm, Cm, Cm] + A + A + B + A + [Ab, Gm, Cm, (Bbm, Eb), Ab, Gm, Ab, EbM]
    n_bars = len(form); s.rit = (n_bars * 4 - 6, .02)
    for i, c in enumerate(form):
        halves = c if isinstance(c[0], tuple) else (c,); last = i == n_bars - 1
        for h, (root, up) in enumerate(halves):
            b = i * 4 + h * 2; L = 4 / len(halves); up = up.split()
            for k, n in enumerate(up): s.add(epiano, n, b + .03 * k, (L * .93 + (2 if last else 0)) * s.b, .30, .4, .006)
            if len(halves) == 1 and not last:
                for k in (1, 2): s.add(epiano, up[k], b + 2.5, 1.2 * s.b, .17, .4)
            if i >= 4 and not last:
                s.add(bass, root, b, L * .55 * s.b, .46, .06)
                if L == 4:
                    s.add(bass, midi(root) + 7, b + 2.5, .5 * s.b, .28, .06); s.add(bass, root, b + 3, .8 * s.b, .32, .06)
            elif last: s.add(bass, root, b, 4., .4, .1)
            if 20 <= i < 28 or i >= 36:
                for n in up[1:]: s.add(pad, n, b, L * s.b + (2 if last else 0), .07, .6, 0)
        if 6 <= i < n_bars - 4 and i not in (19, 27):             # 小さなビート。つなぎ目では休む
            b = i * 4
            for x, v in ((0, .30), (2.5, .22)): s.add(drum, "kick", b + x, i % 3, v, .08, .006)
            for x in (1, 3): s.add(drum, "rim", b + x, 10 + (i + x) % 4, .17, .3, .008)
            for x in range(8): s.add(drum, "hat", b + x / 2, 20 + (i + x) % 7, .05 + .035 * (x % 2), .15, .008)
    m1 = "-:.5 G5:.5 Eb5:1 C5:2 | D5:1.5 Bb4:.5 G4:2 | -:.5 G4:.5 Bb4:.5 D5:.5 Eb5:2 | F5:1 Db5:1 Bb4:2 | -:.5 C5:.5 Eb5:.5 G5:.5 G5:2 | F5:1 Eb5:1 B4:2 | C5:3 -:1 | -:4"
    m2 = "-:.5 G5:.5 Eb5:1 C5:2 | D5:1 F5:1 D5:2 | Eb5:1.5 D5:.5 Bb4:1 G4:1 | Ab4:1 Bb4:1 Db5:2 | -:.5 C5:.5 Eb5:.5 G5:.5 Bb5:2 | G5:1 F5:1 Eb5:1 B4:1 | C5:3 -:1 | -:2 G4:1 Bb4:1"
    m3 = "C5:1.5 Eb5:.5 G5:2 | F5:1 D5:1 C5:2 | Bb4:1 D5:1 F5:2 | Eb5:3 D5:1 | C5:1.5 Eb5:.5 Ab5:2 | G5:1 F5:1 D5:2 | Eb5:2 C5:2 | D5:2 B4:2"
    s.melody(epiano, 16, m1, .42, .55)
    s.melody(epiano, 48, m2, .42, .55)
    s.melody(piano, 80, m3, .50, .5)
    s.melody(epiano, 112, m1, .40, .55)
    s.melody(musicbox, 112, "-:4 | -:3 F5:.5 G5:.5 | -:4 | -:4 | -:4 | -:4 | -:1 G5:1 Bb5:1 D6:1 | -:4", .16, .8)
    s.melody(piano, 144, "-:.5 G5:.5 Eb5:1 C5:2 | D5:4 | -:.5 G4:.5 Bb4:.5 D5:.5 Eb5:2 | F5:2 Db5:2 | C5:4 | D5:2 Bb4:2 | C5:4 | -:1 D5:1 F5:1 Bb5:1", .36, .6)
    return s.render(2.8, 4200, .5, soft=5200)


def lofi(s, form, groups, fill, beat_from, beat_to, rests, stab):
    """「ランプのとなり」の仲間に共通の伴奏。エレピの和音・ベース・小さなビート
    stab: 和音をきざむ位置（拍）と強さ。groups: うすい弦を入れる小節"""
    n_bars = len(form)
    for i, c in enumerate(form):
        halves = c if isinstance(c[0], tuple) else (c,); last = i == n_bars - 1
        for h, (root, up) in enumerate(halves):
            b = i * 4 + h * 2; L = 4 / len(halves); up = up.split()
            for k, n in enumerate(up): s.add(epiano, n, b + .03 * k, (L * .9 + (2 if last else 0)) * s.b, .29, .35, .006)
            if L == 4 and not last:
                for x, v in stab:
                    for n in up[1:3]: s.add(epiano, n, b + x, .7 * s.b, v, .35)
            if last: s.add(bass, root, b, 4., .38, .1)
            elif i >= fill:
                s.add(bass, root, b, L * .5 * s.b, .44, .06)
                if L == 4:
                    s.add(bass, midi(root) + 7, b + 2.5, .45 * s.b, .27, .06); s.add(bass, midi(root) + 12, b + 3.5, .4 * s.b, .24, .06)
            if i in groups:
                for n in up[1:]: s.add(pad, n, b, L * s.b + (2 if last else 0), .06, .6, 0)
        if beat_from <= i < beat_to and i not in rests:
            b = i * 4
            for x, v in ((0, .30), (1.5, .14) if i % 2 else (2, .16), (2.5, .22)): s.add(drum, "kick", b + x, i % 3, v, .08, .006)
            for x in (1, 3): s.add(drum, "rim", b + x, 10 + (i + x) % 4, .19, .3, .008)
            for x in range(8): s.add(drum, "hat", b + x / 2, 20 + (i + x) % 7, .055 + .04 * (x % 2), .15, .008)


def cocoa():
    """2. ココアの湯気 … ヘ長調。ほっとする、あたたかい曲"""
    s = Song(76, 4, 44); s.swing = .10
    F9, Am7, Bb9, Gm7, D7 = ("F1", "E3 A3 C4 G4"), ("A1", "G3 C4 E4 G4"), ("Bb1", "F3 A3 C4 D4"), ("G1", "F3 Bb3 D4 F4"), ("D2", "F#3 C4 E4 A4")
    C = (("C2", "F3 Bb3 D4 G4"), ("C2", "E3 Bb3 D4 G4"))
    A = [F9, Am7, Bb9, C, F9, D7, Gm7, C]
    B = [Bb9, Am7, Gm7, F9, Bb9, (Am7, D7), Gm7, C]
    form = [F9, Bb9, F9, C] + A + A + B + A + [F9, Am7, Bb9, C, F9, Bb9, F9]
    s.rit = (len(form) * 4 - 6, .02)
    lofi(s, form, range(20, 43), 4, 4, len(form) - 3, (11, 27), ((1.5, .15), (2.5, .18)))
    m1 = "-:.5 A4:.5 C5:.5 D5:.5 C5:2 | -:.5 G4:.5 C5:.5 E5:.5 D5:1 C5:1 | D5:1.5 C5:.5 A4:2 | G4:1.5 A4:.5 C5:1 D5:1 | -:.5 A4:.5 C5:.5 F5:.5 E5:1 C5:1 | E5:.5 D5:.5 C5:1 A4:2 | Bb4:1 D5:1 F5:1.5 D5:.5 | D5:1 C5:1 G4:2"
    m2 = "-:.5 A4:.5 C5:.5 D5:.5 C5:1 A5:1 | G5:1 E5:1 D5:.5 C5:1.5 | D5:1.5 F5:.5 A4:2 | G4:1.5 A4:.5 C5:1 D5:1 | -:.5 A4:.5 C5:.5 F5:.5 E5:1 G5:1 | F#5:1 E5:.5 D5:.5 A4:2 | Bb4:1 D5:1 F5:1.5 D5:.5 | D5:1 E5:1 C5:2"
    s.melody(epiano, 16, m1, .42, .5)
    s.melody(epiano, 48, m2, .43, .5)
    s.melody(piano, 80, "D5:1 F5:1 A5:2 | G5:1 E5:1 C5:2 | Bb4:1 D5:1 F5:1 D5:1 | C5:3 A4:1 | D5:1 F5:1 A5:1 G5:1 | E5:2 D5:1 F#5:1 | G5:2 F5:1 D5:1 | C5:1 D5:1 E5:2", .52, .45)
    s.melody(epiano, 112, m2, .42, .5)
    s.melody(musicbox, 112, "-:4 | -:4 | -:3 F5:.5 A5:.5 | -:4 | -:4 | -:4 | -:4 | -:3 G5:.5 C6:.5", .17, .75)
    s.melody(piano, 144, "-:.5 A4:.5 C5:.5 D5:.5 C5:2 | E5:2 D5:1 C5:1 | D5:1.5 C5:.5 A4:2 | G4:2 C5:2 | A4:4 | -:1 D5:1 F5:1 A5:1 | G5:4", .40, .55)
    return s.render(2.4, 4800, .42, soft=6200)


def shiori():
    """3. ねこのしおり … ト長調。すこし足どりの軽い、きまぐれな曲"""
    s = Song(82, 4, 55); s.swing = .12
    G9, Bm7, C9, Em7, Am7, E7 = ("G1", "F#3 B3 D4 A4"), ("B1", "F#3 A3 D4 F#4"), ("C2", "E3 G3 B3 D4"), ("E2", "G3 B3 D4 G4"), ("A1", "G3 C4 E4 G4"), ("E2", "G#3 D4 F#4 B4")
    D = (("D2", "G3 C4 E4 A4"), ("D2", "F#3 C4 E4 A4"))
    A = [C9, Bm7, Am7, G9, C9, (Bm7, E7), Am7, D]
    B = [Em7, Bm7, C9, G9, Em7, Bm7, Am7, D]
    form = [C9, Bm7, C9, D] + A + A + B + A + [C9, Bm7, Am7, G9, C9, D, G9]
    s.rit = (len(form) * 4 - 6, .02)
    lofi(s, form, range(20, 43), 4, 4, len(form) - 3, (19, 27), ((1, .13), (2.5, .19), (3.5, .12)))
    m1 = "-:.5 B4:.5 D5:1 E5:.5 D5:1.5 | F#5:1 D5:1 A4:2 | -:.5 C5:.5 E5:.5 G5:.5 E5:2 | D5:1.5 B4:.5 A4:2 | -:.5 B4:.5 D5:1 G5:.5 E5:1.5 | F#5:1 D5:1 E5:1 B4:1 | C5:1 E5:1 G5:1 E5:1 | D5:1 E5:1 A4:2"
    s.melody(epiano, 16, m1, .42, .5)
    s.melody(musicbox, 16, "-:4 | -:3 A5:.5 F#5:.5 | -:4 | -:2 B5:.5 D6:.5 -:1 | -:4 | -:4 | -:4 | -:2 A5:.5 F#5:.5 D5:1", .17, .7)
    s.melody(epiano, 48, m1, .42, .5)
    s.melody(musicbox, 48, "-:4 | -:4 | -:4 | -:2 D6:.5 B5:.5 G5:1 | -:4 | -:4 | -:4 | -:4", .17, .7)
    s.melody(piano, 80, "G5:1.5 F#5:.5 D5:2 | B4:1 D5:1 F#5:2 | E5:1.5 D5:.5 B4:2 | D5:3 B4:1 | G5:1.5 F#5:.5 B5:2 | A5:1 F#5:1 D5:2 | C5:1 E5:1 G5:2 | A5:1 G5:1 F#5:2", .50, .45)
    s.melody(epiano, 112, m1, .42, .5)
    s.melody(musicbox, 112, m1, .13, .75, 12)
    s.melody(piano, 144, "-:.5 B4:.5 D5:1 E5:2 | F#5:2 D5:2 | C5:1 E5:1 G5:2 | D5:4 | -:.5 B4:.5 D5:1 E5:2 | E5:2 A4:2 | B4:4", .40, .55)
    return s.render(2.2, 5000, .40, soft=6500)


TRACKS = {"lamp": lamp, "cocoa": cocoa, "shiori": shiori}

if __name__ == "__main__":
    out, names = sys.argv[1], sys.argv[2:] or list(TRACKS)
    for n in names:
        x = TRACKS[n]()
        with wave.open(f"{out}/{n}.wav", "wb") as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
            w.writeframes((np.clip(x, -1, 1).T * 32767).astype("<i2").tobytes())
        print(n, f"{x.shape[1] / SR:.1f}秒")

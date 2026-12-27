# Original score in D for "The Bear Who Joined the Army": krakowiak-style accordion dance, horns and field drums, a lumbering tuba walk for the bear.
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, pan, place, dbg, make_ir, convolve_st, integrated, hp, lp, bp, fades, phase
import instruments as I

DUR = 1900 / 30
N = ns(DUR)
F = I.m2f
fr = lambda f: (f + 10) / 30  # frames are story frames; the video starts 10 frames earlier
R = rng(1942)
_r = lambda: rng(int(R.integers(1 << 30)))
_S = [("line", -10, -9.5), ("real", 107, -10.5), ("book", 148, -11), ("road", 212, -10), ("boy", 293, -12), ("bought", 351, -11), ("name", 380, -10), ("milk", 412, -12), ("grow", 498, -9.5), ("wrestle", 556, -9), ("salute", 588, -9.5), ("sleep", 612, -13), ("beer", 661, -9.5), ("smoke", 730, -11), ("ate", 773, -12), ("sail", 820, -9.5), ("nopets", 887, -12),
      ("sign", 957, -11), ("notpet", 997, -11.5), ("private", 1032, -9.5), ("cassino", 1080, -10), ("haul", 1132, -10.5), ("join", 1200, -10.5), ("carry", 1257, -9.5), ("comrade", 1306, -12), ("empty", 1342, -11.5), ("rest", 1384, -11.5), ("corporal", 1444, -10), ("badge", 1481, -9.5), ("sleeve", 1520, -10), ("zoo", 1557, -11.5), ("friends", 1632, -12), ("polish", 1682, -11.5), ("throw", 1744, -11), ("eat", 1804, -10.5)]
SECTIONS = [(n, fr(f), fr(_S[i + 1][1]) if i + 1 < len(_S) else DUR, lv) for i, (n, f, lv) in enumerate(_S)]
# the dance: (eighth, length, midi); eight bars of 4/4, syncopated like a krakowiak
TUNE = [(0, 1, 74), (1, 2, 78), (3, 1, 76), (4, 2, 74), (6, 2, 69), (8, 1, 71), (9, 2, 74), (11, 1, 76), (12, 2, 79), (14, 2, 78), (16, 1, 76), (17, 2, 79), (19, 1, 78), (20, 2, 76), (22, 2, 73), (24, 2, 74), (26, 2, 78), (28, 4, 74),
        (32, 1, 78), (33, 2, 81), (35, 1, 79), (36, 2, 78), (38, 2, 74), (40, 1, 79), (41, 2, 83), (43, 1, 81), (44, 2, 79), (46, 2, 76), (48, 1, 76), (49, 2, 78), (51, 1, 79), (52, 2, 81), (54, 2, 73), (56, 2, 74), (58, 1, 78), (59, 1, 76), (60, 4, 74)]
MINOR = {78: 77, 71: 70, 83: 82}
# the bear's walk: low, heavy, content
STRUT = [(0, 1, 38), (2, 1, 45), (3, 1, 44), (4, 1, 45), (6, 1, 41), (7, 1, 42), (8, 1, 38), (10, 1, 33), (11, 1, 37), (12, 2, 38)]
CH = {"D": (38, [62, 66, 69]), "G": (43, [62, 67, 71]), "A7": (45, [61, 67, 69]), "Bm": (47, [62, 66, 71]), "Dm": (38, [62, 65, 69]), "Gm": (43, [62, 67, 70]), "Bb": (46, [62, 65, 70])}


def reed(fs, d, v, r):
    """squeezebox: two slightly detuned reeds per note, bellows swell"""
    n = ns(d + .05); t = np.arange(n) / SR; x = sum(signal.sawtooth(phase(np.full(n, f * k))) * .5 + .3 * signal.square(phase(np.full(n, f * k))) for f in fs for k in (.9975, 1.0035))
    return fades(peak(lp(x, 3400)) * v / len(fs) * (.75 + .25 * np.minimum(1, t / .08)), .012, .05)
def peak(x): return x + .6 * bp(x, 900, 1900)
def bass(f, d, v, r): return fades(np.tanh(1.5 * I.pluck(f, v, r, dur=max(.2, d), bright=.3, pos=.25)), .001, .03)
def kick(v): t = tt(.22); return np.sin(phase(50 + 80 * np.exp(-t / .018))) * np.exp(-t / .08) * v
def shaker(v, r): t = tt(.09); return hp(r.standard_normal(len(t)), 5500) * np.exp(-((t - .02) / .022) ** 2) * v


class Band:
    def __init__(self): self.tr = {}
    def add(self, name, x, t, p=0.0, g=1.0):
        if t < DUR - .02: place(self.tr.setdefault(name, np.zeros((2, N))), pan(x, p) if np.ndim(x) == 1 else x, t, g)


def build():
    b = Band()
    sq = lambda t, ms, d=.2, v=.8: b.add("reed", reed([F(m) for m in ms], d, v, _r()), t, .22)
    ch = lambda t, ms, d=.09, v=.6: b.add("chop", reed([F(m) for m in ms], d, v, _r()), t, .3)
    pl = lambda t, m, v=.6, d=.45, p=-.25, br=.75: b.add("pluck", I.pluck(F(m), v, _r(), dur=d, bright=br), t, p)
    bs = lambda t, m, d=.25, v=.85: b.add("bass", bass(F(m), d, v, _r()), t)
    tuba = lambda t, m, v=.6, d=.2: b.add("tuba", I.brass(F(m), d, v, _r(), "tuba"), t, -.1)
    horn = lambda t, ms, v=.6, d=.3, fall=0.: [b.add("horn", I.brass(F(m), d, v, _r(), "horn", scoop=-12, fall=fall), t, (m - 64) / 24) for m in ms]
    stab = lambda t, ms, v=.75, d=.18: [b.add("stab", I.brass(F(m), d, v, _r(), "stab"), t, (m - 60) / 22) for m in ms]
    gl = lambda t, m, v=.5, d=1.0: b.add("glock", I.glock(F(m), v, _r(), dur=d), t, -.35)
    vb = lambda t, m, v=.5, d=1.4: b.add("vibes", I.vibes(F(m), v, _r(), dur=d), t, .25)
    box = lambda t, m, v=.6: b.add("musicbox", I.musicbox(F(m), v, _r()), t, .15)
    snare = lambda t, v: b.add("snare", I.snare(v, _r()), t, .05)
    kk = lambda t, v=.9: b.add("kick", kick(v), t)
    sh = lambda t, v=.5: b.add("shaker", shaker(v, _r()), t, .4)
    cym = lambda t, v=.35, d=1.4: b.add("cymbal", I.cymbal(v, _r(), dur=d), t)
    timp = lambda t, m, v=.7: b.add("timpani", I.timpani(F(m), v, _r(), dur=1.2), t)
    pad = lambda t0, t1, ms, v=.5, a=.3: b.add("pad", I.pad([F(m) for m in ms], t1 - t0, v, _r(), att=a, rel=.3), t0)
    whis = lambda t0, a, z, e, tr=0, v=.7: (lambda r: b.add("whistle", r[1], r[0], -.1))(I.whistle([(t0 + (p - a) * e, d * e, m + tr, v) for p, d, m in TUNE if a <= p < z], _r()))

    fife = lambda t, m, d, v=.7: b.add("fife", I.fife(F(m + 12), d, v, _r()), t, -.2)

    def march(t0, end, chords, e=.135, v=.8, drums=2, low="tuba", chop=True):
        """2-beat march: low note on 1 and 3, chops on 2 and 4, field-drum pattern (drums 0..2)"""
        i = 0
        while t0 + i * e < end - .04:
            t = t0 + i * e; root, ms = CH[chords[(i // 8) % len(chords)]]; k = i % 8
            if k in (0, 4): (tuba(t, root - (5 if k == 4 else 0) + (12 if root < 40 and k == 4 else 0), .75 * v, .16) if low == "tuba" else bs(t, root - (5 if k == 4 and root > 40 else 0), .22, v)); drums and kk(t, .8 * v)
            if chop and k in (2, 6): [pl(t + .004 * j, m, .5 * v, .12, .25, .9) for j, m in enumerate(ms)]
            if drums == 2: snare(t, (.5, .16, .36, .3, .5, .16, .36, .22)[k] * v); k == 7 and snare(t + e / 2, .24 * v)
            elif drums == 1 and k % 2 == 0: sh(t, .4 if k % 4 else .55)
            i += 1

    def tune(t0, fn, a=0, z=64, e=.135, tr=0, end=99, minor=False):
        for p, d, m in TUNE:
            if a <= p < z and t0 + (p - a) * e < end: fn(t0 + (p - a) * e, (MINOR.get(m, m) if minor else m) + tr, d * e)
    def strut(t0, end, e=.15, v=.8, tr=0, tops=True):
        """bear walk: tuba phrase, off-beat plucks, shuffling shaker"""
        k = 0
        while t0 + 16 * e * k < end:
            for p, d, m in STRUT:
                if t0 + (16 * k + p) * e < end - .05: tuba(t0 + (16 * k + p) * e, m + tr, v, .11 * d)
            for i in range(0, 16, 2):
                t = t0 + (16 * k + i) * e
                if t < end - .05: sh(t, .35); tops and i % 4 == 2 and [pl(t, m + tr, .4 * v, .1) for m in (62, 66, 69 if (i // 4) % 2 else 71)]
            k += 1
    whis_n = lambda t, m, d: gl(t, m, .45, .5)
    f1 = lambda t, m, d: fife(t, m, d * .9)
    f2 = lambda t, m, d: (fife(t, m, d * .9), horn(t, [m - 12], .6, d * .85))
    banjo = lambda t, m, d: pl(t, m, .85, .22, .1, .95)
    roll = lambda f, n=6, g=.055, v=.25: [snare(fr(f) + i * g, v + .08 * i) for i in range(n)]
    hit = lambda f, ms=(38, 50, 57, 62, 66, 69), v=.85, d=.2: (stab(fr(f), list(ms), v, d), cym(fr(f), .45 * v, 1.0), kk(fr(f)))

    DANCE = ["D", "G", "A7", "D"]
    acc = lambda t, m, d: sq(t, [m, m - 4 if m not in (76, 73) else m - 3], d * .9, .85)
    clar = lambda t, m, d: vb(t, m, .5, .7)
    arp = lambda t0, ms, g=.12, v=.55, d=.4: [pl(t0 + i * g, m, v, d) for i, m in enumerate(ms)]
    # the line at attention; the camera finds the bear
    roll(-10, 11, .033, .1); march(fr(0), fr(74), DANCE, .13, .9); tune(fr(0), f2, 0, 17, .13, 0, fr(72)); timp(fr(80), 26, 1.0); cym(fr(80), .45); strut(fr(80), fr(107), .14, 1.0, 0, False); horn(fr(87), [50, 57, 62], .6, .4)
    strut(fr(108), fr(147), .15, .8)
    [pl(fr(150) + i * .15, [62, 66, 69, 66, 62, 61][i], .5, .15) for i in range(6)]; roll(177, 5, .05, .15); hit(186, v=.9); arp(fr(194), (74, 78, 81), .09, .6, .25)
    # Iran: rolling along a dusty road, a little curiosity, a bargain, a name
    march(fr(212), fr(288), ["D", "G", "A7", "D"], .135, .75, 1, "bass"); tune(fr(212), acc, 0, 18, .135, 0, fr(286))
    pad(fr(293), fr(351), [50, 57, 62, 65], .4, .3); arp(fr(296), (62, 65, 69, 74, 72, 69), .16, .45); [snare(fr(318) + i * .06, .08 + .03 * i) for i in range(6)]; [gl(fr(331) + i * .1, m, .55, .8) for i, m in enumerate((81, 86, 90))]
    pad(fr(351), fr(380), [50, 57, 62, 66], .45, .15); [gl(fr(355 + 3 * i), 86 + 2 * i, .4, .5) for i in range(3)]; tune(fr(352), acc, 24, 30, .14, 0, fr(379))
    march(fr(381), fr(410), ["D", "A7"], .12, .8, 1); tune(fr(384), lambda t, m, d: (acc(t, m, d), gl(t, m + 12, .35, .5)), 56, 64, .11, 0, fr(411))
    # lullaby for a bottle
    for i, c in enumerate(("D", "G", "A7")): t0 = fr(413 + 28 * i); pad(t0, t0 + .95, [CH[c][0]] + CH[c][1], .4, .15); [box(t0 + .155 * k, m + 12, .5) for k, m in enumerate((CH[c][1] + CH[c][1][::-1])[:6])]
    # he grew
    for i, f in enumerate((502, 509, 517)): stab(fr(f), [50 + 3 * i, 57 + 3 * i, 62 + 3 * i], .7 + .1 * i, .14); timp(fr(f), 31 - 2 * i, .7 + .15 * i)
    strut(fr(524), fr(555), .14, 1.0)
    march(fr(557), fr(587), DANCE, .095, 1.0); tune(fr(557), lambda t, m, d: acc(t, m, d), 32, 43, .095, 0, fr(586)); cym(fr(557), .3)
    [horn(fr(589) + t, [m, m - 5], .65, d) for t, m, d in ((0, 69, .12), (.17, 74, .3), (.5, 78, .25))]; roll(589, 6, .05, .2)
    # asleep
    pad(fr(612), fr(661), [38, 50, 57, 62, 66], .5, .3); [box(fr(615) + i * .27, m, .5) for i, m in enumerate((86, 81, 78, 81, 74))]; tuba(fr(618), 38, .45, .5); tuba(fr(640), 33, .4, .5)
    # habits: the full dance
    march(fr(662), fr(728), DANCE, .115, .95); tune(fr(662), acc, 0, 19, .115, 0, fr(726)); cym(fr(662), .35)
    [bs(fr(731) + i * .3, 38 - 5 * (i % 2), .2, .7) for i in range(5)]; arp(fr(733), (69, 66, 62, 66, 69, 71), .15, .4, .18)
    arp(fr(775), (62, 65, 68), .1, .5, .3); hit(784, (38, 50, 56, 62, 65), .55, .12); [tuba(fr(792) + i * .16, m, .7, .1) for i, m in enumerate((38, 45, 44, 45))]; gl(fr(812), 86, .45)
    # sailing orders; the rules; the loophole
    march(fr(821), fr(886), DANCE, .13, .9); tune(fr(821), f2, 32, 48, .13, 0, fr(885)); timp(fr(821), 26, .7)
    [tuba(fr(889) + i * .2, 45 - i, .6, .12) for i in range(3)]; stab(fr(908), [50, 56, 62, 65], .75, .3); [pl(fr(918) + i * .17, 62 - (i % 2) * 5, .4, .14) for i in range(2)]; pad(fr(926), fr(957), [50, 57, 62, 65], .45, .3); [vb(fr(930) + i * .28, m, .5) for i, m in enumerate((74, 72, 69))]
    march(fr(958), fr(996), ["Dm", "A7"], .1, .6, 1, "bass"); arp(fr(958), (74, 77, 81, 77, 74, 73, 76, 79), .1, .6, .12); stab(fr(988), [50, 57, 62, 66], .6, .12)
    pad(fr(998), fr(1032), [50, 57, 62, 66], .45, .2); [horn(fr(1000) + i * .3, [m], .4, .26) for i, m in enumerate((57, 62))]; [gl(fr(1017) + i * .08, m, .5) for i, m in enumerate((78, 81, 86))]
    roll(1033, 5, .05, .15); hit(1041, v=.95, d=.25); tune(fr(1050), f2, 56, 64, .115, 0, fr(1080)); [snare(fr(1050) + i * .115, .35) for i in range(8)]
    # Monte Cassino: low drums, minor, steady work
    timp(fr(1080), 26, 1.0); pad(fr(1080), fr(1200), [38, 50, 57, 62, 65], .55, .4); [horn(fr(1084) + t, [m], .6, d) for t, m, d in ((0, 62, .3), (.4, 65, .2), (.65, 69, .7))]; [timp(fr(1104 + 9 * i), 26, .4 + .1 * i) for i in range(3)]
    march(fr(1134), fr(1199), ["Dm", "Gm"], .147, .85, 2, "tuba", False); tune(fr(1134), lambda t, m, d: horn(t, [m - 12], .55, d * .9), 0, 14, .147, 0, fr(1198), True)
    strut(fr(1212), fr(1238), .14, .9, 0, False); pad(fr(1200), fr(1240), [50, 57, 62, 65], .4, .3); [snare(fr(1201) + i * .06, .08 + .02 * i) for i in range(6)]; hit(1246, (38, 50, 57, 62, 66), .85, .3)
    # major at last: the bear's walk with the dance on top
    strut(fr(1258), fr(1305), .14, 1.0); tune(fr(1258), f2, 0, 11, .14, 0, fr(1304)); timp(fr(1258), 26, .8)
    [bs(fr(1308) + i * .28, 38 - 5 * (i % 2), .2, .65) for i in range(4)]; arp(fr(1311), (66, 69, 66, 62, 61, 62), .15, .4, .15)
    arp(fr(1346), (62, 66, 69, 74), .1, .55, .2); tuba(fr(1361), 38, .9, .25); [pl(fr(1366) + i * .13, 86 - 2 * i, .4, .1) for i in range(4)]
    march(fr(1386), fr(1442), ["D", "G"], .16, .6, 1, "bass"); whis(fr(1386), 0, 11, .16, 0, .6)
    # promotion, badge
    roll(1446, 22, .036, .08); hit(1470, v=.95, d=.3); gl(fr(1472), 90, .4)
    roll(1483, 5, .05, .25); hit(1492, (38, 50, 57, 62, 66, 69), 1.0, .3); timp(fr(1492), 26, 1.0); march(fr(1497), fr(1555), DANCE, .115, .95); tune(fr(1497), f2, 32, 48, .115, 0, fr(1554))
    # Edinburgh: warmer, slower, an old friend's accordion
    for i, c in enumerate(("D", "Bm", "G", "A7")): t0 = fr(1558 + 31 * i); pad(t0, t0 + 1.05, [CH[c][0]] + CH[c][1], .5, .2); bs(t0, CH[c][0], .5, .5); [pl(t0 + .17 * k + .17, m, .35, .4) for k, m in enumerate(CH[c][1])]
    tune(fr(1558), clar, 0, 15, .19, 0, fr(1630)); tune(fr(1642), lambda t, m, d: sq(t, [m], d * .9, .7), 24, 30, .17, 0, fr(1682))
    pad(fr(1682), fr(1716), [50, 57, 62], .4, .3); [sq(fr(1692) + p * .13, [m, m - 4], d * .12, .7) for p, d, m in TUNE if p < 6]; [gl(fr(1716) + i * .07, m, .6) for i, m in enumerate((78, 81, 86, 90))]; tune(fr(1722), acc, 56, 61, .11, 0, fr(1743))
    march(fr(1745), fr(1761), ["D"], .13, .6, 1, "bass"); [pl(fr(1762) + i * .06, 66 + 2 * i, .35 + .03 * i, .1) for i in range(11)]; hit(1784, v=.6, d=.15); arp(fr(1789), (74, 78, 81), .1, .5, .25)
    [pl(fr(1806) + i * .16, m, .5, .15) for i, m in enumerate((62, 66, 65, 66))]; [tuba(fr(1831) + i * .17, m, .7, .1) for i, m in enumerate((38, 45, 44, 45, 41))]
    gl(fr(1862), 90, .6, .9); gl(fr(1864), 93, .5, .9); [f2(fr(1867) + i * .1, m, .1) for i, m in enumerate((78, 76))]; hit(1874, (26, 38, 50, 57, 62, 66, 69), 1.0, .22); timp(fr(1874), 26, .9)
    return b


TARGET = {"fife": -4, "whistle": -1, "reed": -1, "chop": -8, "bass": -4, "kick": -7, "shaker": -17, "snare": -11, "glock": -8, "tuba": -4, "horn": -4, "pluck": -2, "cymbal": -14, "stab": -5, "pad": -9, "musicbox": -4, "vibes": -4, "timpani": -5}


def render():
    b = build(); dry = np.zeros((2, N)); wet = np.zeros((2, N))
    for k, x in b.tr.items(): x = x * dbg(-20 + TARGET[k] - integrated(x)); dry += x; wet += (.05 if k in ("bass", "kick") else .3 if k in ("musicbox", "vibes", "glock") else .16) * x
    return hp(dry + .7 * convolve_st(wet.mean(0), make_ir(1.2, 7, pre=.02, hf=1.5)), 30, 2)

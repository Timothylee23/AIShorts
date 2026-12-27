# Original sea-shanty jig in D for "The Great Rubber Duck Escape": squeezebox, ukulele-like plucks, tuba, whistle, light drums, bent to fit each scene.
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, pan, place, dbg, make_ir, convolve_st, integrated, hp, lp, bp, fades, phase
import instruments as I

DUR = 2151 / 30
N = ns(DUR)
F = I.m2f
fr = lambda f: f / 30
R = rng(1992)
_r = lambda: rng(int(R.integers(1 << 30)))
_S = [("storm", 0, -9), ("pour", 58, -9.5), ("map", 150, -10.5), ("fall", 208, -10), ("toys", 278, -10.5), ("pack", 414, -11), ("mush", 469, -11.5), ("holes", 542, -11.5), ("paddle", 644, -8.5), ("months", 691, -12), ("alaska", 718, -10), ("docs", 818, -11), ("bottles", 880, -11), ("twenty", 966, -12),
      ("flood", 1019, -10), ("log", 1126, -11), ("feed", 1184, -11), ("screen", 1238, -12), ("tub", 1292, -9.5), ("predict", 1390, -12), ("ontime", 1432, -10), ("north", 1507, -12), ("frozen", 1562, -12.5), ("globe", 1621, -11), ("drop", 1683, -10.5), ("maine", 1738, -11), ("maybe", 1828, -12.5), ("sun", 1889, -11), ("hall", 1952, -10), ("bath", 2023, -11), ("end", 2086, -9.5)]
SECTIONS = [(n, fr(f), fr(_S[i + 1][1]) if i + 1 < len(_S) else DUR, lv) for i, (n, f, lv) in enumerate(_S)]
# the tune: (eighth, length, midi); eight bars of 6/8
TUNE = [(0, 2, 69), (2, 1, 74), (3, 2, 78), (5, 1, 76), (6, 2, 74), (8, 1, 71), (9, 3, 67), (12, 2, 71), (14, 1, 74), (15, 2, 79), (17, 1, 78), (18, 4, 76), (23, 1, 73),
        (24, 2, 74), (26, 1, 78), (27, 2, 81), (29, 1, 79), (30, 2, 78), (32, 1, 74), (33, 3, 71), (36, 2, 73), (38, 1, 76), (39, 2, 79), (41, 1, 76), (42, 5, 74)]
MINOR = {78: 77, 71: 70, 73: 73, 66: 65}
CH = {"D": (38, [62, 66, 69]), "G": (43, [62, 67, 71]), "A": (45, [61, 64, 69]), "A7": (45, [61, 67, 69]), "Bm": (35, [62, 66, 71]), "Em": (40, [64, 67, 71]), "Dm": (38, [62, 65, 69]), "Bb": (34, [62, 65, 70]), "Gm": (43, [62, 67, 70])}
BARS = ["D", "G", "G", "A", "D", "Bm", "A7", "D"]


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

    def jig(t0, end, chords, e=.145, v=.8, tr=0, drums=True, low="bass", chop=True):
        """6/8: bass on 1 and 4, chops on 3 and 6"""
        i = 0
        while t0 + i * e < end - .04:
            t = t0 + i * e; root, ms = CH[chords[(i // 6) % len(chords)]]; k = i % 6
            if k in (0, 3): (bs if low == "bass" else tuba)(t, root + tr + (7 if k == 3 else 0) - (12 if root + tr + (7 if k == 3 else 0) > 47 else 0), *((e * 2, v) if low == "bass" else (.75 * v, .12)))
            if chop and k in (2, 5): ch(t, [m + tr for m in ms], .08, .65 * v)
            elif k in (1, 2, 4, 5): pl(t, ms[k % 3] + tr, .35 * v, .2)
            if drums: sh(t, (.5, .2, .35)[k % 3]); k == 0 and kk(t, v); k == 3 and snare(t, .42 * v)
            i += 1

    def tune(t0, fn, a=0, z=48, e=.145, tr=0, end=99, minor=False):
        for p, d, m in TUNE:
            if a <= p < z and t0 + (p - a) * e < end: fn(t0 + (p - a) * e, (MINOR.get(m, m) if minor else m) + tr, d * e)
    lead = lambda t, m, d: sq(t, [m], d * .92, .85)
    duo = lambda t, m, d: (sq(t, [m], d * .92, .85), pl(t, m + 12, .5, .3))
    bell = lambda t, m, d: gl(t, m + 12, .35)

    # storm: the jig in D minor, timpani and stabs
    jig(0, fr(58), ["Dm", "Gm"], .135, .95); tune(0, lead, 0, 14, .135, 0, fr(56), True); timp(0, 38, .9); cym(0, .5); [timp(fr(f), 33, .7) for f in (24, 40, 52)]
    stab(fr(62), [50, 57, 62, 65], .9, .3); cym(fr(62), .6); timp(fr(62), 38, 1.0)
    for i in range(18): pl(fr(66) + i * .072, 62 + [0, 3, 7, 10, 12, 15, 12, 10, 7][i % 9] + i // 9, .55, .15, .2 * (-1) ** i)
    jig(fr(76), fr(148), ["Dm", "Bb", "A"], .135, .85); tune(fr(76), lead, 24, 40, .135, 0, fr(146), True)
    # map: clean and postcard-like
    jig(fr(150), fr(207), ["D", "G"], .15, .6, 0, False); whis(fr(150), 0, 12, .15, 0, .8)
    # twelve containers, twelve falling notes
    pad(fr(208), fr(276), [38, 50, 56, 59], .5, .15)
    for k in range(12): t = fr(208 + 4.6 * k); pl(t, 81 - k * 2, .7, .2, .4 - .07 * k); (k % 3 == 0) and tuba(t, 45 - k // 3, .6, .1)
    timp(fr(266), 33, .8)
    # the four toys, each with its own instrument
    jig(fr(279), fr(412), ["D", "G", "A7", "D"], .15, .55, 0, True, "tuba", False)
    for f, fn in ((304, lambda t, m, d: sq(t, [m], d, .9)), (331, lambda t, m, d: horn(t, [m - 12], .75, d)), (353, lambda t, m, d: vb(t, m, .7, .7)), (376, lambda t, m, d: pl(t, m - 12, .95, .3, .3, .95))):
        for dt, m in ((0, 74), (.13, 78), (.26, 81), (.42, 78)): fn(fr(f) + dt, m, .12)
    tune(fr(394), lead, 42, 48, .12)
    # cardboard: jolly, then the tune sags with it
    jig(fr(415), fr(468), ["D", "A7"], .15, .65); tune(fr(415), duo, 0, 12, .15, 0, fr(466))
    for i, m in enumerate([69, 68, 67, 65, 64, 62, 60, 57]): horn(fr(480) + i * .16, [m - 12], .5, .17, -1.2)
    [tuba(fr(480) + i * .32, 38 - i, .5, .2) for i in range(4)]; [box(fr(528) + i * .1, m, .6) for i, m in enumerate((74, 78, 81))]
    # no holes: tiptoe detective
    for i, m in enumerate([50, 53, 57, 53, 56, 53, 50, 49, 50]): pl(fr(544) + i * .2, m, .75, .2); (i % 2) and gl(fr(544) + i * .2, m + 36, .3)
    for i in range(8): bs(fr(602) + i * .17, 45 - i, .14, .7); pl(fr(602) + i * .17 + .085, 69 - i, .4, .12)
    # off they paddle
    [snare(fr(638) + i * .06, .3 + .08 * i) for i in range(4)]; jig(fr(644), fr(690), ["D", "G"], .13, 1.0); tune(fr(644), duo, 0, 12, .13, 0, fr(689)); tune(fr(644), lambda t, m, d: horn(t, [m - 12], .6, d), 0, 12, .13, 0, fr(689)); cym(fr(644), .55)
    pad(fr(691), fr(719), [50, 57, 62, 66], .5, .2); [box(fr(692) + i * .2, m, .5) for i, m in enumerate((81, 78, 76, 74))]
    jig(fr(718), fr(816), ["D", "Bm", "G", "A7"], .145, .8); tune(fr(718), lead, 12, 24, .145); tune(fr(718), bell, 12, 24, .145); whis(fr(770), 24, 34, .145, 0, .8)
    # scientists
    for i in range(6): pl(fr(819) + i * .18, [57, 61, 64, 61, 58, 61][i], .6, .2); (i % 2 == 0) and bs(fr(819) + i * .18, 45, .14, .6)
    stab(fr(853), [50, 57, 62, 66, 69], .85, .3); cym(fr(853), .45); kk(fr(853)); tune(fr(860), duo, 38, 44, .11)
    jig(fr(881), fr(965), ["G", "D", "Em", "A7"], .155, .6, 0, False, "tuba"); tune(fr(881), lambda t, m, d: vb(t, m, .55, .6), 0, 18, .155, 0, fr(962))
    for i in range(8): pl(fr(967) + i * .19, [74, 71, 69, 66, 67, 66, 64, 62][i], .5, .2)
    [gl(fr(1002) + i * .1, m, .35) for i, m in enumerate((86, 90))]
    # one duck ... then all of them
    pl(fr(1019), 86, .9, .2); tuba(fr(1022), 38, .7, .15); [pl(fr(1034) + i * .17, 69 + i % 2, .4 + .05 * i, .12) for i in range(5)]
    [snare(fr(1050) + i * .055, .25 + .08 * i) for i in range(6)]; jig(fr(1060), fr(1125), ["D", "G", "A"], .125, 1.0); tune(fr(1060), duo, 24, 41, .125, 0, fr(1124)); cym(fr(1060), .6); cym(fr(1090), .45); stab(fr(1116), [50, 57, 62, 66, 69], .8, .2)
    # logging, feeding
    jig(fr(1127), fr(1183), ["G", "D"], .15, .65, 0, True, "tuba", False); tune(fr(1127), lambda t, m, d: pl(t, m, .75, .35, .1, .85), 12, 24, .15, 0, fr(1181))
    for i in range(4): a = fr(1184 + 13 * i); [pl(a + k * .075, 62 + 2 * i + [0, 4, 7, 12][k], .6, .15) for k in range(4)]; tuba(a + .43, 38 + 2 * i, .6, .08)
    # the screen: blips; the bathtub: a slow dreamy waltz of the tune
    pad(fr(1238), fr(1294), [50, 57, 64, 69], .45, .3); [vb(fr(1240) + i * .155, [74, 81, 76, 83, 78, 85][i % 6], .35, .5) for i in range(11)]
    pad(fr(1292), fr(1346), [50, 57, 62, 66], .5, .2); pad(fr(1342), fr(1390), [43, 55, 62, 71], .5, .2)
    for i in range(18): a = fr(1292) + i * .18; r, ms = CH[["D", "G", "D", "G", "A7", "D"][i // 3]]; bs(a, r - (12 if r > 43 else 0), .3, .7) if i % 3 == 0 else ch(a, ms, .12, .45)
    tune(fr(1292), lambda t, m, d: (vb(t, m, .7, 1.2), box(t, m + 12, .4)), 0, 18, .18, 0, fr(1388)); cym(fr(1292), .3)
    for i in range(6): pl(fr(1391) + i * .115, 69 + i, .5, .12)
    [gl(fr(1411) + i * .09, m, .5) for i, m in enumerate((86, 90, 93))]; horn(fr(1412), [62, 66], .5, .25)
    for i in range(9): pl(fr(1433) + i * .16, 62 + 12 * (i % 2), .55, .1); (i % 2 == 0) and bs(fr(1433) + i * .16, 38 + (i // 4) * 2, .1, .6)
    stab(fr(1482), [50, 57, 62, 66, 69], .85, .22); cym(fr(1482), .5); kk(fr(1482)); tune(fr(1488), duo, 38, 44, .11)
    # north: the tune in ice
    pad(fr(1507), fr(1572), [50, 57, 60, 65], .5, .5); tune(fr(1508), lambda t, m, d: (box(t, m + 12, .55), gl(t, m + 12, .25)), 0, 11, .18, 0, fr(1562), True)
    for i in range(6): pl(fr(1563) + i * .03, 74, .3, .08)
    stab(fr(1569), [57, 60, 63, 68], .7, .15); gl(fr(1569), 98, .7, 1.6); gl(fr(1571), 93, .6, 1.6); pad(fr(1574), fr(1622), [50, 57, 65], .35, .2); [box(fr(1584) + i * .33, m, .4) for i, m in enumerate((86, 84, 81))]
    # over the top of the world
    pad(fr(1621), fr(1684), [43, 55, 62, 67], .5, .3); jig(fr(1621), fr(1682), ["G", "D"], .165, .6, 0, False); tune(fr(1621), lambda t, m, d: horn(t, [m - 12], .55, d), 24, 36, .165, 0, fr(1680)); tune(fr(1621), bell, 24, 36, .165, 0, fr(1680))
    for i in range(4): a = fr(1683 + 8 * i); [pl(a + k * .06, 86 - 2 * i - 3 * k, .6, .12) for k in range(6)]; tuba(fr(1696 + 8 * i), 43 - i, .6, .1)
    # Maine, and an innocent-looking duck
    jig(fr(1738), fr(1827), ["D", "G", "A7"], .16, .6, 0, False); whis(fr(1740), 0, 18, .16, 0, .9)
    for i, m in enumerate([50, 53, 56, 53, 50, 49]): bs(fr(1830) + i * .2, m - 12, .16, .7); pl(fr(1830) + i * .2 + .1, m + 12, .45, .15)
    [gl(fr(1868) + i * .16, m, .35) for i, m in enumerate((81, 80, 74))]
    # sunshine, auction
    jig(fr(1889), fr(1951), ["G", "D"], .15, .7); tune(fr(1889), lambda t, m, d: pl(t, m, .8, .4, .1, .9), 12, 24, .15, 0, fr(1949)); gl(fr(1919), 93, .5)
    jig(fr(1952), fr(2000), ["D", "A7"], .135, .85); tune(fr(1952), duo, 24, 35, .135, 0, fr(1998)); [snare(fr(1994) + i * .05, .3 + .07 * i) for i in range(6)]; stab(fr(2004), [50, 57, 62, 66, 69], .85, .3); cym(fr(2004), .5); kk(fr(2004))
    # back in the bath: cheeky, then a last look at the sea
    for i in range(10): a = fr(2024) + i * .19; pl(a, [62, 66, 69, 66, 62, 57, 62, 66, 64, 61][i], .55, .2); (i % 2 == 0) and tuba(a, [38, 45, 38, 33, 38][i // 2], .5, .1)
    pad(fr(2087), fr(2118), [50, 57, 62], .4, .2); tune(fr(2088), lambda t, m, d: box(t, m + 12, .5), 36, 42, .15, 0, fr(2114))
    for dt, m in ((0, 69), (.1, 74), (.2, 78), (.34, 81)): sq(fr(2117) + dt, [m], .1 if m < 81 else .2, .9); pl(fr(2117) + dt, m + 12, .5, .2)
    stab(fr(2136), [38, 50, 57, 62, 66], .9, .18); kk(fr(2136)); snare(fr(2136), .5); cym(fr(2136), .4, .45); gl(fr(2136), 98, .5, .45)
    return b


TARGET = {"whistle": 0, "reed": -1, "chop": -8, "bass": -4, "kick": -7, "shaker": -17, "snare": -11, "glock": -8, "tuba": -4, "horn": -4, "pluck": -2, "cymbal": -14, "stab": -5, "pad": -9, "musicbox": -4, "vibes": -4, "timpani": -5}


def render():
    b = build(); dry = np.zeros((2, N)); wet = np.zeros((2, N))
    for k, x in b.tr.items(): x = x * dbg(-20 + TARGET[k] - integrated(x)); dry += x; wet += (.05 if k in ("bass", "kick") else .3 if k in ("musicbox", "vibes", "glock") else .16) * x
    return hp(dry + .7 * convolve_st(wet.mean(0), make_ir(1.2, 7, pre=.02, hf=1.5)), 30, 2)

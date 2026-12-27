# Original mock-military march in G for "The War Australia Lost to Birds": fife, brass, banjo-like plucks, tuba strut for the emus, field drums, bent to fit each scene.
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, pan, place, dbg, make_ir, convolve_st, integrated, hp, lp, bp, fades, phase
import instruments as I

DUR = 2106 / 30
N = ns(DUR)
F = I.m2f
fr = lambda f: f / 30
R = rng(1932)
_r = lambda: rng(int(R.integers(1 << 30)))
_S = [("army", 0, -9.5), ("mob", 68, -9), ("won", 126, -10), ("herd", 163, -10), ("farm", 211, -11), ("wheat", 277, -10.5), ("vets", 318, -11), ("idea", 382, -11.5), ("guns", 446, -9), ("arrive", 484, -10.5), ("bullets", 566, -10), ("easy", 611, -11.5), ("fifty", 653, -11.5), ("scatter", 714, -9), ("hide", 786, -13), ("stroll", 880, -10), ("nose", 912, -12),
      ("jam", 958, -12.5), ("truck", 1010, -10.5), ("chase", 1094, -9), ("bounce", 1140, -9.5), ("quarter", 1220, -11.5), ("around", 1281, -11.5), ("said", 1354, -12), ("tanks", 1398, -9), ("house", 1446, -12), ("medal", 1512, -9.5), ("again", 1548, -10), ("claim", 1588, -11.5), ("still", 1635, -10.5), ("ask", 1690, -11.5), ("no", 1776, -11.5), ("sheet", 1834, -11), ("fence", 1908, -14), ("crest", 1941, -10), ("wink", 2018, -10)]
SECTIONS = [(n, fr(f), fr(_S[i + 1][1]) if i + 1 < len(_S) else DUR, lv) for i, (n, f, lv) in enumerate(_S)]
# the march: (eighth, length, midi); eight bars of 4/4
TUNE = [(0, 2, 74), (2, 1, 74), (3, 1, 76), (4, 2, 79), (6, 2, 74), (8, 2, 83), (10, 1, 81), (11, 1, 79), (12, 4, 81), (16, 2, 76), (18, 1, 78), (19, 1, 79), (20, 2, 81), (22, 2, 78), (24, 2, 79), (26, 2, 76), (28, 4, 74),
        (32, 2, 74), (34, 1, 74), (35, 1, 76), (36, 2, 79), (38, 2, 83), (40, 2, 84), (42, 1, 83), (43, 1, 81), (44, 4, 83), (48, 2, 81), (50, 1, 79), (51, 1, 78), (52, 2, 76), (54, 2, 78), (56, 2, 79), (58, 1, 74), (59, 1, 74), (60, 4, 79)]
MINOR = {76: 75, 83: 82, 78: 78}
# the emus' strut: low, unhurried, slightly rude
STRUT = [(0, 1, 43), (2, 1, 50), (3, 1, 49), (4, 1, 50), (6, 1, 46), (7, 1, 47), (8, 1, 43), (10, 1, 38), (11, 1, 42), (12, 2, 43)]
CH = {"G": (43, [62, 67, 71]), "D": (38, [62, 66, 69]), "D7": (38, [60, 66, 69]), "C": (36, [60, 64, 67]), "Em": (40, [59, 64, 67]), "Gm": (43, [62, 67, 70]), "Eb": (39, [63, 67, 70]), "Cm": (36, [60, 63, 67])}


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
        """emu walk: tuba phrase, off-beat plucks, shuffling shaker"""
        k = 0
        while t0 + 16 * e * k < end:
            for p, d, m in STRUT:
                if t0 + (16 * k + p) * e < end - .05: tuba(t0 + (16 * k + p) * e, m + tr, v, .11 * d)
            for i in range(0, 16, 2):
                t = t0 + (16 * k + i) * e
                if t < end - .05: sh(t, .35); tops and i % 4 == 2 and [pl(t, m + tr, .4 * v, .1) for m in (62, 67, 70 if (i // 4) % 2 else 71)]
            k += 1
    whis_n = lambda t, m, d: gl(t, m, .45, .5)
    f1 = lambda t, m, d: fife(t, m, d * .9)
    f2 = lambda t, m, d: (fife(t, m, d * .9), horn(t, [m - 12], .6, d * .85))
    banjo = lambda t, m, d: pl(t, m, .85, .22, .1, .95)
    roll = lambda f, n=6, g=.055, v=.25: [snare(fr(f) + i * g, v + .08 * i) for i in range(n)]
    hit = lambda f, ms=(43, 55, 62, 67, 71), v=.85, d=.2: (stab(fr(f), list(ms), v, d), cym(fr(f), .45 * v, 1.0), kk(fr(f)))

    # the army marches in; the mob answers; the birds have won
    roll(0, 4, .05, .4); march(fr(0), fr(66), ["G", "D7"], .13, .95); tune(fr(0), f2, 0, 15, .13, 0, fr(50)); [stab(fr(51 + 7 * i), [55 - i, 61 - i], .6, .12) for i in range(2)]
    strut(fr(68), fr(125), .118, 1.0); [timp(fr(68 + 14.2 * i), 31, .7) for i in range(4)]; horn(fr(92), [58, 62], .55, .5, -1); cym(fr(68), .5)
    hit(130); tune(fr(134), f2, 56, 64, .11)
    # twenty thousand, strolling into the farm, finding the wheat
    pad(fr(163), fr(212), [43, 55, 62, 67], .5, .15); strut(fr(163), fr(210), .13, .95); timp(fr(163), 31, .9); timp(fr(188), 38, .8)
    strut(fr(211), fr(275), .15, .8); whis(fr(212), 0, 12, .15, -5, .55)
    march(fr(277), fr(317), ["G", "C"], .105, .8, 1, "bass"); tune(fr(277), banjo, 32, 45, .105, 0, fr(316))
    # old soldiers: a proud slow bugle; ideas crossed out
    [horn(fr(320) + t, [m], .6, d) for t, m, d in ((0, 62, .2), (.25, 62, .1), (.4, 67, .35), (.8, 71, .5))]; [snare(fr(320) + i * .2, .22) for i in range(5)]; hit(352, (43, 55, 62, 67), .6, .15); [pl(fr(360) + i * .14, 74 - 3 * i, .6, .12) for i in range(5)]
    [pl(fr(384) + i * .13, m, .55, .15) for i, m in enumerate((67, 71, 74))]; [tuba(fr(397) + i * .13, 46 - i, .6, .1) for i in range(2)]; [pl(fr(406) + i * .11, m, .55, .15) for i, m in enumerate((67, 71, 74))]; [tuba(fr(417) + i * .12, 45 - i, .6, .1) for i in range(2)]
    [gl(fr(424) + i * .08, m, .5) for i, m in enumerate((79, 83, 86, 91))]; [snare(fr(430) + i * .06, .15 + .06 * i) for i in range(8)]
    hit(451, (43, 50, 55, 62, 67, 71), 1.0, .35); timp(fr(451), 31, 1.0); [stab(fr(466 + 4 * i), [55, 62, 67, 71], .7, .1) for i in range(3)]
    # one major, two men, two guns: the band adds a player each time
    march(fr(486), fr(564), ["G", "D7"], .14, .55, 1); tune(fr(511), f1, 0, 8, .125, 0, fr(531)); tune(fr(533), f1, 32, 40, .115, 0, fr(551)); tune(fr(533), lambda t, m, d: horn(t, [m - 12], .6, d), 32, 40, .115, 0, fr(551)); [tuba(fr(550 + 8 * i), 43 - 5 * i, .9, .15) for i in range(2)]
    roll(560, 5, .05, .3); [stab(fr(568 + 4 * i), [43 + i, 55 + i, 62 + i], .65, .1) for i in range(8)]; hit(601, (43, 55, 62, 67, 71), .8, .25); timp(fr(601), 31, .8)
    whis(fr(612), 0, 8, .13, 0, .85); [tuba(fr(634) + i * .16, m, .75, .11) for i, m in enumerate((43, 49, 50))]
    # fifty emus, then none
    [bs(fr(654) + i * .24, 43 - (i % 2) * 5, .16, .7) for i in range(8)]; [pl(fr(654) + .12 + i * .24, 62 + i % 3, .4, .1) for i in range(8)]; [snare(fr(690) + i * .06, .1 + .035 * i) for i in range(12)]
    hit(716, (43, 55, 58, 62, 67), .85, .15); march(fr(720), fr(784), ["Gm", "Eb", "D7"], .088, 1.0); [pl(fr(720) + i * .066, 67 + [0, 3, 7, 10, 12, 10, 7, 3][i % 8] + (i // 8) % 3, .6, .12, .5 * (-1) ** i) for i in range(30)]
    # hiding by the dam: tiptoe, waiting; the stroll; nose to nose
    [pl(fr(788) + i * .25, m, .65, .18) for i, m in enumerate((55, 58, 62, 58, 61, 58, 55, 54, 55))]; pad(fr(845), fr(882), [43, 50, 58], .35, .4); [gl(fr(866) + i * .22, 86 - i, .3) for i in range(2)]
    strut(fr(880), fr(912), .13, 1.0); timp(fr(880), 31, 1.0); timp(fr(896), 31, .8); cym(fr(880), .35)
    strut(fr(913), fr(940), .16, .55, 0, False); stab(fr(943), [55, 61, 64, 70], .7, .25); pl(fr(953), 86, .4, .1)
    [snare(fr(960) + i * .055, .1 + .02 * i) for i in range(12)]; pad(fr(958), fr(981), [50, 60, 66], .4, .3); [tuba(fr(992) + i * .19, 45 - i, .7, .15) for i in range(3)]
    # the truck, the chase, the bouncing
    march(fr(1012), fr(1062), ["G", "D7"], .125, .8); tune(fr(1012), f1, 0, 12, .125, 0, fr(1060)); roll(1058, 5, .045, .3)
    march(fr(1066), fr(1138), ["G", "C", "D7"], .092, 1.0); tune(fr(1066), f2, 32, 56, .092, 0, fr(1137)); cym(fr(1066), .45)
    for i in range(7): f = 1140 + 13 * i - 10; f >= 1140 and f < 1218 and (tuba(fr(f), 43 + (i % 3) * 2, .8, .1), [pl(fr(f) + .1 + k * .05, 67 + 5 * k + i % 3, .6, .1) for k in range(4)])
    march(fr(1141), fr(1218), ["Gm", "D7"], .1, .75, 2, "bass"); tune(fr(1141), banjo, 0, 24, .1, 0, fr(1216), True)
    # counting; surrounded
    [pl(fr(1222) + i * .2, [67, 66, 64, 62][i % 4], .5, .15) for i in range(5)]; [tuba(fr(1250) + i * .15, 50 - 2 * i, .7, .12) for i in range(4)]; [pl(fr(1268) + i * .12, 62 - i, .5, .1) for i in range(3)]
    strut(fr(1283), fr(1352), .15, .9); pad(fr(1290), fr(1352), [43, 50, 58, 62], .4, .5)
    # like tanks
    [horn(fr(1356) + t, [m], .5, d) for t, m, d in ((0, 62, .18), (.22, 67, .18), (.44, 71, .3))]; [pl(fr(1376) + i * .15, 58 - i, .55, .12) for i in range(4)]
    timp(fr(1398), 31, 1.0); cym(fr(1398), .5); [(stab(fr(1398) + i * .2, [43, 50, 55, 58] if i % 4 < 3 else [42, 50, 57], .7 if i % 2 == 0 else .4, .12), timp(fr(1398) + i * .2, 31, .5)) for i in range(8)]; strut(fr(1398), fr(1445), .1, 1.0, 0, False)
    # parliament: stuffy; then the medal
    [pl(fr(1448) + i * .19, [55, 59, 62, 59, 57, 60, 62, 60, 55, 59, 62][i], .5, .18) for i in range(11)]; [bs(fr(1448) + i * .38, 43 - 5 * (i % 2), .2, .5) for i in range(5)]
    roll(1505, 5, .05, .25); hit(1512, (43, 55, 62, 67, 71), .9, .3); march(fr(1516), fr(1546), ["G", "D7"], .12, .9); tune(fr(1513), f2, 32, 41, .118, 0, fr(1546))
    # once more, slightly out of puff
    march(fr(1549), fr(1587), ["Gm"], .15, .85); tune(fr(1549), f1, 0, 9, .15, 0, fr(1586), True)
    whis(fr(1590), 0, 9, .13, 0, .7); [bs(fr(1590) + i * .26, 43 - 5 * (i % 2), .16, .6) for i in range(6)]
    pad(fr(1635), fr(1690), [43, 50, 55, 62], .5, .2); strut(fr(1637), fr(1688), .13, .95); timp(fr(1656), 31, .7)
    # please? no. no. no.
    march(fr(1692), fr(1744), ["G", "Em"], .15, .55, 1, "bass"); tune(fr(1692), banjo, 0, 12, .15, 0, fr(1742)); [pl(fr(f), 74 + 2 * i, .7, .2) for i, f in enumerate((1748, 1758, 1767))]
    for i, f in enumerate((1784, 1801, 1818)): stab(fr(f), [55 - i * 2, 61 - i * 2, 43 - i], .85, .12); kk(fr(f))
    [tuba(fr(1823) + i * .1, 41 - i, .5, .08) for i in range(3)]
    # the unveiling: ever grander drumroll, then almost nothing
    [horn(fr(1836) + t, ms, .6, d) for t, ms, d in ((0, [62], .16), (.2, [62], .1), (.34, [62, 67], .4), (.85, [64, 67], .16), (1.05, [66, 69], .4))]; [snare(fr(1872) + i * .05, .12 + .016 * i) for i in range(24)]; pad(fr(1868), fr(1909), [50, 60, 66, 69], .4, .6)
    pl(fr(1920), 67, .6, .3); pl(fr(1931), 55, .5, .3)
    # coat of arms: solemn hymn version; hat; wink
    for i, c in enumerate(("G", "C", "D7")): t0, t1 = fr(1941 + 26 * i), fr(1941 + 26 * (i + 1)); pad(t0, t1, [CH[c][0]] + CH[c][1], .5, .1); timp(t0, CH[c][0] - 12 if CH[c][0] > 42 else CH[c][0], .55)
    tune(fr(1942), lambda t, m, d: horn(t, [m - 12, m - 16 if m != 76 else m - 17], .6, d), 0, 13, .195, 0, fr(2016)); cym(fr(1941), .4)
    [pl(fr(2020) + i * .17, [62, 67, 66, 67][i % 4], .5, .15) for i in range(4)]; tune(fr(2044), lambda t, m, d: whis_n(t, m, d), 56, 60, .11)
    gl(fr(2060), 95, .6, .9); gl(fr(2062), 98, .5, .9); roll(2064, 4, .05, .3); tune(fr(2070), f2, 56, 60, .125); hit(2087, (31, 43, 55, 62, 67, 71), 1.0, .2); timp(fr(2087), 31, .9)
    return b


TARGET = {"fife": -4, "whistle": -1, "reed": -1, "chop": -8, "bass": -4, "kick": -7, "shaker": -17, "snare": -11, "glock": -8, "tuba": -4, "horn": -4, "pluck": -2, "cymbal": -14, "stab": -5, "pad": -9, "musicbox": -4, "vibes": -4, "timpani": -5}


def render():
    b = build(); dry = np.zeros((2, N)); wet = np.zeros((2, N))
    for k, x in b.tr.items(): x = x * dbg(-20 + TARGET[k] - integrated(x)); dry += x; wet += (.05 if k in ("bass", "kick") else .3 if k in ("musicbox", "vibes", "glock") else .16) * x
    return hp(dry + .7 * convolve_st(wet.mean(0), make_ir(1.2, 7, pre=.02, hf=1.5)), 30, 2)

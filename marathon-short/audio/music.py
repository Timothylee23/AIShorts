# Original ragtime score for "The Worst Marathon Ever Run": a syncopated tune in C over oom-pah bass, bent to fit each scene.
import numpy as np
from dsp import SR, ns, rng, pan, place, dbg, make_ir, convolve_st, integrated, hp
import instruments as I

DUR = 2025 / 30
N = ns(DUR)
F = I.m2f
fr = lambda f: f / 30
R = rng(1904)
_r = lambda: rng(int(R.integers(1 << 30)))
_S = [("hook", 0, -10), ("car", 88, -10), ("line", 137, -10.5), ("off", 208, -10), ("dust", 294, -10.5), ("well", 393, -11.5), ("boss", 496, -11), ("drop", 620, -10.5), ("dog", 697, -9.5), ("cuba", 755, -10), ("ill", 866, -11), ("fourth", 893, -9.5),
      ("tired", 934, -11), ("ride", 1011, -10), ("smoke", 1070, -13), ("jog", 1096, -10.5), ("crowd", 1161, -9.5), ("caught", 1245, -11.5), ("hicks", 1302, -11), ("rat", 1381, -10.5), ("help", 1423, -10.5), ("zap", 1569, -9.5), ("dream", 1594, -10),
      ("held", 1643, -10.5), ("slow", 1724, -10.5), ("ban", 1810, -11.5), ("back", 1866, -11), ("boston", 1903, -9), ("end", 1966, -10)]
SECTIONS = [(n, fr(f), fr(_S[i + 1][1]) if i + 1 < len(_S) else DUR, lv) for i, (n, f, lv) in enumerate(_S)]
# the rag: (eighth-note position, length, midi) over four bars of 2/4 (16 eighths), short-long-short syncopation
RAG = [(0, .5, 76), (.5, 1, 79), (1.5, .5, 76), (2, .5, 72), (2.5, 1, 76), (3.5, .5, 79), (4, .5, 81), (4.5, 1, 84), (5.5, .5, 81), (6, 2, 79),
       (8, .5, 77), (8.5, 1, 81), (9.5, .5, 77), (10, .5, 74), (10.5, 1, 77), (11.5, .5, 76), (12, .5, 74), (12.5, .5, 71), (13, .5, 74), (13.5, .5, 77), (14, 2, 72)]
CH = {"C": (48, [60, 64, 67]), "A7": (45, [61, 64, 67]), "D7": (50, [60, 62, 66]), "G7": (43, [59, 62, 65]), "F": (41, [60, 65, 69]), "Am": (45, [60, 64, 69]), "E7": (40, [59, 62, 68]), "Dm": (38, [62, 65, 69]), "Fm": (41, [60, 65, 68]), "o": (42, [60, 63, 66, 69])}
RAGCH = ["C", "C", "F", "C", "Dm", "G7", "G7", "C"]


class Band:
    def __init__(self): self.tr = {}
    def add(self, name, x, t, p=0.0, g=1.0): place(self.tr.setdefault(name, np.zeros((2, N))), pan(x, p) if np.ndim(x) == 1 else x, t, g)


def build():
    b = Band()
    pl = lambda t, m, v=.6, d=.5, p=.2, br=.7: b.add("pluck", I.pluck(F(m), v, _r(), dur=d, bright=br), t, p)
    tuba = lambda t, m, v=.6, d=.2: b.add("tuba", I.brass(F(m), d, v, _r(), "tuba"), t, -.1)
    horn = lambda t, ms, v=.6, d=.3: [b.add("horn", I.brass(F(m), d, v, _r(), "horn", scoop=-12), t, (m - 64) / 24) for m in ms]
    stab = lambda t, ms, v=.75, d=.18: [b.add("stab", I.brass(F(m), d, v, _r(), "stab"), t, (m - 60) / 22) for m in ms]
    glock = lambda t, m, v=.5, d=1.0: b.add("glock", I.glock(F(m), v, _r(), dur=d), t, -.3)
    box = lambda t, m, v=.6: b.add("musicbox", I.musicbox(F(m), v, _r()), t, .15)
    snare = lambda t, v: b.add("snare", I.snare(v, _r()), t, .05)
    fife = lambda t, m, d, v=.6: b.add("fife", I.fife(F(m), d * .9, v, _r()), t, .25)
    tim = lambda t, m, v=.7: b.add("timpani", I.timpani(F(m), v, _r(), dur=1.0), t)
    cym = lambda t, v=.35, d=1.2: b.add("cymbal", I.cymbal(v, _r(), dur=d), t)
    pad = lambda t0, t1, ms, v=.5, a=.3: b.add("pad", I.pad([F(m) for m in ms], t1 - t0, v, _r(), att=a, rel=.3), t0)

    def oompah(t0, end, chords, e=.21, v=.6, tr=0, drum=True):
        """bass on the beat, chord off the beat; each chord lasts four eighths of length e"""
        i = 0
        while t0 + i * 2 * e < end - .05:
            t = t0 + i * 2 * e; root, ms = CH[chords[(i // 2) % len(chords)]]
            tuba(t, root + tr - (12 if root > 47 else 0) + (7 if i % 2 else 0) - (12 if i % 2 and root > 42 else 0), v)
            if t + e < end:
                for m in ms[:3]: pl(t + e, m + tr, v * .6, .25, .3)
                if drum: b.add("brush", I.brush(.6, _r()), t + e, .1)
            i += 1

    def rag(t0, fn, a=0, z=16, e=.21, tr=0, end=99):
        for p, d, m in RAG:
            if a <= p < z and t0 + (p - a) * e < end: fn(t0 + (p - a) * e, m + tr, d * e)
    piano = lambda t, m, d: (pl(t, m, .85, .5, 0, .9), pl(t, m + 12, .4, .4, .1, .9))
    whis = lambda t0, a, z, e, tr=0, v=.7: (lambda r: b.add("whistle", r[1], r[0], -.1))(I.whistle([(t0 + (p - a) * e, d * e, m + tr, v) for p, d, m in RAG if a <= p < z], _r()))

    # hook: triumphant finish ... then the car reveal turns it cheeky, into the flash
    oompah(0, 1.45, ["C", "F"]); rag(0, piano, 0, 7, end=1.4); stab(1.5, [60, 64, 67, 72], .8, .4); cym(1.5); snare(1.3, .4); snare(1.4, .5)
    oompah(fr(88), fr(134), ["C", "G7"]); whis(fr(88), 8, 15, .2, 0, .8); stab(fr(137), [55, 59, 62, 67], .75)
    # start line: pompous fanfare and drum roll, then the gun and away
    for i, (dt, m) in enumerate([(0, 67), (.22, 67), (.33, 67), (.44, 72), (.88, 76), (1.1, 72), (1.32, 79)]): horn(fr(143) + dt, [m, m - 5 if m != 72 else 64], .65, .16 if i != 6 else .5)
    for i in range(16): snare(fr(178) + i * .055, .12 + .02 * i)
    t = fr(210); oompah(t, fr(292), RAGCH, .185, .65); rag(t, piano, 0, 15, .185, end=fr(290)); rag(t, lambda a, m, d: glock(a, m + 12, .35), 0, 15, .185, end=fr(290))
    # dust: same bounce, but the harmony chokes
    oompah(fr(294), fr(362), ["Am", "E7"], .2, .6); rag(fr(294), lambda a, m, d: horn(a, [m - 12], .45, d), 0, 11, .2, -3, fr(360))
    for i, m in enumerate([72, 71, 70, 69, 68, 67, 66, 65]): horn(fr(364) + i * .11, [m - 12, m - 18], .5, .1)
    # one well: lonely, dripping
    for i, m in enumerate([76, 72, 69, 64, 74, 71, 65]): pl(fr(396) + i * .42, m, .55, 1.0, .3 * (-1) ** i); (i % 2 == 0) and glock(fr(396) + i * .42 + .21, m + 12, .25)
    pad(fr(394), fr(494), [45, 52, 60], .4, .8)
    # the organiser: smug tiptoe
    for i, m in enumerate([45, 52, 44, 52, 43, 52, 42, 51, 41, 48, 40]): tuba(fr(498) + i * .36, m, .55, .12); pl(fr(498) + i * .36 + .18, m + 24, .5, .3)
    glock(fr(588), 88, .5); glock(fr(588) + .12, 91, .5)
    # they never finish: every fall is a step down
    for i, f0 in enumerate([632, 640, 645, 652, 660, 668, 674, 682]): m = 76 - 2 * i; pl(fr(f0 + 8), m, .8, .5, .1); tuba(fr(f0 + 8), m - 36, .7, .15)
    pad(fr(620), fr(690), [45, 51, 57], .45, .3)
    # dog: panic
    for i in range(18):
        a = fr(698) + i * .1; m = [69, 72, 75, 78, 75, 72][i % 6] + i // 6; pl(a, m, .75, .18, .2); snare(a, .2 + .01 * i)
        if i % 2 == 0: tuba(a, 45 + i // 6, .65, .1)
    # the postman: a sunny habanera
    for i in range(4):
        a = fr(756) + i * .92; r, ms = CH[["C", "G7", "G7", "C"][i]]
        for dt, m in ((0, r), (.345, ms[0]), (.46, ms[1]), (.69, ms[2])): (tuba if dt == 0 else pl)(a + dt, m - (12 if dt == 0 and r > 47 else 0), .65)
    for dt, m, d in [(0, 76, .3), (.345, 79, .1), (.46, 77, .2), (.69, 76, .2), (.92, 74, .6), (1.6, 71, .15), (1.84, 74, .3), (2.185, 77, .1), (2.3, 76, .2), (2.53, 74, .2), (2.76, 72, .6)]: fife(fr(756) + dt, m, d); glock(fr(756) + dt, m, .25)
    for i in range(6): horn(fr(867) + i * .13, [50 - (i % 2), 56 - (i % 2)], .5, .11)
    horn(fr(897), [60, 64], .6, .1); horn(fr(897) + .14, [62, 65], .6, .1); horn(fr(897) + .28, [64, 67, 72], .75, .6); cym(fr(897) + .28, .3); pl(fr(926), 84, .7); pl(fr(930), 72, .7)
    # Lorz runs down like a clockwork toy, then drives off whistling
    a, e = fr(936), .2
    for i, (p, d, m) in enumerate(RAG[:9]): pl(a, m - 5 - i // 2, .75 - .03 * i, .5, 0, .8); (i % 2 == 0) and tuba(a, 41 - i // 2, .6, .15); a += e; e *= 1.12
    oompah(fr(1012), fr(1068), ["F", "C"], .19, .65); whis(fr(1012), 0, 8, .19, 5, .85)
    for i in range(6): tuba(fr(1072) + i * .1, 43 - 2 * i, .6 - .05 * i, .09)
    # sneaking in on foot
    for i in range(11): m = [48, 55, 51, 55][i % 4]; pl(fr(1098) + i * .19, m, .65, .25, -.1, .5); (i % 2) and pl(fr(1098) + i * .19 + .095, m + 24, .4, .2, .3)
    # the crowd goes wild
    t = fr(1161); oompah(t, fr(1243), RAGCH, .19, .75, 5); rag(t, lambda a, m, d: horn(a, [m - 7, m - 12], .65, d), 0, 15, .19, 0, fr(1240)); rag(t, piano, 0, 15, .19, 5, fr(1240)); cym(t, .45); cym(fr(1200), .3)
    # somebody mentions the car
    pad(fr(1250), fr(1284), [48, 54, 60], .4, .2)
    for i, (dt, m) in enumerate([(0, 63), (.17, 62), (.34, 61), (.51, 56)]): horn(fr(1284) + dt * .85, [m, m - 6], .65, .14 if i < 3 else .3)
    # Hicks: heavy minor trudge
    for i in range(9):
        a = fr(1303) + i * .29; r, ms = CH[["Am", "Am", "Dm", "E7"][(i // 2) % 4]]; tuba(a, r - (12 if r > 47 else 0) if i % 2 == 0 else r + 7 - 12, .65, .16); [pl(a + .145, m, .4, .2, .3) for m in ms]
    rag(fr(1303), lambda a, m, d: horn(a, [m - 15], .5, d), 0, 9, .29, 0, fr(1376))
    stab(fr(1400), [42, 48, 54, 60], .85, .35); tim(fr(1400), 42); [glock(fr(1384) + i * .13, m, .35) for i, m in enumerate([81, 80, 79])]
    # helpers: potion rag in A minor, winding up as each ingredient appears
    t = fr(1424); oompah(t, fr(1557), ["Am", "E7", "Am", "Dm", "Am", "E7"], .2, .6); rag(t, lambda a, m, d: piano(a, m - 3 - (1 if (m % 12) in (4, 11) else 0), d), 0, 16, .2); rag(t + 3.2, lambda a, m, d: piano(a, m - 3, d), 0, 6, .2, 0, fr(1552))
    for f0, m in ((1494, 81), (1516, 84), (1540, 88)): glock(fr(f0), m, .7); glock(fr(f0) + .07, m + 3, .5)
    for i in range(12): pl(fr(1557) + i * .034, 60 + i * 2, .6, .2); glock(fr(1557) + i * .034, 72 + i * 2, .3, .4)
    stab(fr(1569), [60, 64, 68, 72], .9, .3); cym(fr(1569), .5)
    for i in range(9): pl(fr(1573) + i * .07, [84, 88, 92, 86, 90, 94, 88, 92, 96][i], .6, .2)
    # seeing things: whole-tone carousel
    for i in range(12):
        a = fr(1595) + i * .135; box(a, [72, 76, 80, 78, 82, 86, 74, 78, 84, 80, 76, 72][i], .7); (i % 3 == 0) and tuba(a, 42 - (i // 3) * 2, .6, .14); (i % 3 == 1) and glock(a, 90 - i, .3)
    pad(fr(1594), fr(1643), [48, 54, 58, 64], .5, .2)
    # carried: the tune staggers between major and minor
    t = fr(1645); oompah(t, fr(1722), ["C", "Fm"], .25, .55, 0, False); rag(t, lambda a, m, d: fife(a + .03 * np.sin(a * 9), m - (1 if (m % 12) in (4, 9) else 0), d, .6), 0, 11, .25, 0, fr(1718))
    # slowest ever: tuba plays the rag at tortoise pace
    for p, d, m in RAG[:8]: tuba(fr(1726) + p * .44, m - 31, .75, d * .36)
    for i in range(6): pl(fr(1726) + .22 + i * .44, 60 + 4 * (i % 2), .45, .3); b.add("triangle", I.triangle(.3, _r(), dur=.4), fr(1726) + .44 * i, .3)
    glock(fr(1804), 84, .5); glock(fr(1804) + .1, 79, .5)
    # banned / forgiven
    for i, m in enumerate([55, 54, 53]): horn(fr(1812) + i * .2, [m, m + 6], .55, .16)
    stab(fr(1832), [36, 42, 48], .9, .5); tim(fr(1832), 36, .9)
    for i, m in enumerate([60, 64, 67, 72, 76, 79]): pl(fr(1872) + i * .15, m, .5 + .05 * i, .5); glock(fr(1872) + i * .15, m + 12, .3)
    # Boston: full band; a wink to finish
    t = fr(1903); oompah(t, fr(1962), RAGCH, .185, .8); rag(t, lambda a, m, d: horn(a, [m - 12, m - 5], .7, d), 0, 11, .185, 0, fr(1960)); rag(t, piano, 0, 11, .185, 0, fr(1960)); rag(t, lambda a, m, d: glock(a, m + 12, .4), 0, 11, .185, 0, fr(1960)); cym(t, .4); cym(fr(1938), .5)
    for i in range(4): pl(fr(1972) + i * .24, [48, 55, 52, 55][i], .55, .25)
    whis(fr(2000) - .1, 12, 14, .18, 0, .85); stab(fr(2011), [48, 60, 64, 67, 72], .7, .16); pl(fr(2011), 84, .8); b.add("triangle", I.triangle(.4, _r(), dur=.5), fr(2011), .3)
    return b


TARGET = {"whistle": 0, "fife": -2, "glock": -7, "tuba": -4, "horn": -4, "pluck": -1, "snare": -9, "cymbal": -13, "stab": -5, "timpani": -8, "pad": -9, "musicbox": -2, "brush": -14, "triangle": -16}


def render():
    b = build(); dry = np.zeros((2, N)); wet = np.zeros((2, N))
    for k, x in b.tr.items(): x = x * dbg(-20 + TARGET[k] - integrated(x)); dry += x; wet += .16 * x
    return hp(dry + .7 * convolve_st(wet.mean(0), make_ir(1.1, 7, pre=.012, hf=1.5)), 30, 2)

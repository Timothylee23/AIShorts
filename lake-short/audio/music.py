# Original score for "The Lake That Went Down the Drain": plucky bayou tune in G, 120 bpm, following the picture.
import numpy as np
from dsp import SR, ns, rng, pan, place, dbg, make_ir, convolve_st, integrated, hp
import instruments as I

DUR = 1995 / 30
N = ns(DUR)
Q = 0.5
F = I.m2f
fr = lambda f: f / 30
R = rng(1980)
_r = lambda: rng(int(R.integers(1 << 30)))
# (name, start, end, level in LU relative to the voice)
SECTIONS = [("hook", 0, fr(127), -10), ("bayou", fr(127), fr(279), -10.5), ("drill", fr(279), fr(355), -10.5), ("tilt", fr(355), fr(478), -11), ("mine", fr(478), fr(625), -10.5),
            ("alarm", fr(625), fr(751), -10), ("lift", fr(751), fr(784), -10), ("hush", fr(784), fr(815), -13), ("whirl", fr(815), fr(974), -9), ("what", fr(974), fr(1053), -12), ("tub", fr(1053), fr(1237), -10.5),
            ("salt", fr(1237), fr(1376), -10.5), ("canal", fr(1376), fr(1528), -10), ("fall", fr(1528), fr(1614), -9.5), ("joy", fr(1614), fr(1650), -9), ("maps", fr(1650), fr(1792), -12), ("refill", fr(1792), fr(1946), -10), ("toys", fr(1946), DUR, -9.5)]
# tune: (beat, length in beats, midi), two bars call + two bars answer
TUNE = [(0, .5, 79), (.5, .5, 81), (1, 1, 83), (2, .5, 86), (2.5, .5, 83), (3, 1, 81), (4, .5, 79), (4.5, .5, 81), (5, .5, 83), (5.5, .5, 79), (6, 2, 76),
        (8, .5, 79), (8.5, .5, 81), (9, 1, 83), (10, .5, 86), (10.5, .5, 88), (11, 1, 86), (12, .5, 83), (12.5, .5, 81), (13, .5, 79), (13.5, .5, 81), (14, 2, 79)]
CH = {"G": (43, [59, 62, 67]), "C": (48, [60, 64, 67]), "D": (50, [57, 62, 66]), "Em": (40, [59, 64, 67]), "Cm": (48, [60, 63, 67]), "o1": (43, [58, 61, 64, 67]), "o2": (44, [59, 62, 65, 68]), "o3": (45, [60, 63, 66, 69])}


class Band:
    def __init__(self): self.tr = {}
    def add(self, name, x, t, p=0.0, g=1.0):
        place(self.tr.setdefault(name, np.zeros((2, N))), pan(x, p) if np.ndim(x) == 1 else x, t, g)


def build():
    b = Band()
    pl = lambda t, m, v=.6, d=.7, p=.2, br=.6: b.add("pluck", I.pluck(F(m), v, _r(), dur=d, bright=br), t, p)
    tuba = lambda t, m, v=.6, d=.3: b.add("tuba", I.brass(F(m), d, v, _r(), "tuba"), t, -.1)
    horn = lambda t, ms, v=.6, d=.3: [b.add("horn", I.brass(F(m), d, v, _r(), "horn", scoop=-12), t, (m - 62) / 24) for m in ms]
    glock = lambda t, m, v=.5, d=1.4: b.add("glock", I.glock(F(m), v, _r(), dur=d), t, -.3)
    box = lambda t, m, v=.6: b.add("musicbox", I.musicbox(F(m), v, _r()), t, .15)
    snare = lambda t, v: b.add("snare", I.snare(v, _r()), t, .05)
    pad = lambda t0, t1, ms, v=.5, a=.4: b.add("pad", I.pad([F(m) for m in ms], t1 - t0, v, _r(), att=a, rel=.4), t0)

    def groove(t0, chords, v=.6, brush=True, end=None):
        """one chord per half bar: bass on 1 and 3, banjo-style roll above, brushes on 2 and 4"""
        for i, c in enumerate(chords):
            t = t0 + i * 2 * Q
            root, ms = CH[c]
            if end and t >= end: break
            tuba(t, root - (12 if root > 47 else 0), v)
            for k, j in enumerate([0, 2, 1, 2, 0, 1, 2, 1]):
                u = t + k * Q / 4
                if not end or u < end: pl(u, ms[j] + (12 if j == 0 else 0), v * (.62 if k % 2 else .8), .5, .35)
            if brush: b.add("brush", I.brush(.6, _r()), t + Q, .1)

    def tune(t0, fn, beats=(0, 16), tr=0, v=.6, rev=None):
        for (bt, d, m) in TUNE:
            if not beats[0] <= bt < beats[1]: continue
            t = t0 + (bt - beats[0]) * Q if rev is None else t0 + (rev - bt - d) * Q
            if t >= t0 - 1e-6: fn(t, d * Q, m + tr, v)
    fife = lambda t, d, m, v: b.add("fife", I.fife(F(m), d * .9, v, _r()), t, .2)
    gl = lambda t, d, m, v: glock(t, m, v)

    def whistle(t0, beats, v=.8, tr=0):
        nt = [(t0 + (bt - beats[0]) * Q, d * Q, m + tr, v) for (bt, d, m) in TUNE if beats[0] <= bt < beats[1]]
        s, y = I.whistle(nt, _r()); b.add("whistle", y, s, -.1)

    # hook: jaunty start, then everything slides down the drain into the flash
    groove(0, ["G", "C"], .65); tune(0, fife, (0, 3.5)); tune(0, gl, (0, 3.5), 12, .4)
    for i, m in enumerate(range(91, 66, -1)):
        glock(1.95 + i * .085, m, .3 + .01 * i, .5); pl(1.95 + i * .085, m - 24, .5, .3)
    for i, c in enumerate(["o3", "o2", "o1", "D"]): horn(2.0 + i * .55, CH[c][1], .5 + .05 * i, .4); tuba(2.0 + i * .55, CH[c][0] - 12, .7, .45)
    for m in (43, 55, 59, 62, 67): b.add("stab", I.brass(F(m), .2, .75, _r(), "stab"), fr(127), (m - 56) / 22)
    b.add("cymbal", I.cymbal(.4, _r(), dur=1.4), fr(127))
    # bayou: whistled tune over the banjo roll
    s = 4.75; groove(s, ["G", "D", "Em", "C", "G"], .5, end=9.2); whistle(s, (0, 8.6))
    # drill: chromatic walk down with the camera, dead stop when it jams
    for i in range(13): tuba(9.45 + i * .115, 55 - i, .55 + .02 * i, .1); pl(9.45 + i * .115, 67 - i, .6, .25)
    for m in (42, 43, 49): b.add("stab", I.brass(F(m), .3, .8, _r(), "stab", fall=2), fr(328), 0)
    # tilt: tiptoe pizzicato that leans further off balance, scurry for the boat
    for i, m in enumerate([43, 50, 46, 50, 42, 49, 45]): pl(12.0 + i * Q / 1.0 * .92, m, .8, .6, -.1, .4)
    for i, m in enumerate([67, 70, 74, 73, 70, 66]): pl(12.23 + i * .92, m, .5, .4, .3)
    for i in range(10): pl(14.55 + i * .125, [67, 69, 70, 72, 73, 74, 76, 77, 79, 80][i], .55, .25, .3); snare(14.55 + i * .125, .22 + .02 * i)
    # mine: whistle-while-you-work, low and echoey
    pad(16.0, 18.2, [43, 50, 55], .5, .6); groove(18.25, ["Em", "C", "G"], .5, end=20.8); whistle(18.25, (4, 8.6), .7, 0)
    # alarm: held breath, then a hammering diminished figure that breaks into relief
    pad(21.0, 21.9, [40, 47, 53], .5, .3)
    for i in range(26):
        t = 21.85 + i * .125; c = CH[["o1", "o2", "o3"][min(2, i // 9)]]
        pl(t, c[1][i % 4] + 12, .6, .25, .3)
        if i % 4 == 0: tuba(t, c[0], .6 + .008 * i, .2); b.add("timpani", I.timpani(F(43), .45 + .01 * i, _r(), dur=.8), t)
    horn(fr(752), [55, 59, 62, 67], .6, .8); tuba(fr(752), 43, .6, .8); glock(fr(752), 91, .5); glock(fr(752) + .25, 95, .5); glock(fr(752) + .5, 98, .5)
    # "The lake does not."
    b.add("timpani", I.timpani(F(38), .6, _r()), fr(800)); pad(26.3, 27.2, [38, 45, 51], .5, .2)
    # whirlpool: round and round in 16ths, climbing with every victim
    t0 = fr(815); prog = ["Em", "Em", "Cm", "Cm", "o1", "o2", "o3", "o3", "D", "D", "D"]
    for i in range(42):
        t = t0 + i * .125; c = CH[prog[i // 4]]; v = .5 + .008 * i
        pl(t, c[1][[0, 1, 2, 1][i % 4]] + 12 + (12 if i > 20 else 0), v, .3, .5 * np.sin(i * .8)); glock(t, c[1][[2, 1, 0, 1][i % 4]] + 24, .18 + .006 * i, .4)
        if i % 2 == 0: snare(t, .3 + .008 * i)
        if i % 4 == 0: tuba(t, c[0] - 12, .75, .35); horn(t, c[1][:3], .45 + .008 * i, .4)
    for f, m in ((889, 40), (917, 43), (936, 38)): b.add("timpani", I.timpani(F(m), .85, _r()), fr(f)); b.add("cymbal", I.cymbal(.35, _r(), dur=1.6), fr(f))
    b.add("stab", I.brass(F(38), .4, .8, _r(), "stab"), fr(972))
    # what?: three plucks for three question marks
    for i, m in enumerate([62, 65, 68]): pl(fr(990 + 7 * i), m, .7, .7, -.3 + .3 * i); glock(fr(990 + 7 * i), m + 24, .3)
    pl(34.0, 50, .8, .8, 0, .4); pl(34.5, 45, .8, .8, 0, .4)
    # tub: music-box waltz that spirals downwards and speeds up once the sugar shows
    t, i = fr(1053), 0
    W = [(43, [71, 74, 79]), (48, [72, 76, 79]), (50, [69, 74, 78]), (43, [71, 74, 83]), (40, [71, 76, 79]), (48, [70, 75, 79]), (45, [69, 73, 78]), (44, [68, 73, 77]), (43, [67, 73, 76]), (42, [66, 70, 75]), (41, [65, 69, 74]), (38, [62, 66, 72])]
    while t < fr(1232) and i < len(W):
        d = .245 if i < 4 else .245 * .93 ** (i - 3)
        pl(t, W[i][0], .75, .7, 0, .4)
        for k in range(3): box(t + k * d, W[i][1][k], .6)
        t += 3 * d; i += 1
    # salt: tension grows with the hole
    for i in range(18):
        t = fr(1240) + i * .25; m = 40 + i // 3
        tuba(t, m, .4 + .02 * i, .18); pl(t + .125, m + 24, .5 + .015 * i, .3, .3)
        if i > 7: snare(t, .16 + .025 * (i - 7))
    pad(41.3, 45.8, [52, 59, 64], .45, 1.0)
    # canal: the tune ambles out ... and at the turn it is played backwards
    tr = fr(1456); groove(45.95, ["G", "C", "D"], .5, end=tr); tune(45.95, fife, (0, 5), 0, .6)
    for k in range(6): pl(tr + k * .05, 79 - 2 * k, .6, .3)
    for i, c in enumerate(["D", "Em", "C"]): horn(tr + .35 + i * .75, CH[c][1], .5, .5); tuba(tr + .35 + i * .75, CH[c][0] - 12, .7, .5)
    tune(tr + .35, fife, (0, 8), 0, .65, rev=4.4); tune(tr + .35, gl, (0, 8), 12, .4, rev=4.4)
    # waterfall: wide and grand
    t = fr(1528)
    for i, c in enumerate(["C", "D", "G"]):
        horn(t + i * .95, [m for m in CH[c][1]] + [CH[c][1][0] + 12], .75, .9); tuba(t + i * .95, CH[c][0] - 12, .8, .9); pad(t + i * .95, t + (i + 1) * .95, [m + 12 for m in CH[c][1]], .5, .1)
        b.add("timpani", I.timpani(F(CH[c][0] - 5), .7, _r()), t + i * .95); b.add("cymbal", I.cymbal(.3 + .06 * i, _r()), t + i * .95)
    # joy: quick fanfare; maps: two stubborn voices that never agree
    for i, (m, d) in enumerate([(67, .12), (71, .12), (74, .12), (79, .5)]): horn(fr(1626) + i * .13, [m, m - 5], .75, d); glock(fr(1626) + i * .13, m + 12, .5)
    b.add("cymbal", I.cymbal(.4, _r(), dur=1.2), fr(1638))
    for i in range(7): pl(55.15 + i * .55, [43, 50, 45, 50, 43, 49, 42][i], .75, .6, -.2, .4)
    for i in range(3): tuba(56.5 + i * .55, [50, 49, 50][i], .5, .2); pl(56.75 + i * .55, [68, 67, 68][i], .6, .4, .4)
    pad(58.4, 59.5, [43, 49, 55], .4, .3)
    # refill: water rises, then one note per barge, up the scale
    pad(59.8, 62.1, [43, 50, 59, 62], .55, 1.6)
    for i in range(14): pl(60.0 + i * .14, [55, 59, 62, 67, 71, 74, 79][i % 7] + (0 if i < 7 else 7), .3 + .02 * i, .5, .3)
    for f, m in zip([1862, 1871, 1879, 1887, 1895, 1902, 1908, 1914, 1920], [67, 69, 71, 72, 74, 76, 78, 79, 83]): glock(fr(f), m + 12, .7); horn(fr(f), [m - 12], .5, .2); pl(fr(f), m, .8, .5)
    pad(62.1, 64.7, [43, 55, 59, 62], .5, .3); b.add("cymbal", I.cymbal(.35, _r()), fr(1920)); horn(fr(1920), [55, 59, 62, 67], .6, .5); tuba(fr(1920), 43, .7, .5)
    # like bath toys: music box, one low plop to finish
    for i, m in enumerate([79, 83, 86, 91]): box(fr(1950) + i * .13, m, .7)
    for m in (67, 71, 74, 79): box(fr(1969), m, .6)
    pl(fr(1969), 43, .9, .8, 0, .4); b.add("triangle", I.triangle(.3, _r(), dur=.8), fr(1969), .3)
    return b


TARGET = {"whistle": 0, "fife": -2, "glock": -6, "tuba": -4, "horn": -5, "pluck": -2, "snare": -9, "cymbal": -12, "stab": -5, "timpani": -7, "pad": -7, "musicbox": -1, "brush": -14, "triangle": -16}


def render():
    b = build(); dry = np.zeros((2, N)); wet = np.zeros((2, N))
    for k, x in b.tr.items():
        x = x * dbg(-20 + TARGET[k] - integrated(x)); dry += x; wet += .2 * x
    # nothing rings across the jam or into the hush
    for a, z in ((fr(329) + .35, fr(355)), (fr(782), fr(786))):
        g = np.ones(N); g[ns(a):ns(z)] = .15; k = ns(.03); dry *= np.convolve(g, np.ones(k) / k, "same")
    return hp(dry + .7 * convolve_st(wet.mean(0), make_ir(1.4, 7, pre=.018, hf=1.4)), 30, 2)

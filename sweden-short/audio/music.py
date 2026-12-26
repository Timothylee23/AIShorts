# Original beat-group tune for "The Day a Whole Country Switched Sides": twangy guitar, combo organ, electric bass and drums in G, bent to fit each scene.
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, pan, place, dbg, make_ir, convolve_st, integrated, hp, lp, bp, fades, phase
import instruments as I

DUR = 2085 / 30
N = ns(DUR)
F = I.m2f
fr = lambda f: f / 30
R = rng(1967)
_r = lambda: rng(int(R.integers(1 << 30)))
_S = [("hook", 0, -10), ("left", 160, -10.5), ("border", 222, -10.5), ("wheel", 293, -11), ("ditch", 437, -11), ("lorry", 490, -10.5), ("vote", 550, -11.5), ("no", 650, -11), ("wait", 705, -12), ("anyway", 766, -10.5), ("signs", 817, -10.5), ("milk", 966, -11), ("pants", 1018, -10.5),
      ("band", 1054, -7.5), ("dawn", 1143, -12.5), ("clock", 1190, -13), ("cross", 1294, -11.5), ("breath", 1404, -13), ("go", 1486, -8.5), ("pileup", 1523, -12), ("monday", 1603, -10.5), ("ducks", 1680, -11), ("nervous", 1724, -12), ("glide", 1768, -10), ("lazy", 1813, -10.5), ("bump", 1893, -12), ("moose", 1936, -11.5), ("end", 2040, -10.5)]
SECTIONS = [(n, fr(f), fr(_S[i + 1][1]) if i + 1 < len(_S) else DUR, lv) for i, (n, f, lv) in enumerate(_S)]
# the tune: (eighth position, length, midi), four bars of 4/4; one chord per bar
TUNE = [(0, 1, 71), (1.5, .5, 74), (2, 1, 76), (3, 1, 74), (4, 1.5, 71), (6, 1, 67), (7, 1, 69), (8, 1, 72), (9.5, .5, 76), (10, 1, 79), (11, 1, 76), (12, 2.5, 74), (15, 1, 72),
        (16, 1, 71), (17.5, .5, 74), (18, 1, 76), (19, 1, 79), (20, 1.5, 83), (22, 1, 81), (23, 1, 79), (24, 1, 78), (25, 1, 76), (26, 1, 74), (27, 1, 72), (28, 3, 67)]
CH = {"G": (43, [59, 62, 67]), "C": (48, [60, 64, 67]), "Em": (40, [59, 64, 67]), "D": (38, [57, 62, 66]), "D7": (38, [60, 62, 66]), "Am": (45, [60, 64, 69]), "Cm": (48, [60, 63, 67]), "Gm": (43, [58, 62, 67]), "Eb": (39, [58, 63, 67]), "o": (42, [57, 60, 63, 66])}
BARS = ["G", "C", "Em", "D7"]


def twang(f, d, v, r):
    """bright plucked string through a tremolo amp"""
    x = I.pluck(f, v, r, dur=max(.35, d * 1.5), bright=.95, pos=.09); t = np.arange(len(x)) / SR; return np.tanh(1.8 * x) * (1 - .22 * (1 + np.sin(2 * np.pi * 6.3 * t)) / 2)
def organ(fs, d, v, r):
    """reedy transistor organ with vibrato"""
    n = ns(d + .04); t = np.arange(n) / SR; vib = 1 + .005 * np.sin(2 * np.pi * 6.6 * t); return fades(lp(sum(.6 * signal.square(phase(f * vib)) + .4 * signal.sawtooth(phase(2 * f * vib)) for f in fs), 3000) * v / len(fs), .006, .035)
def bass(f, d, v, r): x = I.pluck(f, v, r, dur=max(.2, d), bright=.35, pos=.25); return fades(np.tanh(1.5 * x), .001, .03)
def kick(v): t = tt(.22); return np.sin(phase(52 + 90 * np.exp(-t / .018))) * np.exp(-t / .075) * v
def hat(v, r, d=.05): t = tt(d * 3); return hp(r.standard_normal(len(t)), 7000) * np.exp(-t / d) * v


class Band:
    def __init__(self): self.tr = {}
    def add(self, name, x, t, p=0.0, g=1.0): place(self.tr.setdefault(name, np.zeros((2, N))), pan(x, p) if np.ndim(x) == 1 else x, t, g)


def build():
    b = Band()
    gtr = lambda t, m, d=.25, v=.8: b.add("twang", twang(F(m), d, v, _r()), t, -.25)
    org = lambda t, ms, d=.15, v=.7: b.add("organ", organ([F(m) for m in ms], d, v, _r()), t, .3)
    bs = lambda t, m, d=.25, v=.85: b.add("bass", bass(F(m), d, v, _r()), t)
    pl = lambda t, m, v=.6, d=.5, p=.2, br=.7: b.add("pluck", I.pluck(F(m), v, _r(), dur=d, bright=br), t, p)
    gl = lambda t, m, v=.5, d=1.0: b.add("glock", I.glock(F(m), v, _r(), dur=d), t, -.35)
    tuba = lambda t, m, v=.6, d=.2: b.add("tuba", I.brass(F(m), d, v, _r(), "tuba"), t, -.1)
    horn = lambda t, ms, v=.6, d=.3, fall=0.: [b.add("horn", I.brass(F(m), d, v, _r(), "horn", scoop=-12, fall=fall), t, (m - 64) / 24) for m in ms]
    stab = lambda t, ms, v=.75, d=.18: [b.add("stab", I.brass(F(m), d, v, _r(), "stab"), t, (m - 60) / 22) for m in ms]
    box = lambda t, m, v=.6: b.add("musicbox", I.musicbox(F(m), v, _r()), t, .15)
    snare = lambda t, v: b.add("snare", I.snare(v, _r()), t, .05)
    kk = lambda t, v=.9: b.add("kick", kick(v), t)
    hh = lambda t, v=.5: b.add("hat", hat(v, _r()), t, .35)
    cym = lambda t, v=.35, d=1.2: b.add("cymbal", I.cymbal(v, _r(), dur=d), t)
    pad = lambda t0, t1, ms, v=.5, a=.3: b.add("pad", I.pad([F(m) for m in ms], t1 - t0, v, _r(), att=a, rel=.3), t0)

    def groove(t0, end, chords, e=.2, v=.8, tr=0, drums=True, keys=True):
        """one bar = eight eighths of length e: walking bass, off-beat organ, backbeat"""
        i = 0
        while t0 + i * e < end - .04:
            t = t0 + i * e; root, ms = CH[chords[(i // 8) % len(chords)]]; k = i % 8
            if k in (0, 3, 4, 6): bs(t, root + tr + (0, 0, 0, 7, 12, 0, 7)[k] - (12 if root + tr > 47 else 0), e * 1.3, v)
            if keys and k in (2, 3, 6): org(t, [m + tr for m in ms], e * .55, .7 * v)
            if drums: hh(t, .5 if k % 2 == 0 else .3); (k in (0, 3, 4)) and kk(t, v); (k in (2, 6)) and snare(t, .5 * v)
            i += 1

    def tune(t0, fn, a=0, z=32, e=.2, tr=0, end=99):
        for p, d, m in TUNE:
            if a <= p < z and t0 + (p - a) * e < end: fn(t0 + (p - a) * e, m + tr, d * e)
    lead = lambda t, m, d: gtr(t, m, d, .85)
    bell = lambda t, m, d: gl(t, m + 12, .35)
    whis = lambda t0, a, z, e, tr=0, v=.7: (lambda r: b.add("whistle", r[1], r[0], -.1))(I.whistle([(t0 + (p - a) * e, d * e, m + tr, v) for p, d, m in TUNE if a <= p < z], _r()))
    fill = lambda t, n=6, e=.08: [snare(t + i * e, .3 + .06 * i) for i in range(n)]

    # hook: straight in with the band; a slide up as everyone changes sides
    groove(0, fr(90), BARS, .19); tune(0, lead, 0, 16, .19, 0, fr(88)); cym(0)
    for i in range(14): gtr(fr(92) + i * .066, 55 + i * 2, .1, .6); hh(fr(92) + i * .066, .5)
    fill(fr(108), 5, .075); stab(fr(120), [55, 59, 62, 67], .8, .35); cym(fr(120), .5); kk(fr(120))
    whis(fr(136), 22, 26, .17, 0, .8); stab(fr(153), [55, 62, 67], .55, .12)
    # left ... and right
    groove(fr(160), fr(222), ["G", "C"], .2, .75); tune(fr(160), lead, 0, 11, .2, 0, fr(220))
    groove(fr(222), fr(262), ["Eb", "D7"], .165, .75, 1); tune(fr(222), lambda t, m, d: horn(t, [m - 11], .6, d), 16, 24, .165, 0, fr(260))
    stab(fr(269), [49, 55, 58, 64], .9, .3); kk(fr(269)); gtr(fr(281), 52, .3); gtr(fr(281) + .13, 51, .4)
    # the wheel is on the left too: small, puzzled groove
    groove(fr(293), fr(435), ["Em", "C", "Am", "D7"], .2, .6, 0, True, False); tune(fr(293), lambda t, m, d: pl(t, m, .7, .4, .2, .8), 0, 12, .2, 0, fr(350)); tune(fr(354), lambda t, m, d: org(t, [m], d * .8, .5), 16, 28, .2, 0, fr(432))
    # ditch: tiptoe, then up and down round the lorry
    for i, m in enumerate([43, 50, 42, 50, 41, 50, 40, 50, 39]): bs(fr(439) + i * .19, m, .12, .7); (i % 2) and gl(fr(439) + i * .19, m + 36, .3)
    for i in range(10): a = fr(490) + i * .195; bs(a, 40 + (i % 4 > 1) * 3, .14); gtr(a + .097, [64, 67, 71, 74, 76, 74, 71, 67, 64, 63][i], .12, .7); (i % 2) and snare(a, .3)
    # the vote: mock-solemn organ, then five blunt noes and one tiny yes
    for i, c in enumerate([[55, 59, 62], [55, 60, 64], [54, 60, 62], [55, 59, 62], [52, 59, 64], [54, 57, 62]]): org(fr(552) + i * .53, c, .49, .6); tuba(fr(552) + i * .53, [43, 36, 38, 43, 40, 38][i], .5, .4)
    for i in range(5): tuba(fr(652 + 4 * i), 40 - i, .85, .1); snare(fr(652 + 4 * i), .35)
    gl(fr(682), 91, .6); horn(fr(690), [58, 64], .45, .3)
    # eight years: ticking pizzicato, then the sneaky decision
    for i in range(13): pl(fr(707) + i * .16, [67, 62, 70, 62, 69, 62, 67, 62][i % 8] - (i // 8), .5, .2); (i % 2 == 0) and bs(fr(707) + i * .16, 43 - i // 4, .12, .6)
    for i, m in enumerate([50, 51, 52, 53]): bs(fr(767) + i * .16, m - 12, .12); pl(fr(767) + i * .16 + .08, m + 12, .5, .2)
    stab(fr(788), [55, 59, 62, 67, 71], .85, .3); cym(fr(788), .4); kk(fr(788)); tune(fr(797), lead, 20, 24, .15, 0, fr(815))
    # campaign: the band gathers, one player at a time
    groove(fr(817), fr(904), ["C", "D7"], .19, .75, 0, True, False); tune(fr(817), lead, 8, 24, .19, 0, fr(902)); groove(fr(906), fr(966), ["Em", "D7"], .19, .8); tune(fr(906), lead, 16, 27, .19, 0, fr(962)); tune(fr(906), bell, 16, 27, .19, 0, fr(962))
    for i, m in enumerate([79, 83, 86, 83, 81, 84, 88, 84]): box(fr(967) + i * .2, m, .6); (i % 2 == 0) and bs(fr(967) + i * .2, [43, 47, 45, 50][i // 2], .2, .5)
    for i, (dt, m) in enumerate([(0, 55), (.2, 58), (.3, 59), (.5, 62), (.7, 61), (.8, 60), (.95, 55)]): horn(fr(1019) + dt, [m], .6, .13, -1.5 if i == 6 else 0)
    [snare(fr(1019) + .25 + .5 * i, .4) for i in range(2)]
    # the hit song
    groove(fr(1054), fr(1141), BARS, .177, 1.0); tune(fr(1054), lead, 0, 16, .177, 0, fr(1140)); tune(fr(1054), lambda t, m, d: org(t, [m + 12], d * .85, .45), 0, 16, .177, 0, fr(1140)); cym(fr(1054), .5); cym(fr(1054) + 8 * .177, .4); fill(fr(1132), 4, .07); stab(fr(1141), [55, 59, 62, 67], .8, .2)
    # before sunrise
    pad(fr(1146), fr(1240), [43, 55, 62, 69], .5, .8); [box(fr(1150) + i * .42, m, .45) for i, m in enumerate([83, 79, 86, 81, 79, 74])]
    pad(fr(1238), fr(1296), [40, 52, 59, 66], .5, .3); [bs(fr(1240) + i * .26, 40, .14, .5) for i in range(5)]
    # crossing on tiptoe: slow waltz
    for i in range(12):
        a = fr(1296) + i * .3; c = [[40, 59, 64], [45, 60, 64], [47, 59, 63], [40, 59, 64]][i // 3]; (bs(a, c[0], .25, .7) if i % 3 == 0 else [pl(a, m, .5, .25) for m in c[1:]]); gl(a, [76, 79, 78, 76, 81, 79, 78, 75, 71, 76, 74, 71][i], .3)
    pad(fr(1296), fr(1404), [52, 59, 64], .35, .5)
    # hold your breath
    for i in range(20): b.add("pluck", I.pluck(F(62 + (i % 2)), .25 + .02 * i, _r(), dur=.12, bright=.6), fr(1408) + i * .083, .2)
    pad(fr(1406), fr(1468), [50, 57, 62, 68], .5, 1.4)
    # off they go
    fill(fr(1478), 4, .07); groove(fr(1486), fr(1522), ["G", "D7"], .15, 1.0); tune(fr(1486), lead, 16, 24, .15, 0, fr(1521)); tune(fr(1486), lambda t, m, d: horn(t, [m - 12], .7, d), 16, 24, .15, 0, fr(1521)); cym(fr(1486), .55)
    # the pile-up that never came
    pad(fr(1524), fr(1571), [42, 54, 57, 60], .5, .15); [bs(fr(1525) + i * .19, 42 + (i % 2), .12, .6) for i in range(8)]
    whis(fr(1573), 22, 24, .22, -5, .6); pl(fr(1590), 71, .6); pl(fr(1596), 67, .6)
    # Monday: neat and careful
    groove(fr(1603), fr(1679), BARS, .195, .65); tune(fr(1603), lambda t, m, d: pl(t, m, .75, .4, .1, .85), 0, 13, .195, 0, fr(1677)); tune(fr(1603), bell, 0, 13, .195, 0, fr(1677))
    for i in range(8): tuba(fr(1681) + i * .175, [43, 47, 50, 47, 48, 50, 52, 50][i] - 0, .5, .1); (i % 2) and box(fr(1681) + i * .175, [83, 86, 88, 86][i // 2], .5)
    for i in range(16): pl(fr(1725) + i * .087, 64 + (i % 2) * (1 + i // 8), .4, .12); (i % 4 == 0) and bs(fr(1725) + i * .087, 40 + i // 8, .1, .6)
    for i in range(9): a = fr(1769) + i * .165; r, ms = CH[["G", "C", "D7"][i // 3]]; (bs(a, r - (12 if r > 47 else 0), .2, .7) if i % 3 == 0 else [pl(a, m, .5, .25) for m in ms]); gl(a, [79, 83, 86, 88, 84, 79, 78, 81, 86][i], .45)
    pad(fr(1768), fr(1813), [55, 62, 67], .5, .2)
    # relaxed again ... until the bump
    groove(fr(1813), fr(1890), ["G", "C"], .215, .6); whis(fr(1813), 0, 12, .215, 0, .85)
    for i, m in enumerate([67, 66, 65, 60]): horn(fr(1903) + i * .24, [m - 7, m - 13], .5, .18 if i < 3 else .5, 0 if i < 3 else -2)
    # moose: a lonesome twang
    for i, (dt, m) in enumerate([(0, 52), (.3, 55), (.45, 57), (.6, 59), (1.1, 57), (1.4, 52)]): gtr(fr(1938) + dt, m, .5, .8)
    for i in range(5): bs(fr(1938) + i * .39, 40, .2, .55)
    for i in range(8): a = fr(1998) + i * .167; tuba(a, [40, 47, 40, 47, 41, 48, 42, 49][i] - 12 * (i % 2), .55, .1); (i % 2) and pl(a, 64 + i // 2, .5, .2)
    # stare ... and button
    stab(fr(2041), [46, 52, 55, 61], .6, .25); [gtr(fr(2048) + dt, m, .4, .7) for dt, m in ((0, 71), (.12, 74), (.2, 76), (.36, 74))]
    stab(fr(2064), [43, 55, 59, 62, 67], .85, .2); kk(fr(2064)); cym(fr(2064), .4, .5); snare(fr(2064), .5); gl(fr(2064), 91, .5)
    return b


TARGET = {"whistle": 0, "twang": -1, "organ": -6, "bass": -4, "kick": -7, "hat": -17, "snare": -10, "glock": -8, "tuba": -4, "horn": -4, "pluck": -2, "cymbal": -14, "stab": -5, "pad": -9, "musicbox": -3}


def render():
    b = build(); dry = np.zeros((2, N)); wet = np.zeros((2, N))
    for k, x in b.tr.items(): x = x * dbg(-20 + TARGET[k] - integrated(x)); dry += x; wet += (.3 if k == "twang" else .05 if k in ("bass", "kick") else .15) * x
    return hp(dry + .7 * convolve_st(wet.mean(0), make_ir(1.2, 7, pre=.02, hf=1.5)), 30, 2)

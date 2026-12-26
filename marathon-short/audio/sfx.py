# Sound effects for the marathon short, all synthesized. Levels in LU relative to the voice; SFX_DB is added to events.
from sfx_lib import *
from sfx_lib import _r

DUR = 2025 / 30
N = ns(DUR)
SFX_DB = -6.0
STEP = 0.975  # metres per footfall in the picture


def thud(f=70, d=.3): t = tt(d); return np.sin(phase(f * (1 + .8 * np.exp(-t / .03)))) * np.exp(-t / .07) + .3 * bp(_r().standard_normal(len(t)), 200, 1800) * np.exp(-t / .03)
def gun(d=.7): t = tt(d); r = _r(); return r.standard_normal(len(t)) * (np.exp(-t / .012) + .16 * np.exp(-t / .13)) + 1.2 * np.sin(phase(np.full(len(t), 85.))) * np.exp(-t / .05)
def bark(f=430, d=.17):
    t = tt(d); f0 = f * (1 + .7 * np.sin(np.pi * np.minimum(1, t / d * 1.3))); x = signal.sawtooth(phase(f0)) + .5 * _r().standard_normal(len(t))
    return fades((bp(x, 500, 1500) + .7 * bp(x, 1800, 3200)) * np.sin(np.pi * t / d) ** .7, .004, .04)
def engine(d, rate=9., lugs=1.):
    """single-cylinder chug with a little rattle"""
    x = np.zeros(ns(d) + ns(.2)); r = _r(); k = 0.
    while k < d: p = modal(.13, [(74, 1, .03), (148, .6, .02), (310, .35, .012), (900, .12, .006)], r) * r.uniform(.8, 1.1) * lugs; x[ns(k):ns(k) + len(p)] += p; k += 1 / rate * r.uniform(.94, 1.06)
    return fades(x[:ns(d)] + .05 * bp(r.standard_normal(ns(d)), 1500, 4500), .06, .15)
def honk(d=.3): t = tt(d); f = 330 * (1 - .12 * t / d); x = signal.sawtooth(phase(f)) + .6 * signal.square(phase(f * 1.5)); return fades(bp(x, 350, 1700) * (1 + .3 * np.sin(phase(np.full(len(t), 42.)))), .015, .07)
def feet(x_speed, d, n=1, k=.5):
    out = np.zeros((2, ns(d) + ns(.5))); r = _r()
    for i in range(n):
        rate, ph, p = x_speed / STEP * r.uniform(.94, 1.06), r.uniform(0, 1), r.uniform(-.6, .6) if n > 1 else 0
        for c in np.arange(ph / rate if n > 1 else .02, d, 1 / rate): place(out, pan(thud(r.uniform(85, 130), .12) * .5 + bp(r.standard_normal(ns(.12)), 900, 4200) * np.exp(-tt(.12) / .02) * k, p), c, r.uniform(.6, 1))
    return out[:, :ns(d)]
def murmur(d, kind=0):
    r = _r(); n = ns(d); x = sum(bp(colored(n, rng(50 + i), .7), f * .85, f * 1.2) * (.5 + .5 * smooth_noise(n, rng(80 + i), 4.5)) for i, f in enumerate((240, 420, 700, 1150))); return widen(x, r, 15, .7)[:, :n]
def gasp(d=.6): t = tt(d); r = _r(); return widen(bp(r.standard_normal(len(t)), 500, 3800) * np.sin(np.pi * np.minimum(1, t / d * 1.6)) ** 2 * (t < d / 1.6), r, 13, .6)[:, :len(t)]
def cough(): t = tt(.2); x = bp(_r().standard_normal(len(t)), 300, 2600) + .6 * signal.sawtooth(phase(150 * (1 - .4 * t / .2))); return lp(x, 3200) * np.exp(-t / .05) * np.minimum(1, t / .006)
def crunch(): r = _r(); return crumble(.12, 220)[:ns(.2)] + .5 * bp(r.standard_normal(ns(.2)), 1200, 6000) * np.exp(-tt(.2) / .035)
def tummy(d=.8): t = tt(d); f = 75 + 38 * np.sin(2 * np.pi * 3.1 * t) + 20 * smooth_noise(len(t), _r(), 9); return lp(signal.sawtooth(phase(f)), 480) * np.sin(np.pi * t / d) + .6 * gurgle(d, 26)[:len(t)]
def clink(f=2600): return modal(.5, [(f, 1, .12), (f * 1.51, .6, .08), (f * 2.3, .4, .05)], _r())
def cork(): return plop(380, .16) + clink(3100)[:ns(.16)] * .15
def slam(): return thud(52, .9) * 1.4 + lp(_r().standard_normal(ns(.9)), 900) * np.exp(-tt(.9) / .05) + .5 * clang(120, .9)[:ns(.9)]
def hoot(d=.7): t = tt(d); f = 520 + 260 * np.sin(2 * np.pi * 1.4 * t); return np.sin(phase(f)) * np.sin(np.pi * t / d) + .3 * np.sin(phase(f * 1.502)) * np.sin(np.pi * t / d)


def cues():
    C = []; E = lambda f, n, x, lv, p=0., s=.08: C.append((fr(f), n, x, lv, "event", p, s)); B = lambda a, z, n, x, lv: C.append((fr(a), n, fades(x, .05, .1), lv, "bed", 0., 0.)); D = lambda a, z: fr(z - a) + .06
    # places
    for a, z in ((0, 88), (137, 208), (893, 934), (1196, 1245), (1643, 1810)): B(a, z, "stadium murmur", murmur(D(a, z)), -23)
    for a, z in ((208, 294), (393, 496), (496, 620), (620, 697), (755, 893), (934, 1011), (1112, 1161), (1302, 1423), (1423, 1594), (1866, 1903)): B(a, z, "country air", air(D(a, z), .6, 0), -29)
    # hook
    E(0, "footsteps", feet(3, 2.9), -14); E(44, "ribbon snaps", un(G.whoosh(.3, _r())), -11); E(45, "cheer", cheer(1.4), -8); E(87, "engine", engine(1.7, 10), -9); E(98, "car horn", honk(.16), -11, .3); E(104, "car horn", honk(.28), -10, .3)
    # start
    E(203, "starting gun", gun(), -3, -.3, .3); E(210, "32 runners", feet(3.2, 2.8, 9), -10); E(206, "cheer", cheer(1.0), -13)
    # dust
    E(296, "engines pass", np.stack([engine(2.4, 11) * np.linspace(1, .3, ns(2.4)), engine(2.4, 11) * np.linspace(.3, 1, ns(2.4))]), -8); E(312, "car horn", honk(.3), -11, .2); E(341, "dust blast", un(G.whoosh(1.2, _r(), peak=.4, f_lo=300, f_hi=1800)), -9)
    for f, p in ((345, -.3), (363, .2), (369, .1), (378, -.4), (384, -.3), (389, .4)): E(f, "cough", cough(), -9, p)
    # well + organiser
    E(400, "tired feet", feet(1.5, 2.0, 4), -16); E(463, "bucket creaks", un(G.creak(.6, _r(), 160, 240)), -13, .2); E(474, "water drip", plop(520), -10, .1); E(485, "water drip", plop(600), -11, .1)
    E(510, "stumbling", feet(1.1, 2.5), -12, -.3); E(562, "dizzy", hoot(.9), -17, -.3); E(588, "pencil scribble", un(rustle(.5)), -13, .3); E(605, "pencil tick", ting(2100), -12, .3)
    # falls
    for i, f0 in enumerate([632, 640, 645, 652, 660, 668, 674, 682]): E(f0 + 8, "runner drops", thud(75 + 4 * i), -7, -.5 + .14 * i)
    # dog
    E(698, "sprint", feet(4.6, 1.9), -11, .1)
    for f in (699, 706, 716, 723, 735, 743, 750): E(f, "bark", bark(400 + 12 * (f % 5)), -8, -.4)
    # postman
    E(757, "light steps", feet(2.8, 1.8), -14)
    for f in (818, 832, 846, 858): E(f, "apple bite", crunch(), -8, .1)
    E(866, "stomach", tummy(.95), -5); E(899, "cheer", cheer(1.0), -12); E(908, "proud squeak", ting(1800), -13, .4)
    # Lorz and the car
    E(935, "slowing steps", np.concatenate([feet(v, .5)[0] for v in (2.6, 2.1, 1.6, 1.1)]), -13); E(938, "panting", np.concatenate([bp(_r().standard_normal(ns(.3)), 500, 2600) * np.sin(np.pi * tt(.3) / .3) ** 2 for _ in range(8)]), -14); E(955, "car pulls up", engine(1.9, 8) * np.linspace(.3, 1, ns(1.9)), -11, -.4); E(1002, "car horn", honk(.2), -11, -.2)
    E(1012, "hop in", un(G.whoosh(.35, _r())), -11); E(1026, "lands on seat", squeak(300, 520, .14), -9); E(1018, "engine", engine(1.75, 11), -9)
    E(1056, "engine", engine(.5, 10), -9); E(1062, "sputter", engine(.35, 5), -7); E(1069, "bang", gun(.8), -2, .2, .25); E(1072, "steam", hp(_r().standard_normal(ns(1.4)), 2500) * np.exp(-tt(1.4) / .5), -11, .2); E(1080, "parts rattle", un(G.rattle(.6, _r(), 30, heavy=True)), -11, .2); E(1089, "part drops off", clang(420, .7), -12, .4)
    E(1096, "hop out", un(G.whoosh(.35, _r())), -12); E(1108, "lands", thud(95), -9); E(1113, "jogging in", feet(2.9, 1.6), -13)
    # stadium
    E(1160, "crowd goes wild", cheer(1.4), -4); E(1178, "crowd goes wild", cheer(1.4), -5); E(1206, "cheer", cheer(1.2), -10); E(1222, "medal glints", ting(2600), -11, -.2); E(1256, "wait a minute", ting(1500), -8, .3); E(1284, "crowd gasps", gasp(.75), -5); E(1287, "medal withdrawn", un(G.whoosh(.4, _r())), -11)
    # Hicks
    E(1303, "trudging", feet(1.7, 2.5), -12); E(1383, "bottle down", clink(1900), -9); E(1390, "rat sniff", squeak(2100, 2900, .09), -9, -.4); E(1397, "rat squeak", squeak(3000, 1500, .22), -7, -.4); E(1403, "rat drops", thud(120, .2), -9, -.4)
    E(1424, "three runners", feet(2.1, 5.3, 3), -14); E(1494, "poison cork", cork(), -7, -.4); E(1496, "bottle clink", clink(2300), -12, -.4); E(1516, "egg", crunch(), -8); E(1540, "brandy cork", cork(), -7, .4); E(1542, "glug", gurgle(.6, 22), -10, .4); E(1560, "gulp", slurp(.3), -8); E(1569, "zap", un(G.whoosh(.5, _r(), f_lo=500, f_hi=4000)), -6); E(1570, "eyes pop", ting(3000), -8)
    E(1595, "woozy", hoot(1.6), -11); E(1606, "dream dog", bark(300, .3), -13, -.5, .5); E(1622, "dream rat", squeak(1500, 2400, .2), -13, .5, .5); E(1632, "dream dog", bark(260, .35), -14, .4, .5)
    E(1645, "carried", feet(1.5, 2.6, 2), -12); E(1700, "feet pedalling in the air", un(G.whoosh(.8, _r())), -15)
    E(1726, "slow shuffle", feet(.45, 2.6, 2), -14)
    for i in range(9): E(1728 + 9 * i, "tortoise step", thud(150 - 25 * (i % 2), .14), -13, -.4 + .1 * i)
    E(1774, "tortoise wins", ting(1200), -10, .1); E(1794, "feeble ribbon", un(G.whoosh(.3, _r())), -13); E(1800, "one polite clap", un(G.applause(.5, _r(), 1)), -11, .3)
    # gate
    E(1823, "gate swings", un(G.creak(.32, _r(), 120, 210)), -9); E(1832, "gate slams", slam(), -1, 0, .3); E(1840, "bolt", clang(520, .35), -9, .2); E(1867, "gate creaks open", un(G.creak(.5, _r(), 90, 190)), -7, -.3); E(1888, "whoop", un(G.whoosh(.3, _r())), -13)
    # Boston + ending
    B(1903, 1966, "street crowd", murmur(D(1903, 1966)), -21); E(1904, "running on cobbles", feet(3.2, 2.0, 1, 1.), -13); E(1936, "cheer", cheer(1.4), -5); E(1938, "ribbon snaps", un(G.whoosh(.3, _r())), -11)
    E(1966, "car waiting", engine(1.9, 6), -14, .4); E(1970, "car horn", honk(.15), -11, .4); E(1990, "runs off", feet(2.9, 1.1, 1, 1.), -12); E(2012, "engine gives up", engine(.3, 5), -14, .4)
    return C


def render(v_ref):
    out = np.zeros((2, N)); send = np.zeros((2, N)); log = []
    for t, name, x, lv, kind, p, s in cues():
        x = np.nan_to_num(np.asarray(x, float)); x = pan(x, p) if x.ndim == 1 else x
        cur = momentary_max(np.pad(x, ((0, 0), (0, max(0, ns(.42) - x.shape[1]))))) if kind == "event" else integrated(x)
        assert np.isfinite(cur), name
        x = x * dbg(v_ref + lv + (SFX_DB if kind == "event" else 0) - cur); lim = dbg(v_ref + 17)
        if np.abs(x).max() > lim: x = np.tanh(x / lim) * lim
        place(out, x, t); s and place(send, x, t, s); log.append((t, name, lv, kind))
    return hp(out + .6 * convolve_st(send, make_ir(1.1, 77, pre=.01, hf=1.5)), 28, 2), log

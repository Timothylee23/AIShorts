# Sound effects for the emu short, all synthesized. Levels in LU relative to the voice; SFX_DB is added to events.
from sfx_lib import *
from sfx_lib import _r

DUR = 2106 / 30
N = ns(DUR)
SFX_DB = -6.0


def thud(f=70, d=.3): t = tt(d); return np.sin(phase(f * (1 + .8 * np.exp(-t / .03)))) * np.exp(-t / .07) + .3 * bp(_r().standard_normal(len(t)), 200, 1800) * np.exp(-t / .03)
def murmur(d): r = _r(); n = ns(d); x = sum(bp(colored(n, rng(50 + i), .7), f * .85, f * 1.2) * (.5 + .5 * smooth_noise(n, rng(80 + i), 4.5)) for i, f in enumerate((240, 420, 700, 1150))); return widen(x, r, 15, .7)[:, :n]
def tick(f=2100): return modal(.09, [(f, 1, .012), (f * 1.7, .5, .008), (f * .45, .5, .02)], _r())
def pop(f=420): return plop(f, .13)
def quack(f=330, d=.16): t = tt(d); g = f * (1.15 - .35 * t / d); x = signal.sawtooth(phase(g)) + .3 * _r().standard_normal(len(t)); return fades((bp(x, 900, 1500) + .8 * bp(x, 2200, 3000)) * (.6 + .4 * np.sign(np.sin(phase(np.full(len(t), 55.))))), .008, .05)
def toy(a=780, d=.2):
    """rubber toy squeezed and let go: squeaky chirp up, wheezy fall"""
    t = tt(d); u = t / d; f = a * (1 + .55 * np.sin(np.pi * np.minimum(1, u * 1.5)) - .25 * u); x = np.tanh(2.2 * np.sin(phase(f))) + .35 * np.sin(phase(2.02 * f)) + .25 * bp(_r().standard_normal(len(t)), 1500, 5000); return fades(x * (.55 + .45 * np.sin(np.pi * u)), .008, .04)
def toys(d, dens, lo=560, hi=1250):
    out = np.zeros((2, ns(d) + ns(.4))); r = _r()
    for t0 in np.sort(r.uniform(0, d, int(d * dens))): place(out, pan(toy(r.uniform(lo, hi), r.uniform(.09, .2)), r.uniform(-.8, .8)), t0, r.uniform(.3, 1))
    return out[:, :ns(d)]
def rain(d): r = _r(); n = ns(d); return widen(bp(colored(n, r, .35), 700, 6500) + .25 * hp(r.standard_normal(n), 3500) * (smooth_noise(n, r, 60) > .9), r, 15, .8)[:, :n]
def gale(d): r = _r(); n = ns(d); x = colored(n, r, .9); w = .5 + .5 * smooth_noise(n, r, .9); return widen(bp(x, 160, 700) * w + .5 * bp(x, 600, 1300) * w ** 2, r, 13, .6)[:, :n]
def thunder(d=2.0): t = tt(d); r = _r(); return (lp(colored(len(t), r, 1.3), 260) * (.4 + .6 * np.abs(smooth_noise(len(t), r, 9))) + .4 * bp(r.standard_normal(len(t)), 300, 2400) * np.exp(-t / .07)) * np.exp(-t / (d * .4)) * np.minimum(1, t / .008)
def sea(d, close=.6): r = _r(); n = ns(d); w = .55 + .45 * np.sin(2 * np.pi * .23 * tt(d) + r.uniform(0, 6)); return widen(bp(colored(n, r, .9), 150, 2200, 1) * w + close * .12 * hp(colored(n, r, .4), 2200) * w ** 2, r, 14, .7)[:, :n]
def surf(d=1.6): t = tt(d); r = _r(); u = t / d; return widen(bp(colored(len(t), r, .5), 250, 5200, 1) * np.sin(np.pi * np.minimum(1, u ** .7)) ** 1.6, r, 15, .8)[:, :len(t)]
def freeze(d=.8):
    x = crumble(d, 160)[:ns(d)] * np.exp(-tt(d) / .28)
    for i, f in enumerate((2400, 3100, 3900, 4700)): y = modal(.6, [(f, 1, .12), (f * 1.6, .4, .06)], _r()) * .5; a = ns(.05 * i); x[a:a + len(y)] += y[:len(x) - a]
    return x
def phone(d=.6): t = tt(d); return fades((np.sin(phase(np.full(len(t), 1150.))) + .7 * np.sin(phase(np.full(len(t), 1440.)))) * (.5 + .5 * np.sign(np.sin(phase(np.full(len(t), 21.))))), .01, .08)
def blip(f=900, d=.09): t = tt(d); return fades(lp(signal.square(phase(np.full(len(t), float(f)))), 4500), .004, .02)
def glassy(f=1500): return modal(.35, [(f, 1, .07), (f * 1.9, .6, .05), (f * 2.7, .4, .03)], _r())
def boing(d=.45): t = tt(d); f = 190 * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t / .2)) * (1 + .5 * t / d); return np.sin(phase(f)) * np.exp(-t / .16) + .3 * np.sin(phase(2.5 * f)) * np.exp(-t / .08)
def gull(d=.5, f=1150): t = tt(d); g = f * (1 + .35 * np.exp(-t / .07) - .25 * t / d); return fades(bp(signal.sawtooth(phase(g)), 900, 4200), .02, .15)
def horn(d=.9): t = tt(d); return fades(lp(signal.sawtooth(phase(np.full(len(t), 98.))) + signal.sawtooth(phase(np.full(len(t), 123.5))), 900), .05, .18)
def gavel(): return modal(.25, [(520, 1, .03), (900, .7, .02), (1700, .4, .012)], _r()) + .8 * thud(140, .25)


def boom(n=3, f=62, rate=5.5):
    """an emu's deep throat drumming"""
    x = np.zeros(ns(n / rate + .4)); r = _r()
    for k in range(n): t = tt(.3); p = np.sin(phase(f * r.uniform(.95, 1.05) * (1 + .35 * np.exp(-t / .02)))) * np.exp(-t / .075) * np.minimum(1, t / .006); p = p + .35 * np.sin(phase(np.full(len(t), 2.02 * f))) * np.exp(-t / .05) + .12 * bp(r.standard_normal(len(t)), 150, 700) * np.exp(-t / .03); a = ns(k / rate); x[a:a + len(p)] += p
    return x
def grunt(f=95, d=.22): t = tt(d); g = f * (1.1 - .25 * t / d); return fades(bp(signal.sawtooth(phase(g)) * (.6 + .4 * np.sin(phase(np.full(len(t), 31.)))), 120, 900), .012, .07)
def feet(d, rate, dens=1.0, f=95):
    """many soft three-toed feet on dry earth"""
    out = np.zeros((2, ns(d) + ns(.2))); r = _r()
    for t0 in np.sort(r.uniform(0, d, int(d * rate * dens))): t = tt(.1); place(out, pan((np.sin(phase(f * r.uniform(.8, 1.3) * (1 + .6 * np.exp(-t / .01)))) * np.exp(-t / .022) + .35 * bp(r.standard_normal(len(t)), 500, 2600) * np.exp(-t / .014)) * r.uniform(.4, 1), r.uniform(-.8, .8)), t0)
    return out[:, :ns(d)]
def engine(d, f=31, hard=1.0): t = tt(d); r = _r(); g = f * (1 + .06 * smooth_noise(len(t), r, 3)); x = signal.sawtooth(phase(g)) + .7 * signal.square(phase(g * 1.5)) + .5 * colored(len(t), r, .6); return lp(x * (.75 + .25 * np.sin(phase(g * .5))), 700 + 500 * hard)
def bush_night(d): r = _r(); return st(un(G.crickets(d, r, 3)) if np.ndim(G.crickets(.2, rng(1), 1)) == 1 else G.crickets(d, r, 3))[:, :ns(d)]
def fly(d): t = tt(d); r = _r(); x = lp(signal.sawtooth(phase(205 * (1 + .09 * smooth_noise(len(t), r, 4)))), 2600); p = np.sin(2 * np.pi * .48 * t); return fades(np.stack([x * (.6 - .4 * p), x * (.6 + .4 * p)]) * (.5 + .5 * np.abs(p)), .05, .1)
def ping(f=2300, d=.4): t = tt(d); return np.sin(phase(f * (1 - .45 * (t / d) ** .6))) * np.exp(-t / .09) + modal(d, [(f * 1.7, .5, .03), (f * .6, .5, .02)], _r())[:len(t)]
def sproing(d=.8): t = tt(d); w = np.sin(2 * np.pi * (15 - 5 * t / d) * t); return (np.sin(phase(330 * (1 + .28 * w) * (1 + .5 * t / d))) + .4 * np.sin(phase(815 * (1 + .28 * w)))) * np.exp(-t / .24)
def munch(d=.14): r = _r(); n = ns(d); return bp(r.standard_normal(n), 700, 3800) * np.exp(-((tt(d) - d * .35) / (d * .22)) ** 2) * (.5 + .5 * np.abs(smooth_noise(n, r, 60)))
def stamp(): return thud(95, .3) + .7 * modal(.3, [(260, 1, .04), (610, .6, .02)], _r())
def cloth(d=.6): return un(G.whoosh(d, _r(), peak=.35, f_lo=300, f_hi=2400)) + .3 * rustle(d)[:ns(d)]
def neigh_no(): return grunt(120, .3)


def cues():
    C = []; E = lambda f, n, x, lv, p=0., s=.08: C.append((fr(f), n, x, lv, "event", p, s)); B = lambda a, z, n, x, lv: C.append((fr(a), n, fades(x, .05, .1), lv, "bed", 0., 0.)); D = lambda a, z: fr(z - a) + .06
    for a, z in ((0, 211), (484, 786), (1010, 1094), (1220, 1354), (1548, 1690), (1834, 1941)): B(a, z, "dry plain, breeze", st(G.breeze(D(a, z), _r(), 1, .15, 800))[:, :ns(D(a, z))], -27)
    B(211, 484, "farmyard birds", air(D(211, 484), .7, .05), -26); B(786, 1010, "dusk crickets", bush_night(D(786, 1010)), -25); B(1354, 1398, "office", st(bp(colored(ns(D(1354, 1398)), _r(), .9), 150, 1600)), -34); B(1690, 1834, "office", st(bp(colored(ns(D(1690, 1834)), _r(), .9), 150, 1600)), -34); B(1446, 1548, "chamber murmur", murmur(D(1446, 1548)), -23); B(1941, 2106, "quiet hall", st(bp(colored(ns(D(1941, 2106)), _r(), .9), 150, 1200)), -36)
    B(1066, 1094, "truck engine", engine(D(1066, 1094), 30), -17); B(1094, 1220, "truck engine", engine(D(1094, 1220), 38, 1.6), -17); B(1094, 1220, "emus running", feet(D(1094, 1220), 26), -19); B(68, 126, "marching feet", feet(D(68, 126), 40), -17); B(163, 211, "twenty thousand walking", feet(D(163, 211), 90, 1, 80), -16); B(880, 912, "a thousand feet", feet(D(880, 912), 70, 1, 80), -15); B(1398, 1446, "tank tracks", un(G.rattle(D(1398, 1446), _r(), 26, heavy=True))[:ns(D(1398, 1446))], -20); B(1398, 1446, "tank engine", engine(D(1398, 1446), 24, .6), -15)
    # hook
    [E(4 + 8 * i, "heavy steps closer", thud(70 + 6 * (i % 2), .3), -11 + i * .7, .3 * (-1) ** i) for i in range(6)]; E(20, "emu drumming", boom(3), -7, -.2, .15); E(48, "gulp", plop(260, .16), -11); E(52, "emu grunt", grunt(100), -9, .2)
    E(86, "emu drumming", boom(4, 58), -6, .1, .15); E(104, "beak clack", tick(1300), -11); E(130, "hop onto the crates", thud(110, .25), -9); E(133, "gun topples", clang(420, .3), -11, .4); E(142, "white flag", un(G.flag_flutter(.6, _r()))[:ns(.6)], -14, -.4); E(150, "smug grunt", grunt(88), -10)
    E(172, "distant drumming", boom(5, 55), -8, .2, .25); E(196, "emu grunt", grunt(110), -13, -.5)
    # farm
    E(214, "windmill creaks", un(G.creak(.7, _r(), 60, 90)), -15, .5); E(236, "teacup rattles", un(G.rattle(.25, _r(), 45)), -11, -.4); E(238, "what?!", pop(620), -8, -.3); E(252, "emu grunt", grunt(96), -11, .3)
    [E(281 + 4.2 * i, "munch", munch(.13), -9 - (i % 3), .5 * (-1) ** i) for i in range(9)]; B(277, 318, "wheat rustling", rustle(D(277, 318)), -21)
    [E(351 + .8 * i, "pitchforks hit the ground", thud(120 + 15 * i, .22), -8, -.4 + .4 * i) for i in range(3)]; E(354, "medals", un(G.rattle(.3, _r(), 40)), -12); E(358, "hat stolen", cloth(.3), -9, .4); E(363, "hey!", squeak(520, 820, .18), -10, .4); E(372, "smug grunt", grunt(92), -11, .5)
    [E(f, "thought", pop(400 + 60 * i), -10, .1) for i, f in enumerate((385, 406))]; [E(f, "crossed out", tick(700) , -8, .1) for f in (397, 417)]; [E(f + 1, "buzzer", blip(170, .16), -12, .1) for f in (397, 417)]; E(424, "idea", ting(1500), -8, .1); E(390, "chewing", munch(.16), -13, -.5); E(412, "chewing", munch(.16), -13, -.5)
    E(449, "gun rises", clang(300, .5), -8); E(452, "ta-da", ting(2200), -10); E(456, "yeehaw", cheer(.7), -8); E(470, "clunk", modal(.2, [(700, 1, .02), (1500, .6, .015)], _r()), -10)
    # the army
    for f, n in ((511, "major"), (532, "first man"), (541, "second man")): E(f - 11, "hop", squeak(420, 760, .16), -13, .3); E(f, f"{n} lands", thud(95, .25), -7)
    for f in (550, 558): E(f, "gun lands", clang(330, .35), -7, -.3 if f < 555 else .3); E(f, "gun lands", thud(100, .2), -9)
    for i in range(16): E(568 + 2.1 * i, "crate lands", modal(.2, [(180 + 14 * (i % 5), 1, .04), (420 + 23 * (i % 4), .7, .02)], _r()) + thud(90, .2), -8 + (i % 3 == 0) * 2, .5 * np.sin(i * 1.9)); E(602, "bullets jingle", un(G.rattle(.5, _r(), 45)), -10)
    E(626, "emu rises", squeak(260, 520, .35), -11, .3); E(641, "head tilt", grunt(110, .16), -9, .3)
    [E(660 + 17 * i, "emu grunt", grunt(90 + 9 * i, .18), -13, .5 * (-1) ** i) for i in range(3)]; [E(688 + 3 * i, "head turns", tick(900 + 90 * i), -13, .3 * (-1) ** i) for i in range(5)]
    E(717, "scatter", un(G.whoosh(.8, _r(), peak=.2, f_lo=250, f_hi=1700)), -7); E(718, "stampede", feet(2.2, 48) * env(2.2, ((0, 1), (.4, .8), (1, .12))), -4); E(724, "which way?", squeak(700, 1050, .15), -11, -.3); E(742, "which way?", squeak(620, 980, .15), -12, .3)
    # dam
    E(790, "bush rustles", rustle(.5), -10); E(812, "shh", hp(_r().standard_normal(ns(.35)), 2500) * env(.35, ((0, 0), (.3, 1), (1, 0))), -15); E(838, "a fly", fly(1.4), -14); E(884, "drumming mob", boom(5, 56), -5, 0, .2)
    [E(914 + 6 * i, "unhurried steps", thud(85, .2), -11, .5) for i in range(3)]; E(930, "neck stretches in", squeak(220, 420, .35), -10, .2); E(943, "gulp", plop(240, .16), -7, -.2); E(949, "emu, up close", grunt(82, .28), -7, .1)
    E(960, "gun is cocked", modal(.2, [(900, 1, .02), (1900, .6, .012)], _r()), -7); E(965, "clack", modal(.2, [(620, 1, .025), (1400, .6, .015)], _r()), -7); E(975, "click", tick(1700), -7)
    E(982, "gun jams", clang(520, .35), -3); E(983, "sproing", sproing(.85), -3, 0, .15); E(1001, "drum lands", clang(240, .4), -9, -.3); E(1003, "puzzled emu", grunt(115, .2), -9, .4)
    # truck
    E(1012, "winch whistle", squeak(900, 620, .5), -14, -.2); E(1040, "gun lands on truck", clang(210, .5), -4); E(1040, "gun lands on truck", thud(75, .3), -5); E(1044, "springs", boing(.4), -11); E(1054, "engine starts", motor(.5), -9); E(1064, "tooth-gnashing gears", un(G.rattle(.2, _r(), 60, heavy=True)), -10); E(1068, "horn", horn(.3), -11)
    E(1108, "emu overtakes", un(G.whoosh(.8, _r(), peak=.55, f_lo=250, f_hi=1500)), -10, .3); E(1114, "calm grunt", grunt(90, .2), -8, .3)
    for i in range(6): f = 1144 + 13 * i; E(f, "bounce", boing(.32), -8, .2 * (-1) ** i); E(f, "bounce", thud(80, .25), -8); E(f + 2, "everything rattles", un(G.rattle(.25, _r(), 45, heavy=True)), -12)
    [E(1150 + 22 * i, "whoa", un(G.whoa(rng(60 + i))), -12, -.4) for i in range(3)]
    # counting
    [E(1249 + 4 * i, "crate gone", pop(520 - 50 * i), -7, .4) for i in range(4)]; E(1264, "peekaboo", grunt(100, .2), -9, .5); E(1290, "emu drumming, all around", boom(5, 57), -6, 0, .25); [E(1312 + 11 * i, "emu grunt", grunt(86 + 12 * (i % 3), .2), -11, .6 * (-1) ** i) for i in range(3)]
    E(1363, "up pops a head", squeak(300, 560, .22), -11); E(1380, "gasp", squeak(700, 960, .14), -11, .3)
    for i in range(5): E(1403 + 8 * i, "bullet bounces off", ping(2100 + 260 * (i % 3)), -8, .5 * (-1) ** i)
    E(1438, "tank horn", grunt(70, .3), -9)
    # parliament
    E(1476, "ahem", grunt(150, .14), -11); E(1500, "laughter", cheer(.5), -10); E(1512, "medal", ting(1800), -9); E(1514, "applause", st(G.applause(1.1, _r(), 26)), -10); E(1532, "proud grunt", grunt(92, .22), -8)
    [E(1550 + 9 * i, "tired march", un(G.boot(_r(), .7)), -10, .2 * (-1) ** i) for i in range(4)]; E(1552, "gun dragged", un(G.creak(.8, _r(), 60, 80)), -14)
    [E(1592 + 8 * i, "tick on the list", tick(1500), -11, -.1) for i in range(4)]; E(1616, "unconvinced emu", grunt(105, .26), -8, .3); [E(1652 + 6 * i, "gap fills", thud(85, .18), -12, .2 * (-1) ** i) for i in range(4)]; E(1674, "emu drumming", boom(3, 58), -7, 0, .2)
    # no, no, no
    for i, f in enumerate((1748, 1758, 1767)): E(f - 4, "letter slides over", rustle(.22), -10, .1 * i)
    for i, f in enumerate((1784, 1801, 1818)): E(f, "stamp", stamp(), -4 + i, -.4 + .4 * i, .1)
    E(1826, "emu at the window", grunt(112, .18), -11)
    E(1908, "sheet pulled away", cloth(.7), -5); E(1920, "one lonely bird", squeak(1500, 1850, .1), -13, .5); E(1924, "tumbleweed", rustle(.5), -14, -.3); E(1934, "emu blinks", tick(800), -13)
    # coat of arms
    E(1970, "kangaroo peeks", squeak(420, 520, .12), -14, -.4); E(2028, "head turns", squeak(260, 340, .18), -12, .1); E(2036, "hat lands", thud(140, .18), -7, .2); E(2036, "hat lands", rustle(.15), -10, .2); E(2060, "wink", ting(2600), -6, .2, .2); E(2068, "kangaroo is not amused", grunt(170, .16), -12, -.4); E(2090, "emu drumming", boom(3, 60), -6, .1, .2)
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

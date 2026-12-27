# Sound effects for the bear short, all synthesized. Levels in LU relative to the voice; SFX_DB is added to events.
from sfx_lib import *
from sfx_lib import _r

DUR = 1900 / 30
fr = lambda f: (f + 10) / 30  # story frames; the video starts 10 frames earlier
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


def bear(f=78, d=.4, rough=.5):
    """big friendly grumble with breath in it"""
    t = tt(d); r = _r(); u = t / d; g = f * (1 + .22 * np.sin(np.pi * u) - .15 * u); x = signal.sawtooth(phase(g)) * (1 - rough + rough * np.sin(phase(np.full(len(t), 27.))))
    return fades(bp(x, 90, 520) + .45 * bp(x, 700, 1300) + .12 * bp(r.standard_normal(len(t)), 300, 1800), .04, .12)
def cub(a=330, d=.2): t = tt(d); u = t / d; g = a * (1 + .35 * np.sin(np.pi * u) - .1 * u); x = signal.sawtooth(phase(g)); return fades(bp(x, 500, 1500) + .4 * bp(x, 2100, 3000), .015, .06)
def glug(n=3, f=240): x = np.zeros(ns(.17 * n + .2)); [x.__setitem__(slice(ns(.17 * k), ns(.17 * k) + ns(.13)), x[ns(.17 * k):ns(.17 * k) + ns(.13)] + plop(f + 25 * (k % 2), .13)) for k in range(n)]; return x
def snore(d=.75): t = tt(d); r = _r(); return fades(bp(signal.sawtooth(phase(np.full(len(t), 44.) * (1 + .1 * t))) * .6 + colored(len(t), r, .5), 140, 900) * np.sin(np.pi * t / d) ** 1.4, .05, .1)
def shellfire(d=1.5): return thunder(d) * .8 + np.pad(thud(48, .4), (0, max(0, ns(d) - ns(.4))))[:ns(d)]
def wood(f=170): return modal(.22, [(f, 1, .045), (f * 2.3, .7, .02), (f * 3.9, .3, .01)], _r()) + .6 * thud(85, .22)


def cues():
    C = []; E = lambda f, n, x, lv, p=0., s=.08: C.append((fr(f), n, x, lv, "event", p, s)); B = lambda a, z, n, x, lv: C.append((fr(a), n, fades(x, .05, .1), lv, "bed", 0., 0.)); D = lambda a, z: (z - a) / 30 + .06
    for a, z in ((-10, 212), (212, 612), (1444, 1557)): B(a, z, "desert breeze", st(G.breeze(D(a, z), _r(), 1, .15, 800))[:, :ns(D(a, z))], -27)
    B(612, 661, "night crickets", bush_night(D(612, 661)), -24); B(661, 820, "camp chatter", murmur(D(661, 820)), -25); B(820, 1080, "harbour water", sea(D(820, 1080), .4), -24); B(1080, 1444, "night wind", st(G.breeze(D(1080, 1444), _r(), 1, .2, 600))[:, :ns(D(1080, 1444))], -25); B(1557, 1890, "park birds", air(D(1557, 1890), .7, .05), -25)
    # hook
    E(2, "heels together", un(G.boot(_r(), 1.)), -7); E(28, "sniff", rustle(.12), -15, .3); E(80, "bear", bear(70, .5), -5, .2, .15); E(94, "soldier gulps", plop(260, .16), -11, -.4)
    E(110, "officer walks up", un(G.boot(_r(), .8)), -10, -.4); E(124, "gasp", squeak(520, 900, .16), -10, -.4); E(130, "bear looks down", bear(84, .35), -8, .2); E(160, "paw goes up", cloth(.25), -13, .2); E(186, "paw stamp", stamp(), -2, .1, .12); E(187, "table rattles", un(G.rattle(.3, _r(), 40)), -12); E(196, "proud grumble", bear(90, .3), -9, .1)
    # Iran
    B(212, 290, "lorry engine", engine(D(212, 290), 31, 1.2) * np.linspace(.35, 1, ns(D(212, 290))), -17); E(262, "horn", horn(.25), -11, .1); E(287, "brakes", squeak(1500, 1100, .25), -14, .2); E(289, "engine stops", putt(.3), -13)
    [E(299 + 9 * i, "basket wobbles", un(G.creak(.18, _r(), 90, 150)), -12, .3) for i in range(3)]; E(330, "cub pops out", pop(520), -5, .3); E(334, "cub", cub(340, .22), -7, .3); E(344, "cub", cub(400, .15), -9, .3)
    [E(354 + 3 * i, "coin", ting(2100 + 300 * i), -10, -.1) for i in range(3)]; E(367, "coins caught", un(G.rattle(.15, _r(), 60)), -11, -.4); E(372, "cub", cub(380, .16), -9, .2)
    E(393, "hurray", cheer(.6), -8); E(404, "cub", cub(420, .18), -8)
    [E(420 + 24 * i, "drinking", glug(3, 330), -9, .1) for i in range(3)]; E(492, "drinking", glug(2, 300), -10, .1)
    for i, f in enumerate((502, 509, 517)): E(f, "grows", boing(.3) , -7 + i, 0); E(f, "grows", thud(90 - 14 * i, .3), -7 + i)
    E(533, "big bear burp", bear(62, .35, .8), -7); E(542, "tiny bottle", glassy(1700), -13)
    # habits
    E(557, "wrestling", bear(80, .5), -6); [E(560 + 7 * i, "scuffle", rustle(.2), -11, .3 * (-1) ** i) for i in range(4)]; E(568, "squeezed", squeak(600, 380, .3), -9); E(574, "men cheer", cheer(.45), -11); E(594, "salute snaps", tick(900), -5, -.1); E(594, "salute snaps", cloth(.2), -9, -.1); E(600, "officer approves", grunt(150, .14), -11, -.4)
    E(616, "bear snores", snore(.8), -6, 0, .12); E(638, "snore whistle", squeak(900, 640, .5), -14, 0); E(650, "bear snores", snore(.35), -8)
    E(664, "mugs", glassy(1300), -11, -.4); E(674, "mug lifted", glassy(1500), -11, .3); E(703, "beer going down", glug(3, 190), -5, .1); E(722, "ahh", bear(96, .35, .3), -7, .1); E(727, "mug down", wood(230), -9, .3)
    E(738, "packet", rustle(.2), -11, -.4); E(748, "sniff", rustle(.1), -10, .1); E(753, "sniff", rustle(.12), -9, .1); E(780, "mouth opens", plop(200, .12), -12); E(784, "chomp", munch(.18), -3)
    [E(791 + 7.4 * i, "chewing", munch(.15), -7 - i % 2) for i in range(3)]; E(792, "gasp", squeak(650, 960, .18), -10, -.4); E(811, "gulp", plop(170, .2), -4)
    # the ship
    E(822, "ship's horn", horn(.95), -9, 0, .3); [E(824 + 9.4 * i, "marching boots", un(G.boot(_r(), .8)), -11, .4 * (-1) ** i) for i in range(7)]; E(860, "gulls", gull(), -14, .5); E(908, "no!", blip(170, .22), -7, -.1); E(909, "sign", clang(360, .4), -11, -.1); E(920, "head shake", grunt(130, .2), -11, -.4); E(932, "sad bear", bear(112, .5, .15), -6, .3, .12); E(950, "gulls", gull(.4, 1300), -15, -.5)
    E(958, "form slides in", rustle(.3), -7, -.2); [E(970 + 3.4 * i, "signing", un(G.creak(.09, _r(), 320, 420)), -10, .1) for i in range(4)]; E(988, "paw print", stamp(), -5, .2); E(991, "sniggering", squeak(420, 560, .1), -13, -.4)
    E(1002, "leash creaks", un(G.creak(.3, _r(), 70, 110)), -14, -.2); E(1016, "collar opens", tick(1900), -5); E(1016, "collar opens", ting(1600), -9); E(1027, "collar lands", modal(.3, [(520, 1, .05), (1250, .6, .03)], _r()), -7, .1); E(1020, "pleased bear", bear(98, .3, .3), -9, .1)
    E(1034, "cap falls", squeak(900, 480, .22), -13); E(1041, "cap lands", thud(130, .2), -5); E(1041, "cap lands", cloth(.18), -8); E(1056, "salute snaps", tick(900), -5); E(1057, "everyone salutes", un(G.boot(_r(), 1.)), -8); E(1066, "hurray", cheer(.4), -11)
    # Monte Cassino
    for f, p, lv in ((1081, -.4, -7), (1102, .5, -9), (1121, -.1, -9), (1147, .4, -11), (1190, -.5, -10), (1219, .3, -12), (1252, -.4, -11), (1290, .5, -11), (1337, .2, -12), (1379, -.4, -12), (1428, .4, -12)): E(f, "distant guns", shellfire(1.2), lv, p, .25)
    for i in range(3): E(1142 + 22 * i, "heave", grunt(120 + 12 * i, .14), -11, .3 * (-1) ** i); E(1154 + 22 * i, "crate passed on", wood(170 + 15 * i), -7, .2 * (-1) ** i)
    [E(1213 + 8 * i, "heavy paws", thud(58, .3), -8 + i) for i in range(3)]; E(1217, "gasp", squeak(560, 900, .16), -9, -.4); E(1246, "bear takes the crate", wood(140), -3); E(1250, "helpful grumble", bear(82, .35), -7)
    [E(1260 + 17 * i, "heavy paws", thud(56, .3), -6) for i in range(3)]; [E(1267 + 17 * i, "crate creaks", un(G.creak(.18, _r(), 80, 120)), -13) for i in range(2)]
    [E(1310 + 10 * i, "bear weighs crates", wood(200 + 60 * i), -13, .4) for i in range(3)]; E(1351, "crate lifted", un(G.whoosh(.35, _r(), peak=.6, f_lo=250, f_hi=1500)), -9, .3); E(1361, "hollow", wood(330), -4, .3); E(1366, "moth", un(G.flag_flutter(.5, _r()))[:ns(.5)], -12, .3); E(1374, "innocent hum", bear(104, .3, .1), -8, 0)
    E(1388, "leans back", un(G.creak(.3, _r(), 60, 90)), -11); E(1400, "contented sigh", bear(76, .6, .2), -8); E(1430, "relaxed", squeak(820, 700, .2), -15, .4)
    # corporal, badge
    E(1470, "stripes on", cloth(.2), -7, -.1); E(1471, "stripes on", ting(1800), -7, -.1); E(1476, "proud bear", bear(92, .3, .3), -8, .1); E(1486, "badge flies in", un(G.whoosh(.25, _r(), peak=.8, f_lo=300, f_hi=2200)), -9); E(1492, "badge slapped on", stamp(), -1, 0, .15); E(1492, "metal rings", clang(260, .5), -7); E(1526, "hurray", cheer(.6), -10)
    # Edinburgh
    [E(1562 + 14 * i, "paws on grass", thud(62, .22), -12, .1) for i in range(5)]; E(1596, "bear", bear(80, .4), -10, .1); E(1620, "visitors", cheer(.4), -16); [E(1636 + 6 * i, "old shoes", un(G.boot(_r(), .4)), -13, -.2 + .1 * i) for i in range(4)]; E(1664, "hello!", cheer(.4), -11, -.2); E(1672, "ears wiggle", squeak(420, 520, .1), -14, .4)
    E(1684, "dozing", snore(.3), -9); E(1690, "speech bubble", pop(480), -8, -.4); E(1702, "friendly words", un(G.babble(.45, _r(), 130, 1.0))[:ns(.45)], -13, -.4); E(1716, "ears up", squeak(420, 1100, .16), -5); E(1719, "happy bear", bear(104, .4, .3), -5, 0, .1)
    E(1750, "bear waves", bear(98, .25, .3), -9); E(1761, "thrown", un(G.whoosh(.7, _r(), peak=.3, f_lo=400, f_hi=2000)), -10, -.2); E(1784, "caught", modal(.15, [(520, 1, .02), (980, .5, .012)], _r()) + thud(130, .15), -4); E(1788, "hurray", cheer(.45), -10)
    E(1818, "mouth opens", plop(200, .12), -11); E(1826, "chomp", munch(.18), -4); [E(1834 + 7.4 * i, "chewing", munch(.15), -7 - i % 2) for i in range(3)]; E(1838, "old friends laugh", cheer(.5), -11); E(1858, "gulp", plop(165, .22), -3); E(1862, "wink", ting(2600), -6, .1, .2); E(1874, "last grumble", bear(74, .4), -6, 0, .15)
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

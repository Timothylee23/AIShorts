# Sound effects for the duck short, all synthesized. Levels in LU relative to the voice; SFX_DB is added to events.
from sfx_lib import *
from sfx_lib import _r

DUR = 2151 / 30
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


def cues():
    C = []; E = lambda f, n, x, lv, p=0., s=.08: C.append((fr(f), n, x, lv, "event", p, s)); B = lambda a, z, n, x, lv: C.append((fr(a), n, fades(x, .05, .1), lv, "bed", 0., 0.)); D = lambda a, z: fr(z - a) + .06
    for a, z in ((0, 150), (208, 278)): B(a, z, "rain", rain(D(a, z)), -22); B(a, z, "gale", gale(D(a, z)), -20); B(a, z, "heavy sea", sea(D(a, z), 1), -20)
    for a, z in ((150, 208), (278, 718), (880, 966), (1889, 1952)): B(a, z, "calm sea", sea(D(a, z)), -26)
    for a, z in ((718, 818), (1432, 1507), (1738, 1889)): B(a, z, "beach", sea(D(a, z), 1), -24)
    for a, z in ((818, 880), (966, 1292), (1390, 1432)): B(a, z, "quiet office", st(bp(colored(ns(D(a, z)), _r(), .9), 150, 1600)), -34)
    B(1507, 1738, "arctic wind", gale(D(1507, 1738)), -25); B(1952, 2023, "auction crowd", murmur(D(1952, 2023)), -24); B(1292, 1390, "bath water", sea(D(1292, 1390), .3), -26); B(2023, 2151, "bathroom drip", sea(D(2023, 2151), .1), -34)
    # storm
    E(4, "thunder", thunder(2.0), -5, -.2, .2); E(6, "ship groans", un(groan(1.3, 45, 80)), -9, .2); E(28, "wave slams hull", splash(.9), -10, .3); E(40, "thunder", thunder(1.6), -8, .4, .2); E(48, "ship groans", un(groan(.7, 70, 50)), -11)
    E(60, "doors burst", clang(180, 1.0), -4); E(60, "doors burst", thud(60, .5), -4); E(64, "toys pour out", toys(2.8, 24), -7); E(70, "tumbling", un(G.whoosh(1.4, _r(), peak=.4, f_lo=250, f_hi=1600)), -10); [E(78 + 9 * i, "splash", splash(.3 + .1 * (i % 3)), -11, .5 * (-1) ** i) for i in range(8)]
    E(152, "ship's horn", horn(.8), -10, -.2, .15); E(196, "little bell", ting(1700), -13, .3)
    for k in range(12): E(208 + 4.6 * k, "container slips", clang(230 - 9 * k, .35), -12 + (k % 3 == 0) * 3, -.6 + .1 * k); (k % 2 == 0) and E(239 + 4.6 * k, "container hits the sea", splash(.8), -8, -.5 + .1 * k)
    # the four
    for f, a, n in ((304, 880, "duck"), (331, 620, "beaver"), (353, 760, "turtle"), (376, 480, "frog")): E(f, f"{n} pops up", pop(380), -8, .3 * (-1) ** f); E(f + 1, f"{n} squeaks", toy(a, .2), -7, .25 * (-1) ** f); E(f + 14, "lands", splash(.15), -13)
    E(418, "packet bobs", plop(300), -12); E(446, "cardboard creaks", rustle(.3), -13)
    E(482, "cardboard goes soft", gurgle(1.1, 34), -9); E(494, "tears", lp(rustle(.5), 3500), -10); [E(500 + 7 * i, "blob", plop(210 + 30 * i, .2), -9, .3 * (-1) ** i) for i in range(4)]; [E(514 + 5 * i, "free", toy(700 + 120 * i, .12), -11, -.4 + .25 * i) for i in range(4)]
    E(543, "leans back", squeak(400, 700, .2), -10); E(556, "inspecting", un(G.whoosh(.3, _r())), -13); [E(f, "hm", ting(g), -13, .2) for f, g in ((571, 1400), (588, 1900))]
    E(604, "glug", gurgle(1.25, 26, ((0, .5), (.4, 1), (1, .3))), -6); E(606, "sinking", squeak(700, 260, .7), -13)
    E(646, "thousands of toys", toys(1.3, 22), -8); E(650, "paddling", splash(.25), -13); E(692, "cold gust", un(G.whoosh(.8, _r(), peak=.5, f_lo=250, f_hi=1500)), -12); E(704, "shiver", un(G.rattle(.35, _r(), 40)), -16)
    E(720, "surf", surf(1.5), -9, -.1); E(733, "toys land", toys(1.0, 14), -9); [E(724 + 21 * i, "gull", gull(.45, 1100 + 90 * i), -14, .5 * (-1) ** i) for i in range(2)]
    [E(765 + 5.3 * i, "waddle", toy(900 + 60 * (i % 3), .07), -13, .2) for i in range(7)]; E(785, "what?!", pop(620), -7, -.2)
    # scientists
    E(819, "phone", phone(.55), -10, -.3); E(853, "hooray", cheer(.8), -6); [E(858 + 11 * i, "jump", thud(100, .2), -10, .4 * (-1) ** i) for i in range(2)]
    for i in range(0, 26, 2): E(872 + i * 3.1 + 15, "bottle splashes", splash(.12), -12, .5 * (-1) ** (i // 2))
    [E(887 + 25 * i, "bottle clink", glassy(1300 + 150 * i), -13, .3) for i in range(3)]
    for i in range(10): E(967 + 3.2 * i, "bottles counted", glassy(1250 + 70 * i), -11, -.45 + .1 * i)
    E(1009, "falling whistle", squeak(1500, 900, .33), -12, -.3); E(1020, "bonk", toy(820, .22), -3, -.3); E(1020, "bonk", thud(120, .25), -6, -.3); E(1026, "dizzy", ting(2100), -13, -.3); E(1046, "lands", toy(640, .14), -9, .3)
    E(1052, "the flood", toys(2.45, 34), -4, 0, .12); E(1054, "avalanche", rumble(2.4, ((0, .2), (.4, 1), (1, .2))), -7); [E(1062 + 8 * i, "thump", thud(90 + 12 * (i % 3), .2), -9, .5 * (-1) ** i) for i in range(7)]; E(1098, "laughing", cheer(.7), -9)
    [E(1128 + 9 * i, "next, please", toy(700 + 80 * (i % 4), .09), -12, -.4 + .14 * i) for i in range(6)]; [E(1138 + 16 * i, "tick on the list", tick(1500), -12, -.3) for i in range(3)]
    for i in range(4): E(1182 + 13 * i, "hop", un(G.whoosh(.35, _r())), -12, -.4); E(1197 + 13 * i, "into the computer", toy(900 - 110 * i, .13), -9); E(1200 + 13 * i, "gulp", plop(240, .18), -9)
    [E(1239 + 6.5 * i, "computer thinks", blip([660, 880, 990, 740][i % 4], .06), -13, .2 * (-1) ** i) for i in range(8)]
    E(1292, "water turns", un(G.whoosh(1.6, _r(), peak=.4, f_lo=160, f_hi=900)), -11); [E(1300 + 17 * i, "bath toy", toy(720 + 90 * (i % 3), .1), -13, .5 * np.sin(i * 1.2)) for i in range(5)]; E(1330, "bath gurgle", gurgle(1.6, 14), -13)
    [E(1392 + 5 * i, "computer thinks", blip(700 + 60 * i, .05), -13) for i in range(4)]; [E(1411 + 4 * i, "found it", blip(1180 + 300 * i, .1), -9, .2) for i in range(2)]
    [E(1434 + 7.5 * i, "stopwatch", tick(1900 - 300 * (i % 2)), -9, -.3) for i in range(6)]; E(1472, "wave arrives", surf(1.0), -8); E(1480, "right on time", toys(.7, 20), -6); E(1482, "ding", ting(1600), -7); E(1485, "hooray", cheer(.7), -9)
    # arctic
    [E(1510 + 9 * i, "shivering", un(G.rattle(.22, _r(), 50)), -14, .4 * (-1) ** i) for i in range(5)]; E(1530, "ice creaks", un(G.creak(.6, _r(), 70, 120)), -13, .4)
    E(1569, "frozen solid", freeze(.8), -3, 0, .2); E(1571, "clunk", thud(85, .3), -8); [E(1585 + 11 * i, "eyes swivel", tick(1100 + 200 * (i % 2)), -13, .3 * (-1) ** i) for i in range(3)]
    E(1622, "sliding over the ice", un(G.whoosh(1.9, _r(), peak=.5, f_lo=300, f_hi=1700)), -11); E(1660, "little squeak", toy(840, .12), -12)
    for i in range(4): E(1683 + 8 * i, "tips off", toy(980 - 100 * i, .2), -9, -.3 + .2 * i); E(1696 + 8 * i, "splash", splash(.45), -7, -.3 + .2 * i)
    # Maine
    [E(1742 + 19 * i, "gull", gull(.5, 1050 + 110 * i), -11, -.4 + .4 * i) for i in range(3)]; E(1764, "surf", surf(1.2), -11); E(1796, "there it is", pop(560), -9); E(1803, "squeak", toy(800, .16), -9); E(1835, "hmm?", ting(1250), -10, -.3); E(1851, "looks away", squeak(520, 430, .12), -13); E(1863, "looks the other way", squeak(430, 540, .12), -13)
    E(1898, "sizzling sun", bp(_r().standard_normal(ns(1.2)), 3000, 7000) * env(1.2, ((0, 0), (.4, 1), (1, 0))), -17); E(1919, "sunglasses", tick(1500), -7); E(1920, "gleam", ting(2600), -11, .2)
    [E(1960 + 8 * i, "bid", pop(420 + 40 * i), -10, .5 * (-1) ** i) for i in range(5)]; E(1980, "banknotes", rustle(1.0), -12); E(2004, "sold", gavel(), -3, 0, .2); E(2006, "applause", cheer(.6), -10)
    # bath
    E(2030, "falls", squeak(1300, 700, .4), -12); E(2043, "plop", splash(.5), -4); E(2044, "squeak", toy(760, .24), -5); E(2050, "kid laughs", squeak(900, 1300, .1), -13, -.3); E(2064, "looks about", tick(900), -13)
    [E(2090 + 11 * i, "drip", plop(520 + 60 * i, .12), -12, .3) for i in range(2)]; E(2112, "an idea", ting(1900), -9, .1); E(2137, "one last squeak", toy(880, .26), -4, 0, .15)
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

# Synthesized sound effects for the lake short. Events: loudness in LU relative to the voice, then SFX_DB on top; beds are absolute.
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, dbg, lp, hp, bp, pan, st, place, fades, widen, make_ir, convolve_st, momentary_max, integrated, colored, smooth_noise, modal, phase
import sfx_gen as G

DUR = 1995 / 30
N = ns(DUR)
SFX_DB = -6.0
fr = lambda f: f / 30
R = rng(41)
_r = lambda: rng(int(R.integers(1 << 30)))
un = lambda x: np.asarray(x[0] if isinstance(x, tuple) else x, float)
env = lambda d, pts: np.interp(tt(d), [p[0] * d for p in pts], [p[1] for p in pts])


def air(d, birds=.5, water=.5):
    r = _r(); n = ns(d)
    return G.breeze(d, r, 1, .15, 850) + st(bp(colored(n, r, .8), 180, 1800, 1) * water * (.8 + .2 * smooth_noise(n, r, .3))) + pan(G.bird_chirps(d, r, birds, "sparrow") * .09, .5) + pan(G.bird_chirps(d, r, birds * .6, "blackbird") * .05, -.6)
def roar(d, lo=60, hi=1400, slope=1.0, swirl=0.0, pts=((0, 0), (.3, 1), (1, 1))):
    """body of moving water; swirl = circling rate in Hz (pans and breathes)"""
    r = _r(); n = ns(d); x = bp(colored(n, r, slope), lo, hi, 1) + .25 * hp(colored(n, r, .4), 1800); x *= env(d, pts)
    if not swirl: return widen(x, r, 13, .6)[:, :n]
    w = np.sin(2 * np.pi * swirl * tt(d)); x = x * (1 + .3 * w); return np.stack([x * (1 - .45 * w), x * (1 + .45 * w)])
def gurgle(d, rate=40, pts=((0, .4), (.7, 1), (1, .2))): return un(G.bubbles(d, _r(), rate, 110, 700, (.02, .07), env(d, pts), (3, 9)))
def slurp(d=.9):
    t = tt(d); f = 160 + 420 * (t / d) ** 2; x = np.sin(phase(f)) * (.5 + .5 * np.sign(np.sin(phase(18 + 22 * t / d)))) + .8 * bp(_r().standard_normal(len(t)), 300, 1600)
    return fades(x * np.sin(np.pi * t / d) ** .6, .01, .05)
def drill(d):
    t = tt(d); x = signal.sawtooth(phase(np.full(len(t), 62.)) + .4 * np.sin(phase(np.full(len(t), 9.)))) + .7 * bp(_r().standard_normal(len(t)), 400, 2600) * (.6 + .4 * np.sin(phase(np.full(len(t), 18.))))
    return fades(lp(x, 2200), .08, .01)
def clang(f=170, d=1.6): return modal(d, [(f, 1, .5), (f * 1.52, .8, .4), (f * 2.76, .7, .3), (f * 5.4, .5, .14), (f * 8.9, .3, .06)], _r()) + .8 * lp(_r().standard_normal(ns(d)), 300) * np.exp(-tt(d) / .05)
def groan(d, a=60, z=95): return un(G.creak(d, _r(), a, z, shape_pts=[(0, 0), (.25, 1), (.7, .8), (1, 0)])) + .25 * un(G.chain_groan(d, _r()))[..., :ns(d)].reshape(-1, ns(d)).mean(0)
def rumble(d, pts=((0, 0), (.2, 1), (1, 0))): return lp(colored(ns(d), _r(), 1.6), 160) * env(d, pts)
def siren(d):
    t = tt(d); f = np.where((t % .56) < .28, 640., 480.); return fades(lp(signal.square(phase(f)), 2600) * .6, .01, .06)
def motor(d):
    t = tt(d); f = 34 + 26 * np.minimum(1, t / .5); return fades(lp(signal.sawtooth(phase(f)) + .5 * signal.square(phase(f * 2.02)) + .4 * colored(len(t), _r(), .5), 1100) * env(d, ((0, 1), (.5, .9), (1, .35))), .02, .15)
def putt(d):
    x = np.zeros(ns(d))
    for k in np.arange(0, d - .06, .165): p = modal(.06, [(92, 1, .02), (190, .5, .012)], _r()); x[ns(k):ns(k) + len(p)] += p
    return x
def plop(f=260, d=.28): t = tt(d); return np.sin(phase(f * (1 + 2.2 * (t / d) ** .7))) * np.exp(-t / .07) * np.minimum(1, t / .004)
def splash(big=.6):
    d = .5 + .9 * big; n = ns(d); t = tt(d); r = _r()
    x = bp(r.standard_normal(n), 350, 6500, 1) * np.exp(-t / (.09 + .22 * big)) + lp(r.standard_normal(n), 240) * np.exp(-t / .07) * 3 * big + .8 * un(G.bubbles(d, r, 90, 350, 2300, (.008, .03), np.exp(-t / .3)))[:n]
    return widen(fades(x, .004, .05), r, 9, .6)
def ting(f): return modal(.5, [(f, 1, .16), (f * 2.7, .3, .05)], _r())
def squeak(a=900, z=1500, d=.14): t = tt(d); return np.sin(phase(a + (z - a) * np.sin(np.pi * t / d))) * np.sin(np.pi * t / d) + .2 * np.sin(phase(2 * (a + (z - a) * np.sin(np.pi * t / d)))) * np.sin(np.pi * t / d)
def crumble(d, dens=60):
    x = np.zeros(ns(d) + ns(.1)); r = _r()
    for tm in np.sort(r.uniform(0, d, int(d * dens))): f = r.uniform(900, 4200); p = modal(.05, [(f, 1, .006), (f * 1.7, .5, .004)], r) * r.uniform(.2, 1); x[ns(tm):ns(tm) + len(p)] += p
    return x
def cheer(d):
    out = np.zeros((2, ns(d))); r = _r()
    for i in range(12): place(out, pan(un(G.hurrah(rng(700 + i), r.uniform(100, 230), r.uniform(.95, 1.2))), r.uniform(-.8, .8)), r.uniform(0, .3))
    return out + .5 * un(G.applause(d, r, 14))[:, :ns(d)]
def rustle(d=.35): r = _r(); n = ns(d); return hp(r.standard_normal(n), 1800) * (np.abs(smooth_noise(n, r, 26)) ** 1.5) * np.sin(np.pi * tt(d) / d)
def steps(d, rate=2.0):
    x = np.zeros(ns(d) + ns(.4))
    for k in np.arange(0, d, 1 / rate): s = un(G.stroll_step(_r())); x[ns(k):ns(k) + len(s)] += s
    return x


def cues():
    """(start s, name, sound, level LU, kind, pan, reverb send)"""
    C = []; E = lambda f, n, x, lv, p=0., s=.1: C.append((fr(f), n, x, lv, "event", p, s)); B = lambda a, z, n, x, lv: C.append((fr(a), n, fades(x, .06, .12), lv, "bed", 0., 0.)); D = lambda a, z: fr(z - a) + .08
    wh = lambda f, d=.7, lv=-13, p=0.: E(f, "whoosh", un(G.whoosh(d, _r())), lv, p)
    # ambience under each place
    B(0, 52, "lake air", air(D(0, 52)), -27); B(127, 279, "lake air", air(D(127, 279), .8, .6), -26); B(355, 478, "lake air", air(D(355, 478)), -28); B(548, 655, "mine air", st(lp(colored(ns(D(548, 655)), _r(), 1.4), 500)), -29)
    B(974, 1053, "whirlpool far off", roar(D(974, 1053), 60, 700, 1.2, .5, ((0, 1), (1, 1))), -25); B(1376, 1528, "canal", air(D(1376, 1528), .6, 1.3), -25); B(1614, 1792, "shore", air(D(1614, 1792), .6, .6), -28); B(1792, 1946, "lake air", air(D(1792, 1946), .7, .8), -27)
    # hook
    E(2, "drill idle", drill(1.6), -14); wh(50, .6)
    E(54, "lake drains", roar(2.45, 60, 1500, 1., 1.1, ((0, 0), (.4, 1), (.9, 1), (1, .3))), -6); E(64, "rig groans", groan(1.2), -10, -.2); E(92, "gurgle", gurgle(1.1, 60), -8); E(112, "last slurp", slurp(.5), -7)
    # setting
    for f in (165, 205): E(f, "boat putter / water lap", splash(.12), -19, .3)
    E(250, "float plop", plop(420), -13, .4)
    # drill down and jam
    E(279, "plunge", splash(.4), -11); E(283, "drilling", drill(fr(328 - 283)), -8); E(328, "jam", clang(150), -3); E(329, "jam rattle", un(G.rattle(.5, _r(), 60, heavy=True)), -10)
    # tilt + escape
    E(375, "lurch", clang(95, 1.2), -7); E(378, "steel groan", groan(2.0), -7, .1); E(408, "deck creak", groan(.9, 90, 140), -9, -.2); E(424, "drums slide", un(G.rattle(.6, _r(), 40, heavy=True)), -11, .4)
    E(438, "outboard", motor(1.45), -8, .2); E(441, "wake", splash(.3), -13, .2)
    # dive into the mine
    E(482, "dive", un(G.whoosh(1.7, _r(), peak=.55, f_lo=180, f_hi=1100)), -9); E(550, "miners' boots", steps(2.3), -14, -.3, .4); E(560, "pick on salt", clang(900, .5), -15, .5, .5); E(590, "pick on salt", clang(980, .5), -16, .5, .5)
    E(647, "notices (!)", ting(1900), -9, .2); E(655, "cavern breach", rumble(1.2), -6); E(655, "water pours in", roar(1.35, 90, 2600, .8, 0, ((0, .3), (.15, 1), (1, .8))), -6, .1, .3)
    E(692, "alarm", siren(2.1), -10, -.2, .35); E(700, "water rising", gurgle(2.0, 30), -13); E(728, "lift starts", clang(210, .8), -9, .1, .3); E(735, "lift winch", un(G.rattle(1.6, _r(), 26, heavy=True)), -14, 0, .3)
    # whirlpool
    E(790, "one ominous bubble", plop(120, .5), -7, 0, .3); E(806, "uneasy gurgle", gurgle(.5, 25), -10)
    E(812, "whirlpool", roar(5.4, 50, 1500, 1., .8, ((0, 0), (.25, .8), (.7, 1), (.95, 1), (1, .2))), -5); E(870, "rig goes under", groan(1.3, 50, 110), -5, -.1); E(889, "rig gulp", slurp(.8), -6); E(897, "rig splash", splash(1.), -7)
    for i in range(7): E(905 + 5 * i, "barge gulp", plop(150 + 22 * i, .3), -9, .6 * (-1) ** i)
    E(934, "shore breaks off", rumble(1.4, ((0, 1), (.4, .8), (1, 0))), -4); E(934, "roots tear", un(G.timber_tear(_r(), .8)), -8, -.2)
    for i in range(4): E(944 + 7 * i, "trees hit the water", splash(.7), -9, -.4 + .25 * i)
    for i in range(3): E(990 + 7 * i, "? mark", ting(1250 + 180 * i), -11, -.4 + .4 * i)
    # sugar tub
    E(1050, "duck squeak", squeak(), -12, .3); E(1067, "plug pops", plop(200, .22), -4, -.1); E(1070, "tub drains", roar(5.4, 200, 1800, .8, 1.3, ((0, .2), (.5, .6), (1, 1))), -13); E(1074, "tub gurgle", gurgle(5.2, 22), -11)
    E(1138, "sugar reveal", un(G.whoosh(.45, _r())), -10); E(1141, "sugar sparkle", ting(2400), -10, .2); E(1143, "cubes settle", crumble(.7, 90), -9); E(1170, "hole crumbles", crumble(2.0, 45), -11); E(1214, "duck goes down", squeak(1500, 700, .3), -8); E(1220, "tub slurp", slurp(.7), -6)
    # salt hole
    E(1236, "water through salt", roar(4.75, 80, 2000, .9, 0, ((0, .5), (.5, .7), (1, 1))), -9); E(1262, "salt chips", crumble(3.6, 40), -12); E(1318, "cavern gives way", rumble(1.9), -6)
    # canal
    E(1380, "shrimp boat", putt(2.5), -15, .1); E(1448, "canal hesitates", slurp(.5), -10); E(1456, "current turns", un(G.whoosh(1.3, _r(), peak=.5, f_lo=200, f_hi=1300)), -8); E(1470, "backwards rush", roar(2.0, 90, 1800, .9, 0, ((0, .1), (1, 1))), -9)
    E(1526, "waterfall", roar(2.95, 45, 3000, .9, 0, ((0, .8), (.1, 1), (.9, 1), (1, .5))), -5, 0, .2)
    # nobody died / maps
    E(1624, "cheer", cheer(1.0), -8); E(1652, "maps out", rustle(), -11, -.5); E(1660, "maps out", rustle(), -11, .5); E(1692, "maps shaken", rustle(.7), -10, -.4); E(1700, "maps shaken", rustle(.7), -10, .4); E(1745, "lake says nothing (bubble)", plop(170, .4), -8, 0, .2)
    # refill and pops
    E(1790, "lake refills", roar(2.2, 90, 1600, .9, 0, ((0, .5), (.6, 1), (1, 0))), -10); E(1846, "still water", plop(330), -14)
    for i, (f, p) in enumerate(zip([1862, 1871, 1879, 1887, 1895, 1902, 1908, 1914, 1920], [.2, -.3, .4, -.4, .1, -.5, 0, .4, -.6])): E(f - 1, "barge pops up", plop(190 + 18 * i, .3), -5 - .5 * i, p); E(f, "barge splash", splash(.6), -8 - .6 * i, p)
    E(1946, "tub drips", splash(.15), -14); E(1969, "duck squeak", squeak(850, 1600, .2), -6, .2)
    return C


def render(v_ref):
    out = np.zeros((2, N)); send = np.zeros((2, N)); log = []
    for t, name, x, lv, kind, p, s in cues():
        x = np.nan_to_num(np.asarray(x, float)); x = pan(x, p) if x.ndim == 1 else x
        tgt = v_ref + lv + (SFX_DB if kind == "event" else 0)
        # events shorter than the 400 ms loudness window are measured on a padded copy
        cur = momentary_max(np.pad(x, ((0, 0), (0, max(0, ns(.42) - x.shape[1]))))) if kind == "event" else integrated(x)
        assert np.isfinite(cur), name
        x = x * dbg(tgt - cur); pk = np.abs(x).max(); lim = dbg(v_ref + 17)
        if pk > lim: x = np.tanh(x / lim) * lim
        place(out, x, t); s and place(send, x, t, s); log.append((t, name, lv, kind))
    return hp(out + .6 * convolve_st(send, make_ir(1.3, 77, pre=.01, hf=1.5)), 28, 2), log

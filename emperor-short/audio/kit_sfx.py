# Effect recipes shared by the island, pig and meat shorts, all synthesized. Levels in LU relative to the voice; SFX_DB is added to events.
from sfx_lib import *
from sfx_lib import _r
from config import TOTAL

DUR = TOTAL / 30
fr = lambda f: f / 30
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



# ---- animals ----
def oink(f=150, d=.2, n=1):
    """short nasal snorts"""
    out = np.zeros(ns(n * (d + .07) + .05)); r = _r()
    for k in range(n): t = tt(d); u = t / d; g = f * r.uniform(.92, 1.1) * (1 + .45 * np.sin(np.pi * u) - .2 * u); x = bp(signal.sawtooth(phase(g)), 350, 1100) + .5 * bp(signal.sawtooth(phase(g)), 1700, 2600) + .7 * bp(r.standard_normal(len(t)), 500, 1900) * (.5 + .5 * np.sign(np.sin(phase(np.full(len(t), 38.))))); a = ns(k * (d + .07)); out[a:a + len(t)] += fades(x, .015, .05)
    return out
def squeal(a=700, d=.35): t = tt(d); u = t / d; g = a * (1 + .7 * np.sin(np.pi * u) + .04 * np.sin(2 * np.pi * 32 * t)); return fades(bp(signal.sawtooth(phase(g)), 900, 4200), .01, .08)
def baa(f=300, d=.5): t = tt(d); u = t / d; g = f * (1 + .06 * np.sin(2 * np.pi * 9 * t) - .12 * u); x = signal.sawtooth(phase(g)) * (.6 + .4 * np.sin(2 * np.pi * 9 * t)); return fades(bp(x, 500, 1300) + .5 * bp(x, 1800, 2800), .04, .12)
def squawk(f=420, d=.28): t = tt(d); u = t / d; r = _r(); g = f * (1 + .5 * np.sin(np.pi * u ** .6) - .3 * u) * (1 + .05 * smooth_noise(len(t), r, 90)); x = signal.sawtooth(phase(g)) * (.55 + .45 * np.sign(np.sin(phase(np.full(len(t), 74.))))); return fades(bp(x, 700, 3600) + .25 * bp(r.standard_normal(len(t)), 1200, 4000), .008, .06)
def flap(d=.26): return fades(bp(_r().standard_normal(ns(d)), 130, 900) * np.sin(np.pi * tt(d) / d) ** 1.6, .02, .05)
def urp(d=.38): t = tt(d); u = t / d; r = _r(); g = 105 * (1 + .7 * u); x = signal.sawtooth(phase(g)) * (.5 + .5 * np.sin(phase(np.full(len(t), 24.)))); return fades(bp(x, 200, 1100) + .5 * bp(r.standard_normal(len(t)), 300, 1500) * u, .02, .06)
# ---- things ----
def splat(big=.6): d = .16 + .2 * big; t = tt(d); r = _r(); return bp(r.standard_normal(len(t)), 250, 2400) * np.exp(-t / (.018 + .025 * big)) + 1.4 * np.sin(phase((70 + 60 * (1 - big)) * (1 + .9 * np.exp(-t / .02)))) * np.exp(-t / .055) + .5 * bp(r.standard_normal(len(t)), 700, 1500) * np.exp(-((t - .05) / .02) ** 2)
def splats(d, dens, big=.3):
    out = np.zeros((2, ns(d) + ns(.5))); r = _r()
    for t0 in np.sort(r.uniform(0, d, int(d * dens))): place(out, pan(splat(r.uniform(.05, big)), r.uniform(-.85, .85)), t0, r.uniform(.25, 1))
    return out[:, :ns(d)]
def shot(): t = tt(1.1); r = _r(); return bp(r.standard_normal(len(t)), 200, 6500) * np.exp(-t / .03) * 1.5 + lp(colored(len(t), r, 1.1), 500) * np.exp(-t / .22) + np.pad(1.2 * thud(52, .5), (0, len(t) - ns(.5)))
def fall_down(d=.5, a=1500, z=350): t = tt(d); return fades(np.sin(phase(a + (z - a) * (t / d) ** 1.3)) + .15 * np.sin(phase(2 * (a + (z - a) * (t / d) ** 1.3))), .03, .05)
def axe(): return modal(.2, [(330, 1, .03), (780, .8, .016), (1500, .5, .008)], _r()) + .7 * thud(120, .2)
def leaves(d=.5): return rustle(d) + .5 * crumble(d, 45)[:ns(d)]
def props(d, f=85, up=0.):
    """piston aeroplane passing: rises in level, falls in pitch"""
    t = tt(d); u = t / d; r = _r(); g = f * (1 + up - .28 / (1 + np.exp(-(u - .5) * 14))); x = lp(signal.sawtooth(phase(g)) + .7 * signal.sawtooth(phase(1.02 * g)) + .5 * signal.square(phase(g * .5)) + .3 * colored(len(t), r, .5), 1700); e = np.exp(-((u - .5) / .2) ** 2) + .1; p = np.clip((u - .5) * 3, -.8, .8); x = x * e * np.minimum(1, 8 * np.minimum(u, 1 - u)); return np.stack([x * (1 - p) / 2, x * (1 + p) / 2])
def shiver(d=.5): t = tt(d); return np.sin(phase(980 * (1 + .03 * np.sin(2 * np.pi * 14 * t)))) * np.sin(np.pi * t / d) * (.5 + .5 * np.sin(2 * np.pi * 14 * t))
def shimmer(d=1.2, base=1568): x = np.zeros(ns(d) + ns(.6)); r = _r(); [x.__setitem__(slice(ns(k), ns(k) + ns(.5)), x[ns(k):ns(k) + ns(.5)] + r.uniform(.4, 1) * ting(base * r.choice([1, 1.25, 1.5, 2, 2.5]))[:ns(.5)]) for k in np.arange(0, d - .05, .075)]; return x
def bubble(d): return un(G.bubbles(d, _r(), 26, 160, 620, (.02, .06), np.ones(ns(d)), (3, 8)))[:ns(d)]
def fire(d): r = _r(); return widen(.5 * lp(colored(ns(d), r, 1.0), 700) + 1.2 * crumble(d, 24)[:ns(d)], r, 11, .5)[:, :ns(d)]
def whoosh(d=.4, lo=300, hi=2200, peak=.5): return un(G.whoosh(d, _r(), peak=peak, f_lo=lo, f_hi=hi))
def jump(): return pop(380)
def creak(d=.25, a=80, z=130): return un(G.creak(d, _r(), a, z))
def flutter(d=.5): return un(G.flag_flutter(d, _r()))[:ns(d)]
def step(v=1.): return un(G.boot(_r(), v))
def gasp(): return squeak(520, 920, .17)
def talk(d=.4, f=130): return un(G.babble(d, _r(), f, 1.0))[:ns(d)]
def bird(d, dens=2.): return un(G.bird_chirps(d, _r(), dens, "sparrow"))[:ns(d)]
def score():
    """cue writers: E one-shot, B bed, D seconds between two frames"""
    C = []; D = lambda a, z: (z - a) / 30 + .06
    def E(f, n, x, lv, p=0., s=.08): C.append((fr(f), n, x, lv, "event", p, s))
    def B(a, z, n, x, lv): C.append((fr(a), n, fades(x, .05, .1), lv, "bed", 0., 0.))
    return C, E, B, D


def render(v_ref, cues):
    out = np.zeros((2, N)); send = np.zeros((2, N)); log = []
    for t, name, x, lv, kind, p, s in cues:
        x = np.nan_to_num(np.asarray(x, float)); x = pan(x, p) if x.ndim == 1 else x
        cur = momentary_max(np.pad(x, ((0, 0), (0, max(0, ns(.42) - x.shape[1]))))) if kind == "event" else integrated(x)
        assert np.isfinite(cur), name
        x = x * dbg(v_ref + lv + (SFX_DB if kind == "event" else 0) - cur); lim = dbg(v_ref + 17)
        if np.abs(x).max() > lim: x = np.tanh(x / lim) * lim
        place(out, x, t); s and place(send, x, t, s); log.append((t, name, lv, kind))
    return hp(out + .6 * convolve_st(send, make_ir(1.1, 77, pre=.01, hf=1.5)), 28, 2), log

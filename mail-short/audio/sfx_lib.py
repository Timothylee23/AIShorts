# Effect builders shared with the lake short (sound recipes only, no cues).
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, dbg, lp, hp, bp, pan, st, place, fades, widen, make_ir, convolve_st, momentary_max, integrated, colored, smooth_noise, modal, phase
import sfx_gen as G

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



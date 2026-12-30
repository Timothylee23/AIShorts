# Short names for the effects used in these stories. L is the level relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def hoot(d=.35, f=520):
    """steam whistle: three slightly rough reeds with breath"""
    t = tt(d); e = np.minimum(1, t / .03) * np.minimum(1, (d - t) / .05); x = sum(np.sin(2 * np.pi * f * k * t + .3 * np.sin(2 * np.pi * 6 * t)) for k in (1, 1.26, 1.5)) / 3
    return (x + .12 * bp(_r().standard_normal(len(t)), 900, 4000)) * e


def chuff(d, rate=4.0):
    """engine puffing past"""
    n = ns(d); x = np.zeros(n); r = _r()
    for i in range(int(d * rate)):
        a = ns(i / rate); L = min(ns(.16), n - a)
        if L > 200: q = np.arange(L) / SR; x[a:a + L] += lp(hp(r.standard_normal(L), 250), 2600) * np.exp(-q / .05) * (1 if i % 4 == 0 else .6)
    return x


def ape(f=150, n=2):
    """baboon wah-hoo: grunts that rise"""
    g = [np.concatenate([grunt(f * (1 + .35 * i), .14), np.zeros(ns(.04))]) for i in range(n)]; return np.concatenate(g)


def desk():
    C, E, B, D = score(); R = rows(E); K = {}
    K.update(C=C, E=E, B=B, D=D, R=R)
    K["W"] = lambda f, n="whoosh", d=.35, L=-9, p=0.: E(f, n, whoosh(d), L, p)
    K["P"] = lambda f, n="sign", hz=430, L=-6, p=0.: E(f, n, pop(hz), L, p)
    K["S"] = lambda f, n="sign", L=-5, p=0.: E(f, n, wood(240), L, p)
    K["G"] = lambda f, n="sparkle", L=-10, d=.6: E(f, n, shimmer(d), L)
    K["Q"] = lambda f, n="sneeze of surprise", L=-7, p=-.2: E(f, n, gasp(), L, p)
    K["walk"] = lambda a, z, st=11, L=-11, n="footsteps": R(range(a, z, st), n, lambda i: step(.7), L, .2)
    return K


def out(C): return lambda v: kit_sfx.render(v, C)


def water(d): return un(kit_sfx.G.water_bed(d, _r()))

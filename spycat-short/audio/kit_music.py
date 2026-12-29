# Band and playing patterns shared by the island, pig and meat shorts (every note synthesized). music.py holds the actual scores.
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, pan, place, dbg, make_ir, convolve_st, integrated, hp, lp, bp, fades, phase
import instruments as I
from config import TOTAL

DUR = TOTAL / 30
N = ns(DUR)
F = I.m2f
fr = lambda f: f / 30
R = rng(1859)
_r = lambda: rng(int(R.integers(1 << 30)))
sections = lambda S: [(n, fr(f), fr(S[i + 1][1]) if i + 1 < len(S) else DUR, lv) for i, (n, f, lv) in enumerate(S)]


def reed(fs, d, v, r):
    """squeezebox: two slightly detuned reeds per note, bellows swell"""
    n = ns(d + .05); t = np.arange(n) / SR; x = sum(signal.sawtooth(phase(np.full(n, f * k))) * .5 + .3 * signal.square(phase(np.full(n, f * k))) for f in fs for k in (.9975, 1.0035))
    return fades(peak(lp(x, 3400)) * v / len(fs) * (.75 + .25 * np.minimum(1, t / .08)), .012, .05)
def peak(x): return x + .6 * bp(x, 900, 1900)
def bass(f, d, v, r): return fades(np.tanh(1.5 * I.pluck(f, v, r, dur=max(.2, d), bright=.3, pos=.25)), .001, .03)
def kick(v): t = tt(.22); return np.sin(phase(50 + 80 * np.exp(-t / .018))) * np.exp(-t / .08) * v
def shaker(v, r): t = tt(.09); return hp(r.standard_normal(len(t)), 5500) * np.exp(-((t - .02) / .022) ** 2) * v


class Band:
    def __init__(self): self.tr = {}
    def add(self, name, x, t, p=0.0, g=1.0):
        if t < DUR - .02: place(self.tr.setdefault(name, np.zeros((2, N))), pan(x, p) if np.ndim(x) == 1 else x, t, g)


def fid(f, d, v, r):
    """country fiddle: bowed saw with a slide into the note and light vibrato"""
    n = ns(d + .06); t = np.arange(n) / SR; g = f * (1 - .035 * np.exp(-t / .022)) * (1 + .006 * np.sin(2 * np.pi * 5.8 * t) * np.minimum(1, t / .15)); x = signal.sawtooth(phase(g)) + .12 * bp(r.standard_normal(n), 2000, 6000)
    return fades((lp(x, 3600) * .5 + .9 * bp(x, 420, 900) + .7 * bp(x, 2200, 3100)) * v, .014, .05)
def mar(f, d, v, r):
    """wooden bar with a mellow tube"""
    t = tt(.5); return (np.sin(phase(np.full(len(t), f))) * np.exp(-t / .13) + .35 * np.sin(phase(np.full(len(t), 3.93 * f))) * np.exp(-t / .03) + .1 * r.standard_normal(len(t)) * np.exp(-t / .004)) * v * np.minimum(1, t / .002)


class Kit:
    def __init__(self, tune, strut, ch, minor, tops):
        self.b = Band(); self.T, self.S, self.C, self.M, self.P = tune, strut, ch, minor, tops
    # single notes: time in seconds, midi, seconds
    def sq(self, t, ms, d=.2, v=.8): self.b.add("reed", reed([F(m) for m in ms], d, v, _r()), t, .22)
    def pl(self, t, m, v=.6, d=.45, p=-.25, br=.75): self.b.add("pluck", I.pluck(F(m), v, _r(), dur=d, bright=br), t, p)
    def bj(self, t, m, v=.7, d=.3, p=.2): self.b.add("banjo", I.pluck(F(m), v, _r(), dur=d, bright=.97, pos=.08), t, p)
    def fi(self, t, m, d=.2, v=.7): self.b.add("fiddle", fid(F(m), d, v, _r()), t, -.22)
    def ma(self, t, m, v=.7, d=None): self.b.add("marimba", mar(F(m), .4, v, _r()), t, .2)
    def bs(self, t, m, d=.25, v=.85): self.b.add("bass", bass(F(m), d, v, _r()), t)
    def tuba(self, t, m, v=.6, d=.2): self.b.add("tuba", I.brass(F(m), d, v, _r(), "tuba"), t, -.1)
    def horn(self, t, ms, v=.6, d=.3, fall=0.): [self.b.add("horn", I.brass(F(m), d, v, _r(), "horn", scoop=-12, fall=fall), t, (m - 64) / 24) for m in ms]
    def stab(self, t, ms, v=.75, d=.18): [self.b.add("stab", I.brass(F(m), d, v, _r(), "stab"), t, (m - 60) / 22) for m in ms]
    def gl(self, t, m, v=.5, d=1.0): self.b.add("glock", I.glock(F(m), v, _r(), dur=d), t, -.35)
    def vb(self, t, m, v=.5, d=1.4): self.b.add("vibes", I.vibes(F(m), v, _r(), dur=d), t, .25)
    def box(self, t, m, v=.6): self.b.add("musicbox", I.musicbox(F(m), v, _r()), t, .15)
    def fife(self, t, m, d, v=.7): self.b.add("fife", I.fife(F(m + 12), d, v, _r()), t, -.2)
    def snare(self, t, v): self.b.add("snare", I.snare(v, _r()), t, .05)
    def kk(self, t, v=.9): self.b.add("kick", kick(v), t)
    def sh(self, t, v=.5): self.b.add("shaker", shaker(v, _r()), t, .4)
    def cym(self, t, v=.35, d=1.4): self.b.add("cymbal", I.cymbal(v, _r(), dur=d), t)
    def timp(self, t, m, v=.7): self.b.add("timpani", I.timpani(F(m), v, _r(), dur=1.2), t)
    def pad(self, t0, t1, ms, v=.5, a=.3): self.b.add("pad", I.pad([F(m) for m in ms], t1 - t0, v, _r(), att=a, rel=.3), t0)
    def ther(self, t0, notes, v=.7):
        """eerie singing-saw line: (start, length, midi) in seconds"""
        r = I.whistle([(t0 + a, d, m, v) for a, d, m in notes], _r(), lag=.05, vib_depth=34.); self.b.add("saw", r[1], r[0], -.1)
    # patterns
    def arp(self, t0, ms, g=.12, v=.55, d=.4, fn=None): [(fn or self.pl)(t0 + i * g, m, v, d) for i, m in enumerate(ms)]
    def roll(self, f, n=6, g=.055, v=.25): [self.snare(fr(f) + i * g, v + .08 * i * 6 / n) for i in range(n)]
    def hit(self, f, ms, v=.85, d=.2): self.stab(fr(f), list(ms), v, d); self.cym(fr(f), .45 * v, 1.0); self.kk(fr(f))
    def tune(self, f0, fn, a=0, z=64, e=.135, tr=0, end=9999, minor=False):
        for p, d, m in self.T:
            if a <= p < z and fr(f0) + (p - a) * e < fr(end): fn(fr(f0) + (p - a) * e, (self.M.get(m, m) if minor else m) + tr, d * e * .92)
    def march(self, f0, f1, chords, e=.135, v=.8, drums=2, chop=True, low=None):
        i = 0; low = low or self.tuba
        while fr(f0) + i * e < fr(f1) - .04:
            t = fr(f0) + i * e; root, ms = self.C[chords[(i // 8) % len(chords)]]; k = i % 8
            if k in (0, 4): low(t, root - (5 if k == 4 and root > 40 else 0) + (7 if k == 4 and root <= 40 else 0), .75 * v, .16) if low == self.tuba else low(t, root - (5 if k == 4 and root > 40 else 0), .22, v); drums and self.kk(t, .8 * v)
            if chop and k in (2, 6): [self.pl(t + .004 * j, m, .5 * v, .12, .25, .9) for j, m in enumerate(ms)]
            if drums == 2: self.snare(t, (.5, .16, .36, .3, .5, .16, .36, .22)[k] * v); k == 7 and self.snare(t + e / 2, .24 * v)
            elif drums == 1 and k % 2 == 0: self.sh(t, .4 if k % 4 else .55)
            i += 1
    def calypso(self, f0, f1, chords, e=.13, v=.8, full=True):
        """3-3-2 bass, off-beat chords, shaker"""
        i = 0
        while fr(f0) + i * e < fr(f1) - .04:
            t = fr(f0) + i * e; root, ms = self.C[chords[(i // 8) % len(chords)]]; k = i % 8
            if k in (0, 3, 6): self.bs(t, root - (5 if k == 6 and root > 40 else 0) + (7 if k == 3 and root <= 43 else 0), .2, v)
            if k in (0, 4): self.kk(t, .7 * v)
            if full and k in (2, 3, 5, 7): [self.pl(t + .005 * j, m, .42 * v, .1, .3, .85) for j, m in enumerate(ms)]
            self.sh(t, (.6, .25, .45, .3, .55, .25, .45, .3)[k] * v); i += 1
    def hoe(self, f0, f1, chords, e=.1, v=.8, drums=True):
        """banjo roll over boom-chick bass"""
        i = 0
        while fr(f0) + i * e < fr(f1) - .04:
            t = fr(f0) + i * e; root, ms = self.C[chords[(i // 16) % len(chords)]]; k = i % 8
            self.bj(t, (ms[0], ms[1], ms[2], ms[2] + 12 - 5, ms[1], ms[2], ms[0], ms[2])[k] + (12 if k == 3 else 0) * 0, (.75, .5, .6, .55, .7, .5, .6, .5)[k] * v, .22)
            if k in (0, 4): self.bs(t, root + (7 if k == 4 and root < 43 else -5 if k == 4 else 0), .18, .9 * v); drums and self.kk(t, .75 * v)
            if k in (2, 6) and drums: self.snare(t, .28 * v); self.sh(t, .5 * v)
            i += 1
    def strut(self, f0, f1, e=.15, v=.8, tr=0, tops=True, fn=None):
        k = 0; t0 = fr(f0); end = fr(f1); fn = fn or self.tuba
        while t0 + 16 * e * k < end:
            for p, d, m in self.S:
                if t0 + (16 * k + p) * e < end - .05: fn(t0 + (16 * k + p) * e, m + tr, v, .11 * d)
            for i in range(0, 16, 2):
                t = t0 + (16 * k + i) * e
                if t < end - .05: self.sh(t, .35); tops and i % 4 == 2 and [self.pl(t, m + tr, .4 * v, .1) for m in self.P]
            k += 1
    def sneak(self, f0, f1, e=.17, v=.7, tr=0):
        """tiptoe: plucked strut with a dry tick in between"""
        self.strut(f0, f1, e, v, tr, False, lambda t, m, vv, d: (self.bs(t, m, d, vv), self.pl(t, m + 24, .4 * vv, .1)))


TARGET = {"fife": -4, "saw": -3, "reed": -1, "chop": -8, "bass": -4, "kick": -7, "shaker": -17, "snare": -11, "glock": -8, "tuba": -4, "horn": -4, "pluck": -3, "banjo": -2, "fiddle": -2, "marimba": -2, "cymbal": -14, "stab": -5, "pad": -9, "musicbox": -4, "vibes": -4, "timpani": -5}


def finish(k):
    dry = np.zeros((2, N)); wet = np.zeros((2, N))
    for n, x in k.b.tr.items(): x = x * dbg(-20 + TARGET[n] - integrated(x)); dry += x; wet += (.05 if n in ("bass", "kick") else .3 if n in ("musicbox", "vibes", "glock", "saw") else .16) * x
    return hp(dry + .7 * convolve_st(wet.mean(0), make_ir(1.2, 7, pre=.02, hf=1.5)), 30, 2)

# ---- extra patterns for the bobbie, reckless, phones, inky, rats, spycat, mayor and turk shorts ----
def _over(k, f0, f1, e, fn):
    i = 0
    while fr(f0) + i * e < fr(f1) - .04: fn(i, fr(f0) + i * e); i += 1
class Kit2(Kit):
    def ch(self, chords, i, n=8): return self.C[chords[(i // n) % len(chords)]]
    def trot(self, f0, f1, chords, e=.12, v=.8, full=True):
        """walking country beat: boom-chick bass, clip-clop wood, plucked chords"""
        def fn(i, t):
            root, ms = self.ch(chords, i); q = i % 8
            if q in (0, 4): self.bs(t, root + (7 if q == 4 and root < 42 else -5 if q == 4 else 0), .2, v)
            if q in (2, 6): [self.pl(t + .006 * j, m, .42 * v, .14, -.2, .85) for j, m in enumerate(ms)]
            if full and q in (0, 1, 3, 4, 5, 7): self.ma(t, 84 if q in (0, 4) else 79, (.22, .12, 0, .16, .2, .12, 0, .16)[q] * v)
            full and q % 2 == 0 and self.sh(t, .3 * v)
        _over(self, f0, f1, e, fn)
    def cool(self, f0, f1, chords, e=.13, v=.8, full=True):
        """spy lounge: walking plucked bass, brushed swing, soft vibes on the off beat"""
        def fn(i, t):
            root, ms = self.ch(chords, i); q = i % 8; third = 3 if (ms[1] - ms[0]) != 4 and (root + 3) % 12 in [m % 12 for m in ms] else 4
            if q % 2 == 0: self.bs(t, root + (0, third, 7, 6)[q // 2], .2, v)
            if full: self.sh(t + (.03 if q % 2 else 0), (.5, 0, .35, .3, .5, 0, .35, .3)[q] * v)
            if full and q in (3, 6): [self.vb(t, m + 0, .22 * v, .35) for m in ms]
        _over(self, f0, f1, e, fn)
    def heist(self, f0, f1, chords, e=.12, v=.8, full=True):
        """light-fingered: plucked octave bass, off-beat marimba, ticking shaker"""
        def fn(i, t):
            root, ms = self.ch(chords, i); q = i % 8
            if q in (0, 3, 6): self.bs(t, root + (0, 12, 7)[(0, 3, 6).index(q)] - (12 if root > 43 and q == 3 else 0), .13, v)
            if q in (2, 5): [self.ma(t, m, .4 * v) for m in ms]
            if full: self.sh(t, (.45, .2, .3, .2)[i % 4] * v)
        _over(self, f0, f1, e, fn)
    def tabor(self, f0, f1, chords, e=.12, v=.8, full=True):
        """old town dance: drone fifth, lute chords, hand drum"""
        def fn(i, t):
            root, ms = self.ch(chords, i); q = i % 8
            if q in (0, 4): self.bs(t, root, .3, .8 * v)
            if q in (0, 2, 4, 6, 7): [self.pl(t + .008 * j, m, (.5 if q in (0, 4) else .32) * v, .25, -.25, .8) for j, m in enumerate(ms)]
            if full and q in (0, 3, 4, 6): self.kk(t, (.8, 0, 0, .45, .7, 0, .45)[q] * v)
            if full and q in (2, 6): self.sh(t, .5 * v)
        _over(self, f0, f1, e, fn)
    def polka(self, f0, f1, chords, e=.11, v=.8, full=True):
        """small-town band: tuba one, squeezebox two"""
        def fn(i, t):
            root, ms = self.ch(chords, i); q = i % 8
            if q in (0, 4): self.tuba(t, root + (7 if q == 4 and root < 41 else -5 if q == 4 else 0), .7 * v, .15); full and self.kk(t, .6 * v)
            if q in (2, 6): self.sq(t, ms, .07, .55 * v); full and self.snare(t, .22 * v)
        _over(self, f0, f1, e, fn)
    def clock(self, f0, f1, chords, e=.125, v=.8, full=True):
        """clockwork: harpsichord broken chords over a tick-tock"""
        def fn(i, t):
            root, ms = self.ch(chords, i); q = i % 8
            self.bj(t, (ms[0], ms[2], ms[1], ms[2])[i % 4], (.5, .32, .4, .32)[i % 4] * v, .2, -.15)
            if q in (0, 4): self.bs(t, root + (7 if q == 4 and root < 41 else 0), .22, .8 * v)
            if full and i % 2 == 0: self.ma(t, 91 if q in (0, 4) else 86, .18 * v)
        _over(self, f0, f1, e, fn)
    def run(self, f0, notes, g, fn, v=.55, d=.4):
        """notes at even spacing in seconds"""
        for i, m in enumerate(notes): m is not None and fn(fr(f0) + i * g, m, v, d)

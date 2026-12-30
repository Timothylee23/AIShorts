# Turns a short score plan into music. Tune notes are written as (midi, eighths) and each plan row covers one part of the story.
# Row: (name, frame, level, style, first bar, lead, tempo) ; the row lasts until the next one. Accents are separate calls.
from kit_music import *

SPEED = dict(trot=.118, cool=.13, heist=.118, tabor=.12, polka=.112, clock=.118, march=.118, calypso=.12, hoe=.116, amb=.19, none=.12, strut=.135, sneak=.142)


def line(L):
    """[(midi or None, eighths), ...] -> [(start, eighths, midi), ...]"""
    p = 0; out = []
    for m, d in L:
        if m: out.append((p, d, m))
        p += d
    assert p == 64, p
    return out


class Score:
    def __init__(self, tune, low, ch, bars, plan, minor={}, tops=(60, 64, 67)):
        self.k = Kit2(line(tune), [(0, 1, low), (2, 1, low + 3), (3, 1, low + 4), (4, 1, low + 7), (6, 1, low + 6), (7, 1, low + 5), (8, 1, low), (10, 1, low + 3), (11, 1, low + 2), (12, 2, low - 5 if low > 33 else low + 7)], ch, minor, tops)
        self.plan, self.bars, self.C = plan, bars, ch; self.home = ch[bars[0]]; r, ms = self.home; self.big = (r, r + 12, *ms, ms[0] + 12, ms[1] + 12); self.dim = (r, r + 6, r + 12, r + 18, r + 24, r + 27)
        self.sections = sections([(p[0], p[1], p[2]) for p in plan])

    def lead(self, name):
        k = self.k
        return {"mari": lambda t, m, d: k.ma(t, m, .78), "pluck": lambda t, m, d: k.pl(t, m, .6, .25), "duo": lambda t, m, d: (k.ma(t, m, .68), k.pl(t, m - 12, .5, .2)), "banjo": lambda t, m, d: k.bj(t, m, .72, .3), "fid": lambda t, m, d: k.fi(t, m, d, .6), "country": lambda t, m, d: (k.fi(t, m, d, .55), k.bj(t, m - 12, .5, .25)),
                "acc": lambda t, m, d: k.sq(t, [m, m - 5], d, .72), "box": lambda t, m, d: k.box(t, m, .55), "vibe": lambda t, m, d: k.vb(t, m - 12, .5, .9), "horn": lambda t, m, d: k.horn(t, [m - 12], .6, d), "band": lambda t, m, d: (k.horn(t, [m - 12, m - 16], .58, d), k.fife(t, m - 12, d, .5)), "fife": lambda t, m, d: k.fife(t, m - 12, d, .6), "gtr": lambda t, m, d: k.bj(t, m - 12, .75, .4, -.1), "bell": lambda t, m, d: (k.box(t, m, .4), k.gl(t, m, .22, .6))}[name]

    def play(self, gaps=()):
        """gaps: {section: (stop, start)} leaves silence around a joke"""
        k = self.k; gaps = dict(gaps)
        for i, (n, f0, lv, style, bar, lead, e) in enumerate(self.plan):
            f1 = self.plan[i + 1][1] if i + 1 < len(self.plan) else TOTAL - 14; e = e or SPEED[style]; a, z = f0 + 1, f1 - 2
            if n in gaps: g0, g1 = gaps[n]; a = max(a, g1); z = min(z, g0) if g0 > a else z
            seq = [self.bars[(bar + j) % 8] for j in range(8)]; v = .82
            if style == "amb":
                span = e * 8; t = fr(a); j = 0
                while t < fr(z) - .15:
                    r, ms = self.C[seq[j % 8]]; k.pad(t, min(fr(z), t + span), [r + (12 if r < 41 else 0), *ms], .46, .35 if j == 0 else .12); t += span; j += 1
            elif style in ("strut", "sneak"): getattr(k, style)(a, z, e, .78, 0, *(() if style == "sneak" else (False,)))
            elif style == "hoe": k.hoe(a, z, seq, e / 2, v)
            elif style != "none": getattr(k, style)(a, z, seq, e, v)
            if lead:
                b = bar * 8; T = [x for x in k.T]; fn = self.lead(lead); t = 0
                for rep in range(4):
                    for p, d, m in T:
                        q = p - b + 64 * rep
                        if q >= 0 and fr(a) + q * e < fr(z) - .06: fn(fr(a) + q * e, m, d * e * .92)
        return k

    # accents
    def sting(self, f, v=.85, d=.25): self.k.hit(f, self.big, v, d)
    def ouch(self, f, v=.85, d=.2): self.k.hit(f, self.dim, v, d)
    def up(self, f, g=.07, fn=None, v=.5): r, ms = self.home; self.k.arp(fr(f), (*ms, ms[0] + 12, ms[1] + 12), g, v, .4, fn or self.k.gl)
    def down(self, f, g=.12, v=.5): r, ms = self.home; self.k.arp(fr(f), (ms[2] + 12, ms[1] + 12, ms[0] + 12, ms[2], ms[1], ms[0]), g, v, .3)
    def fan(self, f, v=.75): r, ms = self.home; h = ms[2]; [self.k.horn(fr(f) + t, [m, m - 5, m - 9], v, d) for t, m, d in ((0, h, .1), (.13, h, .1), (.26, ms[0] + 12, .1), (.4, ms[1] + 12, .5))]
    def roll(self, f, n=9, g=.055): self.k.roll(f, n, g, .07)
    def wah(self, f, v=.6): r, ms = self.home; [self.k.horn(fr(f) + .24 * i, [ms[1] - i], v, .2 if i < 3 else .7, 0.) for i in range(4)]
    def drip(self, f, n=5): r, ms = self.home; [self.k.pl(fr(f) + .17 * i, ms[2] + 12 - 2 * i, .5, .12) for i in range(n)]
    def end(self, f=None): f = f or TOTAL - 13; self.k.hit(f, self.big, .9, .32)

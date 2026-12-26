# Sound effects for the Sweden short, all synthesized. Levels in LU relative to the voice; SFX_DB is added to events.
from sfx_lib import *
from sfx_lib import _r

DUR = 2085 / 30
N = ns(DUR)
SFX_DB = -6.0
STEP = 0.975


def thud(f=70, d=.3): t = tt(d); return np.sin(phase(f * (1 + .8 * np.exp(-t / .03)))) * np.exp(-t / .07) + .3 * bp(_r().standard_normal(len(t)), 200, 1800) * np.exp(-t / .03)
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
def crunch(): r = _r(); return crumble(.12, 220)[:ns(.2)] + .5 * bp(r.standard_normal(ns(.2)), 1200, 6000) * np.exp(-tt(.2) / .035)
def clink(f=2600): return modal(.5, [(f, 1, .12), (f * 1.51, .6, .08), (f * 2.3, .4, .05)], _r())
def car(d, f0=52., f1=None, trail=.12):
    """small sixties four-cylinder: buzzy firing tone gliding f0 -> f1, a little tyre noise"""
    t = tt(d); r = _r(); f = np.interp(t, [0, d], [f0, f1 or f0]) * (1 + .02 * smooth_noise(len(t), r, 5)); p = phase(f)
    x = lp(signal.sawtooth(p) * (.75 + .25 * np.sin(p / 2)) + .5 * signal.square(p * 2), 620) + .16 * bp(r.standard_normal(len(t)), 500, 2400)
    return fades(x, .06, min(trail, d / 2))
def passby(d=1.3, f=70., left=True):
    """car going past: swells, drops in pitch, crosses the stereo field"""
    x = car(d, f * 1.08, f * .9) * np.exp(-((tt(d) - d * .5) / (d * .24)) ** 2); k = np.linspace(.15, .85, len(x)); k = k if left else 1 - k; return np.stack([x * np.sqrt(1 - k), x * np.sqrt(k)])
def beep(f=400, d=.2):
    """two-note electric horn"""
    t = tt(d); x = signal.square(phase(np.full(len(t), float(f)))) + signal.square(phase(np.full(len(t), f * 1.26))); return fades(bp(x, 350, 2600), .008, .03)
def screech(d=.4, f=1500): t = tt(d); r = _r(); g = f * (1 - .18 * t / d) * (1 + .02 * smooth_noise(len(t), r, 60)); return fades((np.sin(phase(g)) + .5 * np.sin(phase(g * 1.49)) + .5 * bp(r.standard_normal(len(t)), 1200, 3400)) * (.7 + .3 * smooth_noise(len(t), r, 40)), .03, .09)
def quack(f=330, d=.16): t = tt(d); g = f * (1.15 - .35 * t / d); x = signal.sawtooth(phase(g)) + .3 * _r().standard_normal(len(t)); return fades((bp(x, 900, 1500) + .8 * bp(x, 2200, 3000)) * (.6 + .4 * np.sign(np.sin(phase(np.full(len(t), 55.))))), .008, .05)
def tick(f=2100): return modal(.09, [(f, 1, .012), (f * 1.7, .5, .008), (f * .45, .5, .02)], _r())
def bell(f=440, d=2.2): return modal(d, [(f * .5, .5, 1.1), (f, 1, .8), (f * 1.19, .5, .6), (f * 1.5, .4, .5), (f * 2.0, .5, .4), (f * 2.74, .3, .22), (f * 4.1, .2, .1)], _r())
def stamp(): return thud(90, .3) + .5 * bp(_r().standard_normal(ns(.3)), 300, 2500) * np.exp(-tt(.3) / .015)
def pop(f=420): return plop(f, .13)
def moo(d=.9, f=105): t = tt(d); g = f * (1 + .25 * np.sin(np.pi * t / d)) * (1 + .012 * smooth_noise(len(t), _r(), 9)); x = signal.sawtooth(phase(g)); return fades((bp(x, 200, 520) + .5 * bp(x, 700, 1100)) * np.sin(np.pi * t / d) ** .6, .05, .2)
def inhale(d=.55): t = tt(d); return widen(bp(_r().standard_normal(len(t)), 900, 5200) * (t / d) ** 1.6 * np.minimum(1, (d - t) / .04), _r(), 13, .6)[:, :len(t)]
def flap(d=1.1): r = _r(); n = ns(d); return bp(r.standard_normal(n), 250, 2600) * np.clip(np.sin(phase(np.full(n, 2.6)) + .8 * smooth_noise(n, r, 3)), 0, 1) ** 3
def heart(d, bpm=130):
    x = np.zeros(ns(d) + ns(.5)); k = 0.
    while k < d:
        for f, g, o in ((58, 1, 0), (66, .6, .14)): y = thud(f, .2) * g; a = ns(k + o); x[a:a + len(y)] += y
        k += 60 / bpm
    return x[:ns(d)]


def cues():
    C = []; E = lambda f, n, x, lv, p=0., s=.08: C.append((fr(f), n, x, lv, "event", p, s)); B = lambda a, z, n, x, lv: C.append((fr(a), n, fades(x, .05, .1), lv, "bed", 0., 0.)); D = lambda a, z: fr(z - a) + .06
    for a, z in ((160, 222), (222, 550), (966, 1054), (1768, 1880), (1880, 2085)): B(a, z, "country air", air(D(a, z), .6, .15), -28)
    for a, z in ((0, 160), (817, 966), (1523, 1768)): B(a, z, "street murmur", murmur(D(a, z)), -26)
    for a, z in ((550, 705),): B(a, z, "hall murmur", murmur(D(a, z)), -23)
    B(1143, 1404, "early birds", air(D(1143, 1404), .9, 0), -27); B(705, 817, "quiet hall", st(bp(colored(ns(D(705, 817)), _r(), .9), 150, 1600)), -34)
    # everyone changes sides
    E(0, "engines", car(2.1, 58, 66), -9); E(20, "car passes", passby(1.1, 78), -11); E(48, "horn", beep(420, .14), -13, .3); E(64, "engines", car(2.4, 54, 60), -11)
    E(90, "all swerve together", un(G.whoosh(1.0, _r(), peak=.5, f_lo=250, f_hi=1900)), -5); E(94, "tyres", screech(.45, 1250), -12, -.2); E(104, "tyres", screech(.4, 1450), -13, .3); E(110, "horn", beep(380, .12), -11, -.4); E(116, "horn", beep(470, .2), -11, .4); E(100, "crowd gasps", gasp(.6), -10); E(135, "car", car(.85, 60), -13); E(147, "cheeky toot", beep(520, .1), -11, .1)
    # left, right, border
    E(160, "convoy", car(2.1, 56, 62), -12); E(222, "neighbour drives off", passby(1.1, 72), -9); E(240, "two engines", car(.9, 70, 78), -12); E(250, "barrier drops", un(G.creak(.4, _r(), 140, 230)), -10, .2); E(259, "brakes", screech(.42, 1500), -5, -.3); E(260, "brakes", screech(.4, 1750), -6, .3); E(269, "nose to nose", thud(80, .3), -4); E(273, "horn", beep(400, .22), -7, -.4); E(280, "horn answers", beep(500, .22), -7, .4)
    # wheel, ditch, lorry
    E(293, "row of cars", car(2.0, 50, 54), -13); E(352, "car", car(2.8, 56), -15); E(389, "tap on the wheel", tick(900), -9); E(395, "tap on the wheel", tick(760), -9); E(400, "worried", squeak(500, 380, .2), -12)
    E(437, "crawling along", car(1.8, 40), -13)
    for f, p in ((443, .3), (456, 0), (461, .1), (476, -.3)): E(f, "duck", quack(320 + 9 * (f % 7)), -8, p)
    E(450, "ditch water", plop(420), -11, .2); E(490, "lorry", car(2.0, 31), -8, .4); E(490, "car", car(2.0, 48), -15, -.3); [E(f, "leans out", squeak(420, 640, .16), -11, -.3) for f in (497, 521, 543)]
    # vote
    for f in (560, 588, 616): E(f + 1, "slip slides in", un(rustle(.25)), -10); E(f + 11, "drops in the box", thud(150, .16), -11)
    for i in range(5): E(652 + 4 * i, "NO card", pop(300 + 25 * i), -5, -.4 + .2 * i)
    E(682, "one YES", ting(1900), -8, .4); E(690, "awkward", squeak(700, 500, .2), -13, .4)
    for i in range(8): E(716 + 5.5 * i, "calendar page", lp(un(rustle(.3)), 4200), -13, .5 * (-1) ** i)
    for i in range(6): E(707 + 10 * i, "clock", tick(1500 - 300 * (i % 2)), -13, .3)
    E(752, "throat clearing", murmur(.4), -15); E(776, "sneaky glance", squeak(900, 1100, .1), -14); E(787, "sign goes up", un(G.whoosh(.3, _r())), -9); E(788, "ta-da stamp", stamp(), -4)
    # signs, people, campaign
    for i, f in enumerate((822, 836, 850, 864, 878, 892)): E(f, "hammer", un(G.hammer_hit(_r(), .6)), -11, (-.5, .3, 0, .5, -.3, .1)[i])
    E(842, "cloth", un(rustle(.4)), -13, .2); E(880, "metal sign", clang(620, .5), -14, .4); E(906, "crowd", murmur(2.0), -12); E(908, "leaflets", un(rustle(1.6)), -12); E(935, "leaflets", un(rustle(.9)), -13, .3)
    E(966, "carton down", thud(180, .15), -9, -.2); E(980, "logo surprise", pop(520), -9); E(994, "slurps milk", slurp(.45), -9); E(1018, "washing flaps", flap(1.2), -7); E(1032, "peg squeaks", squeak(1100, 1500, .1), -11, .3); E(1045, "embarrassed", squeak(650, 480, .18), -12, .4)
    E(1054, "fans cheer", cheer(1.4), -9); E(1100, "fans cheer", cheer(1.3), -12); [E(1060 + 14.3 * i, "claps", un(G.applause(.18, _r(), 12)), -14) for i in range(6)]; E(1134, "fans cheer", cheer(.6), -13)
    # before dawn
    E(1143, "one car", car(1.6, 46), -15, .2); E(1150, "blackbird", un(G.bird_chirps(1.4, _r(), 1.5, "blackbird")), -14, -.4)
    for i in range(6): E(1192 + 8 * i, "town clock", tick(1300 - 260 * (i % 2)), -7)
    E(1206, "ten to", ting(1050), -9); E(1240, "cars slow", car(1.1, 60, 34), -9); E(1256, "brakes", screech(.4, 1150), -10, -.2); E(1262, "brakes", screech(.35, 1350), -12, .3); E(1273, "all stop", thud(66, .3), -8)
    E(1296, "creeping across", car(1.9, 36, 40), -10); E(1318, "slow tyres", un(G.creak(.8, _r(), 60, 110)), -12, -.2); E(1338, "nervous toot", beep(440, .08), -13, .4); E(1352, "creeping", car(.95, 40, 34), -11); E(1366, "creak", un(G.creak(.5, _r(), 80, 60)), -12); E(1384, "all stop again", thud(66, .3), -7); E(1388, "hand brake", un(G.rattle(.22, _r(), 60)), -11)
    E(1405, "everybody inhales", inhale(.55), -6); E(1422, "heartbeat", heart(1.05), -9)
    for i in range(2): E(1455 + 7 * i, "town clock", tick(1300 - 260 * i), -7)
    E(1470, "five o'clock", bell(392, 2.4), -3, 0, .3); E(1472, "whoop", cheer(.6), -10)
    E(1484, "off they go", car(1.35, 44, 84), -7); E(1487, "crowd goes wild", cheer(1.4), -4); E(1498, "happy toots", beep(420, .1), -9, -.4); E(1503, "happy toots", beep(420, .18), -9, -.4); E(1511, "happy toot", beep(530, .16), -10, .4)
    # no pile-up
    E(1525, "tool rattle", un(G.rattle(.5, _r(), 26, heavy=True)), -11, -.3); E(1546, "well?", ting(1250), -11, .3); E(1572, "calm car passes", passby(1.1, 58, False), -10); E(1588, "bicycle-bell calm", ting(2300), -12, .3)
    E(1603, "Monday traffic", car(2.5, 48, 54), -11); E(1612, "bus", car(2.0, 33), -13, -.3); E(1640, "polite toot", beep(480, .08), -14, .3)
    for i in range(7): E(1682 + 6 * i, "ducklings", quack(430 + 30 * (i % 3) if i % 3 else 300, .12), -8 - (i % 2), .1 * (-1) ** i)
    E(1680, "waddling", feet(2.4, 1.4), -14)
    E(1724, "crawling", car(1.5, 40), -13); E(1726, "heartbeat", heart(1.3, 150), -9); E(1745, "teeth", un(G.rattle(.6, _r(), 45)), -15); E(1768, "cars glide", un(G.whoosh(1.4, _r(), peak=.5, f_lo=200, f_hi=1200)), -10); E(1770, "soft engines", car(1.4, 50, 56), -15)
    # relaxed ... bump ... moose
    E(1813, "cruising", car(2.2, 62), -13); [E(f, "bite", crunch(), -8, .1) for f in (1822, 1840, 1859)]; E(1880, "too fast", car(.45, 66, 74), -9, -.3); E(1888, "brakes too late", screech(.2, 1700), -9, -.2)
    E(1893, "bump", slam_soft(), -1, 0, .2); E(1896, "chrome rattles", un(G.rattle(.6, _r(), 30, heavy=True)), -8, .2); E(1905, "hubcap spins", hubcap(.9), -10, .4); E(1918, "cross horn", beep(360, .3), -10, .4)
    E(1937, "car passes", passby(.9, 80, False), -11); E(1951, "looks one way", un(G.whoosh(.2, _r())), -13, -.3); E(1956, "blink", ting(1500), -13); E(1968, "looks the other way", un(G.whoosh(.2, _r())), -13, .3)
    for i in range(6): E(1998 + 10 * i, "hoof", thud(150 - 25 * (i % 2), .14), -9, -.4 + .1 * i)
    E(1998, "car comes along", car(.5, 60, 50), -13, .1); E(2003, "brakes", screech(.4, 1600), -7, .1); E(2014, "stops", thud(75, .25), -8); E(2046, "moose", moo(.9), -5, 0, .15); E(2071, "tiny toot", beep(560, .09), -10, .3)
    return C


def slam_soft(): return thud(62, .6) * 1.3 + .7 * clang(210, .6)[:ns(.6)] + .5 * bp(_r().standard_normal(ns(.6)), 700, 4000) * np.exp(-tt(.6) / .03)
def hubcap(d=.9): t = tt(d); w = np.abs(np.sin(phase(5 + 22 * (t / d) ** 2))) ** 6; return (np.sin(phase(np.full(len(t), 1350.))) + .6 * np.sin(phase(np.full(len(t), 2170.)))) * w * np.exp(-t / .5)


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

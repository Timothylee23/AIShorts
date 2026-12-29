# Sound effects for the phones short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    ring = lambda f, lv=-6, p=0., d=.45: E(f, "phone ringing", phone(d), lv, p); surf_ = lambda f, lv=-13, p=0.: E(f, "wave", surf(1.3), lv, p)
    for a, z in ((0, 210), (270, 323), (384, 574), (672, 745), (1590, 1706), (1706, 1804), (1804, 1992)): B(a, z, "shore", sea(D(a, z), .6), -20)
    for a, z in ((210, 270), (574, 672)): B(a, z, "room", murmur(D(a, z)), -30)
    B(745, 837, "under water", bubble(D(745, 837)), -21); B(837, 1000, "farm", air(D(837, 1000), .7, 0), -26); B(1000, 1090, "storm", gale(D(1000, 1090)), -17); B(1000, 1062, "rain", rain(D(1000, 1062)), -21); B(1108, 1249, "sea below", sea(D(1108, 1249), .5), -20); B(1328, 1413, "sea below", sea(D(1328, 1413), .5), -19); B(1249, 1328, "cave", gurgle(D(1249, 1328), 8), -23); B(1413, 1590, "cave", gurgle(D(1413, 1590), 8), -24)
    R((12, 72, 178, 292, 512, 700, 1722, 1812), "wave", lambda i: surf(1.3), -14, .4); R((30, 96, 300, 1734), "gulls", lambda i: gull(), -14, .5)
    # orange things
    R((24, 47, 80, 104), "plop onto the sand", lambda i: plop(260 + 40 * i, .2), -5, .3); E(50, "?", squeak(520, 780, .16), -9); ring(134, -3); E(150, "eyes open", tick(1800), -5); E(151, "eyes open", tick(1500), -6); ring(178, -9, .3)
    W(214, "back in time", .5, -8); R((226, 234), "eighties buttons", lambda i: blip(880 + 220 * i), -12, .3); E(252, "big hit", cheer(.7), -7); GL(253, "big hit", -10); ring(259, -8, .1)
    R((289, 300, 311), "sand", lambda i: rustle(.2), -7, .2); P(290, "phone in the sand", 360, -4); E(330, "map slides in", whoosh(.35), -8); E(331, "pin", wood(500), -3); ring(361, -9, .1)
    # pieces
    E(390, "face", toy(520, .16), -5, -.2); R((413, 417, 421), "dial", lambda i: tick(1500), -5); E(438, "curly wire", sproing(.6), -4, .1); R((459, 465, 471), "more wire", lambda i: boing(.25), -9, .4)
    R((516, 526, 536), "picked up", lambda i: rustle(.16), -7, .3); E(530, "into the bag", cloth(.2), -9); E(544, "wave", surf(1.0), -6, .3); R((556, 561, 566), "more phones", lambda i: plop(300 + 50 * i, .16), -3, .3)
    R(range(586, 632, 5), "phones stacked", lambda i: tick(1000 + 60 * i), -7, .3); E(634, "two hundred", ting(1900), -3); E(636, "whoa", gasp(), -7, -.3); ring(652, -8, .2)
    R((684, 692), "shrug", lambda i: cloth(.14), -10, .3); P(702, "?", 420, -5, -.3); P(708, "?", 480, -6, .3); E(720, "hm", talk(.25, 130), -11, -.2)
    E(768, "container on the sea bed", groan(.7), -9); R((752, 790, 812), "bubbles", lambda i: glug(3, 300), -7, .3); E(800, "phone floats out", plop(420, .22), -5, .1); P(822, "?", 400, -5)
    # the farmer knows
    E(848, "radio on", tick(900), -6, .2); B(850, 925, "radio talk", lp(murmur(D(850, 925)), 2200), -20); E(884, "moo", baa(120, .6), -11, -.5); E(906, "hears it", squeak(500, 820, .2), -7, -.1); E(952, "oh!", talk(.2, 150), -7); E(966, "idea", ting(2100), -4)
    R((1003, 1048), "thunder", lambda i: thunder(1.5), -5, .4); E(1022, "crash of waves", surf(1.2), -6); R(range(1064, 1088, 6), "climbing", lambda i: step(.7), -10, .2); E(1091, "found it", ting(1800), -4); E(1093, "torch", shimmer(.6), -9); E(1098, "gasp", gasp(), -9)
    R((1120, 1158), "measuring", lambda i: tick(1300), -7, .3); E(1160, "long way in", whoosh(.6, 200, 900), -8); R((1163, 1168, 1173), "tape", lambda i: tick(1700), -9); E(1217, "tide goes out", surf(1.6), -6); R((1232, 1240), "gulls", lambda i: gull(), -13, .4)
    E(1262, "squeezing in", creak(.4, 60, 100), -7); E(1290, "jammed container", clang(110, 1.0), 0, 0, .12); E(1291, "jammed", thud(45, .5), -1); R((1304, 1312), "drip", lambda i: plop(520, .14), -8, .3)
    R(range(1338, 1408, 8), "scrambling over rocks", lambda i: step(.8), -8, .3); R((1357, 1386), "small stones", lambda i: crumble(.25, 60), -10); E(1372, "puff", grunt(130, .25), -10, -.2); E(1400, "peer in", squeak(480, 700, .2), -9)
    R(range(1428, 1450, 7), "stones moved", lambda i: thud(100, .15), -9, .3); R(range(1452, 1490, 4), "twenty-three phones", lambda i: plop(280 + 12 * i, .14), -5, .3); E(1488, "that many", ting(1700), -7); E(1508, "rusty metal", groan(.5), -9); R((1520, 1528), "drip", lambda i: plop(480, .14), -9)
    E(1544, "hollow", whoosh(.6, 180, 700), -9); E(1572, "empty", clang(150, .7), -5); E(1580, "drip", plop(500, .14), -7, .2)
    # special delivery
    E(1596, "wave", surf(1.4), -7); R((1615, 1636, 1650, 1668), "deliveries", lambda i: plop(280 + 45 * i, .2), -4, .3); E(1617, "delivery bell", ting(1500), -7); E(1690, "wave", surf(1.2), -9)
    R((1729, 1745, 1768), "still turning up", lambda i: plop(300 + 50 * i, .18), -4, .3); R((1738, 1774, 1784), "into the bag", lambda i: rustle(.16), -8, .3); E(1790, "sigh", squeak(520, 320, .35), -10, -.2)
    ring(1841, -1, .1, .6); ring(1862, -3, .1, .5); E(1848, "what?", squeak(480, 820, .2), -8, -.3); R((1870, 1876), "hand reaches", lambda i: cloth(.12), -9); E(1888, "don't!", wood(260), -3); ring(1898, -7, .1, .3)
    E(1929, "Monday", toy(260, .5), -6); E(1932, "Monday", thud(60, .4), -3); E(1946, "meow", meow(380, .5), -3, .1); ring(1962, -5, .1, .4); E(1978, "wave", surf(.45), -10)
    return C


render = lambda v: kit_sfx.render(v, cues())

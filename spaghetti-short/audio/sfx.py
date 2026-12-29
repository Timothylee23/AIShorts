# Sound effects for the spaghetti short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); alt = lambda i, p=.3: p * (-1) ** i; bell = lambda f, p, lv=-14: E(f, "cowbell far off", clang(740, .5), lv, p); noodle = lambda f, p=0., lv=-7: E(f, "strand", slurp(.16), lv, p)
    ringer = lambda f, p=0., lv=-8, d=.5: E(f, "telephone", modal(d, [(1900, 1, .3), (2350, .8, .25)], _r()) * (.5 + .5 * np.sign(np.sin(phase(np.full(ns(d), 22.))))), lv, p)
    for a, z in ((0, 150), (203, 470), (806, 868), (1057, 1347)): B(a, z, "alpine garden", air(D(a, z), .6, .05), -26)
    for a, z in ((150, 203), (628, 687)): B(a, z, "studio hush", murmur(D(a, z)), -33)
    B(868, 1021, "classroom", murmur(D(868, 1021)), -29); B(1347, 1408, "night street", bush_night(D(1347, 1408)), -27); B(1518, 1590, "busy exchange", murmur(D(1518, 1590)), -19)
    # hook
    bell(6, -.4); bell(38, .4, -16); E(24, "sparrows", bird(.8, 5), -13, .3); [E(78 + 9 * i, "strands swing", rustle(.18), -11, alt(i)) for i in range(5)]; E(92, "spaghetti!", ting(2100), -6); E(94, "spaghetti!", shimmer(.7), -9); E(124, "ta-da", cheer(.4), -13)
    # the news, Switzerland
    E(152, "studio light", tick(900), -7, -.3); E(163, "papers squared", wood(300), -9); E(167, "papers squared", wood(320), -9); E(184, "clears throat", grunt(105, .22), -8); E(205, "view opens", whoosh(.7, 250, 1700, .5), -7); bell(214, -.4, -10); bell(224, .4, -11); bell(236, .1, -12)
    [E(248 + 8 * i, "walking in", step(.7), -10, -.3 + .1 * i) for i in range(6)]; E(262, "laughs", squeak(760, 1050, .16), -10, -.1); [noodle(300 + 9 * i, alt(i), -6) for i in range(6)]; [E(307 + 9 * i, "into the basket", splat(.15), -11) for i in range(5)]
    # mild winter, weevil
    E(362, "sun comes out", ting(1700), -6, .2); E(364, "warm", shimmer(.6), -11, .2); [E(372 + 7 * i, "melting", plop(300 + 40 * i, .15), -8, .3) for i in range(3)]; E(384, "phew", squeak(520, 380, .25), -10, -.3)
    [E(400 + 3 * i, "tiny feet", tick(1700 + 200 * (i % 2)), -9, .4 - .1 * i) for i in range(4)]; [E(413 + 7 * i, "nibbling", munch(.13), -5, .1) for i in range(4)]; E(420, "slurp", slurp(.4), -6, .1); E(446, "poof", pop(330), -2, .1); E(447, "poof", cloth(.25), -6, .1); E(458, "breeze", rustle(.3), -13)
    # all the same length
    [E(494 + 8 * i, "strand", pop(430 + 50 * i), -6, -.1 + .05 * i) for i in range(5)]; E(534, "ruler", wood(420), -7, .2); E(553, "exactly", ting(2000), -4); E(554, "exactly", ting(2500), -7)
    E(584, "plants wiggle", rustle(.25), -10); [E(596 + 6 * i, "hearts", pop(560 + 80 * i), -6, alt(i, .15)) for i in range(3)]; E(606, "aww", squeak(620, 900, .22), -10)
    # Dimbleby, the family
    E(632, "microphone", thud(120, .15), -9, -.2); E(662, "solemn nod", cloth(.12), -13); B(687, 755, "television set", lp(murmur(D(687, 755)), 1500), -25); [E(692 + 15 * i, "nodding along", squeak(420 + 60 * i, 520 + 60 * i, .12), -11, -.3 + .2 * i) for i in range(4)]
    E(758, "drumroll", un(G.rattle(.3, _r(), 60)), -11); E(768, "jester hat", boing(.5), -1); E(769, "jester bells", shimmer(.7, 2100), -4); E(772, "party horn", toy(620, .3), -6, .3)
    # the cameraman, the class
    [E(809 + 2.6 * i, "film camera", tick(1300 + 200 * (i % 2)), -14, -.1) for i in range(13)]; E(845, "idea", ting(2200), -4, .2)
    [E(872 + 11 * i, "chalk pointer", wood(520), -10, .2) for i in range(3)]; E(900, "chuckle", talk(.35, 120), -10, .2); E(926, "class gasps", gasp(), -6, -.3); E(930, "class gasps", squeak(620, 960, .16), -8, .3)
    [E(956 + 3 * i, "thought", pop(380 + 70 * i), -5, .1) for i in range(3)]; E(974, "wow", cheer(.6), -10); E(998, "magic tree", shimmer(.7), -9)
    # tiny budget, big bundle
    E(1034, "purse opens", tick(1200), -5); E(1038, "moth", flap(.16), -7); [E(1042 + 4 * i, "moth", flap(.1), -11, alt(i, .2)) for i in range(3)]; E(1050, "oh", squeak(420, 300, .25), -8)
    E(1080, "falling", fall_down(.4, 1700, 400), -7); E(1092, "thump", thud(58, .5), 3, 0, .12); E(1093, "dry spaghetti", crumble(.4, 160), -4); E(1097, "seeing stars", shimmer(.6), -9)
    # dry, cooked, damp
    [E(1124 + 5 * i, "balancing", creak(.12, 150 + 20 * i, 190 + 20 * i), -9, .1) for i in range(3)]; E(1139, "slips", whoosh(.4, 1800, 400, .3), -6, .1); E(1153, "snaps", un(G.wood_crack(_r())), -2, .1); E(1154, "snaps", crumble(.3, 120), -5, .1); E(1166, "hmph", grunt(140, .18), -8, -.2)
    E(1186, "limp", splat(.25), -8); E(1194, "sliding", slurp(.4), -6); E(1208, "slides off", fall_down(.3, 1100, 420), -7); E(1220, "splat", splat(.9), 1, 0, .08); E(1226, "drip", plop(360, .14), -8, -.1); E(1240, "drip", plop(300, .14), -9, .1)
    E(1256, "wet cloth", splat(.4), -7, -.2); E(1268, "wrung out", creak(.3, 90, 140), -10); [E(1272 + 5 * i, "drips", plop(320 + 40 * (i % 3), .13), -9, alt(i, .2)) for i in range(5)]
    E(1298, "ladder", creak(.2, 100, 130), -11, -.2); [noodle(1301 + 9 * i, -.2 + .08 * i, -6) for i in range(5)]
    # eight million sets
    [E(1352 + 2.6 * i, "sets switch on", tick(1500 + 90 * (i % 5)), -8, alt(i, .5)) for i in range(11)]; E(1356, "sets warm up", squeak(2400, 3100, .5), -20)
    # tins
    E(1412, "cutlery", clang(1700, .2), -13, -.3); E(1440, "tin on the table", clang(420, .3), -9); E(1448, "hm?", squeak(420, 640, .22), -9, -.2); E(1472, "tin tips", creak(.25, 120, 160), -10); [E(1482 + 5 * i, "glug", plop(190 + 20 * i, .18), -7) for i in range(3)]; E(1500, "plop", splat(1.0), 2, 0, .06); E(1510, "yum", squeak(520, 760, .16), -10, -.2)
    # telephones
    ringer(1549, 0, -4); ringer(1555, -.5, -6); ringer(1562, .5, -6); ringer(1569, -.2, -7); ringer(1577, .3, -8); E(1551, "operators", gasp(), -8, -.4); [E(1520 + 7 * i, "plugs", tick(1100), -9, alt(i, .4)) for i in range(4)]; E(1566, "operators", talk(.5, 210), -11, .3)
    E(1596, "caller", talk(.5, 135), -11); E(1622, "caller", talk(.4, 145), -11); E(1643, "thought", pop(440), -5, .1); E(1645, "dreamy", shimmer(.6), -10, .1); E(1666, "line clicks", tick(1300), -6, .1); E(1686, "straight face", tick(700), -9)
    # sprig in a tin
    E(1702, "tin", clang(420, .3), -9, .2); E(1712, "sprig", leaves(.2), -7); E(1746, "planted", splat(.5), -2, .15); E(1748, "planted", ting(1900), -7, .15); [E(1786 + 9 * i, "clock", tick(1500 if i % 2 else 1900), -10, -.3) for i in range(5)]; E(1808, "hopeful", squeak(520, 820, .2), -8, -.1)
    # the encyclopedia
    [E(1836 + 7 * i, "tiptoe", step(.4), -11, -.3 + .1 * i) for i in range(6)]; E(1846, "floor creaks", creak(.25, 90, 130), -11); E(1884, "big book", thud(90, .3), -4); [E(1890 + 6 * i, "pages", rustle(.18), -7, alt(i, .2)) for i in range(4)]; E(1916, "hm?", squeak(420, 700, .25), -6, .2); E(1932, "gulp", plop(210, .2), -8)
    # still waiting
    [E(1954 + 15 * i, "slow clock", tick(1300 if i % 2 else 1700), -9, -.3) for i in range(6)]; E(1975, "chair creaks", creak(.3, 60, 90), -13); E(2010, "yawn", squeak(520, 330, .5), -9, -.2)
    E(2038, "tin rattles", un(G.rattle(.2, _r(), 40)), -7, .15); E(2045, "it grows!", pop(420), 0, .15); E(2046, "it grows!", boing(.5), -4, .15); E(2048, "it grows!", shimmer(1.0), -5, .15, .2); E(2052, "gasp", gasp(), -6, -.2); E(2068, "hooray", squeak(620, 1100, .3), -7, -.2)
    return C


render = lambda v: kit_sfx.render(v, cues())

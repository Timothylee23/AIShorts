# Original score in C for "The War Over a Pig": mock-heroic fife and drum marches, a tuba walk for the pig, a courtly waltz-time bow for the Emperor.
from kit_music import *
_S = [("nations", 0, -9.5), ("pig", 98, -10), ("isle", 127, -12), ("owned", 206, -10), ("treaty", 266, -11.5), ("two", 349, -11), ("farm", 388, -10.5), ("ignore", 471, -12.5), ("june", 525, -11.5), ("potatoes", 607, -10), ("again", 674, -10.5), ("shot", 712, -12), ("company", 742, -11), ("ten", 817, -11.5), ("hundred", 869, -11), ("mine", 912, -11.5), ("inside", 1013, -11.5), ("soldiers", 1106, -9),
      ("warships", 1182, -9.5), ("five", 1222, -9), ("us", 1305, -9.5), ("grave", 1386, -11.5), ("admiral", 1429, -10.5), ("squabble", 1512, -11.5), ("camps", 1596, -10.5), ("years", 1688, -12.5), ("holiday", 1734, -9.5), ("sports", 1784, -9), ("emperor", 1825, -10.5), ("picked", 1897, -10), ("casualty", 1938, -12), ("today", 1999, -10.5), ("nobody", 2110, -11.5)]
SECTIONS = sections(_S)
TUNE = [(0, 2, 72), (2, 1, 72), (3, 1, 74), (4, 2, 76), (6, 1, 74), (7, 1, 72), (8, 2, 77), (10, 1, 76), (11, 1, 74), (12, 2, 79), (14, 2, 76), (16, 1, 74), (17, 1, 76), (18, 1, 77), (19, 1, 74), (20, 2, 71), (22, 2, 67), (24, 2, 72), (26, 1, 76), (27, 1, 74), (28, 4, 72),
        (32, 2, 79), (34, 1, 79), (35, 1, 81), (36, 2, 79), (38, 2, 76), (40, 2, 81), (42, 1, 79), (43, 1, 77), (44, 2, 76), (46, 2, 72), (48, 1, 74), (49, 1, 76), (50, 1, 77), (51, 1, 79), (52, 2, 81), (54, 2, 71), (56, 2, 79), (58, 1, 76), (59, 1, 74), (60, 4, 72)]
STRUT = [(0, 1, 36), (2, 1, 43), (3, 1, 42), (4, 1, 43), (6, 1, 40), (7, 1, 41), (8, 1, 36), (10, 1, 43), (11, 1, 35), (12, 2, 36)]
CH = {"C": (48, [60, 64, 67]), "F": (41, [60, 65, 69]), "G7": (43, [62, 65, 71]), "Am": (45, [60, 64, 69]), "Cm": (48, [60, 63, 67]), "Fm": (41, [60, 65, 68]), "Ab": (44, [60, 63, 68])}
WAR = ["C", "F", "G7", "C"]


def build():
    k = Kit(TUNE, STRUT, CH, {76: 75, 81: 80, 71: 71}, (60, 64, 67, 69)); s = lambda f, g=0: fr(f) + g
    fifes = lambda t, m, d: (k.fife(t, m, d), k.horn(t, [m - 12], .5, d)); acc = lambda t, m, d: k.sq(t, [m, m - 5], d, .8); banj = lambda t, m, d: k.pl(t, m, .8, .22, .1, .95)
    big = (36, 48, 55, 60, 64, 67)
    # two nations nearly at war ... over a pig
    k.hit(0, big, .9, .3); k.timp(s(0), 24, .9); k.march(2, 96, WAR, .12, 1.0); k.tune(2, fifes, 0, 25, .12, 0, 95); k.strut(98, 126, .14, 1.0, 0, False); k.gl(s(114), 88, .4)
    # a quiet little island
    k.pad(s(127), s(206), [48, 55, 60, 64], .4, .4); k.tune(130, lambda t, m, d: k.vb(t, m, .5, .8), 0, 12, .19, 0, 205); [k.pl(s(130, .38 * i), (60, 67)[i % 2], .35, .4) for i in range(6)]
    k.hit(213, big, .7, .15); k.hit(224, (41, 53, 60, 65, 69), .8, .15); k.tune(232, lambda t, m, d: k.fife(t, m, d), 32, 40, .13, 0, 264); k.roll(232, 14, .07, .06)
    # treaty
    k.march(268, 334, ["C", "G7"], .15, .6, 1, True, k.bs); k.tune(270, banj, 16, 30, .15, 0, 334); k.pl(s(338), 67, .5, .3)
    [k.bs(s(351, .14 * i), 43 - i, .2, .8) for i in range(6)]; [k.vb(s(372), m, .5) for m in (62, 66, 69, 72)]
    # neighbours
    k.march(390, 469, ["C", "F", "G7"], .125, .85, 1); k.tune(390, lambda t, m, d: (banj(t, m, d), k.fi(t, m, d, .5)), 0, 20, .125, 0, 468)
    [k.pl(s(473, .24 * i), (60, 55)[i % 2], .5, .12) for i in range(6)]; [k.pl(s(480 + 3 * i), 72 + i, .4, .1) for i in range(3)]; k.tune(500, lambda t, m, d: k.gl(t, m, .4, .5), 56, 62, .12, 0, 524)
    # a June morning
    k.pad(s(525), s(607), [48, 55, 60, 64, 69], .4, .3); k.tune(528, lambda t, m, d: k.vb(t, m, .5, .7), 32, 47, .16, 0, 604); [k.pl(s(528, .32 * i), (48, 55, 60, 55)[i % 4], .4, .4) for i in range(8)]
    k.strut(609, 672, .14, 1.0, 0, False); k.stab(s(618), [55, 59, 62, 65], .7, .15); k.tune(640, lambda t, m, d: k.sq(t, [m - 12], d, .7), 0, 7, .14, 0, 672)
    k.strut(675, 710, .13, .8, 1, False); [k.snare(s(692, .05 * i), .06 + .025 * i) for i in range(12)]
    [k.vb(s(730), m, .45) for m in (60, 63, 67)]; k.tuba(s(732), 36, .5, .5)
    # the company wants its money
    k.march(744, 772, ["Am", "G7"], .1, .7, 2, True, k.bs); k.stab(s(774), [57, 60, 64, 68], .8, .25); k.pad(s(776), s(817), [45, 57, 60, 64], .4, .2); [k.tuba(s(790, .2 * i), 45 - i, .6, .12) for i in range(3)]
    [k.pl(s(819, .16 * i), m, .5, .15) for i, m in enumerate((60, 64, 67, 64, 65, 69, 67, 64))]; [k.gl(s(839, .09 * i), 84 + 2 * i, .5) for i in range(3)]
    k.strut(870, 884, .13, .7, 0, False); k.arp(s(884), (72, 76, 79, 84, 88, 91), .06, .6, .6, k.gl); k.hit(890, big, .75, .3)
    # the argument: banjo says one thing, reed the other
    k.march(914, 1011, ["C", "F"], .15, .6, 1, True, k.bs); k.tune(952, banj, 0, 15, .14, 0, 1010); k.stab(s(955), [60, 64, 67], .4, .1)
    k.march(1014, 1104, ["Am", "G7"], .15, .6, 1, True, k.bs); k.tune(1043, lambda t, m, d: k.sq(t, [m - 5, m - 12], d, .8), 0, 15, .13, 0, 1100); k.stab(s(1096), [55, 59, 62, 65], .6, .15)
    # both armies
    k.roll(1106, 6, .04, .2); k.march(1112, 1180, WAR, .12, 1.0); k.tune(1112, fifes, 0, 19, .12, 0, 1180); k.cym(s(1112), .4)
    k.hit(1182, (41, 53, 60, 65, 69), 1.0, .4); k.horn(s(1196), [60, 65, 69], .8, .3); k.horn(s(1208), [62, 67, 71], .8, .4); k.timp(s(1182), 29, 1.0); [k.timp(s(1200 + 6 * i), 31, .5 + .1 * i) for i in range(4)]
    k.march(1222, 1303, ["Cm", "Fm", "G7"], .125, 1.0); k.tune(1222, fifes, 32, 53, .125, 0, 1302, True); k.cym(s(1226), .35); k.cym(s(1282), .35)
    k.march(1306, 1384, WAR, .125, .9); k.tune(1306, lambda t, m, d: (k.fife(t, m, d), banj(t, m, d)), 0, 20, .125, 0, 1340); k.stab(s(1342), [54, 60, 63, 69], .8, .3); [k.snare(s(1344, .09 * i), .12) for i in range(14)]
    # one dead pig
    k.pad(s(1386), s(1429), [48, 55, 60, 63], .5, .3); [k.horn(s(1389, t), [m], .5, d) for t, m, d in ((0, 67, .3), (.4, 63, .3), (.8, 60, .5))]; k.tuba(s(1410), 36, .6, .5)
    # the admiral
    k.march(1431, 1474, ["C", "G7"], .13, .9); k.tune(1431, fifes, 0, 10, .13, 0, 1472); k.stab(s(1482), [55, 60, 65, 70], .8, .35); k.pl(s(1498), 60, .5, .2); k.pl(s(1504), 55, .5, .2)
    k.march(1514, 1556, ["C", "F"], .14, .6, 1, True, k.bs); k.tune(1516, lambda t, m, d: k.horn(t, [m - 12], .55, d), 16, 24, .14, 0, 1555); k.strut(1558, 1594, .13, .95, 0, False)
    k.march(1598, 1630, ["C", "F"], .13, .75, 1); k.tune(1598, banj, 0, 8, .13, 0, 1631); k.hit(1632, big, .65, .12); k.hit(1655, (41, 53, 60, 65, 69), .7, .12); [k.pl(s(1664, .22 * i), 67 - 2 * i, .45, .15) for i in range(4)]
    # twelve years of nothing
    k.pad(s(1688), s(1734), [48, 55, 60, 65], .4, .3); [k.pl(s(1690, .25 * i), (72, 67)[i % 2], .45, .1) for i in range(6)]; [k.gl(s(1700 + 7 * i), 91 - 2 * i, .35) for i in range(4)]
    # friends
    k.march(1734, 1782, WAR, .11, .95); k.tune(1734, acc, 0, 14, .11, 0, 1766); k.hit(1767, big, .7, .2); k.tune(1770, acc, 56, 60, .11, 0, 1783)
    k.march(1785, 1824, WAR, .095, 1.0); k.tune(1785, lambda t, m, d: (acc(t, m, d), k.fife(t, m, d, .5)), 32, 44, .095, 0, 1808); k.hit(1808, big, .8, .2); k.roll(1812, 8, .045, .15)
    # the Emperor
    k.horn(s(1826), [60, 64, 67], .7, .22); k.horn(s(1836), [62, 65, 71], .7, .22); k.horn(s(1846), [64, 67, 72], .8, .6); k.timp(s(1846), 24, .9); k.pad(s(1862), s(1911), [43, 55, 59, 65], .5, .3); [k.pl(s(1862, .26 * i), (67, 62)[i % 2], .45, .12) for i in range(5)]
    k.roll(1898, 10, .04, .1); k.hit(1911, big, .95, .3); k.tune(1916, fifes, 56, 64, .1, 0, 1938); k.gl(s(1913), 91, .5)
    # halo
    k.pad(s(1938), s(1999), [48, 55, 60, 64], .45, .3); k.tuba(s(1948), 36, .5, .4); k.tuba(s(1958), 35, .5, .3); k.arp(s(1964), (72, 76, 79, 84, 88, 91, 96), .11, .5, .9, k.gl); [k.box(s(1966, .22 * i), m, .5) for i, m in enumerate((84, 79, 76, 79, 84))]
    k.march(2000, 2108, ["C", "F", "G7", "C"], .135, .8); k.tune(2000, fifes, 0, 26, .135, 0, 2107); k.cym(s(2092), .35)
    # nobody ever raised one for the pig ... until now
    k.pad(s(2110), s(2150), [48, 55, 60, 63], .4, .3); [k.vb(s(2114, .3 * i), m, .5) for i, m in enumerate((75, 74, 72, 67))]; k.arp(s(2150), (67, 72, 76, 79, 84), .06, .6, .5, k.gl); k.strut(2155, 2172, .115, .9, 0, False); [fifes(s(2164, .1 * i), m, .1) for i, m in enumerate((79, 76, 74))]; k.hit(2176, (24, 36, 48, 55, 60, 64, 67, 72), 1.0, .22); k.timp(s(2176), 24, .9)
    return k


def render(): return finish(build())

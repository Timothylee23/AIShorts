# Sound effects for the dog short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    paws = lambda a, z, st=7, lv=-13: R(range(a, z, st), "paws", lambda i: step(.45), lv, .15)
    for a, z in ((0, 112), (289, 384), (1258, 1343), (1811, 1870)): B(a, z, "birds and air", air(D(a, z), .6, .05), -27)
    for a, z in ((112, 289), (521, 596)): B(a, z, "old car", engine(D(a, z), 38, .4), -21)
    for a, z in ((384, 424), (1343, 1386), (1520, 1590)): B(a, z, "town", murmur(D(a, z)), -28)
    for a, z in ((819, 846), (875, 940)): B(a, z, "cold wind", gale(D(a, z)), -20)
    B(846, 875, "river", sea(D(846, 875), .9), -15); B(940, 1039, "night and fire", bush_night(D(940, 1039)), -27); B(940, 1087, "fire", fire(D(940, 1087)), -21); B(1188, 1258, "rain", rain(D(1188, 1258)), -20); B(1590, 1655, "film projector", clockwork(D(1590, 1655), .06), -24); B(1655, 1811, "quiet air", air(D(1655, 1811), .3, 0), -30)
    # lost and walking
    E(14, "hopeful", whine(620, .3), -8, -.1); P(20, "?", 420, -6, -.2); E(48, "wooden sign", wood(300), -8, .3); paws(84, 111, 6, -9); E(88, "bark", bark(270), -6)
    E(116, "car horn", carhorn(.18), -10, -.3); E(122, "car horn", carhorn(.25), -10, -.3); R((150, 180, 208), "bump", lambda i: thud(90, .15), -12); E(230, "happy bark", bark(280), -7, .1); E(262, "ears flap", flap(.3), -9); E(270, "woof", bark(260), -5)
    # chased off
    R((302, 318), "petrol pump bell", lambda i: ting(1500), -10, .4); R((332, 338, 344, 350, 358), "barking", lambda i: bark((190, 330, 230, 360, 200)[i]), -5, .3); W(342, "off he goes", .5, -6); R(range(344, 380, 3), "running", lambda i: step(.7), -9, .3); E(346, "yelp", whine(900, .2), -8, .4)
    E(392, "calling", talk(.35, 190), -9, -.3); P(396, "?", 400, -7, -.2); E(410, "calling", talk(.3, 150), -10, .2); E(439, "notice up", cloth(.2), -7, .2); R((446, 453), "hammer", lambda i: wood(380), -5); E(497, "leash", clang(1500, .2), -13, .2); E(504, "sniffle", whine(480, .4), -10, 0)
    E(566, "sad horn", toy(300, .35), -13); E(636, "?", pop(380), -5, .2); [E(600 + 14 * i, "tumbleweed", rustle(.2), -11, .4 - .15 * i) for i in range(5)]; E(652, "whimper", whine(560, .5), -7)
    R(range(690, 750, 9), "sniffing", lambda i: snort(.12), -8, .2); paws(680, 755, 9, -15)
    E(766, "turns west", cloth(.2), -8); E(768, "west", ting(1600), -6, .1); paws(790, 818); E(794, "off we go", bark(260), -8)
    # winter
    E(831, "snowflake on the nose", ting(2300), -6); E(836, "brr", shiver(.35), -9); R((848, 856, 864, 871), "paddling", lambda i: splash(.25), -7); R(range(880, 938, 10), "snow steps", lambda i: crumble(.15, 90), -10, .2); GL(900, "peaks", -14)
    E(967, "bone in the air", whoosh(.35, 500, 1800), -9); E(979, "caught", munch(.15), -4); R((985, 991), "munch", lambda i: munch(.13), -6); [E(1002 + 14 * i, "sleepy breath", snore(.4), -13) for i in range(2)]
    paws(1046, 1085, 6); E(1050, "wake up", grunt(130, .2), -12, -.3); E(1070, "bye", talk(.25, 140), -12, .1)
    R((1134, 1148, 1162), "bandage", lambda i: rustle(.22), -8, .2); [P(1152 + 7 * i, "hearts", 520 + 70 * i, -8, .2) for i in range(3)]; E(1172, "sigh", whine(420, .4), -10)
    R(range(1192, 1256, 7), "wet steps", lambda i: splat(.1), -13, .15); R((1218, 1223, 1228, 1233, 1238), "months flip", lambda i: rustle(.14), -7, .3); E(1244, "thunder far off", thunder(1.2), -14)
    # home
    paws(1262, 1290, 6, -11); E(1284, "she sees him", gasp(), -5, -.3); E(1292, "leap", whoosh(.3, 400, 2400), -5); E(1296, "bark", bark(300), -3); E(1303, "bark", bark(320), -5, .1); E(1300, "hooray", cheer(1.0), -8, -.2); GL(1312, "hug", -9)
    E(1350, "newspaper", rustle(.25), -6, .2); E(1362, "news boy", talk(.4, 230), -9, -.3); R(range(1399, 1456, 5), "letters landing", lambda i: rustle(.14), -9, .4); E(1410, "whoa", gasp(), -9, -.3); R(range(1466, 1512, 5), "dots on the map", lambda i: tick(1200 + 60 * i), -7, .2); E(1500, "route done", ting(2000), -5)
    E(1536, "collar", ting(2400), -6, .1); GL(1538, "jewels", -9, .1); R((1566, 1571, 1576), "keys", lambda i: clang(1600 + 150 * i, .3), -9); E(1582, "bark", bark(290), -7); E(1614, "movie audience", cheer(.8), -11); R((1628, 1640), "bark on screen", lambda i: lp(bark(280), 1800), -8)
    # the wreath, and the joke
    E(1764, "wreath set down", leaves(.3), -8); E(1770, "soft step", step(.4), -14); E(1826, "COME!", talk(.35, 150), -5, -.3); P(1824, "balloon", 380, -6); [E(1846 + 9 * i, "nothing", tick(1500), -10) for i in range(2)]
    [E(1874 + 5 * i, "time flies", tick(1800 if i % 2 else 1400), -11, .3) for i in range(5)]; E(1910, "woof", bark(270), -2, .15); E(1916, "woof", bark(300), -4, .15); GL(1914, "back again", -9, .1); E(1922, "licking", slurp(.25), -9)
    return C


render = lambda v: kit_sfx.render(v, cues())

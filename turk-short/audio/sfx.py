# Sound effects for the chess machine short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    piece = lambda f, lv=-4, p=.1: E(f, "chess piece", wood(520), lv, p); gears = lambda a, z, lv=-20: B(a, z, "gears", clockwork(D(a, z), .1), lv); slide = lambda f, lv=-6: (E(f, "sliding seat", whoosh(.4, 250, 1100), lv, 0), E(f + 4, "rails", squeak(700, 1000, .2), lv - 7, .1))
    for a, z in ((0, 346), (617, 765)): B(a, z, "court", murmur(D(a, z)), -29)
    for a, z in ((765, 1176),): B(a, z, "palace room", murmur(D(a, z)), -33)
    gears(0, 76, -23); gears(377, 510); gears(840, 934, -26); gears(1389, 1417, -22); B(1417, 1545, "candle night", bush_night(D(1417, 1545)), -30); B(1545, 1600, "museum", murmur(D(1545, 1600)), -33); B(1600, 1642, "fire", fire(D(1600, 1642)), -14); B(1743, 1889, "computer fan", engine(D(1743, 1889), 60, .1), -29)
    # checkmate
    piece(30); E(44, "arm whirrs", creak(.4, 140, 200), -8); piece(68, -1); E(76, "checkmate", ting(1900), -3); E(80, "gasp", gasp(), -4, .3); E(84, "head turns", creak(.25, 180, 230), -6)
    R((131, 140), "steps", lambda i: step(.7), -9, -.3); E(153, "bow", cloth(.2), -8, -.3); R((174, 180, 186), "tinkering", lambda i: clang(1200 + 200 * i, .15), -9, -.1); GL(207, "Empress", -7, .3); R((212, 218, 224, 230), "clapping", lambda i: rustle(.08), -5, .3)
    R((274, 279, 284), "knock on wood", lambda i: wood(420), -2); E(262, "head turns", creak(.3, 170, 210), -8); E(300, "head turns back", creak(.3, 210, 170), -9); E(327, "cabinet", thud(75, .3), -3)
    # gears inside
    R((377, 384, 391), "doors open", lambda i: creak(.4, 80 + 20 * i, 130 + 20 * i), -4, .4); R((398, 412, 425, 438), "gears turn", lambda i: un(G.rattle(.25, _r(), 45)), -6, .3); GL(426, "gears", -8); E(446, "ooh", cheer(.4), -12)
    E(465, "arm wakes up", creak(.6, 90, 170), -3); R((473, 480, 487), "click", lambda i: tick(1300 + 200 * i), -2, .2); piece(485, -5); piece(501, 0)
    B(512, 580, "sea and road", sea(D(512, 580), .5), -21); R((524, 545), "hooves", lambda i: hoof(.9), -8, .3); E(562, "ship bell", bell(700, .8), -8, -.3); R(range(566, 596, 3), "years go by", lambda i: tick(1200 + 40 * i), -9, .2); E(597, "84 years", ting(1800), -4)
    E(619, "Ben Franklin", shimmer(.5), -10, .3); piece(636, -5); piece(656, -1); E(660, "hm!", talk(.2, 120), -8, .3); R((714, 722, 730, 738), "Napoleon walks in", lambda i: step(1.), -6, .4); E(742, "Napoleon", ting(1600), -5); E(746, "hat", cloth(.15), -9, .3)
    # cheating
    E(797, "whistling", squeak(1100, 1400, .25), -10, .3); P(816, "thought", 420, -6); E(826, "CHEAT", boing(.4), -4, .1); R((848, 854), "sneaky slide", lambda i: rustle(.15), -7, .2); E(861, "illegal!", toy(300, .3), -2); E(883, "head turns", creak(.25, 170, 220), -5); piece(890, -5); E(896, "arm", creak(.4, 120, 180), -7); piece(914, 0); E(922, "gulp", plop(210, .2), -5, .3)
    R((943, 949), "sneaky slide", lambda i: rustle(.15), -7, .2); E(955, "toy horn", toy(320, .25), -5); E(966, "arm", creak(.4, 130, 190), -6); piece(977, -4); W(990, "gone!", .35, -3, -.3); E(1000, "clatter far off", wood(600), -9, -.8); E(996, "what?!", gasp(), -4, .3)
    R((1022, 1028), "sneaky slide", lambda i: rustle(.15), -7, .2); E(1037, "third time", toy(260, .35), -3); E(1048, "slow head turn", creak(.5, 120, 200), -5); E(1068, "sweep", whoosh(.45, 300, 2600), -1); E(1075, "crash", un(G.wood_crack(_r())), -1, -.1); R(range(1077, 1108, 3), "pieces everywhere", lambda i: wood(420 + 60 * (i % 5)), -5, .6); E(1080, "gasp", gasp(), -5, .4); R((1113, 1118), "last piece rolls", lambda i: tick(1500), -7, -.5)
    R(range(1130, 1172, 7), "ha ha", lambda i: talk(.14, 125 + 12 * (i % 3)), -4, .15); E(1156, "slaps the table", thud(90, .2), -4)
    # the trick
    P(1188, "?", 400, -3); [E(1198 + 6 * i, "tick tock", tick(1700 if i % 2 else 1300), -8) for i in range(3)]; E(1224, "doors open", creak(.45, 90, 140), -4); E(1236, "a guy!", ting(2100), 0); E(1240, "caught", squeak(620, 1000, .2), -3); E(1255, "sheepish hi", talk(.18, 160), -7)
    piece(1290, -6); GL(1300, "chess master", -10); slide(1312, -9); slide(1349, -2); E(1389, "door opens", creak(.35, 90, 130), -4, -.3); R((1398, 1406), "nothing but gears", lambda i: un(G.rattle(.2, _r(), 45)), -7, -.2); E(1410, "whistling", squeak(1200, 1500, .25), -11, .4)
    E(1437, "match", rustle(.2), -5, -.4); E(1441, "candle", cloth(.15), -9, -.4); R((1465, 1472, 1479, 1486), "magnets click", lambda i: tick(1900 + 150 * i), -3, .3); E(1515, "above", creak(.3, 140, 190), -8); piece(1516, -9); E(1518, "magnet follows", tick(2100), -9, .2); piece(1534, -2)
    # the fire: gentle
    E(1551, "calendar", rustle(.2), -9); E(1601, "whoosh of flame", whoosh(.6, 200, 1400), -6); R((1612, 1628), "crackle", lambda i: crumble(.4, 60), -8, .4)
    R((1652, 1665, 1678), "years flip", lambda i: rustle(.15), -4, .1); E(1696, "newspaper", whoosh(.25), -6); E(1700, "secret out", rustle(.25), -4); E(1712, "gasp", gasp(), -8, -.3); E(1727, "gasp", gasp(), -4, .4); E(1720, "crowd", murmur(.7), -9)
    R((1752, 1757, 1762, 1770), "keyboard", lambda i: types(3), -9, .2); E(1775, "beep", blip(900), -8); E(1792, "I WIN", blip(1200, .1), -6); E(1796, "I WIN", blip(1600, .18), -6); E(1802, "argh", grunt(130, .35), -5, -.4)
    E(1858, "suspicious", talk(.2, 130), -12, -.3); E(1874, "little door", creak(.5, 120, 180), -2, .2); R((1889, 1892), "eyes", lambda i: pop(420 + 120 * i), 0, .1); [E(f, "blink", tick(1700), -2, .1) for f in (1918, 1936)]; E(1924, "oh no", squeak(500, 800, .2), -5, .2)
    return C


render = lambda v: kit_sfx.render(v, cues())

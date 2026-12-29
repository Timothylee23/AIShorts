# Sound effects for the octopus short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    suck = lambda f, lv=-8, p=0., hz=330: (E(f, "sucker", pop(hz), lv, p), E(f + 1, "sucker", slurp(.12), lv - 5, p)); wet = lambda a, z, st=8, lv=-9: R(range(a, z, st), "wet arms", lambda i: splat(.12), lv, .2)
    for a, z in ((110, 158), (378, 564), (688, 727), (1460, 1562), (1562, 1722)): B(a, z, "under water", bubble(D(a, z)), -23)
    for a, z in ((0, 110), (564, 688), (845, 1080)): B(a, z, "aquarium at night", lp(gurgle(D(a, z), 12), 900), -24)
    B(158, 254, "shore", sea(D(158, 254), .6), -19); B(254, 378, "at sea", sea(D(254, 378), .5), -20); B(1080, 1176, "rushing down the pipe", un(G.water_bed(D(1080, 1176), _r())), -17); B(1199, 1302, "aquarium", murmur(D(1199, 1302)), -29); B(1350, 1460, "press", murmur(D(1350, 1460)), -27)
    # out!
    wet(6, 104, 9, -7); E(44, "sneaking", squeak(420, 620, .16), -8); E(66, "exit sign", tick(1500), -8, .3); W(92, "gone", .4, -8, .4); GL(137, "Inky", -7); E(138, "hello", glug(2, 420), -6); R((166, 200, 232), "gulls", lambda i: gull(), -13, .4); E(214, "wave", surf(1.3), -11)
    E(262, "rope", creak(.4, 60, 90), -9); E(285, "pulled up", splash(.5), -5); E(299, "surprise", pop(360), -4); E(303, "surprise", squeak(520, 900, .2), -7, -.2); R((341, 347, 353, 359), "fish fight", lambda i: boing(.2), -7, .3); E(364, "bubbles", glug(3, 320), -8)
    # flatmates
    E(398, "new home", splash(.4), -6); E(416, "home", shimmer(.6), -11); E(434, "roommate", glug(2, 260), -6, .4); E(456, "Blotchy", boing(.35), -7, .4)
    R((497, 510), "curious", lambda i: squeak(480, 720, .18), -9); R((533, 543, 553), "pushing the glass", lambda i: squeak(900, 1300, .14), -5, .1); R((527, 538, 548), "sucker", lambda i: pop(330 + 40 * i), -7, .2)
    R((573, 582), "lights off", lambda i: tick(700), -6, .3); R((596, 606), "maintenance", lambda i: clang(900, .2), -11, .4); E(620, "keys", clang(2100, .3), -13, .4); E(650, "lid", clang(240, .5), -6); E(673, "just a crack", creak(.35, 120, 170), -4)
    E(691, "eyes on it", ting(2000), -4); E(712, "stretch", creak(.2, 200, 260), -9)
    R((736, 756), "pointer", lambda i: wood(500), -8, .2); E(757, "no bones", boing(.4), -4); E(781, "wobble", sproing(.4), -8); E(801, "squeeze", slurp(.5), -2); E(818, "pop!", pop(520), -1); E(822, "ooh", cheer(.4), -12)
    # the great escape
    E(859, "slides out", slurp(.5), -3); E(881, "drops", fall_down(.3, 1400, 450), -7); E(896, "splat", splat(1.0), 2, 0, .06); E(902, "shh", rustle(.3), -8)
    wet(916, 986, 6, -6); E(938, "freeze", squeak(480, 640, .12), -9); E(958, "slide", slurp(.25), -9)
    E(1006, "found it", ting(1900), -4); E(1017, "pipe drips", plop(480, .16), -5); R((1024, 1030), "drip", lambda i: plop(440 + 60 * i, .14), -7); R((1039, 1045), "measuring", lambda i: tick(1500), -6); E(1068, "in he goes", slurp(.4), -4)
    E(1081, "wheee", fall_down(.9, 1500, 500), -6); R((1090, 1112, 1138, 1156), "bends", lambda i: whoosh(.25), -7, .5); R((1100, 1124, 1148), "splashes", lambda i: splash(.3), -8, .4); E(1177, "the ocean", splash(1.0), 0, 0, .1); GL(1180, "free", -7)
    # the morning after
    R((1206, 1213, 1220), "staff walk in", lambda i: step(.7), -10, .3); E(1229, "gasp", gasp(), -5, -.3); R(range(1241, 1272, 6), "wet trail", lambda i: splat(.08), -8, .2); E(1276, "the drain", plop(300, .25), -4); E(1290, "oh no", squeak(620, 380, .3), -8, .3)
    R((1303, 1309, 1315), "knock on the pipe", lambda i: clang(380, .25), -7, .3); E(1330, "echo", plop(330, .25), -4, 0, .3); E(1340, "drip", plop(500, .16), -7, 0, .3)
    R((1358, 1366, 1389, 1420), "cameras", lambda i: shutter(), -9, .4); R((1384, 1431), "manager", lambda i: talk(.35, 125), -13); E(1446, "sniff", whine(420, .3), -12, .2)
    R((1466, 1476, 1486), "poking at things", lambda i: pop(420 + 60 * i), -5, .2); GL(1484, "curious", -9); E(1498, "bubbles", glug(3, 380), -8); W(1514, "swims off", .6, -8, .3); R((1534, 1546), "bubbles", lambda i: glug(3, 420 - 60 * i), -9, .4)
    # and Blotchy?
    P(1571, "?", 420, -4); E(1592, "Blotchy", glug(2, 240), -4, .1); E(1626, "the open lid", creak(.3, 120, 170), -6); E(1632, "looks up", squeak(420, 560, .15), -9)
    E(1645, "stays", splat(.2), -6); E(1658, "breakfast", ting(1500), -3); R((1664, 1671, 1678, 1685), "munch", lambda i: munch(.14), -3); E(1694, "happy", glug(2, 420), -5); E(1702, "burp", urp(.3), -6)
    return C


render = lambda v: kit_sfx.render(v, cues())

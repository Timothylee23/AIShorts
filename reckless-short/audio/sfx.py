# Sound effects for the horse short. Levels in LU relative to the voice. The battle stays distant and soft.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    clop = lambda a, z, rate=5., lv=-12: B(a, z, "clip-clop", hoofs(D(a, z), rate), lv)
    for a, z in ((0, 241), (372, 426)): B(a, z, "camp", murmur(D(a, z)), -31)
    for a, z in ((241, 372), (426, 624)): B(a, z, "open air", air(D(a, z), .5, 0), -28)
    B(624, 733, "tent night", bush_night(D(624, 733)), -28); B(660, 733, "stove", fire(D(660, 733)), -21); B(908, 1216, "far rumble", rumble(D(908, 1216), ((0, .3), (.2, 1), (.8, .8), (1, .3))), -21); B(1526, 1608, "harbour", sea(D(1526, 1608), .5), -21); B(1608, 1756, "party", murmur(D(1608, 1756)), -25); B(1756, 1960, "parade crowd", murmur(D(1756, 1960)), -27)
    # a sergeant
    E(22, "salute", cloth(.12), -6); E(23, "heels", tick(900), -7); E(34, "snort", snort(.3), -5, .1); GL(40, "medals", -10); E(46, "whinny", neigh(.6), -8)
    R(range(66, 146, 14), "boots", lambda i: step(.8), -12, .3); E(171, "shell carried", grunt(110, .3), -8, -.2); E(207, "heavy", grunt(90, .35), -6, -.2); E(222, "set down", clang(210, .5), -8, -.1)
    clop(243, 276, 8.5, -10); E(246, "race bell", bell(620, .7), -11, .4); R((280, 286, 292), "dollar bills", lambda i: rustle(.16), -6, -.2); E(304, "deal", ting(1900), -8); E(354, "the mare", neigh(.8), -5, .1)
    R((380, 390), "drum on the crate", lambda i: wood(200), -8); E(406, "name!", ting(2000), -4); E(409, "cheer", cheer(.7), -10); E(414, "whinny", neigh(.6), -8, .1)
    # school
    clop(428, 462, 4.2); E(467, "wire", squeak(1500, 2100, .15), -8, .2); R((474, 480), "careful step", lambda i: hoof(.8), -8); E(503, "lies down", thud(65, .35), -3); E(506, "dust", rustle(.3), -10); R((513, 519), "zip overhead", lambda i: whoosh(.18, 900, 3500), -12, .4)
    clop(530, 584, 7.); E(582, "yells", talk(.35, 170), -5, -.3); E(603, "whistling down", fall_down(.3, 1600, 500), -9); E(610, "bump", thud(50, .5), -3); E(606, "dives in", whoosh(.25), -7); E(616, "peek", squeak(520, 760, .15), -9)
    # night and food
    B(636, 662, "cold wind", gale(D(636, 662)), -22); E(646, "brr", shiver(.35), -10); R((664, 672, 680), "tiptoe hooves", lambda i: hoof(.6), -11); E(684, "tent flap", cloth(.3), -9); R((700, 720), "snoring", lambda i: snore(.65), -6, .2)
    R((744, 750, 756, 762), "munch", lambda i: munch(.15), -4); E(787, "eggs", splat(.2), -6, .2); R((792, 797), "munch", lambda i: munch(.14), -5); E(803, "wrapper", rustle(.2), -6, .2); R((809, 814), "crunch", lambda i: crumble(.14, 130), -5); E(828, "beer", glug(3), -5); E(836, "burp", urp(.2), -11)
    R((884, 888, 892, 896), "poker chips", lambda i: tick(2300), -4); R((890, 898), "crunch", lambda i: crumble(.14, 140), -6)
    # the battle: kept far away
    R((934, 952, 968), "distant thump", lambda i: lp(thunder(1.2), 300), -10, .5); E(993, "big rumble", lp(shellfire(1.6), 420), -2, 0, .15); R((1022, 1036), "far guns", lambda i: lp(thunder(1.0), 420), -9, .4); R((1064, 1078, 1092), "shells stacked", lambda i: clang(230, .3), -10, .2); E(1100, "ready", snort(.3), -8)
    clop(1114, 1148, 6.); E(1122, "effort", snort(.25), -9); E(1156, "unloaded", clang(230, .4), -7, .2); E(1162, "good girl", talk(.25, 130), -11, -.2); clop(1175, 1215, 8.); clop(1217, 1316, 3.8, -11); R((1228, 1262), "soft snort", lambda i: snort(.25), -11); E(1298, "ears up", ting(1700), -9)
    clop(1318, 1366, 9.); [E(1322 + 5 * i, "trips counted", tick(1300 + 60 * i), -10, .3) for i in range(8)]; E(1346, "fifty-one", ting(2000), -4); R(range(1372, 1408, 5), "shells pile up", lambda i: clang(210 + 12 * i, .25), -10, .3); E(1408, "nine thousand pounds", thud(48, .5), -2)
    E(1466, "ouch", neigh(.45), -5); R((1476, 1482), "plaster", lambda i: tick(700), -8); clop(1488, 1526, 4.2); E(1500, "determined", snort(.3), -7)
    # America
    E(1532, "ship horn", horn(1.0), -9, -.3); R((1552, 1566), "gulls", lambda i: gull(), -14, .5); E(1586, "cheer on the quay", cheer(1.1), -10); E(1600, "whinny", neigh(.6), -8)
    E(1624, "party horn", toy(600, .3), -7, .3); E(1634, "hello!", cheer(.5), -11); E(1663, "lift doors", clang(300, .4), -10); B(1666, 1692, "lift", motor(D(1666, 1692)) if np.ndim(motor(.3)) else motor(D(1666, 1692)), -21); E(1690, "ding", ting(1760), -3)
    E(1700, "cake", splat(.6), -3, .1); R((1706, 1712), "munch", lambda i: munch(.15), -5); E(1716, "gasp", gasp(), -9, -.3); R((1730, 1736, 1742), "flowers", lambda i: leaves(.18), -5, .2); E(1748, "content", snort(.3), -8)
    R(range(1760, 1824, 13), "march past", lambda i: step(.8), -11, .3); E(1830, "stripes", ting(1900), -4); E(1832, "crowd", cheer(1.0), -8); E(1842, "whinny", neigh(.7), -7)
    R((1882, 1888, 1894), "heels together", lambda i: tick(900), -8, .4); E(1931, "thousands salute", cloth(.18), -3); E(1932, "heels", step(1.), -5); E(1960, "snort", snort(.35), -4); E(1980, "applause", cheer(1.2), -7); E(2004, "hoof down", hoof(1.), -3)
    return C


render = lambda v: kit_sfx.render(v, cues())

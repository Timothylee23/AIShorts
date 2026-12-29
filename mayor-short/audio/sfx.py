# Sound effects for the mayor cat short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    pad = lambda a, z, st=8, lv=-13: R(range(a, z, st), "soft paws", lambda i: step(.3), lv, .15); gav = lambda f, lv=-2: E(f, "gavel", gavel(), lv, .1, .12)
    for a, z in ((0, 272), (272, 423), (594, 665), (809, 912), (994, 1068), (1468, 1656)): B(a, z, "Alaska outdoors", air(D(a, z), .7, .05), -26)
    for a, z in ((423, 548), (1068, 1176)): B(a, z, "hall", murmur(D(a, z)), -29)
    B(665, 740, "river", un(G.water_bed(D(665, 740), _r())), -22); B(912, 994, "bar", murmur(D(912, 994)), -25); B(1000, 1068, "tourists", murmur(D(1000, 1068)), -24); B(1176, 1240, "kitchen", murmur(D(1176, 1240)), -29); B(1266, 1334, "garbage truck", engine(D(1266, 1334), 34, .8), -17); B(1775, 1934, "council", murmur(D(1775, 1934)), -30)
    # honourable cat
    E(28, "crowd", cheer(1.0), -9); gav(33, -5); E(80, "meow", meow(480, .5), 0); E(84, "hooray", cheer(.8), -7); GL(82, "confetti", -11)
    R((120, 134, 148, 162, 176), "walking across the lot", lambda i: step(.7), -10, .3); E(135, "calendar", rustle(.2), -10, -.3); P(186, "?", 420, -5, .3); E(194, "tiny mew", meow(900, .18), -7, .3)
    E(205, "box opens", cloth(.25), -5); R((212, 220, 228, 236, 244), "kittens", lambda i: meow((880, 1000, 800, 940, 860)[i], .22), -4, .5); E(214, "aww", gasp(), -8)
    P(283, "that one", 440, -5, .2); E(304, "no tail", boing(.4), -3, .2); E(308, "turns round", squeak(600, 800, .12), -9); E(343, "Stubbs", ting(1900), -4); E(350, "mew", meow(760, .25), -3, .3)
    E(396, "drumroll", un(G.rattle(.4, _r(), 60)), -11); E(410, "mayor", cheer(1.0), -6); GL(411, "mayor", -9); E(414, "top hat", pop(300), -3)
    # the vote
    R((446, 452), "grumbling", lambda i: grunt(110 + 20 * i, .25), -8, .4); R((466, 472), "crossed out", lambda i: pen(.22), -3, .4); E(476, "boo", talk(.4, 100), -12, -.3); R((492, 503, 514, 525, 535), "ballots", lambda i: rustle(.16), -6, .4); R((513, 524, 533), "ballots", lambda i: pen(.25), -8, .2); E(532, "in the box", wood(260), -4)
    E(563, "the truth", ting(1500), -6); E(578, "wink", tick(1900), -3); W(600, "tiny town", .5, -9); E(618, "small", squeak(900, 1100, .1), -7); R((636, 643), "crickets", lambda i: squeak(3000, 3300, .12), -13, .4); E(653, "sign", wood(240), -4)
    E(680, "fishing line", whoosh(.4, 900, 3000), -9, -.2); E(688, "plop", plop(330, .22), -6, .2); E(706, "crossed out", pen(.3), -4); E(718, "shrug", cloth(.15), -9, .3); E(728, "bite", splash(.3), -8, .1)
    # running the place
    R((752, 770), "paperwork", lambda i: rustle(.2), -8, .3); R((766, 778, 790), "stamping papers", lambda i: stamp(), -3, .1); E(797, "meow", meow(430, .4), -4); pad(812, 910, 7, -11); E(842, "good afternoon", talk(.25, 130), -12, .4); E(880, "hat tip", cloth(.12), -10); E(894, "usual, please", meow(460, .35), -4)
    E(914, "glass", clang(2300, .3), -8, .3); E(917, "water", glug(3, 380), -5, .2); R((934, 938), "catnip", lambda i: leaves(.15), -6, .2); E(957, "margarita glass", ting(2000), -4, .2); R((966, 972, 978), "lapping", lambda i: slurp(.12), -4, .1); E(984, "purr", purr(.5), -6)
    R((1012, 1022, 1030, 1043, 1056), "cameras", lambda i: shutter(), -6, .5); E(1024, "ooh", cheer(.7), -9); E(1060, "poses", meow(480, .3), -5); R(range(1086, 1122, 5), "fan mail lands", lambda i: rustle(.14), -6, .4); E(1090, "mail bag", thud(80, .3), -6)
    E(1143, "sigh", meow(330, .5), -4); R((1152, 1158, 1164), "phone and papers", lambda i: (phone(.2), rustle(.2), phone(.2))[i], -11, .4)
    # the fryer (switched off)
    pad(1177, 1184, 3, -8); E(1184, "slips", squeak(900, 500, .2), -5); E(1187, "falling", fall_down(.3, 1300, 420), -8); E(1197, "splat", splat(1.0), 1, 0, .06); E(1206, "uh-oh", gasp(), -6, -.4); E(1214, "very still", plop(300, .2), -7); E(1251, "OFF", tick(700), 0); E(1253, "phew", squeak(620, 380, .35), -5, -.4); E(1257, "meow", meow(400, .35), -4)
    E(1276, "truck horn", carhorn(.3), -9, .3); R((1290, 1306, 1322), "bump", lambda i: thud(70, .2), -8, .2); E(1294, "wheee", meow(620, .5), -3); E(1318, "cans", clang(500, .3), -11, -.4)
    # hurt and helped: gentle
    E(1374, "growl", bear(90, .45), -8, .4); E(1382, "bark", bark(170), -7, .4); E(1390, "small mew", meow(560, .3), -8, -.3); E(1424, "helping hand", ting(1600), -7, .3); R((1430, 1439, 1447, 1455), "coins", lambda i: clang(2300 + 100 * i, .2), -9, .3); E(1458, "mew", meow(620, .25), -7)
    R((1481, 1485, 1489), "days", lambda i: rustle(.13), -8, -.3); E(1506, "out he comes", cheer(.9), -7); E(1510, "meow", meow(470, .4), -2); GL(1512, "confetti", -10)
    R((1572, 1587, 1599), "write him in", lambda i: pen(.3), -7, .2); E(1624, "poster", rustle(.25), -7); E(1639, "Senate!", cheer(1.0), -7); E(1643, "meow", meow(440, .4), -3); E(1648, "senators gasp", gasp(), -8, .4)
    R((1680, 1700, 1722), "slow clock", lambda i: tick(1300), -13, .3); GL(1740, "goodbye", -13); E(1758, "flower set down", leaves(.2), -12, .2)
    # order, order
    gav(1784, -3); E(1808, "no scandals", ting(1700), -4); E(1822, "stretch", meow(380, .4), -7); [E(1836 + 24 * i, "snoring through the meeting", snore(.7), -3, .1) for i in range(3)]; gav(1890, -2); E(1896, "still asleep", snore(.6), 0, .1); E(1918, "mrrp", meow(420, .4), -1)
    return C


render = lambda v: kit_sfx.render(v, cues())

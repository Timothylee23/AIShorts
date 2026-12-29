# Sound effects for the island short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score()
    for a, z, c in ((0, 214, .5), (268, 304, .2), (371, 607, .7), (737, 793, .5), (889, 1084, .3), (1200, 1291, .3), (1457, 1498, .4), (1683, 1770, .7)): B(a, z, "sea", sea(D(a, z), c), -23)
    for a, z in ((214, 268), (607, 682), (1084, 1132), (1590, 1683)): B(a, z, "water by the deck", sea(D(a, z), .2), -26)
    B(682, 737, "jungle birds", air(D(682, 737), 1.4, .1), -24); B(793, 889, "lapping water", sea(D(793, 889), .3), -25); B(1360, 1457, "quiet morning water", sea(D(1360, 1457), .15), -26); B(1498, 1590, "quay", sea(D(1498, 1590), .3), -24); B(1770, 1920, "harbour", sea(D(1770, 1920), .2), -25)
    # hook
    E(4, "ship's horn", horn(.9), -8, 0, .3); E(30, "gull", gull(), -14, -.5); E(66, "gull", gull(.4, 1300), -15, .5); E(96, "camera dives in", whoosh(.5), -11)
    for i, f in enumerate((122, 126, 130)): E(f, "head pops up", pop(430 + 70 * i), -4, (-.3, 0, .3)[i]); E(f, "leaves", leaves(.3), -9, (-.3, 0, .3)[i])
    # the small ship
    B(148, 214, "engine", engine(D(148, 214), 27, .7), -21); E(178, "small horn", horn(.4), -11, .1); E(236, "stuck", squeak(700, 420, .22), -9); [E(240 + 9 * i, "nervous eyes", tick(1500 + 200 * i), -13, .2 * (-1) ** i) for i in range(3)]; E(252, "gulp", plop(220, .2), -8)
    for f, p, l in ((269, -.3, -4), (279, .4, -7), (290, -.1, -7), (299, .2, -9)): E(f, "distant explosions", shellfire(1.3), l, p, .25)
    [E(310 + 7 * i, "route dots", blip(620 + 40 * i, .06), -14) for i in range(7)]; E(350, "Australia", ting(1700), -9, .2)
    # three friends gone
    B(371, 474, "engines", engine(D(371, 474), 29, .6), -23); E(384, "three horns", horn(.35), -12, -.4); E(400, "three horns", horn(.3), -13, .4); [E(440 + 6 * i, "poof", pop(520 - 90 * i), -3, (-.5, 0, .5)[i]) for i in range(3)]; [E(440 + 6 * i, "poof", whoosh(.25, 500, 3000, .2), -7, (-.5, 0, .5)[i]) for i in range(3)]; E(456, "gasp", gasp(), -9); E(462, "lonely gull", gull(.5, 900), -14, .4)
    B(474, 549, "engine flat out", engine(D(474, 549), 38, 1.2), -18); [E(480 + 9 * i, "putt putt", putt(.18), -14) for i in range(7)]; [E(486 + 19 * i, "dolphin", splash(.25), -12, -.4 + .3 * i) for i in range(4)]; E(500, "dolphin chirp", squeak(2100, 3100, .12), -14, .3); E(526, "dolphin chirp", squeak(2300, 3300, .1), -14, .5)
    E(549, "planes", props(1.35, 95, .1), 2, 0, .1); E(560, "second plane", props(1.1, 80, .05), 0, .3, .1); E(568, "wind blast", whoosh(.5, 200, 1800, .2), -5); E(572, "gasp", gasp(), -10, -.2); E(588, "dizzy", shiver(.4), -14)
    # plan
    E(622, "thinking", tick(900), -12); E(646, "idea", pop(620), -4); E(647, "idea", ting(2300), -7); E(655, "crew stunned", squeak(620, 380, .25), -10, .3); E(668, "crew stunned", squeak(520, 330, .2), -12, .5)
    for i in range(4): E(686 + 12 * i, "axe", axe(), -3 - (i % 2), -.3); 
    for i in range(3): E(692 + 12 * i, "axe", axe(), -5, .4)
    E(724, "trunk cracks", un(G.wood_crack(_r())), -3, .1); E(729, "tree comes down", leaves(.7), -3, .3); E(731, "tree comes down", thud(48, .5), -1, .2, .15); E(733, "birds scatter", bird(.6, 9), -13, .3)
    [E(739 + 5 * i, "bush pops on", pop(330 + 45 * i), -6, -.5 + .14 * i) for i in range(8)]; [E(740 + 10 * i, "leaves", leaves(.3), -9, -.4 + .25 * i) for i in range(4)]
    [E(800 + 15 * i, "brush stroke", fades(bp(_r().standard_normal(ns(.42)), 900, 4200) * np.sin(np.pi * tt(.42) / .42), .05, .1), -10, .5 - .2 * i) for i in range(5)]; E(868, "satisfied", whoosh(.15), -14); E(872, "sparkle", ting(2600), -10, .2)
    # still
    E(900, "creak", creak(.3, 60, 90), -13); E(936, "eyes", tick(1300), -10, .2); E(962, "gull lands", flap(.2), -9, .1); E(964, "gull lands", step(.5), -8, .1); E(971, "gull", gull(.3, 1250), -8, .1); E(977, "eyes", tick(1100), -11, .1)
    B(984, 1080, "cicadas", bush_night(D(984, 1080)), -26); [E(1000 + 12 * i, "clock", tick(1500 if i % 2 else 1900), -11) for i in range(6)]; E(1056, "straining", creak(.5, 90, 170), -10, .1); E(1072, "tiny whimper", squeak(600, 680, .22), -12, .1)
    E(1088, "leaves above", leaves(.4), -12); [E(1096 + 11 * i, "eyes left, right", tick(1400 + 250 * (i % 2)), -12, .4 * (-1) ** i) for i in range(4)]
    E(1130, "plane overhead", props(2.3, 88), -2, 0, .1); E(1144, "is he counting?", pop(500), -8); [E(1150 + 6 * i, "counting", blip(700 + 60 * i, .06), -12) for i in range(4)]
    E(1204, "sun drops", fall_down(.8, 900, 300), -12); E(1232, "crickets", bush_night(.8), -15)
    E(1252, "engine coughs", putt(.3), -5, -.2); B(1256, 1291, "engine", engine(D(1256, 1291), 34, 1.1), -14); E(1256, "island lurches", leaves(.5), -7); E(1262, "wash", splash(.7), -7, -.3)
    B(1291, 1360, "night engine", engine(D(1291, 1360), 28, .4), -23); [E(1298 + 12 * i, "putt putt", putt(.18), -13, -.3 + .12 * i) for i in range(5)]; E(1350, "anchor", clang(420, .5), -11, .3)
    E(1368, "gull", gull(.5, 1050), -14, .4); E(1386, "paddle", splash(.15), -12, -.2); E(1411, "hmm?", squeak(380, 640, .3), -5, -.2); E(1412, "question", ting(1500), -11, .1); E(1440, "drip", plop(700, .1), -13)
    [E(1462 + 9 * i, "innocent whistle", squeak(1500 + 150 * (i % 2), 1700 + 150 * (i % 2), .2), -11, .1) for i in range(3)]
    # Australia
    E(1512, "an island with a horn", horn(.8), -6, -.2, .3); B(1500, 1552, "engine", engine(D(1500, 1552), 28, .6), -20); E(1536, "gasp", gasp(), -7, -.3); E(1539, "gasp", squeak(640, 1000, .16), -9, .2); E(1552, "bumps the quay", thud(55, .5), -1, 0, .15); E(1553, "bumps the quay", creak(.4, 50, 80), -7); E(1554, "leaves fall", leaves(.6), -8); E(1562, "cheer", cheer(.8), -9)
    E(1598, "cheer", cheer(.8), -9); [E(1606 + 11 * i, "jumping", thud(110, .16), -11, .3 * (-1) ** i) for i in range(6)]; E(1650, "cheer", cheer(.6), -11)
    B(1683, 1770, "engine", engine(D(1683, 1770), 33, .8), -20); E(1700, "sonar", ping(1500, .7), -8, 0, .2); E(1722, "periscope", splash(.4), -4, .4); E(1726, "gasp", gasp(), -9); E(1736, "sonar", ping(1500, .6), -10, .3, .2); E(1757, "mine bobs up", splash(.5), -4, -.2); E(1758, "mine", clang(210, .7), -7, -.2)
    E(1782, "visitors", cheer(.4), -16); E(1797, "salute", cloth(.18), -10); E(1808, "gull", gull(.4, 1150), -14, .5); E(1822, "camera click", tick(2600), -8, -.3); E(1824, "camera click", tick(1800), -9, -.3)
    [E(1854 + 9 * i, "sweeping", fades(hp(_r().standard_normal(ns(.24)), 2200) * np.sin(np.pi * tt(.24) / .24), .03, .06), -10, -.1 + .1 * (i % 2)) for i in range(3)]; E(1880, "one tree left", pop(560), -3, .2); E(1881, "gasp", gasp(), -7); E(1893, "last leaf", plop(500, .1), -10, .3); E(1902, "end", thud(60, .4), -6)
    return C


render = lambda v: kit_sfx.render(v, cues())

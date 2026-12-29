# Sound effects for the pig short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score()
    for a, z in ((0, 127), (206, 266), (388, 742), (1106, 1182), (1305, 1386), (1688, 1825), (1938, 2196)): B(a, z, "meadow birds", air(D(a, z), .6, .05), -26)
    for a, z in ((127, 206), (266, 388), (1182, 1305), (1429, 1688)): B(a, z, "sea", sea(D(a, z), .4), -25)
    B(742, 1106, "countryside", air(D(742, 1106), .5, .05), -27); B(1386, 1429, "evening crickets", bush_night(D(1386, 1429)), -25); B(1825, 1938, "large room", murmur(D(1825, 1938)), -29)
    # hook
    E(6, "cannon rolls", creak(.5, 50, 80), -10, -.3); E(20, "rifles up", un(G.rattle(.3, _r(), 40)), -9, -.3); E(34, "rifles up", un(G.rattle(.3, _r(), 40)), -10, .3); E(60, "wind in flags", flutter(.7), -13)
    E(99, "chewing", munch(.16), -5); E(106, "chewing", munch(.16), -6); E(112, "oink?", oink(150, .2), -2, .1, .12); E(119, "chewing", munch(.14), -8)
    E(136, "gulls", gull(), -14, -.4); E(160, "sheep far off", baa(320, .45), -13, .2); E(190, "gulls", gull(.4, 1300), -15, .4)
    for f, p in ((213, -.2), (224, .2)): E(f - 6, "flag comes down", whoosh(.22, 400, 2200, .85), -9, p); E(f, "flagpole stabs in", thud(80, .35), -1, p, .1); E(f, "flagpole", wood(240), -5, p); E(f + 3, "cloth", flutter(.4), -10, p)
    E(234, "glare", tick(700), -9)
    # border
    [E(290 + 5 * i, "drawing the line", blip(480 + 14 * i, .06), -13, 0) for i in range(9)]; [E(352 + 3.4 * i, "two lines", blip(560 + 20 * i, .05), -13, .4 * (-1) ** i) for i in range(7)]; E(372, "huh?", squeak(380, 640, .28), -5)
    # farm
    E(394, "hoe", crumble(.2, 90), -9, -.3); E(412, "hoe", crumble(.2, 90), -9, -.3); E(434, "sheep", baa(290, .45), -7, .3); E(446, "sheep", baa(360, .35), -10, .5); [E(452 + 8 * i, "grazing", munch(.13), -12, .2) for i in range(3)]
    E(480, "side glance", tick(1500), -7, .2); E(484, "sheep", baa(330, .25), -8, .3); E(498, "look away", tick(1100), -8); [E(501 + 9 * i, "innocent whistle", squeak(1500 + 200 * (i % 2), 1720, .2), -11, -.3) for i in range(2)]
    E(530, "cock crow", squeak(600, 1100, .5), -12, .4); [E(534 + 10 * i, "footsteps", step(.5), -12, -.1) for i in range(4)]; E(580, "stretch", creak(.25, 90, 140), -13, -.2)
    [E(608 + 7.5 * i, "munching", munch(.17), -4 - (i % 2) * 2, .1) for i in range(4)]; E(618, "gasp", gasp(), -5, -.4); E(638, "pig looks up", oink(140, .18), -3, .1, .1); E(656, "munching", munch(.16), -7, .1); E(664, "munching", munch(.16), -7, .1)
    [E(677 + 8 * i, "munching at him", munch(.16), -5, .1) for i in range(4)]; E(692, "steam", whoosh(.4, 1500, 6000, .3), -9, -.3); E(694, "pleased pig", oink(130, .16, 2), -6, .2)
    # the shot (picture stays on the man)
    E(715, "hammer cocked", tick(1200), -4, .2); E(716.5, "hammer cocked", tick(800), -5, .2); E(722, "musket", shot(), 6, 0, .3); E(728, "birds fly off", flap(.5), -9, -.3); E(731, "birds fly off", bird(.6, 9), -11, .3)
    # company
    [E(745 + 4 * i, "runs up", step(.7), -9, -.5 + .07 * i) for i in range(6)]; E(769, "out of breath", squeak(420, 360, .2), -11, -.2); E(774, "gasp", gasp(), -4, .2); E(777, "hat jumps", pop(500), -9, .2); E(800, "sheep", baa(300, .4), -10, .5)
    [E(839 + 5 * i, "coin", ting(2000 + 250 * i), -7, 0) for i in range(3)]; E(858, "hmph", oink(110, .14), -12, .4); [E(884 + 2.5 * i, "coins pile up", ting(1700 + 160 * (i % 5)), -8, .2 * (-1) ** i) for i in range(8)]; E(893, "gasp", gasp(), -7, -.4)
    E(955, "speech bubble", pop(460), -6, -.2); E(960, "arguing", talk(.45, 140), -13, -.4); E(978, "arguing", talk(.4, 150), -13, -.4); E(1004, "hmph", squeak(420, 300, .15), -10, .4); E(1043, "speech bubble", pop(400), -6, .2); E(1050, "arguing", talk(.45, 105), -13, .4); E(1070, "arguing", talk(.45, 110), -13, .4); E(1076, "dizzy", shiver(.5), -13, -.4); E(1096, "sheep", baa(310, .3), -9, .4)
    # armies
    [E(1108 + 10.4 * i, "marching", un(G.column_stomp(_r(), .8)) if False else step(1.), -7, .2 * (-1) ** i) for i in range(7)]; E(1140, "gear", un(G.rattle(.5, _r(), 40)), -13)
    E(1184, "warship's horn", horn(.9), -4, 0, .3); E(1190, "townsfolk cheer", cheer(.7), -11); E(1204, "bow wave", splash(.5), -10, -.2)
    [E(1228 + 9 * i, "ship arrives", horn(.3), -9 - i, .5 - .25 * i) for i in range(4)]; [E(1236 + 9 * i, "ranks fall in", step(1.), -7, .4 * (-1) ** i) for i in range(7)]; [E(1238 + 14 * i, "gear", un(G.rattle(.3, _r(), 50)), -12, .3 * (-1) ** i) for i in range(4)]
    E(1312, "cannon rolls up", creak(.4, 50, 80), -9, .2); E(1342, "gulp", plop(210, .2), -4); E(1346, "gulp", plop(260, .18), -6, .4); E(1350, "gulp", plop(180, .2), -6, -.4); E(1356, "knees knock", un(G.rattle(.7, _r(), 26)), -10)
    E(1392, "hats off", cloth(.25), -10); E(1406, "potato drops", thud(150, .18), -6); E(1416, "sniff", rustle(.14), -9, -.3)
    E(1446, "admiral lands", step(1.), -8); E(1454, "admiral lands", step(1.), -8); E(1476, "no", grunt(150, .16), -7); E(1482, "swords crossed out", clang(520, .5), -5); E(1483, "swords crossed out", stamp(), -6); E(1488, "sailors gasp", gasp(), -9, .3)
    E(1520, "lecture", talk(.5, 95), -14); E(1540, "lecture", talk(.5, 100), -14); E(1556, "speech bubble", pop(420), -5); E(1560, "oink", oink(150, .18), -4, .1); E(1576, "awkward cough", grunt(170, .12), -12, .4)
    for f, p in ((1632, .4), (1655, -.4)): E(f, "camp pops up", pop(330), -3, p); E(f + 1, "canvas", cloth(.35), -7, p); E(f + 5, "tent pegs", wood(300), -9, p); E(f + 9, "tent pegs", wood(340), -10, p)
    E(1676, "sheep unbothered", baa(320, .35), -9)
    B(1688, 1734, "winter wind", st(G.breeze(D(1688, 1734), _r(), 1, .25, 700))[:, :ns(D(1688, 1734))], -20); [E(1700 + 5 * i, "beards grow", creak(.14, 120 + 20 * i, 170 + 20 * i), -9, .2 * (-1) ** i) for i in range(4)]; E(1722, "sigh", squeak(420, 300, .35), -11)
    B(1734, 1784, "party", murmur(D(1734, 1784)), -21); E(1742, "laughing", cheer(.6), -11); E(1767, "mugs", glassy(1300), -3); E(1767, "mugs", wood(260), -6); E(1770, "cheers!", cheer(.5), -8)
    B(1784, 1825, "crowd", murmur(D(1784, 1825)), -19); [E(1785 + 3.6 * i, "running", step(.8), -9, -.4 + .1 * i) for i in range(9)]; E(1808, "ribbon", whoosh(.2, 900, 4000, .3), -7); E(1809, "winner", cheer(.6), -6)
    E(1828, "throne creaks", creak(.3, 50, 80), -11); E(1848, "hmm", grunt(100, .3), -9); [E(1866 + 9 * i, "waiting", tick(1500 if i % 2 else 1900), -10) for i in range(4)]; E(1911, "picks", pop(560), -4, -.3); E(1914, "yes!", cheer(.6), -7, -.4); E(1921, "deflated", fall_down(.45, 700, 240), -10, .4)
    # the pig, and now
    E(1948, "bell", clang(330, 1.4), -10, 0, .2); E(1962, "rises", shimmer(1.1), -8, 0, .2); [E(1968 + 7 * i, "small wings", flap(.18), -9, .1) for i in range(4)]; E(1984, "angelic oink", oink(230, .22), -5, .1, .25)
    [E(2008 + 12 * i, "rope", creak(.22, 100, 150), -11, .1) for i in range(7)]; E(2020, "pulley", squeak(900, 1200, .12), -14, .2); E(2050, "flag", flutter(.7), -11, .2); E(2094, "flag snaps", cloth(.3), -8, .2); E(2097, "salute", cloth(.15), -12, -.3)
    E(2122, "sad pig", oink(120, .3), -7, -.1); E(2136, "sniff", rustle(.14), -10, -.1); E(2150, "own flag", pop(600), -2, .2); E(2152, "own flag", flutter(.6), -7, .3); E(2160, "happy pig", oink(190, .16, 2), -4, -.1, .1); E(2180, "wink", ting(2600), -5, 0, .2); E(2186, "last oink", oink(150, .2), -5, -.1, .15)
    return C


render = lambda v: kit_sfx.render(v, cues())

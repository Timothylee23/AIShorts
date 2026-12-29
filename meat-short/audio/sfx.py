# Sound effects for the meat short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score()
    for a, z in ((0, 512), (653, 993), (1364, 1422), (1503, 1657), (1853, 1990)): B(a, z, "farm birds", air(D(a, z), .6, .05), -26)
    B(1657, 1756, "quiet yard", air(D(1657, 1756), .15, .05), -28); B(993, 1179, "laboratory", bubble(D(993, 1179)), -27); B(1215, 1364, "laboratory", bubble(D(1215, 1364)), -28); B(1422, 1503, "laboratory", bubble(D(1422, 1503)), -28); B(1756, 1853, "museum", murmur(D(1756, 1853)), -28)
    # hook
    B(0, 90, "meat landing", splats(D(0, 90), 11, .3), -13); E(2, "first piece", splat(.7), -3, -.2); E(10, "scream", squeak(700, 1100, .3), -9, -.3); E(46, "big one falls", fall_down(.32, 1500, 500), -9); E(56, "big one lands", splat(1.), 2, 0, .12); E(56, "big one lands", thud(55, .4), -2)
    E(96, "cock crow", squeak(600, 1100, .5), -13, -.4); E(140, "small birds", bird(.7, 5), -13, .4)
    B(157, 344, "fire", fire(D(157, 344)), -21); B(157, 237, "soap boiling", bubble(D(157, 237)), -17); [E(168 + 20 * i, "stirring", creak(.25, 70, 110), -13, .1) for i in range(3)]; E(200, "bubble", plop(600, .1), -10, .1); E(216, "bubble", plop(760, .1), -11, -.1)
    E(250, "something falls", fall_down(.4, 1700, 600), -8, .2); E(262, "smack", splat(.8), 3, .3, .1); E(268, "gasp", gasp(), -6, -.1); E(292, "blink", tick(1500), -10); E(296, "blink", tick(1300), -11); E(313, "something falls", fall_down(.4, 1900, 650), -8); E(325, "smack", splat(.9), 3, 0, .1); E(330, "gasp", squeak(600, 1050, .2), -6)
    [E(346 + 6 * i, "soft landings", splat(.1), -12, .6 * (-1) ** i) for i in range(6)]; E(366, "lands on her bonnet", splat(.5), -1, 0); E(372, "hm", squeak(420, 380, .15), -9)
    B(388, 436, "meat landing", splats(D(388, 436), 15, .35), -11); [E(390 + 5 * i, "running", step(.7), -10, -.4 + .1 * i) for i in range(8)]; E(396, "aah", squeak(620, 980, .3), -9, -.2); E(420, "aah", squeak(520, 860, .3), -10, .4)
    B(436, 478, "meat landing", splats(D(436, 478), 18, .15), -14); [E(478 + 2.4 * i, "chalk lines", blip(700 + 45 * i, .05), -10, 0) for i in range(10)]; E(490, "goalposts", pop(380), -5, 0); E(493, "goalposts", pop(520), -5, 0); E(494, "referee whistle", squeak(2500, 2650, .35), -8); E(497, "crowd", cheer(.45), -9)
    # sizes
    E(516, "plop", splat(.25), -3); E(540, "ruler", wood(420), -6); E(541, "ruler", rustle(.12), -11); E(566, "tick", tick(1700), -10); E(596, "hand", cloth(.3), -10, .2); E(610, "hand down", thud(150, .2), -7, .3); E(618, "falls", fall_down(.32, 1500, 480), -8, -.2); E(628, "big one", splat(1.), 2, -.2, .1); E(632, "table", wood(180), -7)
    # sign from God
    E(658, "light", shimmer(2.0), -9, 0, .25); E(661, "light", whoosh(.7, 400, 3000, .5), -11); E(700, "oh!", squeak(480, 760, .4), -9); E(722, "glint", ting(2800), -9, .1)
    E(734, "plate", glassy(1400), -10); E(768, "hm?", squeak(380, 600, .28), -6); E(784, "chins scratched", creak(.2, 120, 170), -13, .3); E(805, "bubble", pop(440), -5); E(815, "fork", ting(2200), -8, .2); E(822, "licks lips", plop(330, .12), -7, -.3); E(826, "gulp", plop(220, .16), -9, .3)
    E(853, "bends down", creak(.2, 80, 120), -11, -.3); E(859, "picked up", splat(.2), -5, -.3); E(862, "picked up", splat(.2), -6, .3); E(870, "proud", cheer(.3), -13)
    E(901, "bite", munch(.18), -1, -.2); E(903, "bite", munch(.18), -2, .3); [E(908 + 7 * i, "chewing", munch(.15), -6, .3 * (-1) ** i) for i in range(4)]
    E(943, "bubble", pop(460), -5); E(946, "lamb", baa(340, .4), -5, -.1); E(965, "bubble", pop(380), -5, .2); E(969, "deer", grunt(170, .22), -8, .2); E(984, "shrug", cloth(.2), -12, .3)
    # laboratory
    for i in range(3): E(1010 + 9 * i, "jar slides in", whoosh(.3, 500, 2600, .6), -9, .5 - .3 * i); E(1022 + 9 * i, "jar stops", glassy(1200 + 200 * i), -5, -.4 + .4 * i); E(1022 + 9 * i, "slosh", plop(300 + 60 * i, .14), -9, -.4 + .4 * i)
    E(1088, "no no", grunt(150, .16), -8, -.3); E(1096, "no no", grunt(140, .16), -9, -.3); E(1121, "jelly", boing(.5), -2); E(1132, "cloud", pop(300), -7); B(1134, 1179, "rain", rain(D(1134, 1179)), -14); [E(1139 + 7 * i, "swelling", squeak(300 + 60 * i, 420 + 90 * i, .22), -7) for i in range(5)]; E(1170, "wobble", boing(.35), -5); E(1172, "gasp", gasp(), -8, .4)
    B(1181, 1215, "crickets, no rain", bush_night(D(1181, 1215)), -13); E(1200, "drip", plop(800, .09), -9, .1)
    E(1218, "microscope", clang(620, .3), -9); [E(1236 + 5 * i, "focus knob", tick(1900 + 120 * i), -7, .1) for i in range(4)]; E(1262, "zoom in", whoosh(.25, 500, 3000, .7), -8)
    [E((1276, 1293, 1310)[i], "tissue", (splat(.4), creak(.18, 90, 140), wood(420))[i], -3) for i in range(3)]; [E((1276, 1293, 1310)[i], "slide", pop(420 + 90 * i), -6) for i in range(3)]
    E(1336, "meat on a plate", splat(.6), -2); E(1337, "plate", glassy(1300), -7); E(1344, "sparkle", ting(2600), -9); E(1349, "nod", cheer(.25), -13)
    [E(1366 + 8 * i, "tiny wings", flap(.2), -6, .5 - .13 * i) for i in range(7)]; E(1381, "gasp", gasp(), -7, -.2); E(1386, "huh?", squeak(380, 640, .28), -7)
    [E(1426 + 14 * i, "thinking", tick(1500 if i % 2 else 1900), -11) for i in range(4)]; E(1487, "vulture", pop(260), 0, .2); E(1488, "vulture", flap(.3), -4, .2); E(1491, "squawk", squawk(420, .26), -2, .2, .12); E(1494, "scientist jumps", squeak(700, 1050, .18), -7, -.4)
    # startled
    E(1510, "sleepy grumble", squawk(180, .2), -11, .1); E(1526, "boo", stamp(), 1); E(1527, "startled squawk", squawk(560, .4), 0, .1, .12); [E(1528 + 5 * i, "wings", flap(.22), -5, .1) for i in range(4)]; E(1544, "stomach", glug(2, 200), -4); E(1556, "up it comes", urp(.4), -1, -.1); [E(1558 + 3 * i, "pieces fly", whoosh(.18, 500, 2200, .4), -11, -.2 - .1 * i) for i in range(4)]; [E(1577 + 2 * i, "lands", splat(.3), -8, -.5) for i in range(3)]
    # flock
    [E(1586 + 7 * i, "wings", flap(.28), -9, .5 * (-1) ** i) for i in range(10)]
    for i, f in enumerate((1597, 1617, 1626, 1635, 1643)): p = (0, -.5, .5, -.4, .4)[i]; E(f, "one after another", urp(.28), -4 + (i == 0), p); E(f + 4, "squawk", squawk(380 + 40 * i, .16), -9, p); E(f + 9, "falling", fall_down(.3, 1500 - 120 * i, 520), -13, p)
    # nobody saw
    [E(1664 + 12 * i, "looking about", tick(1500 if i % 2 else 1250), -11, .4 * (-1) ** i) for i in range(2)]; E(1680, "shrug", cloth(.25), -8); E(1702, "feather", shiver(.5), -13, .1); E(1730, "feather drifts", rustle(.4), -14, .2); E(1748, "distant squawk", squawk(300, .2), -14, .6)
    E(1764, "footsteps", step(.5), -13, -.4); E(1799, "jar glints", ting(2700), -5, 0, .2); E(1800, "wobbles", plop(330, .16), -6); E(1812, "wow", squeak(420, 700, .3), -9, -.3); E(1827, "licks lips", plop(360, .12), -7, .4)
    # last bite
    [E(1856 + 8 * i, "chewing", munch(.16), -6, .3 * (-1) ** i) for i in range(9)]; E(1894, "something behind them", flap(.3), -7); E(1908, "lands on the post", wood(210), -7); E(1930, "they stop", stamp(), -3); E(1936, "gulp", plop(190, .22), -2, -.2); E(1940, "meat drops", splat(.4), -4, -.3); E(1943, "meat drops", splat(.4), -5, .3); E(1952, "gasp", gasp(), -8, .2); E(1962, "wink", ting(2600), -4, 0, .2); E(1970, "vulture chuckle", squawk(260, .14), -4, 0, .1); E(1975, "vulture chuckle", squawk(230, .16), -5, 0, .15)
    return C


render = lambda v: kit_sfx.render(v, cues())

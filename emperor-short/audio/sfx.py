# Sound effects for the emperor short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); alt = lambda i, p=.3: p * (-1) ** i
    hooves = lambda f, n=6, lv=-13, p=0.: [E(f + 7 * i + 2 * (i % 2), "horse far off", wood(420 + 60 * (i % 2)), lv, p) for i in range(n)]
    for a, z in ((0, 156), (640, 753), (986, 1074), (1392, 1563), (1668, 1734)): B(a, z, "street", murmur(D(a, z)), -28)
    for a, z in ((156, 452), (1163, 1206), (1563, 1668), (1849, 2100)): B(a, z, "harbor", sea(D(a, z), .3), -25)
    for a, z in ((883, 986), (1133, 1163)): B(a, z, "open country", air(D(a, z), .5, .03), -26)
    B(1206, 1312, "night street", bush_night(D(1206, 1312)), -27); B(844, 883, "large chamber", murmur(D(844, 883)), -21); B(1074, 1133, "restaurant", murmur(D(1074, 1133)), -23)
    # hook
    hooves(4, 6, -13, -.4); E(34, "onto a crate", wood(200), -6); E(48, "announces", talk(.4, 125), -11); E(70, "gasps", gasp(), -9, .4); E(90, "crown falls", fall_down(.3, 1500, 700), -9); E(98, "crown lands", clang(880, .8), -3, 0, .15); E(101, "sparkle", shimmer(.8), -8); E(106, "gasps", gasp(), -8, -.4)
    # rich, then rice
    E(162, "gulls", gull(), -14, .4); E(180, "ship creaks", creak(.5, 45, 70), -13, -.4); [E(206 + 1.6 * i, "gold piles up", ting(1700 + 140 * (i % 6)), -13, alt(i)) for i in range(14)]
    [E(254 + 5 * i, "sacks", thud(100 + 8 * i, .2), -8, alt(i, .4)) for i in range(6)]; E(291, "ha!", talk(.35, 150), -9)
    [E(332 + 9 * i, "ships arrive", horn(.35), -8 - i * .5, alt(i, .5)) for i in range(4)]; E(352, "gasp", gasp(), -4); E(368, "gulls", gull(.4, 1300), -14, .4)
    E(394, "rice pours down", crumble(1.3, 260), -4, 0, .05); E(411, "hat knocked off", pop(500), -5, .3); E(430, "last grains", crumble(.4, 40), -12); E(440, "sigh", squeak(420, 300, .35), -8)
    # idea, newspaper
    E(456, "hmm", grunt(110, .25), -10); E(478, "idea", ting(2200), -4, 0, .2); E(480, "candle flickers", cloth(.15), -14)
    E(518, "door", creak(.25, 100, 150), -12, -.4); E(528, "letter handed over", rustle(.25), -8); E(546, "reads", rustle(.2), -11, .3); E(567, "what?!", gasp(), -3, .3); E(570, "eyes pop", pop(560), -6, .3); E(590, "pleased", squeak(520, 700, .14), -11, -.3)
    [E(606 + 6 * i, "printing press", stamp(), -9, -.3) for i in range(5)]; [E(609 + 6 * i, "printing press", un(G.rattle(.1, _r(), 60)), -12, -.3) for i in range(5)]; E(610, "paper spins in", whoosh(.25, 500, 3000, .7), -6); E(614, "front page", thud(110, .25), -3)
    # outfit
    E(651, "uniform", cloth(.3), -4); E(652, "uniform", pop(330), -5); E(682, "gold shoulders", ting(1900), -4, -.2); E(684, "gold shoulders", ting(2300), -5, .2); E(713, "hat", pop(280), -3); E(714, "hat", cloth(.2), -7); E(726, "feathers", flap(.18), -5); E(728, "feathers", ting(2700), -8); E(742, "how grand", cheer(.5), -14)
    # decrees
    [E(755 + 6 * i, "quill", rustle(.13), -8, .1) for i in range(6)]; E(784, "scroll", cloth(.2), -12); E(808, "stamped out", stamp(), -4); E(809, "stamped out", thud(75, .35), -6)
    E(846, "scroll thrown", whoosh(.4, 400, 2200, .5), -7, -.2); E(860, "in the bin", wood(260), -5); E(863, "bin rattles", rustle(.2), -9); E(868, "chatter", talk(.5, 120), -12, .3)
    E(888, "scroll", cloth(.3), -8, .2); E(905, "orders", talk(.4, 125), -11, -.3); E(930, "points", whoosh(.15, 600, 2600, .4), -10); E(946, "cards", rustle(.14), -7, -.3); E(955, "cards", rustle(.14), -8, .3); E(960, "innocent whistle", squeak(1500, 1720, .2), -10, -.3); E(970, "innocent whistle", squeak(1700, 1720, .2), -10, -.3); E(968, "chuckle", talk(.3, 140), -11, .3)
    # the city plays along
    [E(988 + 8 * i, "strolling", step(.8), -9) for i in range(6)]; E(994, "bows", cloth(.25), -9, -.4); E(1000, "bows", cloth(.25), -10, .4); E(1012, "good day", talk(.35, 200), -12, .4)
    E(1047, "banknote", rustle(.3), -6); E(1053, "banknote", ting(2000), -5); [E(1058 + 4 * i, "notes flutter", flap(.12), -13, alt(i)) for i in range(4)]
    E(1078, "pays", rustle(.2), -8); E(1092, "dinner served", glassy(1500), -4, -.1); E(1096, "delighted", squeak(520, 820, .18), -9, -.2); E(1114, "cutlery", clang(1800, .2), -12, -.2)
    [E(1134 + 3.6 * i, "wheels on the track", wood(150 + 30 * (i % 2)), -10, -.2) for i in range(8)]; E(1140, "train whistle", (lambda t: fades((np.sin(phase(np.full(len(t), 660.))) + np.sin(phase(np.full(len(t), 830.))) + .3 * _r().standard_normal(len(t))) * .5, .05, .15))(tt(.6)), -10, -.3, .3)
    E(1165, "ferry horn", horn(.9), -5, 0, .3); E(1180, "paddle wheel", splash(.5), -10, -.4); E(1192, "paddle wheel", splash(.5), -11, -.4); E(1198, "gulls", gull(), -13, .4)
    # arrest
    [E(1210 + 6 * i, "boots", step(1.), -7, .4 - .08 * i) for i in range(4)]; E(1222, "police whistle", (lambda t: fades(np.sin(phase(2300 + 160 * np.sign(np.sin(phase(np.full(len(t), 34.)))))), .01, .05))(tt(.35)), -17, .3); E(1233, "grabbed", thud(110, .22), -3, .1); E(1235, "gasp", gasp(), -5, -.2); E(1245, "crickets stop", tick(900), -12)
    B(1257, 1312, "angry crowd", murmur(D(1257, 1312)), -15); E(1261, "shouting", talk(.6, 140), -8, -.4); E(1269, "shouting", talk(.6, 190), -8, .4); E(1284, "shouting", cheer(.7), -9); E(1261, "bubble", pop(420), -6, -.3); E(1269, "bubble", pop(480), -6, .3); [E(1264 + 9 * i, "stamping", stamp(), -10, alt(i, .4)) for i in range(5)]
    # freed
    E(1316, "cell", clang(240, .8), -9, -.3); E(1330, "key", un(G.rattle(.2, _r(), 50)), -8, -.2); E(1332, "cell door opens", creak(.5, 60, 110), -4, -.4); E(1346, "door stops", clang(300, .7), -6, -.5); E(1354, "bows", cloth(.25), -9, .3); E(1364, "sorry", talk(.4, 105), -10, .3); E(1382, "gulp", plop(220, .2), -9, .3)
    [E(1396 + 8 * i, "strolling", step(.8), -9, -.4 + .09 * i) for i in range(9)]; [E(1418 + 5 * i, "salute", cloth(.12), -7, -.4 + .27 * i) for i in range(4)]; [E(1419 + 5 * i, "heels click", tick(900), -7, -.4 + .27 * i) for i in range(4)]
    E(1500, "book opens", rustle(.3), -7); E(1518, "pencil", rustle(.12), -10, .3); E(1526, "pencil", rustle(.12), -10, .3); E(1541, "Emperor", ting(2000), -3); E(1543, "Emperor", shimmer(.7), -9); E(1549, "gasp", gasp(), -8, .3)
    # the bridge idea
    E(1570, "gulls", gull(), -13, .4); [E(1601 + 2.27 * i, "dotted line", blip(520 + 14 * i, .05), -11, .1 + .01 * i) for i in range(26)]
    E(1674, "scroll", cloth(.25), -8); [E(1672 + 8 * i, "walking past", step(.7), -10, -.5 + .14 * i) for i in range(8)]; [E(1690 + 11 * i, "innocent whistle", squeak(1450 + 150 * (i % 2), 1700, .22), -10, alt(i)) for i in range(3)]; E(1712, "sigh", squeak(420, 300, .3), -10)
    # goodbye
    [E(f, "church bell far off", clang(262, 2.2), -11, .2, .35) for f in (1745, 1790, 1835)]; E(1786, "flowers laid down", leaves(.4), -13); B(1734, 1849, "evening air", gale(D(1734, 1849)), -29)
    # fifty-six years later
    [E(1847 + 16 * i, "years fly by", whoosh(.6, 300, 1700, .5), -9, alt(i, .4)) for i in range(3)]; [E(1893 + 2.6 * i, "bridge goes up", clang(300 + 24 * (i % 8), .3), -9, .25 - .01 * i) for i in range(22)]; E(1894, "steel", rumble(1.4), -7); E(1937, "crowd cheers", cheer(1.1), -8); E(1958, "car horn", (lambda t: fades(lp(signal.sawtooth(phase(np.full(len(t), 350.))) + signal.sawtooth(phase(np.full(len(t), 440.))), 2200), .01, .04))(tt(.22)), -11, .3); E(1967, "car horn", (lambda t: fades(lp(signal.sawtooth(phase(np.full(len(t), 350.))) + signal.sawtooth(phase(np.full(len(t), 440.))), 2200), .01, .04))(tt(.3)), -11, .3)
    E(1990, "on a cloud", shimmer(1.1), -7, -.1, .2); E(2017, "salute", cloth(.14), -9, -.1); E(2020, "gulls", gull(.4, 1250), -14, .4); E(2050, "wink", ting(2600), -3, -.1, .2); E(2074, "ship far off", horn(.7), -12, .4, .3)
    return C


render = lambda v: kit_sfx.render(v, cues())

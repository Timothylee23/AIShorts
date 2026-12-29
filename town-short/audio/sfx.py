# Sound effects for the town short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); alt = lambda i, p=.3: p * (-1) ** i
    for a, z in ((0, 182), (337, 425), (766, 1470), (1571, 1664), (1763, 2075)): B(a, z, "quiet suburb", air(D(a, z), .55, .03), -26)
    for a, z in ((182, 337), (1470, 1571)): B(a, z, "factory hall", engine(D(a, z), 27, .4) if z else 0, -27)
    for a, z in ((425, 578), (578, 766)): B(a, z, "large room", murmur(D(a, z)), -31)
    # a neighborhood on a roof
    E(8, "sparrows", bird(.8, 5), -12, -.4); E(34, "front gate", squeak(700, 980, .16), -14, .3); E(66, "zoom out", whoosh(1.1, 250, 1800, .6), -5); E(104, "hm?", pop(420), -8); E(136, "lawn mower far off", engine(1.1, 38, .4), -19, .4)
    # bombers
    [E(184 + 7 * i, "riveting", un(G.rattle(.16, _r(), 60)), -10, alt(i, .4)) for i in range(5)]; E(197, "spanner", clang(620, .5), -13, .3)
    [E(226 + 17 * i, "riveting", un(G.rattle(.22, _r(), 60)), -14, alt(i, .5)) for i in range(6)]; E(250, "crane", creak(.6, 60, 90), -13, -.2); E(293, "hammer", clang(480, .5), -14, .4); E(318, "hammer", clang(520, .5), -15, -.4)
    # spotted from the air
    E(341, "plane high up", props(2.5, 78), -9, 0, .1); E(378, "target", blip(760, .1), -6); E(388, "target", blip(760, .1), -7); E(398, "target", blip(1010, .16), -5)
    # film studio
    E(430, "clapperboard", wood(620), -4, .2); E(431, "clapperboard", tick(1800), -6, .2); E(460, "walk round the set", whoosh(1.3, 250, 1500, .55), -6); E(504, "just planks", wood(210), -7); E(512, "wobble", creak(.4, 90, 130), -9, .2)
    E(532, "ta-da", ting(2100), -8); E(551, "swish", cloth(.3), -9)
    # the plan
    E(592, "paper", rustle(.35), -10, -.2); E(622, "pencil", rustle(.2), -12, .2); E(634, "pencil", rustle(.2), -12, .2); E(658, "model factory", thud(110, .25), -7); E(675, "cloth goes over it", whoosh(.3, 400, 2600, .7), -7); E(681, "gone", pop(300), -3); E(683, "gone", cloth(.4), -8)
    E(713, "paint pot", clang(700, .35), -10, -.3); E(724, "paint refused", grunt(150, .16), -8); [E(737 + 5 * i, "little houses", pop(420 + 60 * i), -4, alt(i, .2)) for i in range(5)]
    # roof fills up
    [E(S0, "streets unroll", whoosh(.35, 300, 1900, .5), -7, p) for S0, p in ((793, -.3), (803, .3))]; [E(817 + 4 * i, "lawns", leaves(.18), -8, alt(i, .4)) for i in range(5)]; [E(841 + 3 * i, "houses pop up", pop(330 + 28 * (i % 7)), -6, alt(i, .5)) for i in range(15)]
    # trees
    E(896, "chicken wire", un(G.rattle(.35, _r(), 50)), -10, -.2); E(915, "wire twang", ping(1500, .3), -10, .2); E(927, "into the tar", splat(.8), -3); E(936, "tar", bubble(.4), -9); E(943, "lifted out", slurp(.3), -6); [E(955 + 5 * i, "feathers", flap(.16), -9, alt(i)) for i in range(5)]
    # cars, tape measure
    E(985, "wooden car", wood(230), -5, -.2); E(1013, "knock", wood(300), -4, .1); E(1018, "knock", wood(320), -5, .1); E(1034, "tape measure", squeak(700, 1500, .3), -8); E(1060, "tape snaps back", tick(1400), -5)
    E(1098, "steps", step(.6), -11, -.3); E(1108, "steps", step(.6), -11, -.1); E(1130, "huh?", squeak(420, 680, .25), -5, .2)
    # ridiculous
    E(1183, "bonk", wood(190), -6, .3); E(1192, "snigger", talk(.35, 210), -11, -.3); E(1222, "zoom out", whoosh(.9, 250, 1700, .6), -6); E(1236, "plane high up", props(1.8, 78), -10, 0, .1); E(1276, "home sweet home", ting(1900), -8)
    # signs
    E(1302, "sparrows", bird(.7, 5), -13, .4); [E(f, "street sign", thud(120, .22), -3, p) for f, p in ((1345, -.2), (1379, .2))]; [E(f + 2, "street sign wobbles", sproing(.4), -10, p) for f, p in ((1345, -.2), (1379, .2))]
    E(1440, "workers cheer", cheer(.7), -10)
    # production line and a quiet afternoon
    [E(1474 + 11 * i, "riveting", un(G.rattle(.18, _r(), 60)), -14, alt(i, .5)) for i in range(5)]; [E(1524 + 2.6 * i, "a dozen bombers", blip(520 + 34 * i, .06), -8, alt(i, .2)) for i in range(12)]
    E(1577, "deck chair", creak(.3, 80, 110), -11, -.3); E(1592, "ice in a glass", glassy(1900), -10, -.2); [E(1606 + 15 * i, "watering can", splash(.15), -14, .3) for i in range(3)]; E(1642, "sparrows", bird(.6, 6), -11, .2); E(1652, "sigh", squeak(520, 380, .3), -13, -.3)
    # the planes that never came
    E(1671, "warning siren", siren(1.1), -10, 0, .2); E(1700, "looking up", gasp(), -8, -.2); E(1712, "waiting", tick(1500), -10); E(1720, "waiting", tick(1900), -10); E(1731, "one small bird", bird(.3, 9), -5); E(1748, "feet land", tick(1300), -10); E(1752, "cheep", squeak(1900, 2500, .1), -7)
    # packed away
    E(1772, "heave", grunt(130, .25), -8, -.3); E(1795, "house lifts off", creak(.4, 60, 100), -6); E(1799, "house lifts off", pop(260), -5); [E(1804 + 7 * i, "carried off", step(.9), -9, alt(i)) for i in range(3)]
    for f, p in ((1827, -.3), (1847, .3), (1865, 0)): E(f, "poof", cloth(.3), -5, p); E(f + 1, "poof", pop(280), -6, p)
    E(1897, "last tree", pop(520), -5); [E(1900 + 5 * i, "feathers drift", flap(.14), -13, alt(i)) for i in range(3)]
    # four feet tall
    B(1918, 2075, "evening crickets", bush_night(D(1918, 2075)), -27); E(1937, "sigh", squeak(500, 360, .3), -13); [E(1966 + 8 * i, "walks up", step(.8), -9, -.2) for i in range(3)]; E(1993, "bonk", wood(170), 0, .05); E(1994, "bonk", thud(85, .3), -3); E(1996, "seeing stars", shimmer(.7), -9)
    E(2009, "tiny door", creak(.3, 140, 200), -9, .1); E(2036, "small neighbor waves", pop(640), -5, .1); E(2046, "hello", squeak(760, 1100, .16), -7, .1); E(2058, "door shuts", wood(330), -6, .1)
    return C


render = lambda v: kit_sfx.render(v, cues())

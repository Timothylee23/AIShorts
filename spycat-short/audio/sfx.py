# Sound effects for the spy cat short. Levels in LU relative to the voice. No surgery sounds: gadgets only.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    pad = lambda a, z, st=8, lv=-13: R(range(a, z, st), "soft paws", lambda i: step(.3), lv, .15); stamp_ = lambda f, lv=0: E(f, "rubber stamp", stamp(), lv, 0, .1)
    for a, z in ((0, 158), (480, 597), (1200, 1270)): B(a, z, "office", murmur(D(a, z)), -31)
    for a, z in ((158, 272), (722, 777)): B(a, z, "park", air(D(a, z), .8, 0), -25)
    for a, z in ((272, 424), (597, 664), (1474, 1527)): B(a, z, "lab hum", engine(D(a, z), 50, .1), -30)
    B(664, 722, "market", murmur(D(664, 722)), -26); B(777, 921, "test yard", gale(D(777, 921)), -30); B(921, 1030, "street", murmur(D(921, 1030)), -28); B(1030, 1106, "press", murmur(D(1030, 1106)), -27); B(1106, 1200, "bar", murmur(D(1106, 1200)), -25); B(1270, 1474, "desk lamp", engine(D(1270, 1474), 50, .1), -34); B(1527, 1868, "warm evening", air(D(1527, 1868), .4, 0), -29)
    # a spy
    E(12, "lamp", tick(900), -7, .3); E(38, "agents", cloth(.15), -10, -.3); E(86, "meow", meow(520, .4), -3); E(106, "shades on", tick(1800), -2); E(107, "shades on", ting(2200), -5); stamp_(112, -5)
    E(130, "chart", rustle(.25), -8, .2); R((143, 149), "pointer", lambda i: wood(480), -6, .2); pad(162, 214); R((172, 184, 196), "psst", lambda i: rustle(.2), -8, .4); E(205, "bench creaks", creak(.2, 90, 120), -11); E(243, "innocent look", ting(1500), -8); E(256, "meow", meow(480, .4), -3)
    # gadgets
    R((293, 340, 386), "gadget clicks on", lambda i: clang(700 + 200 * i, .25), -5, .2); E(298, "microphone test", squeak(2200, 2900, .25), -13); E(347, "radio", radio(.7), -9); E(388, "antenna goes up", squeak(420, 1300, .3), -6); R((398, 404, 410), "beep", lambda i: blip(1100), -11, .2); E(372, "unimpressed", meow(400, .3), -8)
    E(430, "drumroll", un(G.rattle(.5, _r(), 60)), -10); E(446, "ta-da", cheer(.9), -7); GL(448, "ACOUSTIC KITTY", -7); E(466, "beep", blip(1300), -8)
    R(range(536, 578, 4), "money counter", lambda i: tick(1300 + 50 * i), -7, .2); E(554, "cash", clang(2100, .4), -7); R((560, 566, 572), "stacks of cash", lambda i: thud(110, .15), -7, .3); E(576, "twenty million", thud(48, .5), -1); E(582, "ouch", squeak(700, 380, .35), -7, .3)
    [E(622 + 12 * i, "blink", tick(1500), -9) for i in range(2)]; E(650, "it's a cat", meow(500, .5), -1)
    # hungry, distracted, off
    E(677, "stomach growls", bear(70, .5), -7); [P(682 + 5 * i, "hearts", 520 + 70 * i, -7, -.3) for i in range(3)]; pad(690, 720, 7); E(700, "fish", slurp(.25), -8, .3); E(712, "radio left hissing", radio(.4), -14)
    B(724, 774, "butterfly", flutter(D(724, 774)), -24); E(732, "!", ting(2100), -5); pad(744, 776, 6); R((750, 764), "pounce", lambda i: whoosh(.2), -8, .3); E(757, "chirrup", meow(700, .2), -7)
    E(803, "clipboard", tick(1000), -8, -.4); R((814, 822), "starter beeps", lambda i: blip(900), -9); E(832, "go!", blip(1400, .2), -8); pad(846, 912, 7); E(872, "nope", meow(420, .4), -4, .2); R((895, 905), "scribbling", lambda i: pen(.3), -10, .4); E(908, "facepalm", splat(.15), -6, -.4)
    # the rumour
    P(936, "THE RUMOR", 340, -5); pad(950, 985); E(990, "taxi", engine(.8, 45, .6), -12, .5); E(1005, "taxi horn", carhorn(.25), -5, .4); E(1013, "SCREECH", skid(.55), -2, .3); E(1022, "meow!", meow(640, .3), -3, -.2)
    R((1040, 1052, 1070), "cameras", lambda i: shutter(), -9, .4); E(1064, "statement", talk(.4, 120), -13); stamp_(1089, 1); E(1096, "gasp", gasp(), -9, .3)
    E(1118, "glasses clink", clang(2400, .3), -10, .3); P(1125, "bubble", 400, -6); E(1148, "leans in", creak(.2, 100, 130), -10); P(1177, "bubble", 460, -6); E(1183, "just kidding", cheer(.5), -7); R((1186, 1191, 1196), "ha", lambda i: talk(.12, 150), -7, .1)
    # gave up, then the report
    E(1216, "calendar", rustle(.2), -8, .3); E(1252, "white flag", flutter(.5), -6, -.2); E(1258, "yawn", meow(330, .5), -7, .3)
    E(1287, "secret report", rustle(.25), -6); E(1315, "YES", ting(2000), -3); E(1316, "tick", pen(.2), -6); R((1358, 1366, 1373), "tiny steps", lambda i: step(.4), -7, .2); E(1376, "ruler", wood(450), -6); E(1388, "sits down", meow(420, .3), -8, .2)
    E(1408, "folder", cloth(.2), -8); stamp_(1443, 2)
    R((1484, 1492, 1500, 1507), "gadgets come off", lambda i: clang(900 - 100 * i, .2), -5, .3); R((1488, 1503, 1512), "into the box", lambda i: thud(120, .15), -7, .4); E(1514, "shake", flap(.3), -7)
    # the good life
    B(1580, 1655, "purring", purr(D(1580, 1655)), -17); E(1546, "cushion", cloth(.3), -9); [P(1631 + 6 * i, "hearts", 520 + 70 * i, -7, .2) for i in range(3)]; E(1620, "stretch", meow(430, .5), -7)
    E(1662, "shades on", tick(1800), -3); GL(1691, "greatest spy", -6); R((1700, 1705, 1710), "medals", lambda i: ting(1800 + 200 * i), -8, .2)
    R((1741, 1767, 1795), "ticked off", lambda i: pen(.18), -3); R((1743, 1769, 1797), "ticked off", lambda i: ting(1700 + 200 * i), -6); R((1803, 1808, 1813, 1818), "cat bowls", lambda i: clang(900 + 90 * i, .25), -8, .4); R((1828, 1834, 1840), "crunch", lambda i: munch(.14), -3); E(1848, "meow", meow(500, .45), 0)
    return C


render = lambda v: kit_sfx.render(v, cues())

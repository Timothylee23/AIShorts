# Sound effects for the rats short. Levels in LU relative to the voice.
from kit_sfx import *
from kit_sfx import _r
import kit_sfx


def cues():
    C, E, B, D = score(); R = rows(E); W = lambda f, n, d=.4, lv=-9, p=0.: E(f, n, whoosh(d), lv, p); P = lambda f, n, hz=430, lv=-5, p=0.: E(f, n, pop(hz), lv, p); GL = lambda f, n, lv=-9, p=0., d=.6: E(f, n, shimmer(d), lv, p)
    eek = lambda f, lv=-6, p=0., a=1100: E(f, "rat", squeak(a, a * 1.5, .1), lv, p); gav = lambda f, lv=-1: E(f, "gavel", gavel(), lv, .1, .15)
    for a, z in ((0, 104), (1167, 1245), (1475, 1569)): B(a, z, "town square", murmur(D(a, z)), -27)
    for a, z in ((352, 512), (752, 832), (987, 1082), (1245, 1303), (1390, 1475), (1636, 1732)): B(a, z, "courtroom", murmur(D(a, z)), -30)
    B(512, 658, "fields", air(D(512, 658), .7, 0), -25); B(832, 927, "night road", bush_night(D(832, 927)), -25); B(832, 927, "wind", gale(D(832, 927)), -23); B(1303, 1390, "candle night", bush_night(D(1303, 1390)), -30)
    # sued
    E(18, "scroll", rustle(.3), -7, -.2); R((37, 52, 60), "rats", lambda i: squeak(1050 + 120 * i, 1600, .1), -7, .3); eek(76, -3, .2); eek(82, -5, -.2, 1250); gav(89); E(94, "uh-oh", squeak(900, 600, .2), -7)
    R((114, 121, 128, 134, 141, 148, 155), "nibbling", lambda i: nibble(3), -6, .4); E(149, "barley", rustle(.3), -8); E(160, "burp", urp(.25), -8, .2)
    E(183, "book", thud(100, .2), -8); R((216, 221), "rats", lambda i: squeak(1100, 1500, .1), -6, .3); E(235, "lawyer", ting(1800), -4); R((240, 245), "rats cheer", lambda i: squeak(1200, 1900, .14), -6, .3)
    E(273, "name", wood(260), -5); E(306, "book opens", cloth(.2), -7); R((319, 329, 339), "pages", lambda i: rustle(.18), -7, .2)
    R((358, 364), "court bell", lambda i: bell(420, .9), -13); E(389, "nobody", creak(.3, 70, 100), -8, .2); P(396, "?", 400, -5, .2); R((402, 409), "cough", lambda i: grunt(140, .14), -10, -.5)
    gav(441, 1); gav(450, -5); E(466, "chair pushed back", creak(.2, 90, 130), -7); P(479, "WAIT!", 330, -2); E(482, "robe", cloth(.25), -7); E(488, "gasp", gasp(), -9, .4)
    # all over the countryside
    R((517, 523, 529, 535, 541, 548), "rats pop up", lambda i: pop(420 + 50 * i), -5, .5); R((520, 532, 545, 556), "rats", lambda i: squeak(1000 + 120 * i, 1650, .1), -8, .5)
    E(585, "summons", rustle(.25), -6, -.2); E(603, "sigh", squeak(520, 330, .3), -9, -.3); R(range(622, 646, 5), "counting", lambda i: tick(1300 + 60 * i), -7, .2); eek(641, -4, .3)
    E(691, "second one", rustle(.25), -6); R((662, 684, 712, 735), "church bells", lambda i: bell((330, 392)[i % 2], 1.6), -9, .4); E(722, "reading out", talk(.6, 120), -11)
    [E(756 + 13 * i, "clock", tick(1400), -9) for i in range(3)]; E(767, "cobweb", creak(.35, 110, 150), -8, .2); P(777, "?", 380, -5)
    P(807, "stands up again", 330, -3); E(809, "robe", cloth(.22), -6); E(816, "OBJECTION", talk(.35, 140), -6); E(820, "table thump", thud(80, .3), -3)
    # the journey
    R(range(840, 922, 9), "little steps", lambda i: tick(1100), -11, .2); R((848, 878, 902), "signs", lambda i: wood(300 - 40 * i), -4, .1); E(866, "owl", squeak(420, 360, .4), -10, .5); E(888, "gulp", plop(220, .2), -8); E(905, "eyes in the dark", ting(900), -8, .4)
    R(range(931, 960, 6), "little steps", lambda i: tick(1100), -10, .2); E(966, "cats", meow(330, .6), -3, -.3); E(974, "cats", meow(480, .4), -5, .4); E(978, "eek!", squeak(1300, 2300, .25), -3)
    R((994, 1006), "pointing", lambda i: cloth(.14), -10, .3); E(1041, "scroll", rustle(.28), -6, .2); R((1050, 1066), "rats agree", lambda i: squeak(1050, 1450, .1), -7, .3); E(1062, "safe", ting(1700), -7)
    # who won?
    P(1103, "?", 440, -5); R((1118, 1126, 1134), "pages", lambda i: rustle(.18), -6, .2); E(1142, "blank page", boing(.3), -6); E(1150, "hm", talk(.25, 130), -11, -.3)
    [E(1172 + 7 * i, "growing", creak(.16, 70 + 12 * i, 110 + 14 * i), -8) for i in range(5)]; E(1203, "giant rat", thud(45, .5), 1, 0, .1); E(1207, "giant squeak", squeak(420, 700, .4), -3); E(1216, "gasp", gasp(), -7, -.4)
    R((1256, 1289), "oink", lambda i: oink(150, .16, 2), -6, .1); gav(1291, -3); E(1300, "guards", clang(500, .2), -13, .4)
    R((1326, 1344, 1360, 1376), "quill", lambda i: pen(.4), -8, .1); E(1349, "scroll", rustle(.2), -9, .2); eek(1372, -7, .3)
    GL(1431, "top judge", -6); gav(1449, -3); E(1462, "robe", cloth(.2), -10)
    R((1494, 1506, 1521), "villagers", lambda i: talk(.35, 130 + 30 * i), -10, .4); E(1530, "gasp", gasp(), -6); E(1551, "crossed out", pen(.35), -4); E(1556, "no hearing", wood(220), -5)
    R((1574, 1580), "tap on the shoulder", lambda i: wood(420), -6); P(1584, "thought", 440, -5); [P(1588 + 4 * i, "thought", 500 + 60 * i, -8) for i in range(2)]; eek(1619, -3, .1); E(1624, "oh!", gasp(), -8, -.2)
    # fair is fair
    R((1642, 1668), "scales", lambda i: creak(.35, 80, 120), -9, .3); E(1655, "rat hops on", plop(320, .16), -6, -.4); E(1680, "lawyer", ting(1700), -6); E(1712, "even", clang(1100, .5), -7); eek(1720, -7, -.4)
    E(1753, "king", shimmer(.6), -8); E(1766, "scroll", rustle(.25), -6); E(1778, "royal seal", thud(80, .3), 0); E(1780, "seal", splat(.2), -6)
    # the evidence
    R((1806, 1816, 1826), "villainous nibbling", lambda i: nibble(3), -9, .5); E(1834, "sack", rustle(.25), -8); R(range(1852, 1868, 5), "eating the evidence", lambda i: nibble(3), -3, .4); E(1867, "empty sack", cloth(.3), -5); E(1886, "burp", urp(.45), 0, .3); R((1898, 1904, 1910), "rats laugh", lambda i: squeak(1200 + 150 * i, 1900, .1), -5, .4); gav(1914, -1)
    return C


render = lambda v: kit_sfx.render(v, cues())

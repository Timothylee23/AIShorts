# Original score in B flat for "The Penguin Who Became a General": parade-ground march with fife, horns and far too much ceremony.
from compose import *
CH = {"Bb": (46, [62, 65, 70]), "Eb": (39, [63, 67, 70]), "F7": (41, [60, 63, 69]), "Gm": (43, [62, 67, 70])}
T = [(77, 1), (77, 1), (82, 2), (81, 1), (82, 1), (77, 2), (79, 1), (82, 1), (87, 2), (86, 1), (84, 1), (82, 2), (81, 1), (84, 1), (87, 1), (84, 1), (81, 1), (79, 1), (77, 2), (82, 2), (86, 1), (84, 1), (82, 4),
     (86, 2), (82, 1), (79, 1), (82, 2), (86, 2), (87, 2), (84, 1), (82, 1), (79, 2), (82, 2), (81, 1), (82, 1), (84, 1), (87, 1), (86, 2), (84, 2), (82, 1), (81, 1), (82, 1), (84, 1), (82, 4)]
P = [("hook", 0, -9.5, "march", 0, "band", 0), ("name", 78, -10, "march", 0, "fife", 0), ("castle", 236, -11, "amb", 4, "horn", .15), ("parade", 300, -9.5, "march", 0, "band", 0), ("love", 415, -11, "amb", 4, "box", 0), ("rank", 476, -10.5, "polka", 0, "acc", 0), ("visit", 588, -10, "march", 4, "fife", 0), ("ranks", 716, -10, "strut", 0, None, .118), ("colonel", 802, -10, "march", 0, "horn", 0), ("king", 922, -11, "tabor", 4, "fife", 0), ("sword", 1020, -11.5, "amb", 0, "vibe", 0), ("read", 1118, -10.5, "clock", 0, "box", 0), ("brig", 1216, -10, "march", 0, None, 0), ("major", 1258, -9.5, "march", 0, "band", 0), ("walks", 1332, -10.5, "strut", 0, None, .14), ("fifty", 1456, -11, "sneak", 0, None, 0), ("three", 1558, -10, "polka", 0, "acc", 0), ("young", 1706, -10.5, "heist", 4, "duo", 0), ("out", 1828, -9.5, "march", 0, "band", 0)]
s = Score(T, 46 - 12, CH, ["Bb", "Eb", "F7", "Bb", "Gm", "Eb", "F7", "Bb"], P); SECTIONS = s.sections


def render():
    s.play({"brig": (1240, 1217), "major": (1292, 1259)}); s.fan(24, .7); s.up(450, .08); s.sting(570, .7, .15); s.sting(702, .85); [s.sting(f, .6 + .1 * i, .14) for i, f in enumerate((727, 749, 775))]; s.sting(856, .85); s.up(892, .06); s.fan(1000, .6); s.up(1041, .09); s.up(1066, .09); s.up(1204, .06); s.sting(1245, .85); s.sting(1298, 1.0, .35); s.wah(1412, .45); s.ouch(1528, .7); s.up(1663, .07); s.wah(1804, .5); s.fan(1837, .75); s.end(); return finish(s.k)

# Original score in G for "The Beavers Who Jumped Out of a Plane": front-porch banjo and fiddle, with a gleam in its eye.
from compose import *
CH = {"G": (43, [59, 62, 67]), "C": (36, [60, 64, 67]), "D7": (38, [60, 62, 66]), "Em": (40, [59, 64, 67])}
T = [(74, 1), (76, 1), (79, 1), (83, 1), (81, 1), (79, 1), (76, 1), (74, 1), (76, 1), (79, 1), (84, 1), (83, 1), (79, 2), (76, 2), (78, 1), (81, 1), (84, 1), (81, 1), (78, 1), (76, 1), (74, 2), (79, 1), (83, 1), (81, 1), (78, 1), (79, 4),
     (83, 2), (79, 1), (76, 1), (71, 2), (76, 2), (84, 2), (83, 1), (79, 1), (76, 2), (72, 2), (74, 1), (76, 1), (78, 1), (81, 1), (84, 2), (81, 2), (83, 1), (81, 1), (79, 1), (74, 1), (79, 4)]
P = [("hook", 0, -9.5, "hoe", 0, "country", 0), ("why", 134, -11, "none", 0, None, 0), ("houses", 178, -10, "trot", 4, "banjo", 0), ("move", 288, -10.5, "hoe", 2, "fid", 0), ("noroads", 384, -11, "sneak", 0, None, 0), ("mules", 420, -10, "polka", 0, "acc", 0), ("heter", 490, -10.5, "strut", 0, None, 0), ("chutes", 572, -10, "march", 0, "fife", 0), ("box", 672, -10.5, "heist", 0, "pluck", 0), ("weights", 780, -10.5, "sneak", 0, None, 0), ("with", 830, -11, "amb", 6, None, 0), ("name", 888, -10, "trot", 0, "banjo", 0), ("drops", 978, -9.5, "hoe", 0, "country", .112), ("ugh", 1117, -11, "strut", 0, None, .15), ("first", 1228, -10.5, "calypso", 4, "mari", .13), ("ladies", 1312, -10.5, "cool", 0, "vibe", 0), ("rain", 1352, -10, "amb", 0, "fife", .16), ("dams", 1476, -9.5, "hoe", 0, "banjo", 0), ("today", 1536, -10, "trot", 4, "fid", 0), ("tell", 1600, -10.5, "trot", 0, "banjo", .13)]
s = Score(T, 43 - 12 + 12, CH, ["G", "C", "D7", "G", "Em", "C", "D7", "G"], P); SECTIONS = s.sections


def render():
    s.play({"box": (752, 673), "with": (864, 831), "tell": (1672, 1601)}); s.sting(105, .75, .15); s.drip(146, 5); s.ouch(468, .8); s.up(543, .06); s.sting(645, .8); s.sting(760, .95); s.ouch(812, .7); s.ouch(870, .85); s.fan(949, .8); s.sting(1022, .6, .12); s.sting(1082, .6, .12); s.wah(1160, .45); s.up(1277, .07); s.up(1320, .08, s.k.vb); s.sting(1464, .85); s.up(1625, .07); s.drip(1686, 5); s.end(); return finish(s.k)

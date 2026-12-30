# Original score in F for "The Baboon Who Worked for the Railway": sunny guitar-and-marimba township bounce with train-wheel shaker.
from compose import *
CH = {"F": (41, [60, 65, 69]), "Bb": (46, [62, 65, 70]), "C7": (36, [60, 64, 70]), "Dm": (38, [62, 65, 69])}
T = [(72, 1), (77, 1), (81, 1), (77, 1), (79, 1), (77, 1), (72, 2), (74, 1), (77, 1), (82, 1), (81, 1), (79, 2), (77, 2), (76, 1), (79, 1), (82, 1), (79, 1), (81, 1), (79, 1), (76, 2), (77, 2), (81, 1), (79, 1), (77, 4),
     (81, 2), (79, 1), (77, 1), (74, 2), (77, 2), (82, 2), (81, 1), (79, 1), (77, 2), (74, 2), (76, 1), (77, 1), (79, 1), (82, 1), (81, 2), (79, 2), (81, 1), (79, 1), (77, 1), (72, 1), (77, 4)]
P = [("hook", 0, -9.5, "calypso", 0, "duo", 0), ("name", 108, -10, "trot", 4, "mari", 0), ("train", 224, -11.5, "sneak", 0, None, 0), ("legs", 331, -11.5, "amb", 4, "box", 0), ("market", 418, -10, "calypso", 0, "acc", 0), ("idea", 522, -10.5, "heist", 2, "duo", 0), ("push", 596, -10, "calypso", 4, "duo", .11), ("sweep", 653, -10, "polka", 0, "acc", 0), ("levers", 732, -11, "strut", 0, None, 0), ("toots", 826, -10.5, "trot", 0, "mari", 0), ("him", 950, -9.5, "calypso", 0, "duo", .11), ("look", 1023, -10.5, "heist", 5, None, 0), ("wave", 1094, -10, "calypso", 0, "mari", 0), ("fuss", 1132, -10.5, "sneak", 0, None, 0), ("bosses", 1167, -10.5, "march", 4, "horn", 0), ("test", 1250, -9.5, "hoe", 0, "duo", .112), ("job", 1362, -10, "polka", 4, "acc", 0), ("pay", 1401, -10.5, "calypso", 0, "duo", 0), ("nine", 1493, -10, "trot", 2, "mari", 0), ("zero", 1538, -11, "amb", 4, "vibe", 0), ("beer", 1628, -9.5, "calypso", 4, "duo", 0)]
s = Score(T, 41, CH, ["F", "Bb", "C7", "F", "Dm", "Bb", "C7", "F"], P); SECTIONS = s.sections


def render():
    s.play({"look": (1056, 1024), "test": (1338, 1251), "zero": (1626, 1539)}); s.sting(95, .9); s.up(127); s.ouch(286, .75); s.up(396, .08); s.up(558, .06); s.up(918, .07); s.sting(981, .8, .15); s.ouch(1059, .85); s.wah(1100, .4); s.roll(1222); s.sting(1341, .9, .3); s.up(1441, .06); s.sting(1518, .75, .15); s.up(1590, .09, s.k.vb); s.end(); return finish(s.k)

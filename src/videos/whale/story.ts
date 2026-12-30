// Timeline of "The Whale They Blew Up", timed to whale-short/voice/words.json (30 fps).
import { go, push } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft } from "../common/things";
export const TOTAL = 1750;
export const DEAD = 60, IDEA = 104, FEET = 175, TONS = 218, SMELL = 247, WAVES = 312, NOBODY = 372, HWY = 429, ROCKS = 525, DYN = 556, TINY = 654, GULLS = 685, HALF = 740, TWENTY = 799, SAFE = 868, QUARTER = 902, THREE = 965, TWO = 989, ONE = 1013, BOOM = 1052, BEAUTY = 1078, RAIN = 1124, RAN = 1178, SMASH = 1237, NEWCAR = 1322, NOHURT = 1379, STILL = 1470, FLOWN = 1515, FORTY = 1590, SHOVELS = 1690;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 96, ...day("beach"), cam: push(-10, [0.3, 2.4, 9.8], [0, 1.6, 0], 0.0012) },
  { a: 96, b: 143, ...day("beach", 1), cam: push(96, [0, 1.8, 5.8], [0, 1.75, 0], 0.002) },
  { a: 143, b: 272, ...day("beach"), cam: push(143, [0, 2.2, 9.6], [0, 1.75, 0], 0.001) },
  { a: 272, b: 360, ...soft("beach"), cam: push(272, [0, 2.1, 7.6], [0, 1.35, 0], 0.0014) },
  { a: 360, b: 414, ...day("beach", 1), cam: push(360, [0, 1.8, 6.4], [0, 1.4, 0], 0.002) },
  { a: 414, b: 476, ...day("road"), cam: push(414, [0, 1.9, 7.2], [0, 1.55, 0], 0.002) },
  { a: 476, b: 545, ...day("road"), cam: push(476, [0, 2.0, 7.0], [0, 1.6, 0], 0.0014) },
  { a: 545, b: 584, ...day("road"), cam: push(545, [0, 2.0, 7.4], [0, 1.7, 0], 0.002) },
  { a: 584, b: 724, ...soft("office", 1), cam: push(584, [0, 1.9, 6.0], [0, 1.75, 0], 0.001) },
  { a: 724, b: 830, ...day("beach"), cam: push(724, [0, 2.2, 9.0], [0, 1.6, 0], 0.0012) },
  { a: 830, b: 955, ...day("dune"), cam: push(830, [0, 2.4, 8.6], [0, 1.6, 0], 0.001) },
  { a: 955, b: 1046, ...day("beach", 1), cam: push(955, [0, 1.8, 5.6], [0, 1.6, 0], 0.002) },
  { a: 1046, b: 1100, ...day("beach"), cam: go(1046, 1090, [0, 2.0, 11.5], [0, 2.6, 13], [0, 2.6, 0], [0, 3.6, 0]) },
  { a: 1100, b: 1158, ...day("dune"), cam: push(1100, [0, 2.2, 7.6], [0, 1.9, 0], 0.0016) },
  { a: 1158, b: 1192, ...day("dune"), cam: push(1158, [0, 1.8, 7.4], [0, 1.4, 0], 0.002) },
  { a: 1192, b: 1300, ...day("lot"), cam: push(1192, [0.3, 2.3, 7.8], [0, 1.4, 0], 0.0012) },
  { a: 1300, b: 1358, ...day("lot"), cam: push(1300, [-0.3, 1.9, 6.4], [0, 1.3, 0], 0.0016) },
  { a: 1358, b: 1404, ...day("dune", 1), cam: push(1358, [0, 1.8, 6.4], [0, 1.6, 0], 0.002) },
  { a: 1404, b: 1486, ...soft("beach"), cam: push(1404, [0, 2.3, 9.6], [0, 1.6, 0], 0.0014) },
  { a: 1486, b: 1552, ...day("beach"), cam: go(1486, 1530, [0, 1.8, 8], [0, 1.8, 8], [0, 1.6, 0], [0, 2.5, 0]) },
  { a: 1552, b: 1660, ...morn("beach"), cam: go(1552, 1660, [0, 3.4, 11.5], [0, 4.2, 13], [0, 1.6, 0], [0, 1.4, 0]) },
  { a: 1660, b: TOTAL, ...dusk("beach"), cam: push(1660, [0, 2.0, 7.4], [0, 1.45, 0], 0.0012) },
]);
export const KICKS: [number, number][] = [[559, 0.5], [BOOM, 0.9], [RAIN, 0.2], [SMASH, 0.6]];

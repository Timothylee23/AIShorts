// Timeline of "The Penguin Who Became a General", timed to nils-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft } from "../common/things";
export const TOTAL = 1936;
export const GENERAL = 26, NAME = 114, ZOO = 180, LOVE = 450, ADOPT = 504, RANK = 546, LANCE = 570, PROMO = 702, CORP = 727, SERG = 749, MAJOR = 778, COLONEL = 856, STATUE = 908, KNIGHT = 1010, SWORD = 1041, SIDE2 = 1066, QUAL = 1204, BRIG = 1245, MG = 1300, WALKS = 1369, FIFTY = 1528, THREE = 1574, NEXT = 1663, YOUNG = 1764, PUSHUP = 1804, OUT = 1837;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 78, ...day("parade"), cam: push(-8, [0, 1.6, 6.4], [0, 1.3, 0], 0.0012) },
  { a: 78, b: 236, ...day("zoo"), cam: push(78, [0, 1.5, 6.2], [0, 1.3, 0], 0.0008) },
  { a: 236, b: 300, ...dusk("castle"), cam: push(236, [0, 2.6, 13], [0, 2.9, 0], 0.0012) },
  { a: 300, b: 415, ...dusk("castle", 1), cam: ride(300, 0, 0.35, [0, 1.9, 8.0], [0, 1.5, 0]) },
  { a: 415, b: 476, ...day("zoo", 1), cam: push(415, [0, 1.5, 5.8], [0, 1.25, 0], 0.0016) },
  { a: 476, b: 588, ...day("zoo", 1), cam: push(476, [0, 1.6, 6.2], [0, 1.3, 0], 0.0012) },
  { a: 588, b: 716, ...morn("zoo", 1), cam: push(588, [0, 1.6, 6.4], [0, 1.35, 0], 0.0012) },
  { a: 716, b: 802, ...soft("studio"), cam: push(716, [0, 1.4, 4.9], [0, 1.3, 0], 0.0012) },
  { a: 802, b: 922, ...day("zoo"), cam: push(802, [0, 1.8, 7.0], [0, 1.6, 0], 0.0012) },
  { a: 922, b: 1020, ...soft("palace", 1), cam: push(922, [0, 1.8, 6.6], [0, 1.5, 0], 0.0012) },
  { a: 1020, b: 1118, ...morn("zoo", 1), cam: push(1020, [0, 1.4, 4.6], [0, 1.2, 0], 0.0016) },
  { a: 1118, b: 1216, ...soft("palace", 1), cam: push(1118, [0, 1.7, 5.6], [0, 1.45, 0], 0.0012) },
  { a: 1216, b: 1258, ...soft("studio"), cam: push(1216, [0, 1.4, 4.9], [0, 1.3, 0], 0.002) },
  { a: 1258, b: 1332, ...day("parade"), cam: push(1258, [0, 1.6, 5.8], [0, 1.35, 0], 0.0016) },
  { a: 1332, b: 1456, ...day("parade", 1), cam: ride(1332, -1.7, 0.85, [0.2, 1.4, 5.8], [0.2, 1.05, 0]) },
  { a: 1456, b: 1558, ...soft("studio"), cam: push(1456, [0, 1.6, 5.6], [0, 1.5, 0], 0.0012) },
  { a: 1558, b: 1706, ...day("zoo", 1), cam: push(1558, [0, 1.6, 6.2], [0, 1.35, 0], 0.0008) },
  { a: 1706, b: 1828, ...morn("zoo", 1), cam: push(1706, [0, 1.3, 5.0], [0, 0.95, 0], 0.0012) },
  { a: 1828, b: TOTAL, ...day("parade"), cam: go(1828, 1920, [0, 1.6, 7.6], [0, 1.4, 6.0], [0, 1.4, 0], [0, 1.2, 0]) },
]);
export const KICKS: [number, number][] = [];

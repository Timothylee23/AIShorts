// Timeline of "The Lawyer Who Defended Rats", timed to rats-short/voice/words.json (30 fps).
import { go, push } from "../common/timing";
import { Shot, wide, day, dusk, morn, night, soft } from "../common/things";
export const TOTAL = 1930;
export const RATS = 74, EAT = 127, LAWYER = 235, NAME = 273, NOSHOW = 389, END = 441, UP1 = 479, LIVED = 517, EVERY = 620, SECOND = 691, NORATS = 767, UP2 = 807, DANGER = 902, CATS = 970, SAFE = 1062, WON = 1103, WRITTEN = 1142, GROWN = 1196, REAL = 1289, PAPER = 1357, JUDGE = 1439, PUNISH = 1530, REMIND = 1584, LAWYER2 = 1680, KING = 1753, HEAR = 1778, ATE = 1854, EVID = 1867;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 104, ...day("town", 1), cam: push(-8, [0.2, 1.7, 6.0], [0, 1.15, 0], 0.003) },
  { a: 104, b: 167, ...dusk("barn", 1), cam: push(104, [0.1, 1.3, 4.9], [0, 0.8, 0], 0.004) },
  { a: 167, b: 252, ...soft("study", 1), cam: push(167, [0, 1.8, 5.9], [0, 1.35, 0], 0.004) },
  { a: 252, b: 352, ...soft("study", 1), cam: push(252, [0.2, 1.8, 5.6], [0, 1.45, 0], 0.003) },
  { a: 352, b: 417, ...soft("court"), cam: push(352, [0.2, 2.1, 7.8], [0, 1.6, -1], 0.004) },
  { a: 417, b: 457, ...soft("court", 1), cam: push(417, [0, 2.6, 3.6], [0, 2.5, -2.4], 0.005) },
  { a: 457, b: 512, ...soft("court", 1), cam: push(457, [-0.1, 1.8, 6.2], [0, 1.45, 0], 0.004) },
  { a: 512, b: 573, ...day("field"), cam: push(512, [0, 3.4, 9.4], [0, 0.9, 0], 0.004) },
  { a: 573, b: 658, ...day("field", 1), cam: push(573, [0.2, 1.8, 6.6], [0, 1.2, 0], 0.003) },
  { a: 658, b: 752, ...morn("church"), cam: push(658, [0, 2.2, 8.2], [0, 1.9, 0], 0.003) },
  { a: 752, b: 796, ...dusk("court"), cam: push(752, [0, 1.2, 4.6], [0, 0.85, 0], 0.005) },
  { a: 796, b: 832, ...soft("court", 1), cam: push(796, [0, 1.8, 5.2], [0, 1.45, 0], 0.005) },
  { a: 832, b: 927, ...night("road"), cam: push(832, [0.3, 1.5, 5.8], [0, 1.0, 0], 0.003) },
  { a: 927, b: 987, ...dusk("town", 1), cam: push(927, [0, 1.4, 5.6], [0, 0.95, 0], 0.004) },
  { a: 987, b: 1082, ...soft("court", 1), cam: push(987, [0, 1.8, 6.7], [0, 1.35, 0], 0.003) },
  { a: 1082, b: 1167, ...soft("study", 1), cam: push(1082, [0, 1.9, 6.0], [0, 1.6, 0], 0.003) },
  { a: 1167, b: 1245, ...day("town", 1), cam: push(1167, [0, 1.8, 7.4], [0, 1.4, 0], 0.002) },
  { a: 1245, b: 1303, ...soft("court"), cam: push(1245, [0.1, 2.0, 7.2], [0, 1.55, -0.6], 0.004) },
  { a: 1303, b: 1390, ...night("study", 1), cam: push(1303, [0, 1.8, 6.1], [0, 1.4, 0], 0.003) },
  { a: 1390, b: 1475, ...soft("court"), cam: push(1390, [0, 2.8, 5.0], [0, 2.5, -2.4], 0.004) },
  { a: 1475, b: 1569, ...soft("town", 1), cam: push(1475, [0, 1.8, 7.0], [0, 1.3, 0], 0.003) },
  { a: 1569, b: 1636, ...soft("study", 1), cam: push(1569, [0, 1.9, 5.6], [0, 1.65, 0], 0.004) },
  { a: 1636, b: 1732, ...soft("court", 1), cam: push(1636, [0, 1.9, 7.8], [0, 1.6, 0], 0.003) },
  { a: 1732, b: 1795, ...morn("throne", 1), cam: push(1732, [0, 2.0, 6.2], [0, 1.6, 0], 0.004) },
  { a: 1795, b: TOTAL, ...dusk("barn", 1), cam: go(1795, 1920, [0.1, 1.9, 6.6], [0, 1.6, 5.8], [0, 1.3, 0], [0, 1.0, 0]) },
]);
export const KICKS: [number, number][] = [[END, 0.4], [GROWN + 6, 0.3]];

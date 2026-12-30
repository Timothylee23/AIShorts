// Timeline of "The Sheep Who Skipped Six Haircuts", timed to shrek-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft, night } from "../common/things";
export const TOTAL = 1602;
export const HID = 50, YEARS6 = 82, NZ = 142, TRIM = 256, MISSING = 318, FOUND = 390, MOUNT = 415, HUGE = 444, SEE = 486, OGRE = 551, SHREK = 588, SIX = 630, ALL = 674, WATCH = 757, LIVE = 805, TWENTY = 861, SIXTY = 903, TEN = 978, SUITS = 1020, TWENTY2 = 1046, STAR = 1098, PM = 1147, BERG = 1255, MONEY = 1324, SIXTEEN = 1385, PUT = 1464, FAMOUS = 1540;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 108, ...soft("cave"), cam: push(-8, [0.2, 1.4, 6.0], [0, 1.25, 0], 0.0014) },
  { a: 108, b: 164, ...day("farm"), cam: push(108, [0, 2.0, 8.2], [0, 1.6, 0], 0.0014) },
  { a: 164, b: 272, ...day("pen"), cam: push(164, [0, 1.8, 7.0], [0, 1.25, 0], 0.001) },
  { a: 272, b: 340, ...dusk("pen"), cam: push(272, [0, 1.9, 6.8], [0, 1.5, 0], 0.0014) },
  { a: 340, b: 427, ...morn("mount"), cam: push(340, [0, 1.9, 7.2], [0, 1.5, 0], 0.0014) },
  { a: 427, b: 506, ...morn("mount"), cam: push(427, [0, 1.6, 6.2], [0, 1.2, 0], 0.0014) },
  { a: 506, b: 566, ...morn("mount", 1), cam: push(506, [0, 1.5, 5.4], [0, 1.4, 0], 0.0016) },
  { a: 566, b: 608, ...day("mount", 1), cam: push(566, [0, 1.4, 5.0], [0, 1.4, 0], 0.002) },
  { a: 608, b: 701, ...soft("shed", 1), cam: push(608, [0, 1.8, 6.2], [0, 1.6, 0], 0.0012) },
  { a: 701, b: 782, ...day("pen"), cam: push(701, [0, 1.9, 7.4], [0, 1.5, 0], 0.0014) },
  { a: 782, b: 845, ...soft("shed"), cam: push(782, [0, 1.7, 6.2], [0, 1.5, 0], 0.0014) },
  { a: 845, b: 880, ...soft("stage", 1), cam: push(845, [0, 1.7, 6.0], [0, 1.4, 0], 0.002) },
  { a: 880, b: 935, ...soft("stage", 1), cam: push(880, [0, 1.8, 6.0], [0, 1.4, 0], 0.0016) },
  { a: 935, b: 994, ...soft("shed", 1), cam: push(935, [0, 1.8, 6.6], [0, 1.5, 0], 0.0014) },
  { a: 994, b: 1072, ...day("farm"), cam: go(994, 1072, [-0.4, 2.0, 8.0], [0.3, 2.2, 8.8], [0, 1.55, 0], [0, 1.6, 0]) },
  { a: 1072, b: 1137, ...night("carpet"), cam: ride(1072, -0.7, 0.5, [0, 1.6, 6.6], [0.2, 1.4, 0]) },
  { a: 1137, b: 1172, ...soft("hall", 1), cam: push(1137, [0, 1.6, 5.8], [0, 1.45, 0], 0.002) },
  { a: 1172, b: 1290, ...day("berg"), cam: go(1172, 1290, [0.4, 2.6, 8.0], [-0.3, 2.9, 9.6], [0, 1.9, 0], [0, 2.0, 0]) },
  { a: 1290, b: 1360, ...soft("hall", 1), cam: push(1290, [0, 1.7, 6.2], [0, 1.4, 0], 0.0014) },
  { a: 1360, b: 1411, ...morn("farm", 1), cam: push(1360, [0, 1.6, 5.8], [0, 1.3, 0], 0.0016) },
  { a: 1411, b: 1507, ...soft("home", 1), cam: push(1411, [0, 1.7, 6.0], [0, 1.45, 0], 0.0012) },
  { a: 1507, b: TOTAL, ...day("farm", 1), cam: push(1507, [0, 1.5, 5.6], [0, 1.3, 0], 0.0014) },
]);
export const KICKS: [number, number][] = [];

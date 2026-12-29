// Timeline of "The Robot That Was Just a Guy", timed to turk-short/voice/words.json (30 fps).
import { go, push } from "../common/timing";
import { Shot, wide, day, dusk, morn, night, soft } from "../common/things";
export const TOTAL = 1952;
export const BEAT = 76, NAME = 153, EMPRESS = 200, WOOD = 274, CAB = 327, OPEN = 377, GEARS = 425, ARM = 470, MOVE = 493, AMERICA = 562, YEARS = 582, FRANK = 632, NAP = 742, CHEAT = 826, ILLEGAL = 861, BACK = 914, AWAY = 990, THIRD = 1037, SWEPT = 1071, HILAR = 1154, HOW = 1188, GUY = 1236, SLIDE = 1322, SLIP = 1349, DOOR = 1389, CANDLE = 1437, MAGNETS = 1465, FIRE = 1623, SECRET = 1706, COMP = 1765, BEATS = 1792, NOBODY = 1866, BOX = 1887;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 122, ...soft("palace", 1), cam: push(-8, [0.35, 2.3, 7.2], [0.28, 1.4, 0], 0.001) },
  { a: 122, b: 242, ...morn("throne", 1), cam: push(122, [0, 1.9, 7.2], [0, 1.45, 0], 0.001) },
  { a: 242, b: 346, ...soft("palace", 1), cam: go(242, 344, [-1.6, 2.4, 5.6], [0.9, 2.2, 6.2], [0, 1.55, 0], [0, 1.25, 0]) },
  { a: 346, b: 455, ...soft("palace", 1), cam: push(346, [0, 1.6, 6.6], [0, 1.15, 0], 0.001) },
  { a: 455, b: 510, ...soft("palace", 1), cam: push(455, [0.6, 2.6, 4.2], [0.05, 1.35, -0.1], 0.002) },
  { a: 510, b: 617, ...soft("plain"), cam: push(510, [0, 2.0, 7.0], [0, 1.95, 0], 0.0006) },
  { a: 617, b: 668, ...soft("salon", 1), cam: push(617, [0.35, 2.1, 7.2], [0.28, 1.4, 0], 0.001) },
  { a: 668, b: 765, ...dusk("salon", 1), cam: push(668, [0.35, 2.1, 7.2], [0.28, 1.4, 0], 0.001) },
  { a: 765, b: 840, ...dusk("salon", 1), cam: push(765, [0.75, 1.9, 5.7], [0.6, 1.6, 0], 0.001) },
  { a: 840, b: 934, ...dusk("salon", 1), cam: push(840, [0.5, 2.4, 6.8], [0.3, 1.4, 0], 0.001) },
  { a: 934, b: 1013, ...dusk("salon", 1), cam: push(934, [0.5, 2.4, 6.8], [0.3, 1.4, 0], 0.001) },
  { a: 1013, b: 1125, ...dusk("salon", 1), cam: push(1013, [0.5, 2.4, 6.8], [0.3, 1.4, 0], 0.001) },
  { a: 1125, b: 1176, ...dusk("salon", 1), cam: push(1125, [0.7, 1.8, 6.1], [0.5, 1.5, 0], 0.001) },
  { a: 1176, b: 1216, ...soft("plain", 1), cam: push(1176, [0, 1.9, 6.0], [0, 1.65, 0], 0.002) },
  { a: 1216, b: 1272, ...soft("palace", 1), cam: go(1216, 1262, [0, 1.6, 6.2], [0, 1.2, 4.6], [0, 1.3, 0], [0, 1.05, 0]) },
  { a: 1272, b: 1417, ...soft("palace", 1), cam: push(1272, [0, 1.2, 6.0], [0, 1.1, 0], 0.0006) },
  { a: 1417, b: 1545, ...night("palace", 1), cam: push(1417, [0.1, 1.2, 5.0], [0, 1.05, 0], 0.0006) },
  { a: 1545, b: 1642, ...night("museum"), cam: push(1545, [0, 1.8, 7.0], [0, 1.4, 0], 0.002) },
  { a: 1642, b: 1743, ...soft("study", 1), cam: push(1642, [0, 1.8, 6.9], [0, 1.6, 0], 0.001) },
  { a: 1743, b: 1833, ...soft("office", 1), cam: push(1743, [0.15, 1.9, 7.0], [0.05, 1.4, 0], 0.001) },
  { a: 1833, b: TOTAL, ...dusk("office", 1), cam: go(1833, 1948, [0.2, 1.8, 5.6], [0.7, 1.5, 4.4], [0.1, 1.35, 0], [0.75, 1.35, 0]) },
]);
export const KICKS: [number, number][] = [[SWEPT + 6, 0.4], [GUY, 0.3]];

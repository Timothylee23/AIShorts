// Timeline of "The Phones That Wouldn't Stop Washing Up", timed to phones-short/voice/words.json (30 fps).
import { go, push } from "../common/timing";
import { Shot, wide, day, deep, dusk, morn, night, soft } from "../common/things";
export const TOTAL = 1992;
export const RING = 134, NAME = 166, HIT80 = 252, SAND = 289, PIN = 331, FACE = 390, DIAL = 413, CORD = 438, MORE = 557, TWOH = 634, WHO = 687, BOX = 768, NEWS = 906, KNOW = 961, FOUND = 1091, HUND = 1158, LOWT = 1217, JAM = 1290, CLIMB = 1357, P23 = 1452, GONE = 1572, STILL = 1729, RING2 = 1841, DONT = 1888, MONDAY = 1929;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 62, ...day("beach", 1), cam: push(-8, [0.2, 1.3, 4.6], [0, 0.6, -0.4], 0.004) },
  { a: 62, b: 128, ...day("beach"), cam: push(62, [0.4, 3.2, 9.6], [0, 0.9, -2], 0.003) },
  { a: 128, b: 210, ...day("beach", 1), cam: push(128, [0, 0.85, 3.0], [0, 0.55, 0], 0.003) },
  { a: 210, b: 270, ...soft("room80", 1), cam: push(210, [0.2, 1.7, 6.4], [0, 1.25, 0], 0.004) },
  { a: 270, b: 323, ...day("beach"), cam: push(270, [-0.4, 2.2, 6.6], [0, 0.6, -1], 0.004) },
  { a: 323, b: 384, ...soft("plain"), cam: push(323, [0, 2.0, 7.0], [0, 1.9, 0], 0.005) },
  { a: 384, b: 498, ...day("beach", 1), cam: push(384, [0, 3.0, 3.9], [0, 0.2, 0.25], 0.0015) },
  { a: 498, b: 574, ...day("beach"), cam: push(498, [0.2, 2.3, 8.4], [0, 1.1, -0.6], 0.003) },
  { a: 574, b: 672, ...soft("hall", 1), cam: push(574, [0, 2.2, 7.6], [0, 1.5, 0], 0.003) },
  { a: 672, b: 745, ...soft("beach"), cam: push(672, [0, 1.9, 7.2], [0, 1.45, 0], 0.003) },
  { a: 745, b: 837, ...deep("seabed"), cam: push(745, [0.6, 2.4, 8.8], [0, 1.4, 0], 0.004) },
  { a: 837, b: 931, ...soft("farm", 1), cam: push(837, [-0.2, 1.9, 7.2], [0, 1.45, 0], 0.003) },
  { a: 931, b: 1000, ...soft("farm", 1), cam: push(931, [0, 1.8, 4.9], [0, 1.65, 0], 0.005) },
  { a: 1000, b: 1108, ...night("cliff"), cam: go(1000, 1108, [-0.6, 2.6, 10.5], [0.3, 2.3, 8.6], [-0.4, 2.0, 0], [0.5, 1.7, 0]) },
  { a: 1108, b: 1249, ...day("cliff"), cam: push(1108, [0, 3.0, 12.4], [0, 2.8, 0], 0.0025) },
  { a: 1249, b: 1328, ...dusk("cave"), cam: push(1249, [0.3, 1.9, 7.6], [0, 1.5, -1], 0.004) },
  { a: 1328, b: 1413, ...day("cliff"), cam: push(1328, [0.2, 2.6, 9.4], [0.1, 1.7, 0], 0.004) },
  { a: 1413, b: 1537, ...dusk("cave", 1), cam: push(1413, [0, 2.1, 7.9], [0, 1.4, 0], 0.003) },
  { a: 1537, b: 1590, ...dusk("cave", 1), cam: push(1537, [0, 1.6, 6.4], [0, 1.2, -1], 0.005) },
  { a: 1590, b: 1706, ...day("open"), cam: push(1590, [0.4, 1.8, 7.0], [0, 0.8, 0], 0.003) },
  { a: 1706, b: 1804, ...soft("beach"), cam: push(1706, [0, 1.9, 7.4], [0, 1.2, 0], 0.003) },
  { a: 1804, b: 1884, ...dusk("beach", 1), cam: push(1804, [0, 1.5, 6.0], [0, 1.0, 0], 0.004) },
  { a: 1884, b: TOTAL, ...dusk("beach", 1), cam: push(1884, [0, 1.2, 4.5], [0, 0.95, 0], 0.003) },
]);
export const KICKS: [number, number][] = [[1048, 0.4], [TWOH, 0.4], [JAM, 0.3]];

// Timeline of "The Beavers Who Jumped Out of a Plane", timed to beavers-short/voice/words.json (30 fps).
import { at, go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft } from "../common/things";
export const TOTAL = 1746;
export const THREW = 58, OUTOF = 105, REASON = 160, HOUSES = 209, TOO = 280, MOVE = 331, NOROADS = 399, MULES = 441, HATED = 468, HETER = 542, IDEA = 558, CHUTES = 645, BOX = 706, POP = 736, HIT = 760, WEIGHTS = 813, WITH = 870, NAMED = 949, DROP1 = 994, CLIMB = 1023, CAUGHT = 1048, DROP2 = 1068, AGAIN = 1104, SAW = 1158, CRAWL = 1188, SEAT = 1277, LADIES = 1320, DOWN = 1398, MADE = 1464, DAMS = 1512, TODAY = 1578, TELL = 1625, NOBODY = 1676;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 134, ...day("sky"), cam: (f) => ({ pos: [0.4, 0.6 - 0.012 * f, 11.5], look: [0, 0.4 - 0.014 * f, 0], fov: 42 }) },
  { a: 134, b: 178, ...day("lake", 1), cam: push(134, [0, 1.2, 4.6], [0, 0.95, 0], 0.0016) },
  { a: 178, b: 288, ...day("lake"), cam: push(178, [0.2, 2.2, 8.6], [0, 1.4, 0], 0.0012) },
  { a: 288, b: 384, ...morn("peaks"), cam: go(288, 384, [-1.2, 3.4, 11], [1.0, 3.8, 10], [0, 2.8, 0], [0, 3.0, 0]) },
  { a: 384, b: 420, ...morn("peaks"), cam: push(384, [0, 2.2, 8], [0, 1.9, 0], 0.0016) },
  { a: 420, b: 490, ...day("trail"), cam: push(420, [0, 1.7, 7.0], [0, 1.3, 0], 0.0016) },
  { a: 490, b: 572, ...soft("shed", 1), cam: push(490, [0, 1.8, 6.0], [0, 1.5, 0], 0.0012) },
  { a: 572, b: 672, ...soft("shed"), cam: push(572, [0, 2.1, 7.2], [0, 1.6, 0], 0.0012) },
  { a: 672, b: 780, ...soft("shed", 1), cam: push(672, [0, 1.9, 5.8], [0, 1.45, 0], 0.0012) },
  { a: 780, b: 830, ...day("field"), cam: push(780, [0, 2.2, 8.6], [0, 2.0, 0], 0.0016) },
  { a: 830, b: 888, ...day("field", 1), cam: push(830, [0, 1.4, 5.0], [0, 1.0, 0], 0.002) },
  { a: 888, b: 978, ...morn("field", 1), cam: push(888, [0, 1.4, 4.8], [0, 1.15, 0], 0.0012) },
  { a: 978, b: 1012, ...day("sky"), cam: push(978, [0, 0.4, 8], [0, 0.4, 0], 0.0016) },
  { a: 1012, b: 1117, ...day("field"), cam: push(1012, [0, 2.0, 8.0], [0, 1.7, 0], 0.0012) },
  { a: 1117, b: 1228, ...day("field", 1), cam: push(1117, [0, 1.5, 6.4], [0, 1.05, 0], 0.0012) },
  { a: 1228, b: 1352, ...soft("cabin", 1), cam: push(1228, [0, 1.7, 6.2], [0, 1.35, 0], 0.0008) },
  { a: 1352, b: 1476, ...day("valley"), cam: (f) => ({ pos: [0.2, 4.6 - 0.006 * (f - 1352), 13.5], look: [0, 3.9 - 0.006 * (f - 1352), 0], fov: 42 }) },
  { a: 1476, b: 1536, ...day("pond"), cam: push(1476, [0, 1.8, 6.8], [0, 1.1, 0], 0.0016) },
  { a: 1536, b: 1600, ...morn("pond"), cam: (f) => { const x = at(f, 1536, -0.5, 0.45); return { pos: [x, 2.6, 9.4], look: [x, 1.5, 0], fov: 42 }; } },
  { a: 1600, b: TOTAL, ...dusk("fire", 1), cam: push(1600, [0, 1.5, 5.8], [0, 1.15, 0], 0.0012) },
]);
void ride;
export const KICKS: [number, number][] = [[HIT, 0.35], [812, 0.4], [1020, 0.25], [1082, 0.2]];

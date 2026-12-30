// Timeline of "The Pigs Who Escaped", timed to tamworth-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft, night } from "../common/things";
export const TOTAL = 1872;
export const TWO = 23, BACON = 83, NOTTO = 118, BRO = 163, SIS = 181, FIVEM = 200, TRUCK = 248, HOUSE = 272, TOWN = 311, OFF = 360, FENCE = 400, RAN = 418, RIVER = 475, SWAM = 500, BUSH = 590, NAMES = 626, OUTLAW = 688, CRAZY = 749, HUNDRED = 784, USA = 873, JAPAN = 901, OWNER = 935, BACK = 972, STILLB = 1016, SIDE = 1090, WEEK = 1132, NOBODY = 1154, SPOT = 1211, GARDEN = 1245, SNACK = 1269, DOGS = 1312, FOUND = 1344, SHOT = 1375, DART = 1398, BOUNCE = 1426, BOUGHT = 1500, SAVED = 1530, RETIRE = 1572, TWELVE = 1654, MOVIE = 1693, MAN = 1782, NOBACON = 1812;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 143, ...day("lane"), cam: push(-8, [0, 1.7, 6.8], [0, 1.3, 0], 0.001) },
  { a: 143, b: 230, ...morn("field", 1), cam: push(143, [0, 1.6, 6.0], [0, 1.3, 0], 0.0014) },
  { a: 230, b: 331, ...soft("yard"), cam: push(230, [0, 2.2, 11], [0, 1.6, 0], 0.0012) },
  { a: 331, b: 439, ...soft("fence"), cam: push(331, [0, 1.8, 7.2], [0, 1.2, 0], 0.0012) },
  { a: 439, b: 484, ...day("bank"), cam: push(439, [0, 1.8, 6.4], [0, 1.2, 0], 0.002) },
  { a: 484, b: 529, ...day("river"), cam: ride(484, -1.1, 1.3, [0, 1.7, 6.2], [0.1, 0.9, 0]) },
  { a: 529, b: 601, ...day("wood"), cam: push(529, [0, 1.7, 6.8], [0, 1.2, 0], 0.0014) },
  { a: 601, b: 711, ...dusk("wall", 1), cam: push(601, [0, 1.8, 5.8], [0, 1.7, 0], 0.0012) },
  { a: 711, b: 773, ...day("town"), cam: push(711, [0, 1.8, 7.0], [0, 1.6, 0], 0.0016) },
  { a: 773, b: 838, ...day("field"), cam: push(773, [0, 1.9, 7.6], [0, 1.5, 0], 0.0014) },
  { a: 838, b: 919, ...day("field"), cam: push(838, [0, 1.8, 6.8], [0, 1.6, 0], 0.0014) },
  { a: 919, b: 1041, ...soft("yard", 1), cam: push(919, [0, 1.7, 5.4], [0, 1.6, 0], 0.0012) },
  { a: 1041, b: 1117, ...day("town"), cam: push(1041, [0, 1.9, 7.2], [0, 1.6, 0], 0.0014) },
  { a: 1117, b: 1183, ...day("wood"), cam: push(1117, [0, 1.8, 7.0], [0, 1.4, 0], 0.0014) },
  { a: 1183, b: 1283, ...morn("garden"), cam: push(1183, [0, 1.6, 6.2], [0, 1.2, 0], 0.0014) },
  { a: 1283, b: 1360, ...day("wood"), cam: push(1283, [0, 1.5, 6.2], [0, 1.0, 0], 0.0014) },
  { a: 1360, b: 1458, ...day("wood", 1), cam: push(1360, [0, 1.6, 6.2], [0, 1.2, 0], 0.0012) },
  { a: 1458, b: 1561, ...soft("yard", 1), cam: push(1458, [0, 1.8, 6.4], [0, 1.5, 0], 0.0014) },
  { a: 1561, b: 1679, ...day("park"), cam: push(1561, [0, 1.9, 7.4], [0, 1.45, 0], 0.001) },
  { a: 1679, b: 1738, ...night("cinema"), cam: push(1679, [0, 1.9, 7.0], [0, 1.9, 0], 0.0016) },
  { a: 1738, b: TOTAL, ...soft("kitchen", 1), cam: push(1738, [0, 1.7, 5.6], [0, 1.45, 0], 0.0014) },
]);
export const KICKS: [number, number][] = [[FENCE, 0.2]];

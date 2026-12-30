// Timeline of "The Cat on the Airship", timed to kiddo-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft, deep } from "../common/things";
export const TOTAL = 1866;
export const CAT = 112, BUILDING = 196, KIDDO = 298, ASKED = 330, OFF = 383, CRAZY = 392, HOWL = 427, CRIED = 444, RAN = 459, STAND = 540, RADIO = 606, NOCRAFT = 636, WORDS = 738, ROY = 767, SAY = 850, BAG = 905, BOAT = 945, ROUGH = 992, UP = 1022, LIKED = 1090, SUN = 1128, WASH = 1144, STORMS = 1240, BARO = 1262, DIED = 1306, WRONG = 1360, SHIP = 1426, JUMP = 1464, CATTOO = 1520, FARTHER = 1592, FAMOUS = 1680, DAUGHTER = 1736, NEVER = 1801;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 94, ...morn("sky"), cam: go(0, 94, [-1.0, -0.6, 16], [0.6, -0.8, 14], [0, -0.5, 0], [0.2, -0.6, 0]) },
  { a: 94, b: 145, ...morn("cabin", 1), cam: push(94, [0, 1.2, 4.6], [0, 1.0, 0], 0.003) },
  { a: 145, b: 268, ...day("field"), cam: go(145, 268, [0, 1.8, 13], [0, 2.4, 16], [0, 2.8, 0], [0, 3.4, 0]) },
  { a: 268, b: 352, ...day("dock", 1), cam: push(268, [0, 1.4, 5.0], [0, 1.15, 0], 0.0014) },
  { a: 352, b: 416, ...day("cabin", 1), cam: push(352, [0, 1.6, 5.8], [0, 1.4, 0], 0.002) },
  { a: 416, b: 521, ...day("cabin", 1), cam: push(416, [0, 1.6, 6.0], [0, 1.45, 0], 0.001) },
  { a: 521, b: 569, ...day("cabin", 1), cam: push(521, [0, 1.6, 5.2], [0, 1.5, 0], 0.002) },
  { a: 569, b: 713, ...soft("sky"), cam: go(569, 713, [0.8, -0.8, 14], [-0.4, -1.0, 11.5], [0, -0.4, 0], [0, -0.8, 0]) },
  { a: 713, b: 759, ...soft("cabin", 1), cam: push(713, [0, 1.6, 5.4], [0, 1.5, 0], 0.002) },
  { a: 759, b: 880, ...day("cabin", 1), cam: push(759, [0, 1.7, 5.8], [0, 1.65, 0], 0.001) },
  { a: 880, b: 967, ...soft("swell"), cam: push(880, [0, 2.6, 9.4], [0, 2.5, 0], 0.0012) },
  { a: 967, b: 1043, ...soft("swell"), cam: push(967, [0, 2.4, 9.0], [0, 2.4, 0], 0.0014) },
  { a: 1043, b: 1105, ...day("cabin", 1), cam: push(1043, [0, 1.3, 4.6], [0, 1.0, 0], 0.002) },
  { a: 1105, b: 1175, ...morn("deck", 1), cam: push(1105, [0, 1.4, 4.6], [0, 1.05, 0], 0.0014) },
  { a: 1175, b: 1288, ...soft("cabin", 1), cam: push(1175, [0, 1.6, 5.6], [0, 1.45, 0], 0.001) },
  { a: 1288, b: 1384, ...dusk("sky"), cam: go(1288, 1384, [0, -0.6, 15], [0, -0.6, 16.5], [0, -0.4, 0], [0, -0.4, 0]) },
  { a: 1384, b: 1510, ...morn("sea"), cam: go(1384, 1510, [-0.4, 3.0, 17], [0.2, 2.6, 13], [0, 2.8, 0], [0, 1.8, 0]) },
  { a: 1510, b: 1535, ...morn("sea", 1), cam: push(1510, [0, 1.3, 4.4], [0, 0.9, 0], 0.003) },
  { a: 1535, b: 1652, ...soft("office", 1), cam: push(1535, [0, 1.9, 6.0], [0, 1.85, 0], 0.001) },
  { a: 1652, b: 1758, ...day("home"), cam: push(1652, [0, 1.6, 6.2], [0, 1.4, 0], 0.0014) },
  { a: 1758, b: TOTAL, ...dusk("home", 1), cam: push(1758, [0, 1.5, 5.2], [0, 1.3, 0], 0.0014) },
]);
void ride; void deep;
export const KICKS: [number, number][] = [[UP, 0.2]];

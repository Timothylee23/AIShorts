// Timeline of "The War Over a Pig", timed to pig-short/voice/words.json (30 fps).
import type { Shot } from "../common/base";
import { DAY, DAWNY, DUSK, NIGHT, SOFT, at, go, push } from "../common/timing";
export * from "../common/timing";
export const TOTAL = 2196;

// ---------------- moments ----------------
export const PLANT = [213, 224], FORK = 351, GLANCE = 480, CAUGHT = 614, BANG = 722, NEWS = 774, COIN = 839, WANT = 884, CAMPS = [1632, 1655], TOAST = 1767, TAPE = 1808, PICK = 1911, RISE = 1962, OWN = 2150;
/** hoisting height 0..1 of the British flag in the park */
export const hoist = (f: number) => Math.max(0, Math.min(1, (f - 2010) / 82));

// ---------------- shots ----------------
const day = { dawn: 1, mood: DAY, az: 130 }, soft = { dawn: 1, mood: SOFT, az: 130 }, morn = { dawn: 1, mood: DAWNY, az: 130 }, dusk = { dawn: 1, mood: DUSK, az: 125 };
void NIGHT; void at;
export const SHOTS: Shot[] = [
  { a: 0, b: 98, set: "hill", ...day, cam: go(-20, 96, [-3.6, 1.7, 11.5], [0, 2.0, 10.2], [-2.6, 1.7, 0], [0, 1.6, 0]) },            // 1 America and Britain almost went to war
  { a: 98, b: 127, set: "hill", ...day, cam: push(98, [0.5, 1.15, 5.4], [0.05, 0.85, 0], 0.006), blur: 2 },                       // 2 over a pig
  { a: 127, b: 206, set: "isle", ...day, cam: push(127, [0.5, 21, 38], [0, 1.6, 0.5], 0.002) },                                   // 3 San Juan Island
  { a: 206, b: 266, set: "hill", ...day, cam: push(206, [0, 1.7, 9.4], [0, 2.0, 0], 0.003), blur: 1 },                            // 4 both countries thought they owned
  { a: 266, b: 349, set: "map", ...day, cam: push(266, [0, 22, 15], [0, 0, 0.6], 0.002) },                                        // 5 the middle of the channel
  { a: 349, b: 388, set: "map", ...day, cam: push(349, [0, 15, 9.5], [0, 0, 0.3], 0.003) },                                       // 6 there were two channels
  { a: 388, b: 471, set: "farm", ...day, cam: push(388, [0.8, 2.6, 13], [0, 1.9, -1], 0.002) },                                   // 7 American farmers and British sheep
  { a: 471, b: 525, set: "farm", ...day, cam: push(471, [0.1, 1.5, 6.8], [0, 1.25, 0], 0.003), blur: 2 },                         // 8 tried to ignore each other
  { a: 525, b: 607, set: "farm", ...morn, cam: push(525, [-0.6, 1.9, 10], [-0.6, 1.9, -3], 0.0025) },                             // 9 Lyman Cutlar
  { a: 607, b: 674, set: "farm", ...morn, cam: push(607, [0.5, 1.35, 6.6], [0.05, 1.15, 0], 0.003), blur: 1.5 },                  // 10 a pig eating his potatoes
  { a: 674, b: 712, set: "farm", ...morn, cam: push(674, [0.4, 1.0, 4.4], [0.35, 0.8, 0], 0.004), blur: 3 },                      // 11 it wasn't the first time
  { a: 712, b: 742, set: "farm", ...morn, cam: push(712, [-0.2, 1.7, 6.2], [0, 1.6, 0], 0.004), blur: 2 },                        // 12 so he shot it
  { a: 742, b: 817, set: "post", ...soft, cam: push(742, [0.7, 1.9, 10], [0.1, 2.2, -1], 0.0025) },                               // 13 the British company next door
  { a: 817, b: 869, set: "fence", ...soft, cam: push(817, [-0.2, 1.7, 7.4], [0, 1.65, 0], 0.003), blur: 2 },                      // 14 ten dollars
  { a: 869, b: 912, set: "fence", ...soft, cam: push(869, [0.5, 1.8, 7.4], [0.1, 2.0, 0], 0.003), blur: 2 },                      // 15 a hundred
  { a: 912, b: 1013, set: "fence", ...soft, cam: push(912, [-0.5, 1.75, 7.6], [-0.1, 2.1, 0], 0.002), blur: 2 },                  // 16 it was eating my potatoes
  { a: 1013, b: 1106, set: "fence", ...soft, cam: push(1013, [0.5, 1.75, 7.6], [0.1, 2.1, 0], 0.002), blur: 2 },                  // 17 keep your potatoes out of my pig
  { a: 1106, b: 1182, set: "hill", ...day, cam: push(1106, [1.4, 1.5, 11], [0, 1.9, -1], 0.0025) },                               // 18 sixty-six soldiers
  { a: 1182, b: 1222, set: "bay", ...day, cam: push(1182, [2.0, 3.0, 27], [0, 5.6, -8], 0.003) },                                 // 19 Britain sent warships
  { a: 1222, b: 1305, set: "bay", ...day, cam: push(1222, [0, 7.4, 26], [0, 4.4, -8], 0.002) },                                   // 20 five ships and two thousand men
  { a: 1305, b: 1386, set: "hill", ...day, cam: push(1305, [-0.6, 1.9, 10.4], [0, 1.9, 0], 0.0025) },                             // 21 461 Americans
  { a: 1386, b: 1429, set: "grave", ...dusk, cam: push(1386, [0.5, 1.3, 5.6], [0, 0.95, 0], 0.004), blur: 1.5 },                  // 22 and one dead pig
  { a: 1429, b: 1512, set: "bay", ...day, cam: push(1429, [0.4, 1.9, 8.6], [0, 2.15, 0], 0.0025), blur: 1.2 },                    // 23 the admiral refused to fight
  { a: 1512, b: 1596, set: "bay", ...day, cam: push(1512, [-0.3, 1.8, 7.2], [0, 2.05, 0], 0.0025), blur: 2 },                     // 24 a squabble about a pig
  { a: 1596, b: 1688, set: "isle", ...day, cam: push(1596, [0, 19, 33], [0, 1.8, 0.4], 0.0022) },                               // 25 each side built a camp
  { a: 1688, b: 1734, set: "hill", ...soft, cam: push(1688, [0.2, 1.4, 6.8], [0, 1.3, 0], 0.003), blur: 2 },                      // 26 for twelve years
  { a: 1734, b: 1784, set: "party", ...day, cam: push(1734, [0.3, 2.2, 8.2], [0, 1.6, 0], 0.003), blur: 1.5 },                    // 27 visited on holidays
  { a: 1784, b: 1825, set: "party", ...day, cam: push(1784, [0.5, 1.9, 9.8], [0, 1.6, 0], 0.003), blur: 1 },                      // 28 sports days
  { a: 1825, b: 1897, set: "hall", ...soft, cam: push(1825, [0.4, 2.2, 10.4], [0, 2.4, -1], 0.0025) },                            // 29 the Emperor of Germany
  { a: 1897, b: 1938, set: "hall", ...soft, cam: push(1897, [-0.4, 2.0, 8.8], [0, 2.0, 0], 0.003) },                              // 30 he picked America
  { a: 1938, b: 1999, set: "grave", ...morn, cam: push(1938, [0.3, 1.8, 7.8], [0, 1.85, 0], 0.003), blur: 1 },                     // 31 total casualties
  { a: 1999, b: 2110, set: "park", ...day, cam: push(1999, [1.4, 2.2, 13], [0.85, 3.7, 0], 0.0018) },                            // 32 rangers raise the British flag
  { a: 2110, b: TOTAL, set: "park", ...day, cam: push(2110, [0.35, 1.6, 8.9], [0.28, 1.45, 1.4], 0.0022), blur: 1.2, focus: [0, 1.2, 1.4] }, // 33 nobody raised one for the pig
];
export const KICKS: [number, number][] = [[PLANT[0], 0.5], [PLANT[1], 0.6], [BANG, 1.3], [CAMPS[0], 0.4], [CAMPS[1], 0.4], [PICK, 0.5]];

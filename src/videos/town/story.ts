// Timeline of "The Fake Town on a Factory Roof", timed to town-short/voice/words.json (30 fps).
import type { Shot } from "../common/base";
import { DAY, DAWNY, DUSK, SOFT, go, push } from "../common/timing";
export * from "../common/timing";
export const TOTAL = 2075;

// ---------------- moments ----------------
export const REVEAL = 62, SPOT = 378, DROP = 681, HOUSE1 = 737, STREETS = 793, LAWNS = 817, HOMES = 841, DIP = 927, LIFT = 943, TAPE = 1034, CHEST = 1130, SIGNS = [1345, 1379], ALARM = 1671, BIRD = 1731, OFF = 1795, GONE = [1827, 1847, 1865], LASTTREE = 1897, BONK = 1993, SMALL = 2009;

// ---------------- shots ----------------
const day = { dawn: 1, mood: DAY, az: 130 }, soft = { dawn: 1, mood: SOFT, az: 130 }, morn = { dawn: 1, mood: DAWNY, az: 130 }, dusk = { dawn: 1, mood: DUSK, az: 125 };
export const SHOTS: Shot[] = [
  { a: 0, b: 62, set: "roof", ...day, cam: push(0, [0.3, 1.9, 9.4], [0, 1.6, -1], 0.004) },                               // 1 Seattle built an entire neighborhood
  { a: 62, b: 124, set: "mini", ...day, cam: go(58, 128, [2, 13, 16], [10, 17, 50], [0, 8, -8], [0, 5.5, -10]) },          // 2 on top of a roof
  { a: 124, b: 182, set: "mini", ...day, cam: push(124, [-2, 8.5, 41], [0, 6.6, -6], 0.004) },                            // 3 under that roof
  { a: 182, b: 218, set: "plant", ...soft, cam: push(182, [0.8, 1.9, 9.5], [0, 2.3, -2], 0.005) },                        // 4 building bombers
  { a: 218, b: 337, set: "plant", ...soft, cam: go(218, 337, [-5.5, 4.6, 17], [4.5, 4.0, 15], [-1.5, 3.2, -8], [0.8, 3.0, -8]) }, // 5 Boeing's Plant Two
  { a: 337, b: 425, set: "mini", ...day, cam: push(337, [0, 82, 14], [0, 0, -13], 0.0028) },                              // 6 the easiest to spot
  { a: 425, b: 522, set: "studio", ...soft, cam: go(424, 516, [0, 2.6, 15.5], [9.6, 3.0, -7.4], [0, 2.9, -1], [1.0, 2.2, -1.7]) }, // 7 making fake things look real
  { a: 522, b: 578, set: "studio", ...soft, cam: push(522, [0.2, 1.9, 9.8], [0, 1.9, 2], 0.004), blur: 1.5 },               // 8 a Hollywood set designer
  { a: 578, b: 645, set: "office", ...soft, cam: push(578, [0.2, 2.3, 8.4], [0, 1.5, 0], 0.003), blur: 1 },                // 9 John Detlie
  { a: 645, b: 707, set: "office", ...soft, cam: push(645, [0.2, 2.9, 6.6], [0, 1.45, 0], 0.004), blur: 1 },              // 10 make the factory disappear
  { a: 707, b: 766, set: "office", ...soft, cam: push(707, [-0.2, 2.8, 6.4], [0, 1.6, 0], 0.004), blur: 1 },            // 11 not with paint, with suburbs
  { a: 766, b: 837, set: "mini", ...day, cam: push(766, [-3, 29, 25], [0, 6, -13], 0.003) },                              // 12 fake streets, fake lawns
  { a: 837, b: 889, set: "mini", ...day, cam: push(837, [4, 20, 20], [0, 6, -11], 0.004) },                               // 13 fifty-three fake houses
  { a: 889, b: 927, set: "roof", ...day, cam: push(889, [0.3, 2.0, 10.4], [0, 1.8, 0], 0.004), blur: 1 },                   // 14 trees of chicken wire
  { a: 927, b: 981, set: "roof", ...day, cam: push(927, [-0.3, 2.0, 10.2], [0, 1.9, 0], 0.004), blur: 1 },                  // 15 tar and feathers
  { a: 981, b: 1082, set: "roof", ...day, cam: push(981, [0.4, 1.8, 10.0], [0, 1.35, 0], 0.003), blur: 1 },                 // 16 wooden cars
  { a: 1082, b: 1165, set: "roof", ...day, cam: push(1082, [-0.2, 1.8, 9.6], [-0.1, 1.4, 0], 0.003), blur: 1 },              // 17 up to your chest
  { a: 1165, b: 1219, set: "roof", ...day, cam: push(1165, [0.6, 2.9, 11], [0, 1.4, -1], 0.004) },                        // 18 up close, ridiculous
  { a: 1219, b: 1297, set: "mini", ...day, cam: push(1219, [0, 70, 6], [0, 0, -13], -0.0012) },                            // 19 from the sky, home
  { a: 1297, b: 1345, set: "roof", ...morn, cam: go(1290, 1345, [-2.4, 2.4, 12], [-0.5, 2.0, 10.4], [0, 1.6, -2], [0.2, 1.6, -1]) }, // 20 it even had a street corner
  { a: 1345, b: 1418, set: "roof", ...morn, cam: push(1345, [-0.1, 1.8, 8.0], [0, 1.95, 0], 0.003), blur: 1.5 },            // 21 Synthetic Street, Burlap Boulevard
  { a: 1418, b: 1470, set: "roof", ...morn, cam: push(1418, [0, 2.2, 12.6], [0, 1.9, -1], 0.004) },                       // 22 Wonderland
  { a: 1470, b: 1571, set: "plant", ...soft, cam: push(1470, [3.6, 3.4, 16], [0.3, 2.7, -5], 0.003) },                    // 23 downstairs, a dozen a day
  { a: 1571, b: 1664, set: "roof", ...day, cam: push(1571, [0.2, 1.7, 8.0], [0, 1.4, 0], 0.0025), blur: 1 },               // 24 upstairs, a quiet afternoon
  { a: 1664, b: 1728, set: "roof", ...day, cam: push(1664, [0.4, 1.1, 7.6], [0, 1.95, 0], 0.003) },                       // 25 the enemy planes it was built to fool
  { a: 1728, b: 1763, set: "roof", ...day, cam: push(1728, [0.1, 1.5, 5.4], [0, 1.75, 0], 0.004), blur: 1 },               // 26 they never came
  { a: 1763, b: 1826, set: "roof", ...soft, cam: push(1763, [0.4, 2.1, 14.4], [0.2, 1.7, 0], 0.003) },                      // 27 they took it all down
  { a: 1826, b: 1918, set: "mini", ...soft, cam: push(1826, [-3, 23, 24], [0, 6, -12], 0.003) },                          // 28 every last feathery tree
  { a: 1918, b: 1962, set: "roof", ...dusk, cam: push(1918, [-0.4, 2.0, 10.4], [0, 1.7, -2], 0.003) },                    // 29 a lovely neighborhood
  { a: 1962, b: TOTAL, set: "roof", ...dusk, cam: push(1962, [0.0, 1.7, 9.4], [0, 1.3, 0], 0.0022), blur: 1 },             // 30 four feet tall
];
export const KICKS: [number, number][] = [[HOUSE1, 0.4], [SIGNS[0], 0.3], [SIGNS[1], 0.3], [BONK, 0.8]];

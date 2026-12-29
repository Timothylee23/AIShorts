// Timeline of "The Horse Who Became a Sergeant", timed to reckless-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, night, soft } from "../common/things";
export const TOTAL = 2020;
export const SALUTE = 22, PAY = 280, NAME = 406, WIRE = 467, DOWN = 503, INCOMING = 603, SLEEP = 697, EGGS = 787, BARS = 803, BEER = 828, CHIPS = 884, BOOM = 993, LOAD = 1064, TRIPS = 1346, HIT = 1466, CAKE = 1700, FLOWERS = 1729, STRIPE = 1830, SALUTE2 = 1931;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 58, ...day("camp", 1), cam: push(-10, [0.3, 1.9, 6.6], [0, 1.35, 0], 0.005) },                                // 1 this horse was a sergeant
  { a: 58, b: 150, ...soft("camp"), cam: push(58, [0.3, 2.3, 10.4], [0, 1.6, 0], 0.003) },                                 // 2 the Korean War
  { a: 150, b: 241, ...soft("camp", 1), cam: push(150, [-0.2, 1.8, 7.2], [0, 1.3, 0], 0.004) },                            // 3 something strong enough
  { a: 241, b: 276, ...day("track"), cam: ride(241, -4, 9, [0.5, 2.0, 8.4], [0, 1.4, 0]) },                                // 4 the racetrack
  { a: 276, b: 372, ...day("track", 1), cam: push(276, [0.2, 1.9, 7.8], [0, 1.35, 0], 0.003) },                            // 5 a little red mare
  { a: 372, b: 426, ...day("camp", 1), cam: push(372, [0, 1.8, 5.6], [0, 1.55, 0], 0.005) },                               // 6 called her Reckless
  { a: 426, b: 486, ...day("yard"), cam: push(426, [0.2, 1.9, 8.6], [0, 1.2, 0], 0.003) },                                 // 7 barbed wire
  { a: 486, b: 526, ...day("yard"), cam: push(486, [0, 1.7, 7.4], [0, 1.0, 0], 0.004) },                                   // 8 lie down under fire
  { a: 526, b: 624, ...day("yard"), cam: push(526, [0.3, 2.2, 10.4], [0, 1.4, 0], 0.003) },                                // 9 run for a bunker
  { a: 624, b: 733, ...night("tent", 1), cam: push(624, [0.2, 1.9, 7.4], [0, 1.15, 0], 0.003) },                           // 10 slept by the stove
  { a: 733, b: 770, ...day("mess", 1), cam: push(733, [0, 1.9, 5.8], [0, 1.5, 0], 0.006) },                                // 11 she ate everything
  { a: 770, b: 908, ...day("mess", 1), cam: push(770, [0.1, 1.9, 6.4], [0, 1.4, 0], 0.002) },                              // 12 eggs, chocolate, beer, chips
  { a: 908, b: 1011, ...dusk("hill"), cam: push(908, [0, 3.2, 21], [0, 4.4, 0], 0.003) },                                  // 13 a huge battle
  { a: 1011, b: 1052, ...dusk("top"), cam: push(1011, [0.4, 1.9, 8.2], [0, 1.4, 0], 0.004) },                              // 14 guns up on a hill
  { a: 1052, b: 1112, ...dusk("depot"), cam: push(1052, [-0.3, 1.9, 8.2], [0, 1.2, 0], 0.004) },                           // 15 shells at the bottom
  { a: 1112, b: 1148, ...dusk("hill"), cam: push(1112, [-1.2, 4.6, 11], [-1.2, 5.6, 0], 0.004) },                                // 16 climbed up
  { a: 1148, b: 1174, ...dusk("top", 1), cam: push(1148, [0.2, 1.8, 7.0], [0, 1.35, 0], 0.005) },                          // 17 got unloaded
  { a: 1174, b: 1216, ...dusk("hill"), cam: push(1174, [-1.2, 4.8, 11], [-1.2, 5.4, 0], 0.004) },                              // 18 back down for more
  { a: 1216, b: 1317, ...soft("slope", 1), cam: ride(1216, -3, 1.6, [0.7, 1.9, 6.8], [0.2, 1.45, 0]) },                    // 19 nobody led her
  { a: 1317, b: 1368, ...dusk("hill"), cam: push(1317, [0, 3.4, 20], [0, 4.4, 0], 0.004) },                                // 20 fifty-one trips
  { a: 1368, b: 1454, ...soft("depot", 1), cam: push(1368, [0.2, 2.1, 8.4], [0, 1.7, 0], 0.003) },                         // 21 nine thousand pounds
  { a: 1454, b: 1526, ...dusk("slope", 1), cam: ride(1454, -1.5, 1.2, [0.2, 1.8, 6.0], [0.1, 1.45, 0]) },                  // 22 wounded twice
  { a: 1526, b: 1608, ...morn("ship"), cam: push(1526, [0.4, 2.8, 12.6], [0, 2.9, 0], 0.003) },                            // 23 brought her to America
  { a: 1608, b: 1660, ...soft("party"), cam: push(1608, [0.2, 2.0, 8.8], [0, 1.6, 0], 0.004) },                            // 24 birthday party
  { a: 1660, b: 1696, ...soft("lift"), cam: push(1660, [0, 1.9, 7.6], [0, 1.6, 0], 0.004) },                               // 25 rode in the elevator
  { a: 1696, b: 1756, ...soft("party", 1), cam: push(1696, [0, 1.8, 6.0], [0, 1.4, 0], 0.004) },                           // 26 ate the cake, then the flowers
  { a: 1756, b: 1858, ...day("parade"), cam: push(1756, [0.2, 2.0, 8.6], [0, 1.5, 0], 0.003) },                            // 27 staff sergeant
  { a: 1858, b: TOTAL, ...day("parade"), cam: go(1858, 1960, [0.3, 1.8, 6.4], [0, 2.6, 10.6], [0, 1.6, 0], [0, 1.5, -1]) }, // 28 outranked, by a horse
]);
export const KICKS: [number, number][] = [[INCOMING, 0.5], [980, 0.6], [BOOM, 0.8], [HIT, 0.6]];

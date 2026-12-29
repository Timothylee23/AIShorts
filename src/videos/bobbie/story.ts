// Timeline of "The Dog Who Walked Home", timed to bobbie-short/voice/words.json (30 fps).
import type { CamS } from "../common/base";
import type { V3 } from "../common/timing";
import { at, push, go } from "../common/timing";
import { Shot, day, dusk, morn, night, soft } from "../common/things";
export const TOTAL = 1956;
/** camera gliding along with something that moves in x */
const ride = (a: number, x0: number, v: number, pos: V3, look: V3, fov = 42) => (f: number): CamS => { const x = at(f, a, x0, v), k = Math.exp(-0.0015 * (f - a)); return { pos: [x + look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look: [x + look[0], look[1], look[2]], fov }; };
export const CHASE = 340, NOTICE = 453, FLAKE = 833, TURN = 766, HUG = 1292, LETTERS = 1399, ROUTE = 1489, COLLAR = 1536, KEYS = 1566, SCREEN = 1612, LAID = 1764, BACK = 1885;
export const SHOTS: Shot[] = [
  { a: 0, b: 82, ...day("plains", 1), cam: go(-20, 82, [0.6, 2.2, 8.6], [0.2, 1.5, 5.4], [0, 1.3, 0], [0, 0.95, 0]) },     // 1 this dog got lost
  { a: 82, b: 112, ...day("plains", 1), cam: ride(82, -3, 1.5, [0.2, 1.2, 4.6], [0.1, 0.75, 0]) },                          // 2 so he walked
  { a: 112, b: 238, ...day("plains"), cam: ride(112, -14, 4, [2.6, 2.6, 8.6], [0, 1.2, 0]) },                              // 3 the family drove
  { a: 238, b: 289, ...day("plains", 1), cam: ride(238, 2, 4, [0.6, 2.1, 4.4], [-1.25, 1.55, 0]) },                         // 4 with their dog
  { a: 289, b: 384, ...day("station"), cam: push(289, [0.2, 2.2, 10.4], [0, 1.5, 0], 0.003) },                             // 5 chased him off
  { a: 384, b: 424, ...day("town"), cam: push(384, [0.3, 2.1, 9], [0, 1.5, 0], 0.004) },                                   // 6 searched for days
  { a: 424, b: 492, ...soft("town", 1), cam: push(424, [-0.2, 1.9, 6.0], [0, 1.75, 0], 0.004) },                           // 7 a notice
  { a: 492, b: 521, ...soft("town", 1), cam: push(492, [0, 1.5, 6.2], [0, 1.2, 0], 0.006) },                               // 8 no Bobbie
  { a: 521, b: 596, ...dusk("lane"), cam: go(515, 600, [1.6, 2.5, 8], [1.9, 3.2, 9.4], [0, 1.2, 0], [0.4, 1.4, -4]) },   // 9 drove home without him
  { a: 596, b: 673, ...dusk("station"), cam: push(596, [0.2, 1.9, 8.2], [0, 1.4, 0], 0.004) },                             // 10 everybody was gone
  { a: 673, b: 757, ...soft("plains"), cam: push(673, [0, 5.2, 7.2], [0, 0.3, 0], 0.003) },                                // 11 sniffing for their trail
  { a: 757, b: 819, ...dusk("west"), cam: push(757, [0.2, 1.6, 6.4], [0, 1.5, 0], 0.003) },                                // 12 turned west
  { a: 819, b: 846, ...soft("snow", 1), cam: push(819, [0, 1.1, 3.4], [0, 0.85, 0], 0.005) },                              // 13 winter came
  { a: 846, b: 875, ...soft("river"), cam: ride(846, -1.4, 1.0, [0.6, 1.9, 5.6], [0.2, 0.5, 0]) },                         // 14 swam across rivers
  { a: 875, b: 940, ...soft("snow"), cam: ride(875, -2, 1.2, [0.4, 2.0, 7.4], [0.3, 1.9, 0]) },                            // 15 the Rocky Mountains
  { a: 940, b: 1039, ...night("camp", 1), cam: push(940, [0.2, 1.9, 7.6], [0, 1.15, 0], 0.003) },                          // 16 strangers fed him
  { a: 1039, b: 1087, ...morn("camp"), cam: push(1039, [-0.3, 1.8, 8.4], [0, 1.2, 0], 0.004) },                            // 17 never stayed for long
  { a: 1087, b: 1188, ...soft("porch", 1), cam: push(1087, [0.2, 1.7, 6.2], [0, 1.15, 0], 0.003) },                        // 18 nursed his paws
  { a: 1188, b: 1258, ...soft("plains"), cam: ride(1188, -3, 1.2, [0.4, 1.7, 6.8], [0.3, 1.5, 0]) },                       // 19 in February
  { a: 1258, b: 1343, ...morn("home"), cam: push(1258, [0.3, 1.9, 9.2], [0, 1.35, 0], 0.004) },                            // 20 his own home town
  { a: 1343, b: 1386, ...day("town", 1), cam: push(1343, [0, 1.8, 6.0], [0, 1.6, 0], 0.005) },                             // 21 the news
  { a: 1386, b: 1460, ...soft("room", 1), cam: push(1386, [0.2, 1.9, 7.2], [0, 1.4, 0], 0.003) },                          // 22 letters poured in
  { a: 1460, b: 1520, ...soft("room", 1), cam: push(1460, [0, 2.4, 6.6], [0, 2.2, -4], 0.003) },                           // 23 mapped his route
  { a: 1520, b: 1590, ...day("town", 1), cam: push(1520, [0, 1.5, 5.6], [0, 1.15, 0], 0.004) },                            // 24 jeweled collar, keys
  { a: 1590, b: 1655, ...night("cinema"), cam: push(1590, [0, 2.2, 9.8], [0, 2.5, -4], 0.003) },                           // 25 a part in a movie
  { a: 1655, b: 1734, ...soft("grave"), cam: push(1655, [0.3, 1.8, 8.4], [0, 1.1, 0], 0.003) },                            // 26 when he died
  { a: 1734, b: 1811, ...soft("grave", 1), cam: push(1734, [-0.2, 1.4, 5.8], [0, 0.9, 0], 0.003) },                        // 27 Rin Tin Tin
  { a: 1811, b: 1870, ...day("home"), cam: push(1811, [0.2, 1.9, 8.0], [0, 1.3, 0], 0.004) },                              // 28 doesn't come when you call
  { a: 1870, b: TOTAL, ...dusk("home", 1), cam: push(1870, [-0.2, 1.7, 6.8], [0, 1.25, 0], 0.003) },                       // 29 give him six months
];
export const KICKS: [number, number][] = [[HUG, 0.3]];

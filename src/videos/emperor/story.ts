// Timeline of "The Emperor of San Francisco", timed to emperor-short/voice/words.json (30 fps).
import type { Shot } from "../common/base";
import { DAY, DAWNY, DUSK, NIGHT, SOFT, go, push } from "../common/timing";
export * from "../common/timing";
export const TOTAL = 2100;

// ---------------- moments ----------------
export const CROWN = 98, FLEET = 330, POUR = 396, IDEA = 478, CHARGE = 567, PRINT = 613, SUIT = 651, GOLD = 682, HAT = 713, PLUME = 726, STAMP = 806, BIN = 852, BOW = 994, NOTE = 1053, PLATE = 1093, GRAB = 1233, MOB = 1261, FREE = 1332, CENSUS = 1541, LINE = 1601, BUILD = 1893, WINK = 2050;

// ---------------- shots ----------------
const day = { dawn: 1, mood: DAY, az: 130 }, soft = { dawn: 1, mood: SOFT, az: 130 }, morn = { dawn: 1, mood: DAWNY, az: 130 }, dusk = { dawn: 1, mood: DUSK, az: 125 }, night = { dawn: 1, mood: NIGHT, az: 130 };
export const SHOTS: Shot[] = [
  { a: 0, b: 98, set: "street", ...day, cam: go(-10, 98, [1.6, 2.2, 12.6], [0.2, 2.1, 10], [0, 2.1, -1], [0, 1.95, 0]) },   // 1 a man in San Francisco made himself
  { a: 98, b: 156, set: "street", ...day, cam: push(98, [0.1, 2.3, 6.6], [0, 2.15, 0], 0.005), blur: 2 },                  // 2 Emperor of the United States
  { a: 156, b: 250, set: "docks", ...day, cam: push(156, [0.4, 1.9, 9.4], [0, 1.8, -1], 0.003) },                         // 3 Joshua Norton used to be rich
  { a: 250, b: 327, set: "docks", ...day, cam: push(250, [-0.4, 2.0, 9.8], [0, 1.9, -1], 0.003) },                        // 4 all the rice in the city
  { a: 327, b: 392, set: "docks", ...day, cam: go(327, 392, [0, 4.4, 15], [0, 5.4, 18], [0, 2.7, -14], [0, 2.7, -14]) },   // 5 ships full of rice
  { a: 392, b: 452, set: "docks", ...soft, cam: push(392, [0.3, 1.7, 8.6], [0, 1.6, 0], 0.004), blur: 1 },                 // 6 he lost everything
  { a: 452, b: 514, set: "room", ...soft, cam: push(452, [-0.4, 1.9, 8.2], [0, 1.8, 0], 0.004), blur: 1 },                 // 7 the only sensible thing
  { a: 514, b: 605, set: "news", ...soft, cam: push(514, [0.3, 1.9, 9.2], [0, 1.65, 0], 0.003), blur: 1 },                 // 8 he wrote to the newspaper
  { a: 605, b: 640, set: "news", ...soft, cam: push(605, [0, 1.9, 6.4], [0, 1.9, 0], 0.006), blur: 2.5 },                 // 9 and they printed it
  { a: 640, b: 753, set: "street", ...day, cam: push(640, [0.1, 1.75, 6.6], [0, 1.55, 0], 0.002), blur: 2 },               // 10 uniform, gold shoulders, feathers
  { a: 753, b: 792, set: "room", ...soft, cam: push(753, [0.3, 1.9, 7.6], [0, 1.65, 0], 0.005), blur: 1 },                 // 11 then he got to work
  { a: 792, b: 844, set: "room", ...soft, cam: push(792, [-0.2, 2.0, 6.8], [0, 1.95, 0], 0.004), blur: 1.5 },              // 12 he abolished Congress
  { a: 844, b: 883, set: "congress", ...soft, cam: push(844, [0.4, 2.7, 11.5], [0, 2.0, -1], 0.005) },                    // 13 Congress didn't notice
  { a: 883, b: 944, set: "fort", ...day, cam: push(883, [-0.3, 1.9, 9.4], [0, 1.8, 0], 0.004) },                          // 14 he ordered the army
  { a: 944, b: 986, set: "fort", ...day, cam: push(944, [0.3, 1.8, 8.8], [0, 1.45, 0], 0.005) },                          // 15 the army didn't either
  { a: 986, b: 1039, set: "street", ...morn, cam: push(986, [0.2, 2.1, 11.6], [0, 1.75, 0], 0.004) },                     // 16 San Francisco played along
  { a: 1039, b: 1074, set: "street", ...morn, cam: push(1039, [0, 1.9, 6.8], [0, 1.9, 0], 0.005), blur: 2.5 },            // 17 his own money
  { a: 1074, b: 1133, set: "cafe", ...soft, cam: push(1074, [-0.3, 2.0, 8.8], [0, 1.6, 0], 0.004), blur: 1 },              // 18 restaurants took it
  { a: 1133, b: 1163, set: "train", ...day, cam: push(1133, [0.4, 2.2, 10], [0, 2.2, 0], 0.005) },                        // 19 the trains
  { a: 1163, b: 1206, set: "docks", ...day, cam: push(1163, [0.7, 4.9, 2.6], [0.1, 4.5, -8], 0.004) },                     // 20 the ferries
  { a: 1206, b: 1257, set: "street", ...night, cam: push(1206, [-0.3, 1.8, 8.4], [0, 1.6, 0], 0.004), blur: 1 },           // 21 a policeman arrested him
  { a: 1257, b: 1312, set: "street", ...night, cam: push(1257, [0.3, 2.1, 11], [0, 1.7, 0], 0.005) },                     // 22 the whole city was furious
  { a: 1312, b: 1392, set: "jail", ...soft, cam: push(1312, [0.2, 1.9, 9.2], [0, 1.65, 0], 0.003), blur: 1 },              // 23 the police chief let him go
  { a: 1392, b: 1474, set: "street", ...day, cam: push(1392, [0.3, 1.9, 11], [0, 1.7, -0.5], 0.003) },                    // 24 officers saluted
  { a: 1474, b: 1563, set: "street", ...soft, cam: push(1474, [-0.3, 1.9, 8.8], [0, 1.85, 0], 0.003), blur: 1 },           // 25 the census: Emperor
  { a: 1563, b: 1668, set: "bay", ...day, cam: push(1563, [0.2, 10.6, 13.5], [0.2, 9.4, -4], 0.002) },                    // 26 a bridge to Oakland
  { a: 1668, b: 1734, set: "street", ...day, cam: push(1668, [0.2, 1.9, 10.4], [0, 1.7, 0], 0.003) },                     // 27 everybody ignored that one too
  { a: 1734, b: 1849, set: "street", ...dusk, cam: push(1734, [0, 2.3, 12.4], [0, 1.7, 0], 0.0022) },                     // 28 thousands came to say goodbye
  { a: 1849, b: 1988, set: "bay", ...morn, cam: go(1890, 1980, [0.2, 10.4, 15], [0.6, 12.4, 19], [0.6, 9.8, -10], [0.6, 10.6, -14]) }, // 29 they opened a bridge
  { a: 1988, b: TOTAL, set: "bay", ...morn, cam: push(1988, [-0.2, 10.5, 12.8], [0.3, 10.1, 0], 0.0025) },                // 30 somebody did follow orders
];
export const KICKS: [number, number][] = [[POUR, 0.5], [STAMP, 0.7], [GRAB, 0.5]];

// Timeline of "The Year Spaghetti Grew on Trees", timed to spaghetti-short/voice/words.json (30 fps).
import type { Shot } from "../common/base";
import { DAY, DAWNY, NIGHT, SOFT, go, push } from "../common/timing";
export * from "../common/timing";
export const TOTAL = 2105;

// ---------------- moments ----------------
export const TREE = 92, PULL = 300, MILD = 384, WEEVIL = 412, GONE = 446, RULER = 553, HEART = 602, APRIL = 768, FILM = 845, BUBBLE = 972, PURSE = 1038, BUNDLE = 1092, STICK = 1139, SLIDE = 1208, ONE = 1301, WINDOWS = 1363, PLOP = 1497, RING = 1549, GROW = 1643, SPRIG = 1712, TIN = 1746, LOOK = 1886, ENC = 1908, SPROUT = 2045;

// ---------------- shots ----------------
const day = { dawn: 1, mood: DAY, az: 130 }, soft = { dawn: 1, mood: SOFT, az: 130 }, morn = { dawn: 1, mood: DAWNY, az: 130 }, night = { dawn: 1, mood: NIGHT, az: 130 };
export const SHOTS: Shot[] = [
  { a: 0, b: 73, set: "garden", ...day, cam: go(-10, 73, [-0.8, 2.4, 13], [0, 2.3, 10.6], [0, 2.3, -1], [0, 2.1, 0]) },     // 1 the BBC convinced people
  { a: 73, b: 150, set: "garden", ...day, cam: push(73, [0.2, 2.1, 7.6], [0, 2.0, 0], 0.003), blur: 1 },                   // 2 spaghetti grows on trees
  { a: 150, b: 203, set: "studio", ...soft, cam: push(150, [0.2, 2.0, 8.2], [0, 1.8, 0], 0.004), blur: 1 },                // 3 its most serious news show
  { a: 203, b: 246, set: "garden", ...day, cam: push(203, [0, 4.6, 24], [0, 6.0, 0], 0.004) },                            // 4 from Switzerland
  { a: 246, b: 294, set: "garden", ...day, cam: push(246, [0.4, 2.1, 12.4], [0, 1.9, 0], 0.004) },                        // 5 a family in the garden
  { a: 294, b: 354, set: "garden", ...day, cam: push(294, [-0.2, 2.0, 9.0], [0, 1.85, 0], 0.004), blur: 1 },               // 6 bringing in the harvest
  { a: 354, b: 395, set: "garden", ...morn, cam: push(354, [0.2, 2.2, 10], [0, 2.4, 0], 0.004) },                         // 7 the winter had been mild
  { a: 395, b: 470, set: "branch", ...day, cam: push(395, [0, 2.4, 5.6], [0, 2.35, 0], 0.003), blur: 2 },                  // 8 the spaghetti weevil
  { a: 470, b: 578, set: "lab", ...soft, cam: push(470, [0.2, 2.0, 8.0], [0, 1.95, 0], 0.003), blur: 1 },                  // 9 every strand the same length
  { a: 578, b: 628, set: "lab", ...soft, cam: push(578, [-0.2, 1.9, 7.4], [0, 1.75, 0], 0.005), blur: 1 },                 // 10 years of careful breeding
  { a: 628, b: 687, set: "studio", ...soft, cam: push(628, [0, 1.9, 6.6], [0, 1.75, 0], 0.003), blur: 1.5 },               // 11 Richard Dimbleby
  { a: 687, b: 755, set: "lounge", ...soft, cam: push(687, [0.2, 2.2, 9.6], [0, 1.55, 0], 0.003) },                       // 12 one of the most trusted voices
  { a: 755, b: 806, set: "lounge", ...soft, cam: push(755, [0, 1.8, 6.8], [0, 1.75, 0], 0.006), blur: 1.5 },               // 13 the first of April
  { a: 806, b: 868, set: "garden", ...day, cam: push(806, [0.3, 1.9, 8.4], [0, 1.6, 0], 0.004), blur: 1 },                 // 14 a cameraman
  { a: 868, b: 948, set: "class", ...soft, cam: push(868, [0.3, 2.5, 10.6], [0, 1.9, 0], 0.003) },                        // 15 his class was so gullible
  { a: 948, b: 1021, set: "class", ...soft, cam: push(948, [-0.2, 2.2, 8.4], [0, 2.1, 0], 0.003), blur: 1 },               // 16 spaghetti grows on trees
  { a: 1021, b: 1057, set: "lab", ...soft, cam: push(1021, [0, 1.8, 6.8], [0, 1.6, 0], 0.005), blur: 1.5 },                // 17 a tiny budget
  { a: 1057, b: 1114, set: "garden", ...day, cam: push(1057, [0.2, 1.9, 8.8], [0, 1.7, 0], 0.004), blur: 1 },              // 18 twenty pounds of spaghetti
  { a: 1114, b: 1183, set: "branch", ...day, cam: push(1114, [0.2, 1.9, 8.4], [0, 1.9, 0], 0.003), blur: 1 },              // 19 dry won't hang
  { a: 1183, b: 1252, set: "branch", ...day, cam: push(1183, [-0.2, 1.9, 8.2], [0, 1.9, 0], 0.003), blur: 1 },             // 20 cooked slides right off
  { a: 1252, b: 1296, set: "garden", ...soft, cam: push(1252, [0.2, 1.8, 8.2], [0, 1.5, 0], 0.004), blur: 1 },             // 21 kept it damp
  { a: 1296, b: 1347, set: "garden", ...soft, cam: push(1296, [-0.2, 2.2, 9.4], [0, 2.0, 0], 0.004), blur: 1 },            // 22 one strand at a time
  { a: 1347, b: 1408, set: "street", ...night, cam: push(1347, [0, 4.6, 21], [0, 5.2, -4], 0.003) },                      // 23 eight million people
  { a: 1408, b: 1518, set: "kitchen", ...soft, cam: push(1408, [0.2, 2.1, 7.4], [0, 1.65, 0], 0.003), blur: 1 },           // 24 only seen it in a tin
  { a: 1518, b: 1590, set: "exchange", ...soft, cam: push(1518, [0.2, 2.2, 9.4], [0, 1.9, 0], 0.004) },                   // 25 hundreds called the BBC
  { a: 1590, b: 1663, set: "lounge", ...soft, cam: push(1590, [-0.2, 1.9, 7.6], [0, 1.65, 0], 0.003), blur: 1 },           // 26 how to grow their own
  { a: 1663, b: 1699, set: "exchange", ...soft, cam: push(1663, [0, 1.8, 5.8], [0, 1.6, 0], 0.004), blur: 1.5 },           // 27 and the BBC told them
  { a: 1699, b: 1781, set: "kitchen", ...soft, cam: push(1699, [0, 1.7, 4.2], [0, 1.5, 0], 0.003), blur: 2 },              // 28 a sprig in a tin of tomato sauce
  { a: 1781, b: 1831, set: "kitchen", ...soft, cam: push(1781, [0.1, 1.8, 6.6], [0, 1.55, 0], 0.005), blur: 1 },           // 29 hope for the best
  { a: 1831, b: 1881, set: "office", ...soft, cam: push(1831, [0.3, 2.1, 9.4], [0, 1.8, 0], 0.004) },                     // 30 even the head of the BBC
  { a: 1881, b: 1950, set: "office", ...soft, cam: push(1881, [0, 1.9, 7.0], [0, 1.8, 0], 0.004), blur: 1.5 },             // 31 an encyclopedia
  { a: 1950, b: 2035, set: "kitchen", ...morn, cam: push(1950, [-0.2, 1.9, 7.6], [0, 1.6, 0], 0.0025), blur: 1 },          // 32 somebody still waiting
  { a: 2035, b: TOTAL, set: "kitchen", ...morn, cam: push(2035, [0.1, 1.8, 5.8], [0, 1.6, 0], 0.003), blur: 1.5 },         // 33 for that tin to grow
];
export const KICKS: [number, number][] = [[BUNDLE, 0.7], [PLOP, 0.3], [RING, 0.3]];

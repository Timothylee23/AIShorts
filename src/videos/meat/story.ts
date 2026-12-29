// Timeline of "The Day It Rained Meat", timed to meat-short/voice/words.json (30 fps).
import type { Shot } from "../common/base";
import { DAY, DAWNY, SOFT, go, push } from "../common/timing";
export * from "../common/timing";
export const TOTAL = 1990;

// ---------------- moments ----------------
export const THUD = 56, SMACK = 262, SMACK2 = 325, HAT = 366, LINES = 478, HAND = 628, BEAM = 681, TASTE = 805, GRAB = 859, EAT = 901, LAMB = 943, DEER = 965, JELLY = 1121, SWELL = [1138, 1168], TISSUE = [1276, 1293, 1310], WINGS = 1381, VULT = 1487, STARTLE = 1526, UP = 1556, FLOCK = [1597, 1617, 1626, 1635, 1643], FEATHER = 1700, JAR = 1799, FREEZE = 1930, WINK = 1962;

// ---------------- shots ----------------
const day = { dawn: 1, mood: DAY, az: 130 }, soft = { dawn: 1, mood: SOFT, az: 130 }, morn = { dawn: 1, mood: DAWNY, az: 130 };
export const SHOTS: Shot[] = [
  { a: 0, b: 90, set: "yard", ...day, cam: push(0, [0.5, 1.7, 12.6], [0, 3.0, 0], 0.0025) },                                     // 1 it rained meat in Kentucky
  { a: 90, b: 157, set: "yard", ...morn, cam: go(90, 160, [0.4, 3.4, 13.5], [0.4, 2.4, 12.6], [0, 5.2, 0], [0, 2.6, 0]) },        // 2 third of March, clear sky
  { a: 157, b: 237, set: "yard", ...morn, cam: push(157, [0.5, 1.8, 8.2], [0, 1.45, 0], 0.0025), blur: 1.5 },                      // 3 Mrs Crouch making soap
  { a: 237, b: 344, set: "yard", ...morn, cam: push(237, [0.2, 1.5, 7.6], [0.1, 1.5, 0], 0.002), blur: 1.5 },                      // 4 something went smack
  { a: 344, b: 388, set: "yard", ...morn, cam: push(344, [0, 1.6, 6.8], [0, 1.85, 0], 0.003), blur: 2 },                           // 5 snowing meat
  { a: 388, b: 436, set: "yard", ...day, cam: push(388, [-0.5, 2.2, 13.5], [0, 3.0, 0], 0.003) },                                  // 6 it went on for several minutes
  { a: 436, b: 512, set: "field", ...day, cam: push(436, [0, 27, 13.5], [0, 0, 0.3], 0.0022) },                                    // 7 the size of a football field
  { a: 512, b: 588, set: "table", ...soft, cam: push(512, [0.1, 3.2, 3.5], [0, 1.05, 0], 0.003), blur: 1 },                        // 8 two inches wide
  { a: 588, b: 653, set: "table", ...soft, cam: push(588, [0, 4.5, 4.1], [0, 1.05, 0.05], 0.003), blur: 1 },                       // 9 as big as your hand
  { a: 653, b: 730, set: "yard", ...day, cam: push(653, [0.2, 1.2, 8.6], [0, 2.25, 0], 0.0025), blur: 1 },                         // 10 a sign from God
  { a: 730, b: 797, set: "yard", ...soft, cam: push(730, [0, 2.1, 8.4], [0, 1.6, 0], 0.0025), blur: 1.5 },                         // 11 a more practical question
  { a: 797, b: 837, set: "yard", ...soft, cam: push(797, [0.2, 1.9, 6.4], [0, 1.85, 0], 0.004), blur: 2 },                         // 12 what does it taste like
  { a: 837, b: 889, set: "yard", ...soft, cam: push(837, [0.3, 1.5, 7.6], [0, 1.3, 0], 0.003), blur: 1.5 },                        // 13 picked some up off the ground
  { a: 889, b: 916, set: "yard", ...soft, cam: push(889, [0, 1.65, 5.2], [0, 1.55, 0], 0.005), blur: 2.5 },                        // 14 and ate it
  { a: 916, b: 993, set: "yard", ...soft, cam: push(916, [0, 1.8, 7.4], [0, 2.1, 0], 0.0025), blur: 2 },                           // 15 lamb, or deer
  { a: 993, b: 1063, set: "lab", ...soft, cam: push(993, [0.3, 2.0, 7.6], [0, 1.55, 0], 0.0025), blur: 1 },                        // 16 off to the scientists
  { a: 1063, b: 1179, set: "lab", ...soft, cam: push(1063, [-0.3, 2.0, 7.6], [0, 1.85, 0], 0.002), blur: 1.5 },                    // 17 just a jelly
  { a: 1179, b: 1215, set: "yard", ...day, cam: push(1179, [0, 1.6, 8.4], [0, 2.5, 0], 0.002), blur: 1 },                          // 18 it hadn't rained
  { a: 1215, b: 1264, set: "lab", ...soft, cam: push(1215, [0.4, 2.0, 7.2], [0, 1.6, 0], 0.004), blur: 1.5 },                      // 19 the others got a microscope
  { a: 1264, b: 1332, set: "lab", ...soft, cam: push(1264, [0, 30, 10], [0, 30, 0], 0) },                                          // 20 lung, muscle and cartilage
  { a: 1332, b: 1364, set: "lab", ...soft, cam: push(1332, [0.2, 1.9, 6.4], [0, 1.55, 0], 0.004), blur: 2 },                       // 21 so it was meat
  { a: 1364, b: 1422, set: "yard", ...day, cam: push(1364, [0, 1.3, 8.6], [0, 2.9, 0], 0.0025) },                                  // 22 how does meat get into the sky
  { a: 1422, b: 1503, set: "lab", ...soft, cam: push(1422, [0.2, 1.9, 6.4], [0.05, 1.75, 0], 0.0025), blur: 1.5 },                     // 23 vultures
  { a: 1503, b: 1584, set: "yard", ...day, cam: push(1503, [-0.2, 2.2, 7.0], [0, 2.1, 0], 0.003), blur: 1.5 },                     // 24 a startled vulture throws up
  { a: 1584, b: 1657, set: "yard", ...day, cam: push(1584, [0, 2.2, 14], [0, 8.2, 0], 0.0015) },                                   // 25 the others may join in
  { a: 1657, b: 1756, set: "yard", ...soft, cam: push(1657, [0.2, 1.5, 8.4], [0, 2.3, 0], 0.002), blur: 1 },                       // 26 nobody reported seeing any birds
  { a: 1756, b: 1853, set: "hall", ...soft, cam: push(1756, [0.4, 1.9, 9.6], [0, 1.6, 0], 0.0018), blur: 1 },                       // 27 one last piece in a jar
  { a: 1853, b: TOTAL, set: "yard", ...soft, cam: push(1853, [0.1, 1.8, 7.0], [0, 1.95, 0], 0.0018), blur: 1.2 },                  // 28 they weren't the first to taste it
];
export const KICKS: [number, number][] = [[THUD, 0.8], [SMACK, 0.7], [SMACK2, 0.7], [HAND, 0.4], [VULT, 0.4], [STARTLE, 0.5]];

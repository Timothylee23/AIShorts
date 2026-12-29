// Timeline of "The Warship That Dressed Up as an Island", timed to island-short/voice/words.json (30 fps).
// The ship's bow points along +x at yaw 0; the waterline is y = 0 and its deck y = 1.6.
import type { Shot } from "../common/base";
import { DAWNY, DAY, DUSK, FPS, NIGHT, PI, at, go, mix, push, ramp } from "../common/timing";
export * from "../common/timing";
export const TOTAL = 1920;

// ---------------- moments ----------------
export const PEEK = 122, VANISH = 440, WHOOSH = 566, IDEA = 646, FALL = 727, GROW = 738, ENGINE = 1254, HMM = 1411, DOCKED = 1552, PERI = 1722, MINE = 1757, SPOT = 1880;
/** where the ship is, how it is turned, and how leafy it is */
export const shipAt = (id: number, f: number): { x: number; z: number; yaw: number; leaf: number; rock: boolean; on: boolean } => {
  const S = (x: number, z: number, yaw: number, leaf = 1, on = true) => ({ x, z, yaw, leaf, rock: leaf > 0.98, on });
  switch (id) {
    case 1: return S(-1.5, 0, -0.95);
    case 2: return S(-1.2, 0, -0.6);
    case 3: return S(at(f, 146, -2.6, 0.5), 0, -0.95, 0);
    case 5: return S(1.5, -8, -2.2, 0);
    case 7: return S(-2.35, at(f, 370, -3, 1.0), -PI / 2, 0);
    case 8: return S(-1.8, 0, -0.75, 0);
    case 9: return S(-1.4, 0, -1.1, 0);
    case 12: return { ...S(-1.6, -6, -0.85, ramp(f, GROW, 786) * 0.97), rock: false };
    case 14: return S(-1.6, 0, -0.95);
    case 15: return S(-1.6, 0, -0.95);
    case 17: return S(2.6, -3.5, -0.4);
    case 18: return S(-0.6, -4, -0.95);
    case 19: return S(f < ENGINE ? -2.6 : -2.6 + 2.6 * ((f - ENGINE) / 36) ** 2, 0, -0.85);
    case 21: return S(1.2, -15, -0.8);
    case 22: return S(0, 0, -0.5);
    case 23: return S(mix(-15, -1.5, ramp(f, 1488, 1562)), -9, -0.25);
    case 25: return S(at(f, 1682, -3.0, 0.8), -3, -0.95, 0);
    case 26: case 27: return S(-0.5, -6.6, -0.12, 0);
  }
  return S(0, 0, 0, 1, false);
};
/** a point given in the ship's own space */
export const onShip = (id: number, f: number, lx: number, lz: number) => { const p = shipAt(id, f), c = Math.cos(p.yaw), s = Math.sin(p.yaw); return [p.x + lx * c + lz * s, p.z - lx * s + lz * c]; };
const calm = (id: number) => (id === 5 ? 0.3 : id === 8 || id === 9 ? 0.34 : id === 25 ? 0.3 : [23, 26, 27, 11].includes(id) ? 0.06 : 0.1);
export const seaY = (id: number, f: number, x: number, z: number) => { const t = f / FPS, A = calm(id); return A * (0.62 * Math.sin(0.34 * x + 0.2 * z + 1.2 * t) + 0.4 * Math.sin(-0.22 * x + 0.45 * z + 1.5 * t + 1) + 0.22 * Math.sin(0.85 * x - 0.6 * z + 2.2 * t)); };
export const shipY = (id: number, f: number) => { const p = shipAt(id, f); return seaY(id, f, p.x, p.z) * 0.8; };

// ---------------- shots ----------------
const day = { dawn: 1, mood: DAY, az: 130 }, night = { dawn: 1, mood: NIGHT, az: 130 }, dusk = { dawn: 1, mood: DUSK }, morn = { dawn: 1, mood: DAWNY, az: 130 };
export const SHOTS: Shot[] = [
  { a: 0, b: 94, set: "sea", ...day, cam: push(0, [1.5, 6.5, 33], [0.2, 4.6, 0], 0.0022) },                                          // 1 a warship escaped the navy
  { a: 94, b: 148, set: "sea", ...day, cam: go(94, 112, [1.0, 5.4, 27], [1.6, 4.4, 14.5], [0.2, 4.2, 0], [0.6, 3.2, 0]) },           // 2 by pretending to be an island
  { a: 148, b: 214, set: "sea", ...day, cam: push(148, [4.0, 4.8, 31], [0.2, 3.4, 0], 0.002) },                                      // 3 the Abraham Crijnssen
  { a: 214, b: 268, set: "deck", ...day, cam: push(214, [0.4, 1.7, 7.6], [0, 1.5, 0], 0.003), blur: 2 },                             // 4 a Dutch minesweeper, stuck
  { a: 268, b: 304, set: "sea", ...dusk, az: 60, cam: push(268, [0.5, 6, 30], [0, 5.5, -20], 0.003) },                               // 5 the battle was lost
  { a: 304, b: 371, set: "map", ...day, cam: push(304, [1.3, 18, 15.5], [1.3, 0, 1.6], 0.002) },                                     // 6 run for Australia
  { a: 371, b: 474, set: "sea", ...day, cam: go(432, 462, [0.6, 6.2, 41], [-2.0, 3.6, 24], [0, 4.0, 0], [-2.35, 3.4, 0]) },          // 7 three others; alone
  { a: 474, b: 549, set: "sea", ...day, cam: push(474, [2.2, 4.6, 30], [0.4, 3.2, 0], 0.0018) },                                     // 8 seventeen miles an hour
  { a: 549, b: 607, set: "sea", ...day, cam: push(549, [2.6, 3.2, 24], [0.3, 6.6, 0], 0.002, 46) },                                  // 9 planes were faster
  { a: 607, b: 682, set: "deck", ...day, cam: push(607, [0.2, 1.8, 7.8], [0, 1.75, 0], 0.0028), blur: 2 },                           // 10 a ridiculous plan
  { a: 682, b: 737, set: "shore", ...day, cam: push(682, [0.6, 2.2, 10.5], [0, 2.3, 0], 0.003) },                                    // 11 chopped down trees
  { a: 737, b: 793, set: "sea", ...day, cam: push(737, [2.0, 5.0, 25], [0.2, 4.4, -6], 0.003) },                                     // 12 covered in jungle
  { a: 793, b: 889, set: "hull", ...day, cam: push(793, [0.5, 2.5, 9.4], [0, 2.6, 0], 0.002) },                                      // 13 painted like rocks
  { a: 889, b: 980, set: "sea", ...day, cam: push(889, [-1.4, 4.6, 24], [0, 4.0, 0], 0.0022) },                                      // 14 one job: staying still
  { a: 980, b: 1084, set: "sea", ...day, cam: push(980, [1.2, 5.6, 31], [0, 6.4, 0], 0.0008) },                                      // 15 all day long, did not move
  { a: 1084, b: 1132, set: "deck", ...day, cam: push(1084, [0.3, 1.5, 7.4], [0, 1.45, 0], 0.003), blur: 1.5 },                       // 16 sat under the leaves
  { a: 1132, b: 1200, set: "sea", ...day, cam: push(1132, [0, 40, 25], [0, 3, 0], 0.0015) },                                         // 17 no pilot was counting
  { a: 1200, b: 1238, set: "sea", ...dusk, az: 178, el: 24, cam: push(1200, [0.6, 4.6, 30], [0, 6.4, 0], 0.002) },                   // 18 the sun went down
  { a: 1238, b: 1291, set: "sea", ...night, cam: push(1238, [1.6, 4.4, 25], [0, 4.2, 0], 0.0025) },                                  // 19 started its engines
  { a: 1291, b: 1360, set: "map", ...night, cam: push(1291, [1.4, 14.5, 13], [1.4, 0, 1.5], 0.002) },                              // 20 further south
  { a: 1360, b: 1457, set: "sea", ...morn, cam: push(1360, [-0.4, 2.7, 9.6], [0.1, 2.5, 0], 0.0018), focus: [0, 1.5, -2], blur: 0.4 }, // 21 wasn't there yesterday
  { a: 1457, b: 1498, set: "sea", ...morn, cam: push(1457, [1.4, 4.0, 13], [0.4, 3.6, 0], 0.004) },                                  // 22 nobody noticed
  { a: 1498, b: 1590, set: "aus", ...day, cam: push(1498, [0.8, 3.0, 13.5], [0, 3.2, -3], 0.0018), blur: 0.4, focus: [0, 2, -2] },    // 23 the island pulled into Australia
  { a: 1590, b: 1683, set: "deck", ...day, cam: push(1590, [-0.3, 1.8, 7.8], [0, 1.6, 0], 0.0026), blur: 2 },                        // 24 the last ship out of Java
  { a: 1683, b: 1770, set: "sea", ...day, cam: push(1683, [3.6, 5.4, 24], [0.2, 3.0, 0], 0.0022) },                                  // 25 submarines and mines
  { a: 1770, b: 1852, set: "dock", ...morn, cam: push(1770, [2.4, 2.8, 14.5], [0, 3.6, -5], 0.002) },                                // 26 a museum ship
  { a: 1852, b: TOTAL, set: "dock", ...morn, cam: push(1852, [0.8, 4.4, 9.0], [-0.6, 4.5, -6], 0.0025) },                            // 27 they did take the trees off
];
export const KICKS: [number, number][] = [[PEEK, 0.4], [WHOOSH, 1.2], [WHOOSH + 9, 0.9], [FALL + 3, 1.0], [ENGINE, 0.6], [DOCKED, 0.6]];

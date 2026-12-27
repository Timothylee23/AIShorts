// Timeline of "The Great Rubber Duck Escape", timed to ducks-short/voice/words.json (30 fps).
// Toys face +x at yaw 0; yaw = -PI/2 faces +z. On the beach the sea is z > 0 and the land z < 0.
import * as THREE from "three";
import { clamp01, smooth, V3 } from "../bridge/story";
import type { CamS, Mood, Shot } from "../common/base";
export { clamp01, smooth };
export const FPS = 30, TOTAL = 2151, PI = Math.PI;
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
export const at = (f: number, f0: number, x0: number, v: number) => x0 + (v * (f - f0)) / FPS;

// ---------------- the sea ----------------
/** wave height scale per shot (0 = the flat tub / map) */
export const swell = (id: number) => (id === 1 || id === 4 ? 1.5 : id === 2 ? 0.75 : id === 3 ? 0.05 : id >= 5 && id <= 7 ? 0.16 : id === 11 ? 0.3 : id === 12 ? 0.4 : [13, 14, 25, 30].includes(id) ? 0.12 : id === 26 ? 0.1 : id === 8 ? 0.06 : id === 31 ? 0.05 : id === 27 ? 0.04 : 0.15);
export const seaY = (id: number, f: number, x: number, z: number) => { const t = f / FPS, A = swell(id); return A * (0.62 * Math.sin(0.34 * x + 0.2 * z + 1.2 * t) + 0.4 * Math.sin(-0.22 * x + 0.45 * z + 1.5 * t + 1) + 0.22 * Math.sin(0.85 * x - 0.6 * z + 2.2 * t)); };
export const seaTilt = (id: number, f: number, x: number, z: number) => { const e = 0.3; return [(seaY(id, f, x + e, z) - seaY(id, f, x - e, z)) / (2 * e), (seaY(id, f, x, z + e) - seaY(id, f, x, z - e)) / (2 * e)]; };
export const roll = (f: number) => 0.3 * Math.sin(f / 19 + 0.6);
export const sandY = (z: number) => (z > 2 ? -0.15 - 0.12 * (z - 2) : -0.15 + 0.075 * (2 - z));
/** container k of twelve leaves the deck here */
export const fallAt = (k: number) => 208 + k * 4.6;
export const POPS = [304, 331, 353, 376]; // duck, beaver, turtle, frog
/** where each kind lands after popping up */
export const SPOTS = [[-0.7, 1.5], [0.72, 1.35], [-1.0, -0.9], [1.05, -1.0]] as const;
/** where the sunglasses sit on the bleaching duck; the world sets it before the cards are placed */
export const SHADES = new THREE.Vector3();

// ---------------- moods ----------------
export const STORM: Mood = { sky: ["#8f9ab4", "#6d7896", "#515b7c", "#3f4967", "#323a55"], lit: [0.82, 0.88, 1.08], shade: [0.3, 0.33, 0.5], lift: [0.03, 0.05, 0.11], char: [0.82, 0.85, 1.0], fog: "#7a86a2", cloud: [0.42, 0.46, 0.6] };
export const ARCTIC: Mood = { sky: ["#fdeff0", "#dfe6f6", "#b4d0ee", "#8ab5e4", "#6b9cd8"], lit: [1.34, 1.42, 1.5], shade: [0.42, 0.5, 0.72], lift: [0.05, 0.07, 0.13], char: [0.95, 0.97, 1.05], fog: "#dbe8f6", cloud: [1.1, 1.08, 1.14] };

// ---------------- shots ----------------
type V = V3;
const push = (a: number, pos: V, look: V, rate = 0.0022, fov = 42, rol = 0) => (f: number): CamS => { const k = Math.exp(-rate * Math.max(0, f - a)); return { pos: pos.map((v, i) => look[i] + (v - look[i]) * k) as V, look, fov, roll: rol }; };
const heave = (c: (f: number) => CamS, a: number) => (f: number): CamS => { const s = c(f), y = a * Math.sin(f / 13); return { ...s, pos: [s.pos[0], s.pos[1] + y, s.pos[2]], roll: (s.roll ?? 0) + 0.05 * Math.sin(f / 17) }; };
export const SHOTS: Shot[] = [
  { a: 0, b: 58, set: "sea", az: 120, dawn: 1, mood: STORM, cam: heave(push(0, [36, 9, 17], [2.5, 4.2, 0], 0.003, 42), 0.5) },                    // 1 a storm
  { a: 58, b: 150, set: "sea", az: 130, dawn: 0.85, mood: STORM, cam: heave(push(58, [1.6, 3.4, 10.5], [0, 1.3, 0], 0.002, 44), 0.15) },          // 2 twenty-eight thousand bath toys
  { a: 150, b: 208, set: "map", az: 130, cam: push(150, [0, 17, 19], [0, 0, -1.5], 0.0022, 44) },                                                 // 3 Hong Kong to America
  { a: 208, b: 278, set: "sea", az: 120, dawn: 1, mood: STORM, cam: heave(push(208, [16, 6.8, 25], [2, 3.0, 2], 0.002, 44), 0.4) },               // 4 twelve containers
  { a: 278, b: 414, set: "sea", az: 130, cam: push(278, [0.4, 3.1, 8.6], [0, 0.85, 0], 0.0014, 42), blur: 5, focus: [0, 0.6, 1] },                // 5 ducks, beavers, turtles, frogs
  { a: 414, b: 469, set: "sea", az: 130, cam: push(414, [0.9, 1.7, 7.2], [0, 1.0, 0], 0.0025, 40), blur: 6, focus: [0, 0.6, 0.3] },              // 6 cardboard packets
  { a: 469, b: 542, set: "sea", az: 130, cam: push(469, [-0.7, 1.7, 6.7], [0, 0.8, 0], 0.0022, 40), blur: 7, focus: [0, 0.6, 0.3] },            // 7 mush
  { a: 542, b: 600, set: "sea", az: 130, cam: push(542, [0.5, 1.5, 5.9], [0, 0.8, 0], 0.0026, 42), blur: 5 },                                  // 8 no holes in the bottom
  { a: 600, b: 644, set: "cut", az: 130, cam: push(600, [0, -0.35, 7.6], [0, -0.6, 0], 0.003, 42) },                                            // 9 they couldn't fill up and sink
  { a: 644, b: 691, set: "sea", az: 130, cam: push(644, [-1.5, 6.6, 10.5], [0, 0.0, -9], 0.003, 46) },                                             // 10 off they paddled
  { a: 691, b: 718, set: "sea", az: 60, el: 20, dawn: 0.9, cam: push(691, [2.4, 1.5, 7.6], [0, 0.9, 0], 0.004, 42), blur: 4 },                     // 11 ten months
  { a: 718, b: 763, set: "beach", az: 130, cam: push(718, [2.6, 2.3, 9.0], [-0.3, 1.9, -4], 0.003, 44) },                                          // 12 washed up in Alaska
  { a: 763, b: 818, set: "beach", az: 130, cam: push(763, [-0.5, 2.0, -10.6], [-0.05, 1.2, 0], 0.0025, 42), blur: 4, focus: [0, 0.6, -3] },            // 13 the beachcomber
  { a: 818, b: 880, set: "office", az: 140, cam: push(818, [0.5, 2.2, 7.4], [0, 2.0, 0], 0.0025, 42), blur: 3 },                                  // 14 thrilled
  { a: 880, b: 966, set: "sea", az: 130, cam: push(880, [3.2, 3.4, 9.4], [0.1, 1.35, 0], 0.0018, 42), blur: 3 },                                   // 15 a thousand bottles
  { a: 966, b: 1019, set: "office", az: 140, cam: push(966, [-0.5, 2.3, 6.9], [0, 1.75, 0], 0.0025, 42), blur: 5, focus: [0, 1.3, 0.4] },          // 16 twenty back
  { a: 1019, b: 1059, set: "office", az: 140, cam: push(1019, [0.4, 1.6, 7.4], [0, 2.1, 0], 0.003, 44, 0.02) },                                  // 17 now somebody
  { a: 1059, b: 1126, set: "office", az: 140, cam: push(1059, [0.5, 3.8, 8.8], [0, 1.3, 0], 0.002, 44) },                                          // 18 twenty-eight thousand, for free
  { a: 1126, b: 1184, set: "office", az: 140, cam: push(1126, [0.7, 2.4, 6.9], [0, 1.75, 0], 0.0025, 42), blur: 4, focus: [0, 1.2, 0.4] },         // 19 logged every duck
  { a: 1184, b: 1238, set: "office", az: 140, cam: push(1184, [0.3, 2.3, 7.7], [0.0, 2.0, 0], 0.003, 42), blur: 4, focus: [0, 1.4, 0.4] },       // 20 fed it to a computer
  { a: 1238, b: 1292, set: "office", az: 140, cam: push(1238, [0.1, 2.0, 5.2], [0.0, 1.95, 0], 0.007, 40), blur: 4, focus: [0, 1.6, 0.4] },         // 21 it showed the Pacific turning
  { a: 1292, b: 1390, set: "tub", az: 130, cam: push(1292, [0.0, 7.6, 2.6], [0, 0.6, 0], 0.0018, 42) },                                         // 22 like a giant bathtub
  { a: 1390, b: 1432, set: "office", az: 140, cam: push(1390, [-0.4, 2.3, 7.7], [0, 2.05, 0], 0.003, 42), blur: 4, focus: [0, 1.4, 0.4] },          // 23 it even predicted
  { a: 1432, b: 1507, set: "beach", az: 130, cam: push(1432, [2.0, 2.3, 6.6], [-0.45, 1.45, -3.2], 0.002, 42) },                                    // 24 Washington State, right on time
  { a: 1507, b: 1562, set: "sea", az: 120, dawn: 0.9, mood: ARCTIC, cam: push(1507, [1.8, 3.6, 10.2], [0, 0.7, -2], 0.003, 44) },                  // 25 drift north
  { a: 1562, b: 1621, set: "sea", az: 120, dawn: 1, mood: ARCTIC, cam: push(1562, [0.8, 2.0, 7.8], [0, 0.75, 0], 0.0025, 42), blur: 6 },            // 26 frozen in
  { a: 1621, b: 1683, set: "globe", az: 140, cam: push(1621, [0, 13.5, 22], [0, 5.0, 0], 0.0022, 42) },                                            // 27 over the top of the world
  { a: 1683, b: 1738, set: "sea", az: 120, dawn: 0.7, mood: ARCTIC, cam: push(1683, [2.0, 3.0, 9.6], [0, 1.5, 0], 0.0025, 42) },                   // 28 dropped in the Atlantic
  { a: 1738, b: 1794, set: "maine", az: 130, cam: push(1738, [4.4, 2.6, 13], [-0.4, 4.0, -8], 0.003, 44) },                                        // 29 then, in 2003
  { a: 1794, b: 1889, set: "maine", az: 130, cam: push(1794, [0.7, 1.45, 4.6], [0, 1.15, -1.6], 0.002, 42), blur: 5, focus: [0, 0.8, -1] },          // 30 a duck turned up in Maine
  { a: 1889, b: 1952, set: "sea", az: 60, cam: push(1889, [0.6, 1.5, 4.6], [0, 1.1, 0], 0.0022, 42), blur: 5 },                                  // 31 bleached by the sun
  { a: 1952, b: 2023, set: "hall", az: 145, cam: push(1952, [0.4, 2.1, 6.4], [0, 1.65, 0], 0.0025, 42), blur: 4, focus: [0, 1.5, 0.6] },           // 32 paying hundreds
  { a: 2023, b: 2086, set: "tub", az: 135, cam: push(2023, [1.4, 3.3, 6.0], [0, 1.25, 0], 0.0025, 42) },                                         // 33 only one job
  { a: 2086, b: TOTAL, set: "tub", az: 135, cam: push(2086, [0.25, 1.75, 3.9], [0, 1.35, 0], 0.0028, 40), blur: 6, focus: [0, 1.3, 0.9] },         // 34 stay in the bath
];
export const KICKS: [number, number][] = [[64, 1.3], [1020, 0.6], [1482, 0.5], [1569, 0.8], [1696, 0.9], [2004, 0.5]];

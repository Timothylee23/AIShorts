// Timeline of "The Bear Who Joined the Army", timed to bear-short/voice/words.json (30 fps).
// The bear faces +z (the camera side) at yaw 0; vehicles face +x at yaw 0.
import { clamp01, smooth, V3 } from "../bridge/story";
import type { CamS, Mood, Shot } from "../common/base";
export { clamp01, smooth };
/** ten frames were added to the pause after "World War," so story time starts that much into the video */
export const LEAD = 10;
export const FPS = 30, TOTAL = 1890, PI = Math.PI;
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
export const at = (f: number, f0: number, x0: number, v: number) => x0 + (v * (f - f0)) / FPS;
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mix3 = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
/** decaying hop after an impact */
export const thud = (f: number, f0: number, h = 0.2, d = 5) => (f < f0 ? 0 : h * Math.exp(-(f - f0) / d) * Math.abs(Math.sin((f - f0) * 0.55)));

// ---------------- moments ----------------
export const STAMP = 186, POP = 330, GROW = [502, 509, 517], SALUTE = 594, GULP = 712, BITE = 782, LEASH = 1016, CAP = 1041, JOIN = 1234, PIN = 1470, SLAP = 1492, PERK = 1716, THROW = 1762, CATCH = 1784, WINK = 1862;
/** the lorry that brings the soldiers along the road: position and heading */
export const LYAW = -PI / 2 + 0.42;
export const lorryAt = (f: number) => { const d = 15 * (1 - ramp(f, 196, 288) * 0.94) + 0; return { d, x: 0.7 - d * Math.cos(LYAW), z: -1.6 + d * Math.sin(LYAW) }; };
/** a point given in the lorry's own space */
export const inLorry = (f: number, lx: number, lz: number) => { const p = lorryAt(f), c = Math.cos(LYAW), s = Math.sin(LYAW); return [p.x + lx * c + lz * s, p.z - lx * s + lz * c]; };
/** size of the growing cub */
export const grow = (f: number) => { let s = 0.5; for (const [i, g] of GROW.entries()) s = mix(s, [0.72, 0.98, 1.3][i], f < g ? 0 : 1 - Math.exp(-(f - g) / 1.6) * Math.cos((f - g) * 0.9)); return s; };
export const FLASH: V3[] = [[-24, 9, -80], [13, 17, -88], [-9, 12, -84], [24, 8, -72], [-33, 14, -90], [3, 8, -78], [18, 13, -95]];
/** flash strength at night: a few bursts per second, by frame */
export const flash = (f: number, k: number) => { const p = 23 + k * 9, n = (f + k * 13) % p; return n < 8 ? Math.exp(-n / 3) : 0; };

// ---------------- moods ----------------
export const SUN: Mood = { sky: ["#fbeccb", "#d8e6ea", "#8fc0e6", "#5fa1de", "#4388d4"], lit: [1.58, 1.48, 1.28], shade: [0.66, 0.55, 0.5], lift: [0.06, 0.05, 0.08], char: [1.0, 0.96, 0.91], fog: "#f0dfbe", cloud: [1.12, 1.1, 1.06] };
export const PORT: Mood = { sky: ["#dff0f2", "#bfe0ee", "#86c0e8", "#5a9fe0", "#4088d6"], lit: [1.5, 1.44, 1.3], shade: [0.62, 0.55, 0.58], lift: [0.05, 0.05, 0.09], char: [1.0, 0.97, 0.94], fog: "#cfe2ea", cloud: [1.12, 1.1, 1.1] };
export const NIGHT: Mood = { sky: ["#7484b8", "#54659e", "#3b4a86", "#2c3a72", "#212c60"], lit: [0.98, 1.0, 1.24], shade: [0.5, 0.46, 0.6], lift: [0.04, 0.05, 0.12], char: [0.9, 0.9, 1.02], fog: "#6878ac", cloud: [0.55, 0.6, 0.86] };
export const SCOT: Mood = { sky: ["#eef1ee", "#d3dfe6", "#a9c6dc", "#86afd2", "#6c9bc8"], lit: [1.38, 1.38, 1.3], shade: [0.58, 0.54, 0.56], lift: [0.05, 0.05, 0.08], char: [0.98, 0.97, 0.95], fog: "#d9e2e4", cloud: [1.08, 1.08, 1.1] };

// ---------------- shots ----------------
type V = V3;
const push = (a: number, pos: V, look: V, rate = 0.0022, fov = 42, roll = 0) => (f: number): CamS => { const k = Math.exp(-rate * Math.max(0, f - a)); return { pos: pos.map((v, i) => look[i] + (v - look[i]) * k) as V, look, fov, roll }; };
const go = (a: number, b: number, p0: V, p1: V, l0: V, l1: V) => (f: number): CamS => { const k = ramp(f, a, b); return { pos: mix3(p0, p1, k), look: mix3(l0, l1, k), fov: 42 }; };
const day = { dawn: 1, mood: SUN }, night = { dawn: 1, mood: NIGHT }, scot = { dawn: 1, mood: SCOT }, port = { dawn: 1, mood: PORT };
export const SHOTS: Shot[] = [
  { a: 0, b: 107, set: "camp", az: 130, ...day, cam: go(-14, 88, [-5.4, 1.7, 7.0], [2.6, 1.75, 7.4], [-4.4, 1.35, 0], [2.6, 1.5, 0]) },             // 1 one private was a bear
  { a: 107, b: 148, set: "camp", az: 130, ...day, cam: push(107, [0.4, 1.3, 7.4], [-0.02, 1.6, 0], 0.004), blur: 3 },                                  // 2 a real one, with a rank
  { a: 148, b: 212, set: "camp", az: 130, ...day, cam: push(148, [0.1, 4.3, 5.4], [0, 1.25, 0.2], 0.003) },                                        // 3 a number and his own paybook
  { a: 212, b: 293, set: "road", az: 130, ...day, cam: push(212, [1.4, 1.7, 8.8], [0.25, 1.45, 0], 0.0012) },                                       // 4 Polish soldiers in Iran
  { a: 293, b: 351, set: "road", az: 130, ...day, cam: push(293, [0.4, 1.6, 6.2], [0.05, 1.1, 0], 0.004), blur: 3 },                               // 5 a boy with an orphaned cub
  { a: 351, b: 380, set: "road", az: 130, ...day, cam: push(351, [0.3, 1.6, 6.4], [0, 1.2, 0], 0.003), blur: 3 },                                  // 6 and bought him
  { a: 380, b: 412, set: "camp", az: 130, ...day, cam: push(380, [0.2, 1.7, 5.8], [0, 1.15, 0], 0.005), blur: 3 },                                 // 7 named him Wojtek
  { a: 412, b: 498, set: "camp", az: 130, ...day, cam: push(412, [0.25, 1.05, 4.7], [0, 0.9, 0], 0.0025), blur: 3 },                             // 8 milk from a vodka bottle
  { a: 498, b: 556, set: "camp", az: 130, ...day, cam: go(499, 520, [0.23, 1.03, 4.0], [0.2, 1.7, 8.4], [0, 0.9, 0], [0, 1.3, 0]), blur: 2 },    // 9 he grew up
  { a: 556, b: 588, set: "camp", az: 130, ...day, cam: push(556, [0.3, 1.8, 8.0], [0, 1.5, 0], 0.004), blur: 2 },                                  // 10 wrestled the men
  { a: 588, b: 612, set: "camp", az: 130, ...day, cam: push(588, [0.4, 1.6, 7.6], [0, 1.6, 0], 0.005), blur: 3 },                                  // 11 learned to salute
  { a: 612, b: 661, set: "tent", az: 120, ...night, cam: push(612, [0.5, 1.6, 7.4], [0, 1.25, 0], 0.003) },                                         // 12 slept beside them
  { a: 661, b: 730, set: "camp", az: 130, ...day, cam: push(661, [0.2, 2.1, 7.6], [0, 1.55, 0], 0.0028), blur: 3 },                                // 13 habits: beer
  { a: 730, b: 773, set: "camp", az: 130, ...day, cam: push(730, [0.3, 1.8, 6.8], [0, 1.6, 0], 0.004), blur: 3 },                                  // 14 and cigarettes
  { a: 773, b: 820, set: "camp", az: 130, ...day, cam: push(773, [0.25, 2.1, 5.6], [0, 1.9, 0], 0.005), blur: 4, focus: [0, 1.9, 0.5] },          // 15 he usually ate
  { a: 820, b: 887, set: "dock", az: 130, ...port, cam: push(820, [1.3, 2.2, 10.6], [0, 2.9, -4], 0.002) },                                                 // 16 ordered to sail to Italy
  { a: 887, b: 957, set: "dock", az: 130, ...port, cam: push(887, [0.2, 1.9, 8.8], [-0.02, 1.75, 0], 0.0025), blur: 2 },                                        // 17 no pets on the ship
  { a: 957, b: 997, set: "dock", az: 130, ...port, cam: push(957, [0.1, 4.0, 5.2], [0, 1.35, 0.2], 0.004) },                                                // 18 so they signed him up
  { a: 997, b: 1032, set: "dock", az: 130, ...port, cam: push(997, [0.3, 1.6, 7.0], [-0.1, 1.5, 0], 0.004), blur: 3 },                                      // 19 not a pet any more
  { a: 1032, b: 1080, set: "dock", az: 130, ...port, cam: push(1032, [0.4, 1.5, 7.2], [0, 1.65, 0], 0.005), blur: 3 },                                      // 20 Private Wojtek
  { a: 1080, b: 1132, set: "hill", az: 60, ...night, cam: push(1080, [1.6, 2.8, 16.5], [0, 4.6, 0], 0.0018, 46) },                                   // 21 Monte Cassino
  { a: 1132, b: 1200, set: "hill", az: 142, ...night, cam: push(1132, [1.2, 2.2, 9.0], [0, 1.6, 0], 0.0022) },                                     // 22 hauled ammunition
  { a: 1200, b: 1257, set: "hill", az: 142, ...night, cam: push(1200, [0.4, 2.0, 8.6], [0, 1.5, 0], 0.0025) },                                     // 23 the bear joined the line
  { a: 1257, b: 1306, set: "hill", az: 142, ...night, cam: (f) => { const z = at(f, 1257, 0, 1.05); return { pos: [0.9, 1.4, 7.6 + z * 0.75], look: [0.05, 1.6, z], fov: 42 }; } }, // 24 carrying crates
  { a: 1306, b: 1342, set: "hill", az: 142, ...night, cam: push(1306, [0.2, 1.7, 6.8], [0, 1.5, 0], 0.004), blur: 2, focus: [0, 1.5, 0] },          // 25 one comrade swore
  { a: 1342, b: 1384, set: "hill", az: 142, ...night, cam: push(1342, [0.2, 1.9, 6.6], [0.1, 1.65, 0], 0.004), blur: 2 },                          // 26 the empty ones
  { a: 1384, b: 1444, set: "hill", az: 142, ...night, cam: push(1384, [0.4, 1.7, 7.6], [0, 1.15, 0], 0.003), blur: 2 },                            // 27 more of a soldier
  { a: 1444, b: 1481, set: "camp", az: 130, ...day, cam: push(1444, [0.5, 1.7, 7.2], [0, 1.65, 0], 0.005), blur: 3 },                              // 28 promoted to corporal
  { a: 1481, b: 1520, set: "camp", az: 130, ...day, cam: push(1481, [-0.7, 1.6, 6.6], [-1.0, 1.55, 0], 0.005) },                                   // 29 a bear carrying a shell
  { a: 1520, b: 1557, set: "camp", az: 130, ...day, cam: push(1520, [0.2, 1.7, 7.8], [0, 1.55, 0], 0.004), blur: 3 },                              // 30 on their badge
  { a: 1557, b: 1632, set: "zoo", az: 130, ...scot, cam: push(1557, [0.7, 1.8, 10.2], [0, 3.1, -4], 0.0022) },                                     // 31 Edinburgh Zoo
  { a: 1632, b: 1682, set: "zoo", az: 130, ...scot, cam: push(1632, [0.4, 2.3, 5.2], [0, 1.95, -3.6], 0.003), blur: 2 },                           // 32 old friends came to visit
  { a: 1682, b: 1744, set: "zoo", az: 130, ...scot, cam: push(1682, [0.3, 1.5, 6.2], [0.1, 1.55, 0], 0.0035), blur: 1.5 },                         // 33 when he heard Polish
  { a: 1744, b: 1804, set: "zoo", az: 130, ...scot, cam: push(1744, [0.3, 1.7, 7.3], [0, 1.75, 0], 0.0022), blur: 0.8 },                           // 34 threw him a cigarette
  { a: 1804, b: TOTAL, set: "zoo", az: 130, ...scot, cam: push(1804, [0.2, 1.5, 4.7], [0, 1.5, 0], 0.003), blur: 4, focus: [0, 1.5, 0.5] },        // 35 he still ate it
];
export const KICKS: [number, number][] = [[STAMP, 1.0], [GROW[2], 0.9], [1092, 0.8], [1118, 0.6], [CAP, 0.5], [SLAP, 1.0]];

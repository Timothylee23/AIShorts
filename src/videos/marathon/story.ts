// Timeline of "The Worst Marathon Ever Run", timed to marathon-short/voice/words.json (30 fps). x = running direction, y up, z toward the camera side.
import { clamp01, smooth, V3 } from "../bridge/story";
import type { CamS, Shot } from "../common/base";
export { clamp01, smooth };
export const FPS = 30, TOTAL = 2025, FLASH_AT = 137;
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** position at frame f when at x0 on frame f0, moving v m/s */
export const at = (f: number, f0: number, x0: number, v: number) => x0 + (v * (f - f0)) / FPS;

// ---------------- who is where (shared by cameras and cast) ----------------
export const WELL = 60, TREE = -60, PODIUM = -12;
export const lorzHook = (f: number) => at(f, 45, 0, 3);
export const hookCar = (f: number) => at(f, 88, 0, 5);
export const pack = (f: number) => at(f, 228, -150, 3.2);
export const officials = (f: number) => at(f, 322, -100, 6.5);
export const dustPack = (f: number) => at(f, 294, -102, 2.4);
export const chased = (f: number) => at(f, 697, 100, 4.6);
export const cuban = (f: number) => at(f, 755, -20, 2.8);
/** Lorz slows from a jog to a stop by the roadside, frame 934 -> 1011 */
export const lorzTires = (f: number) => { const T = 77 / FPS, t = Math.min(T, (f - 934) / FPS); return 20 + 2.6 * (t - (t * t) / (2 * T)); };
export const pickupCar = (f: number) => 23.4 - 9 * (1 - ramp(f, 950, 1004)) ;
export const rideCar = (f: number) => at(f, 1011, 40, 1.2) + 2.2 * Math.max(0, (f - 1020) / FPS) ** 2;
export const BREAK = 1070, HOP = 1096;
export const deadCar = (f: number) => { const T = 26 / FPS, t = (f - 1056) / FPS; return 140 + (t < T ? 4 * (t - (t * t) / (2 * T)) : 2 * T); };
export const lorzJogs = (f: number) => at(f, 1112, 150, 2.9);
export const hicks = (f: number) => at(f, 1302, 0, 1.7);
export const helped = (f: number) => at(f, 1423, 30, 2.1);
export const trip = (f: number) => at(f, 1594, 60, 1.5);
export const carried = (f: number) => at(f, 1724, -1.35, 1.5);
export const boston = (f: number) => at(f, 1938, 0, 3.2);
export const SLAM = 1832, REOPEN = 1868;
export const gateOpen = (f: number) => (f < 1866 ? 1 - ramp(f, SLAM - 9, SLAM) : 0.62 * ramp(f, REOPEN, REOPEN + 12));

// ---------------- shots ----------------
type V = V3;
/** camera pushing in on a fixed point */
const push = (a: number, pos: V, look: V, rate = 0.0022, fov = 40, roll = 0) => (f: number): CamS => { const k = Math.exp(-rate * Math.max(0, f - a)); return { pos: pos.map((v, i) => look[i] + (v - look[i]) * k) as V, look, fov, roll }; };
/** camera travelling along x with a mover, slowly pushing in */
const ride = (a: number, x: (f: number) => number, pos: V, look: V, rate = 0.0018, fov = 40, roll = 0) => (f: number): CamS => { const c = push(a, pos, look, rate, fov, roll)(f), d = x(f); return { ...c, pos: [c.pos[0] + d, c.pos[1], c.pos[2]], look: [c.look[0] + d, c.look[1], c.look[2]] }; };

export const SHOTS: Shot[] = [
  { a: 0, b: 88, set: "stadium", az: 130, cam: ride(0, (f) => lorzHook(f) * 0.8, [2.8, 1.8, 9.2], [0.3, 1.75, 0], 0.0028, 40), blur: 9, focus: [0, 1.4, 0] },                      // 1 first man to finish
  { a: 88, b: 137, set: "road", az: 130, cam: ride(88, hookCar, [4.2, 2.7, 8.2], [-0.1, 1.5, -0.4], 0.003, 42, 0.03), blur: 5 },                          // 2 ... part of it by car
  { a: 137, b: 208, set: "stadium", az: 125, cam: push(137, [15.5, 4.2, 6.6], [0, 1.9, -0.5], 0.0022, 42), blur: 3 },                                      // 3 start line, baking hot
  { a: 208, b: 294, set: "road", az: 130, cam: (f) => { const c = ride(208, pack, [9.5, 2.3, 3.4], [0, 1.5, -0.3], 0.001, 44)(f), u = 5.5 * ramp(f, 244, 290); return { ...c, pos: [c.pos[0] + u, c.pos[1] + 0.8 * u, c.pos[2]] }; } }, // 4 off down the dust road
  { a: 294, b: 360, set: "road", az: 130, cam: ride(294, dustPack, [5.5, 2.6, 9.5], [0.4, 1.5, 0], 0.0015, 44) },                                     // 5 officials' cars, dust
  { a: 360, b: 393, set: "road", az: 130, cam: ride(360, dustPack, [2.6, 1.8, 4.6], [0, 1.65, 0], 0.003, 40, -0.04), blur: 6 },                          // 6 into their lungs
  { a: 393, b: 459, set: "road", az: 130, cam: push(393, [WELL - 24, 11, 21], [WELL + 3, 0.5, -3], 0.003, 42) },                                         // 7 one water stop
  { a: 459, b: 496, set: "road", az: 130, cam: push(459, [WELL + 2.0, 2.4, 8.6], [WELL - 0.7, 1.6, -3.5], 0.003, 44), blur: 4 },                         // 8 a well
  { a: 496, b: 620, set: "road", az: 130, cam: push(496, [WELL + 4.8, 1.8, 5.2], [WELL + 3.95, 1.55, -2.5], 0.0018, 40), blur: 9 },                       // 9 the organiser
  { a: 620, b: 697, set: "road", az: 130, cam: push(620, [9.5, 5.2, 12.5], [0.2, 0.7, -0.4], 0.002, 44, 0.03) },                                             // 10 never finish
  { a: 697, b: 755, set: "road", az: 130, cam: (f) => { const x = chased(f), z = -7 * ramp(f, 700, 750); return { pos: [x + 2.5, 2.4, 8.5 + 0.35 * z], look: [x - 1.0, 1.2, z], fov: 42, roll: 0.03 }; } }, // 11 the dog
  { a: 755, b: 814, set: "road", az: 130, cam: ride(755, cuban, [1.8, 1.7, 6.2], [0, 1.4, 0], 0.0025, 40), blur: 8 },                                    // 12 Cuban postman
  { a: 814, b: 893, set: "road", az: 130, cam: push(814, [TREE + 1.2, 1.7, 0.6], [TREE - 0.1, 1.6, -5.6], 0.0025, 42), blur: 7 },                        // 13 apples, cramps
  { a: 893, b: 934, set: "stadium", az: 130, cam: push(893, [PODIUM + 2.0, 2.2, 19], [PODIUM + 0.95, 2.5, 6], 0.003, 42), blur: 9 },                       // 14 fourth
  { a: 934, b: 1011, set: "road", az: 130, cam: ride(934, (f) => lorzTires(f), [3.2, 1.8, 7.2], [0.6, 1.4, -0.4], 0.002, 42), blur: 6 },                 // 15 gives up
  { a: 1011, b: 1056, set: "road", az: 130, cam: ride(1011, (f) => rideCar(f) * 0.72 + 41 * 0.28, [6.5, 2.4, 6.4], [-0.2, 1.5, 0], 0.001, 42), blur: 4 },  // 16 climbs into a car
  { a: 1056, b: 1112, set: "road", az: 130, cam: push(1056, [146.2, 2.3, 6.8], [141.6, 1.45, 0.3], 0.0022, 44, -0.02), blur: 4 },                         // 17 breaks down, hops out
  { a: 1112, b: 1161, set: "road", az: 130, cam: ride(1112, lorzJogs, [-8.2, 2.5, 2.9], [2.4, 2.2, 0.35], 0.0015, 46) },                                  // 18 jogs to the stadium
  { a: 1161, b: 1196, set: "stadium", az: 130, cam: push(1161, [-2.6, 2.6, 2.4], [-3.75, 3.3, -10], 0.003, 44, 0.04) },                                     // 19 the crowd goes wild
  { a: 1196, b: 1302, set: "stadium", az: 130, cam: push(1196, [PODIUM + 1.6, 2.3, 17.8], [PODIUM + 0.45, 1.95, 6], 0.0016, 42), blur: 9 },                // 20 nearly handed the gold
  { a: 1302, b: 1381, set: "road", az: 130, cam: ride(1302, hicks, [2.4, 1.6, 6.6], [0.2, 1.5, 0], 0.003, 40), blur: 7 },                                // 21 Thomas Hicks
  { a: 1381, b: 1423, set: "road", az: 130, cam: push(1381, [WELL - 39.6, 1.35, 3.9], [WELL - 40.15, 0.95, 0], 0.0035, 38), blur: 11 },                    // 22 rat poison
  { a: 1423, b: 1594, set: "road", az: 130, cam: (f) => { const c = ride(1423, helped, [3.2, 1.9, 8.6], [0, 1.7, 0], 0.0012, 42)(f), k = ramp(f, 1557, 1572); return { ...c, pos: [c.pos[0] - 0.4 * k, c.pos[1], c.pos[2] - 1.0 * k], roll: -0.04 * k }; }, blur: 5 }, // 23 egg white and brandy
  { a: 1594, b: 1643, set: "road", az: 130, cam: (f) => ({ ...ride(1594, trip, [4.2, 1.7, 2.6], [0, 1.75, 0], 0.003, 46)(f), roll: 0.16 * Math.sin((f - 1594) / 8) }), blur: 14 }, // 24 seeing things
  { a: 1643, b: 1724, set: "stadium", az: 130, cam: ride(1643, (f) => carried(f) * 0.9, [3.0, 1.7, 8.4], [0.2, 1.55, 0], 0.002, 42), blur: 6 },              // 25 held up, feet in the air
  { a: 1724, b: 1810, set: "stadium", az: 130, cam: push(1724, [-2.4, 0.95, 9.0], [-0.1, 1.45, 0], 0.002, 42) },                                             // 26 slowest: overtaken by a tortoise
  { a: 1810, b: 1866, set: "gate", az: 130, cam: push(1810, [1.6, 1.9, 9.4], [0.1, 1.95, 0], 0.0022, 42), blur: 3 },                                      // 27 banned for life
  { a: 1866, b: 1903, set: "gate", az: 130, cam: push(1866, [1.1, 1.8, 7.6], [0.1, 1.8, 0], 0.003, 42), blur: 3 },                                        // 28 let back in
  { a: 1903, b: 1966, set: "town", az: 130, cam: ride(1903, (f) => boston(f) * 0.75, [3.4, 1.9, 8.2], [0.2, 1.8, 0], 0.002, 44), blur: 5 },                 // 29 Boston
  { a: 1966, b: TOTAL, set: "town", az: 130, cam: push(1966, [33.5, 1.9, 10.4], [31.25, 1.75, -0.5], 0.002, 44) },                                              // 30 without the car
];
export const KICKS: [number, number][] = [[45, 0.5], [208, 0.7], [BREAK, 1.6], [1078, 0.8], [1286, 0.7], [SLAM, 1.6], [1938, 0.5]];
export const idAt = (f: number) => SHOTS.findIndex((s) => f < s.b) + 1;

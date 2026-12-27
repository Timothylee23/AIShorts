// Timeline of "The War Australia Lost to Birds", timed to emu-short/voice/words.json (30 fps).
// Emus and vehicles face +x at yaw 0; yaw = -PI/2 faces +z, toward the camera side.
import * as THREE from "three";
import { clamp01, smooth, V3 } from "../bridge/story";
import type { CamS, Mood, Shot } from "../common/base";
export { clamp01, smooth };
export const FPS = 30, TOTAL = 2106, PI = Math.PI;
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
export const at = (f: number, f0: number, x0: number, v: number) => x0 + (v * (f - f0)) / FPS;
/** decaying hop after an impact */
export const thud = (f: number, f0: number, h = 0.2, d = 5) => (f < f0 ? 0 : h * Math.exp(-(f - f0) / d) * Math.abs(Math.sin((f - f0) * 0.55)));
/** fall from height h, landing on frame f1 */
export const drop = (f: number, f1: number, h: number, n = 9) => { const u = (f - f1 + n) / n; return u <= 0 ? h : u < 1 ? h * (1 - u * u) : thud(f, f1, h * 0.05); };

// ---------------- moments ----------------
export const WHEAT = 50;                                    // x of the wheat field in the farm set
export const MAJOR = 511, MEN = [532, 541], GUNS = [550, 558], PILE = 568;
export const JAM = 982, LOAD = 1040, GO = 1064;
export const NOS = [1784, 1801, 1818], UNVEIL = 1916, WINK = 2060, HAT = 2036;
export const truckGo = (f: number) => 1.7 * (Math.max(0, f - GO) / FPS) ** 2;
export const TV = 9;                                        // truck speed in the chase, m/s
export const chase = (f: number, a: number) => at(f, a, 0, TV);
/** the bouncing truck: height and pitch */
export const bounce = (f: number, k: number) => { const u = (f % 13) / 13, n = Math.floor(f / 13); return { y: k * 0.62 * 4 * u * (1 - u) * (0.7 + 0.3 * (n % 2)), rz: k * 0.13 * Math.sin(u * PI * 2) * (n % 2 ? 1 : -1), rx: k * 0.07 * Math.sin(f / 5) }; };
/** set by the world before the cards are placed: medal position on an emu's chest */
export const CHEST = new THREE.Vector3();

// ---------------- moods ----------------
export const DUSK: Mood = { sky: ["#ffd49a", "#ffb48a", "#e08f9a", "#9c7fb4", "#6a66a8"], lit: [1.3, 1.02, 0.86], shade: [0.42, 0.35, 0.47], lift: [0.04, 0.04, 0.1], char: [1.0, 0.87, 0.85], fog: "#eebb9c", cloud: [1.12, 0.86, 0.82] };
export const HEAT: Mood = { sky: ["#f7e6c4", "#cfdfe6", "#86b8e2", "#5a9bdc", "#3f82d0"], lit: [1.62, 1.5, 1.28], shade: [0.5, 0.41, 0.42], lift: [0.06, 0.05, 0.09], char: [1.0, 0.95, 0.9], fog: "#ecd9b8", cloud: [1.12, 1.1, 1.06] };

// ---------------- shots ----------------
type V = V3;
const push = (a: number, pos: V, look: V, rate = 0.0022, fov = 42, roll = 0) => (f: number): CamS => { const k = Math.exp(-rate * Math.max(0, f - a)); return { pos: pos.map((v, i) => look[i] + (v - look[i]) * k) as V, look, fov, roll }; };
const ride = (a: number, x: (f: number) => number, pos: V, look: V, rate = 0.0015, fov = 42) => (f: number): CamS => { const c = push(a, pos, look, rate, fov)(f), d = x(f); return { ...c, pos: [c.pos[0] + d, c.pos[1], c.pos[2]], look: [c.look[0] + d, c.look[1], c.look[2]] }; };
const day = { dawn: 1, mood: HEAT }, dusk = { dawn: 1, mood: DUSK };
export const SHOTS: Shot[] = [
  { a: 0, b: 68, set: "plain", az: 130, ...day, cam: push(0, [0.5, 1.25, 7.6], [0, 1.75, 0], 0.0028) },                                          // 1 Australia sent the army
  { a: 68, b: 126, set: "plain", az: 125, ...day, cam: push(68, [0.9, 1.0, 7.0], [0, 1.5, 0], 0.002, 44), blur: 4, focus: [0, 1.4, 0.4] },       // 2 a mob of giant birds
  { a: 126, b: 163, set: "plain", az: 130, ...day, cam: push(126, [1.2, 1.3, 7.0], [0.05, 1.75, 0], 0.004) },                                    // 3 and the birds won
  { a: 163, b: 211, set: "plain", az: 120, ...day, cam: push(163, [2, 12, 21], [0, 0.5, -8], 0.003, 44) },                                       // 4 twenty thousand emus
  { a: 211, b: 277, set: "farm", az: 130, ...day, cam: push(211, [0.6, 2.3, 10.4], [0, 1.9, -3], 0.0022) },                                      // 5 wandered into the farms
  { a: 277, b: 318, set: "farm", az: 130, ...day, cam: push(277, [WHEAT + 0.6, 7.2, 8.2], [WHEAT, 0.3, -1.6], 0.004) },                          // 6 found the wheat
  { a: 318, b: 382, set: "farm", az: 130, ...day, cam: push(318, [0.5, 1.8, 7.8], [0, 1.65, 0], 0.0025), blur: 3 },                              // 7 old soldiers
  { a: 382, b: 446, set: "farm", az: 130, ...day, cam: push(382, [0.3, 2.0, 7.2], [0, 2.05, 0], 0.002), blur: 5 },                               // 8 something they understood
  { a: 446, b: 484, set: "farm", az: 130, ...day, cam: push(446, [0.9, 1.7, 6.0], [0, 1.45, 0], 0.006), blur: 4 },                               // 9 machine guns
  { a: 484, b: 566, set: "plain", az: 130, ...day, cam: push(484, [0.5, 1.8, 8.6], [0, 1.5, 0], 0.0018), blur: 3 },                              // 10 one major, two men, two guns
  { a: 566, b: 611, set: "plain", az: 130, ...day, cam: push(566, [0.6, 2.1, 12.6], [0, 2.7, 0], 0.003) },                                       // 11 ten thousand bullets
  { a: 611, b: 653, set: "plain", az: 130, ...day, cam: push(611, [0.25, 1.75, 5.0], [0.12, 1.65, 0], 0.003), blur: 4, focus: [0.2, 1.6, -0.4] }, // 12 how hard could it be?
  { a: 653, b: 714, set: "plain", az: 135, ...day, cam: push(653, [1.0, 3.0, 10.6], [0, 1.2, -3], 0.003) },                                      // 13 fifty emus
  { a: 714, b: 786, set: "plain", az: 130, ...day, cam: push(714, [0, 8.6, 12.4], [0, 0.6, 0], -0.0018, 44) },                                   // 14 in every direction
  { a: 786, b: 880, set: "dam", az: 120, ...dusk, cam: push(786, [0.8, 1.8, 7.8], [0, 1.25, 0], 0.0022), blur: 3 },                               // 15 hid near a dam
  { a: 880, b: 912, set: "dam", az: 120, ...dusk, cam: push(880, [1.5, 4.6, 14.5], [0, 1.1, -6], 0.004, 44) },                                    // 16 a thousand emus
  { a: 912, b: 958, set: "dam", az: 120, ...dusk, cam: push(912, [0.7, 1.75, 6.2], [0.25, 1.4, 0], 0.003), blur: 3 },                             // 17 right up to them
  { a: 958, b: 1010, set: "dam", az: 120, ...dusk, cam: push(958, [0.55, 1.6, 6.2], [0.25, 1.4, 0], 0.003), blur: 4 },                             // 18 the gun jammed
  { a: 1010, b: 1094, set: "plain", az: 130, ...day, cam: ride(1010, (f) => 0.55 * truckGo(f), [6.0, 2.6, 10.2], [-0.2, 1.6, 0], 0.0015) },       // 19 a gun on a truck
  { a: 1094, b: 1140, set: "plain", az: 130, ...day, cam: ride(1094, (f) => chase(f, 1094), [7.2, 2.2, 6.6], [0.5, 1.5, 0.6], 0.002, 44) },        // 20 couldn't catch the emus
  { a: 1140, b: 1220, set: "plain", az: 130, ...day, cam: ride(1140, (f) => chase(f, 1140), [4.6, 2.3, 10.8], [-0.3, 2.0, 0], 0.0015) },           // 21 bounced so much
  { a: 1220, b: 1281, set: "plain", az: 130, ...day, cam: push(1220, [0.5, 2.0, 9.4], [0, 1.6, 0], 0.0025) },                                      // 22 a quarter of the bullets
  { a: 1281, b: 1354, set: "plain", az: 130, ...day, cam: (f) => { const k = ramp(f, 1288, 1340), m = (a: number, b: number) => a + (b - a) * k; return { pos: [0.4, m(1.8, 5.4), m(6.2, 13.5)], look: [0, m(1.55, 1.1), m(0, -1.5)], fov: 42 }; } }, // 23 nearly all of the emus were not
  { a: 1354, b: 1398, set: "office", az: 140, cam: push(1354, [0.4, 1.9, 7.0], [0, 1.75, 0], 0.003), blur: 2 },                                    // 24 the major said
  { a: 1398, b: 1446, set: "plain", az: 130, ...dusk, cam: push(1398, [2.6, 1.0, 8.6], [0, 1.65, 0], 0.003, 44) },                                 // 25 like tanks
  { a: 1446, b: 1512, set: "hall", az: 140, cam: push(1446, [0.4, 2.2, 8.8], [0, 1.9, 0], 0.0025) },                                               // 26 in parliament
  { a: 1512, b: 1548, set: "hall", az: 140, cam: push(1512, [0.3, 2.0, 6.6], [0, 2.25, 0], 0.004), blur: 3 },                                      // 27 a medal
  { a: 1548, b: 1588, set: "plain", az: 130, ...day, cam: push(1548, [0.9, 1.1, 7.4], [0, 1.45, 0], 0.002), blur: 3 },                             // 28 once more
  { a: 1588, b: 1635, set: "plain", az: 130, ...day, cam: push(1588, [0.3, 1.85, 6.8], [0.1, 1.8, 0], 0.003), blur: 3, focus: [0.1, 1.7, -0.3] },  // 29 claimed nearly a thousand
  { a: 1635, b: 1690, set: "plain", az: 120, ...day, cam: push(1635, [0.6, 12.5, 14.5], [0, 0.6, -2.2], 0.0025, 44) },                                // 30 hardly made a difference
  { a: 1690, b: 1776, set: "office", az: 140, cam: push(1690, [-0.4, 2.1, 9.2], [0, 1.75, 0], 0.0018) },                                           // 31 asked three more times
  { a: 1776, b: 1834, set: "office", az: 140, cam: push(1776, [0.2, 2.3, 6.8], [0, 1.6, 0], 0.0025), blur: 2 },                                    // 32 told no
  { a: 1834, b: 1908, set: "fence", az: 130, ...day, cam: push(1834, [0.6, 2.0, 8.6], [0, 1.45, 0], 0.0022) },                                     // 33 something less exciting
  { a: 1908, b: 1941, set: "fence", az: 130, ...day, cam: push(1908, [0.2, 2.2, 10.4], [0, 1.5, 0], 0.0012) },                                     // 34 a fence
  { a: 1941, b: 2018, set: "crest", az: 140, cam: push(1941, [0.5, 2.0, 11.0], [0, 2.3, 0], 0.0022) },                                            // 35 the coat of arms
  { a: 2018, b: TOTAL, set: "crest", az: 140, cam: push(2018, [1.0, 2.5, 4.9], [0.8, 2.3, 0], 0.0022, 40), blur: 3 },                          // 36 because it won
];
export const KICKS: [number, number][] = [[454, 0.9], [577, 0.6], [586, 0.9], [JAM, 0.8], [LOAD, 1.0], [1409, 1.0], [1784, 0.8], [1801, 0.9], [1818, 1.3], [UNVEIL, 0.5]];

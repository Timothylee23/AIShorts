// Timing, camera and mood helpers shared by the island, pig and meat shorts.
import { clamp01, smooth, V3 } from "../bridge/story";
import type { CamS, Mood } from "./base";
export { clamp01, smooth };
export type { V3 };
export const FPS = 30, PI = Math.PI;
export const ramp = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
export const at = (f: number, f0: number, x0: number, v: number) => x0 + (v * (f - f0)) / FPS;
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mix3 = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
/** decaying hop after an impact */
export const thud = (f: number, f0: number, h = 0.2, d = 5) => (f < f0 ? 0 : h * Math.exp(-(f - f0) / d) * Math.abs(Math.sin((f - f0) * 0.55)));
/** springy pop from 0 to 1 */
export const pop = (f: number, f0: number, d = 2.4) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0 + 1) / d) * Math.cos((f - f0 + 1) * 0.75));
export const push = (a: number, pos: V3, look: V3, rate = 0.0022, fov = 42, roll = 0) => (f: number): CamS => { const k = Math.exp(-rate * Math.max(0, f - a)); return { pos: pos.map((v, i) => look[i] + (v - look[i]) * k) as V3, look, fov, roll }; };
export const go = (a: number, b: number, p0: V3, p1: V3, l0: V3, l1: V3) => (f: number): CamS => { const k = ramp(f, a, b); return { pos: mix3(p0, p1, k), look: mix3(l0, l1, k), fov: 42 }; };

export const DAY: Mood = { sky: ["#e6f4ee", "#bfe4ee", "#86c8ea", "#55a5e2", "#3a8cd8"], lit: [1.52, 1.46, 1.3], shade: [0.6, 0.56, 0.6], lift: [0.05, 0.05, 0.09], char: [1.0, 0.98, 0.95], fog: "#cfe8ec", cloud: [1.12, 1.1, 1.1] };
export const SOFT: Mood = { sky: ["#f3f1e4", "#d6e4e8", "#a8cbe2", "#7fb2dc", "#639dd0"], lit: [1.42, 1.4, 1.28], shade: [0.6, 0.56, 0.57], lift: [0.05, 0.05, 0.08], char: [0.99, 0.98, 0.95], fog: "#dde6e4", cloud: [1.1, 1.09, 1.08] };
export const NIGHT: Mood = { sky: ["#7484b8", "#54659e", "#3b4a86", "#2c3a72", "#212c60"], lit: [0.98, 1.0, 1.24], shade: [0.5, 0.48, 0.64], lift: [0.04, 0.05, 0.12], char: [0.9, 0.9, 1.02], fog: "#6878ac", cloud: [0.55, 0.6, 0.86] };
export const DUSK: Mood = { sky: ["#ffc27a", "#f79a72", "#c87a92", "#7f6cae", "#4f569e"], lit: [1.4, 1.1, 0.98], shade: [0.55, 0.45, 0.6], lift: [0.06, 0.04, 0.1], char: [1.0, 0.9, 0.9], fog: "#eda583", cloud: [1.12, 0.82, 0.78] };
export const DAWNY: Mood = { sky: ["#fff0cf", "#ffdcc0", "#c9d6ea", "#92bfe6", "#6ba4dc"], lit: [1.5, 1.38, 1.2], shade: [0.6, 0.53, 0.6], lift: [0.06, 0.05, 0.09], char: [1.0, 0.96, 0.92], fog: "#fbe3c8", cloud: [1.14, 1.04, 1.0] };
/** camera gliding along with something that moves in x: x0 at frame a, v metres per second */
export const ride = (a: number, x0: number, v: number, pos: V3, look: V3, fov = 42) => (f: number): CamS => { const x = at(f, a, x0, v), k = Math.exp(-0.0015 * (f - a)); return { pos: [x + look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look: [x + look[0], look[1], look[2]], fov }; };

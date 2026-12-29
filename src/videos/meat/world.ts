// Sets and moving models of the meat short.
import * as THREE from "three";
import { Batch, V, lam } from "../bridge/build";
import { planksHD } from "../bridge/paint";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { hh } from "../common/cast";
import { MeatRain, Vulture, meat } from "../common/critters";
import { farmhouse } from "../emu/props";
import { grassTex, hills, oak } from "../bear/props";
import { fence, tuft } from "../pig/props";
import { glow } from "../lake/props";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";
const { PI, ramp, clamp01, mix, pop, thud } = S, FRONT = -PI / 2;
/** arc of the scraps that the startled vulture brings up */
export const lob = (f: number, i: number) => { const u = (f - S.UP - i * 2.5) / 30; return u < 0 ? null : { x: -0.35 - (0.6 + 0.22 * i) * u, y: 2.55 + (2.6 + 0.5 * hh(i)) * u - 5 * u * u, z: 0.6 + 0.4 * u }; };

export class World extends BaseWorld {
  private rain = new MeatRain(900); private big = Array.from({ length: 8 }, (_, i) => meat(i)); private birds = Array.from({ length: 5 }, (_, i) => new Vulture(i)); private kettle = P.kettle(); private stump = P.stump(); private plate = P.plate(); private perch = P.perch(); private scope = P.scope(); private jelly: THREE.Mesh; private lines: THREE.Mesh[] = []; private goals: THREE.Group[]; private hatM = new THREE.Group();
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["yard", "field", "table", "lab", "hall"]);
    const { yard, field, table, lab, hall } = this.sets, col = P.col, grass = () => mesh(flat(-900, 900, -900, 900, 0, 11), lam("beargrass", () => ({ map: repeat(grassTex()) })));
    this.jelly = new THREE.Mesh(new THREE.SphereGeometry(1, 34, 20), col("#8fd06a")); this.jelly.castShadow = true;
    this.root.add(this.rain.mesh, ...this.big, ...this.birds.map((v) => v.root), this.kettle, this.stump, this.plate, this.perch, this.scope, this.jelly, this.hatM);
    // ---- farm yard ----
    yard.add(grass()); { const b = new Batch(); farmhouse(b, -2.6, -8.5); fence(b, 2.6, 16, -6.4); fence(b, -18, -7.4, -6.4); hills(b, 4, ["#7da867", "#8fb872", "#719c60"], -120, 1); for (let i = 0; i < 16; i++) { const x = -30 + i * 4.2 + 2 * hh(i, 2), z = -17 - 14 * hh(i, 3); oak(b, x, 0, z, 6 + 3 * hh(i, 4), i); } oak(b, 4.6, 0, -9.5, 6.6, 2); for (let i = 0; i < 80; i++) tuft(b, (hh(i, 11) - 0.5) * 28, 3.6 - 15 * hh(i, 12), 0.7 + 0.6 * hh(i, 13), i); b.build(yard); }
    // ---- the patch from above ----
    field.add(grass()); { const b = new Batch(), sub = new THREE.Group(); farmhouse(b, 0, 0); b.build(sub); sub.scale.setScalar(0.32); sub.position.set(-4.0, 0, -8.4); sub.rotation.y = 0.2; field.add(sub); const t = new Batch(); for (let i = 0; i < 70; i++) { const x = (hh(i, 1) - 0.5) * 24, z = (hh(i, 2) - 0.5) * 34; if (Math.abs(x) < 5.4 && Math.abs(z) < 9.6) continue; if (i % 2) oak(t, x, 0, z, 1.9 + hh(i, 3), i); else tuft(t, x, z, 1.2, i); } t.build(field); }
    const w = glow("#ffffff", 1), L = (x0: number, z0: number, x1: number, z1: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.02, z1 - z0), w); m.position.set((x0 + x1) / 2, 0.05, (z0 + z1) / 2); this.lines.push(m); field.add(m); };
    for (let i = 0; i <= 10; i++) L(-3.6, -7.2 + i * 1.44 - 0.05, 3.6, -7.2 + i * 1.44 + 0.05); for (const s of [-1, 1]) L(s * 3.6 - 0.05, -7.25, s * 3.6 + 0.05, 7.25); this.goals = [-7.5, 7.5].map((z) => { const g = P.goal(); g.position.set(0, 0, z); field.add(g); return g; });
    // ---- close table top ----
    table.add(mesh(flat(-30, 30, -30, 30, 0, 11), lam("beargrass", () => ({ map: repeat(grassTex()) })))); { const g = P.group((b) => { P.box(b, P.wood(), -3, 0.9, -3, 3, 1.0, 3, 1.6); }); table.add(g); }
    // ---- laboratory ----
    lab.add(mesh(flat(-14, 14, -7, 30, 0, 3), lam("swfloor", () => ({ map: repeat(planksHD()) }))), P.bench()); { const b = new Batch(); P.lab(b); b.build(lab); } { const m = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), glow("#33284a", 1)); m.position.set(0, 30, -0.4); lab.add(m); }
    // ---- museum ----
    hall.add(mesh(flat(-14, 14, -7, 30, 0, 3), lam("swfloor", () => ({ map: repeat(planksHD()) })))); { const b = new Batch(); P.hall(b); b.build(hall); }
    void V;
  }
  protected pose(id: number, f: number) {
    const t = f / S.FPS, R = this.rain, put = (g: THREE.Object3D, x: number, y: number, z: number, yaw = 0, s = 1, rx = 0, rz = 0) => { g.visible = s > 0.01; g.position.set(x, y, z); g.rotation.set(rx, yaw, rz, "YXZ"); g.scale.setScalar(Math.max(s, 0.01)); };
    this.birds.forEach((b) => b.hide()); for (const g of [...this.big, this.kettle, this.stump, this.plate, this.perch, this.scope, this.jelly, this.hatM]) g.visible = false; R.begin(); const B = this.big;
    /** n scraps landing between frames a and b over a rectangle, clear of the middle strip */
    const shower = (n: number, a: number, b: number, x0: number, x1: number, z0: number, z1: number, s: number, v = 9, seed = 0) => { for (let i = 0; i < n; i++) R.fall(f, a + (b - a) * hh(i, seed + 3), mix(x0, x1, hh(i, seed + 1)), mix(z0, z1, hh(i, seed + 2)), s * (0.7 + 0.7 * hh(i, seed + 4)), i, v); };
    const drop = (g: THREE.Object3D, land: number, x: number, z: number, s: number, v = 11, y0 = 0) => { if (f < land - 40) return; const u = f - land; put(g, x, y0 + 0.1 * s + (u < 0 ? (-u / 30) * v : thud(f, land, 0.18, 4)), z, 0.5, s, u < 0 ? u * 0.2 : 0.06, u < 0 ? u * 0.12 : 0); if (u >= 0 && u < 6) { const k = 1 - 0.4 * Math.exp(-u / 2); g.scale.set(s * (2 - k), s * k, s * (2 - k)); } };
    const ground = (n: number, seed = 0, s = 0.34) => { for (let i = 0; i < n; i++) { const x = (hh(i, seed + 5) - 0.5) * 11, z = 2.2 - 9 * hh(i, seed + 6); if (Math.abs(x) < 1.7 && z > -0.6 && z < 1.4) continue; R.add(x, 0.04, z, s * (0.7 + 0.6 * hh(i, seed + 7)), 0, i, 0); } };
    switch (id) {
      case 1: shower(320, -60, 150, -6, 6, -7.5, 3.5, 0.44, 9); drop(B[0], S.THUD, 0.15, 3.0, 1.3, 14); break;
      case 2: break;
      case 3: put(this.kettle, 0.15, 0, 0.75, 0, 1.08); break;
      case 4: put(this.kettle, -1.25, 0, 0.3, 0, 1.1); drop(B[0], S.SMACK, 0.86, 0.9, 0.62, 13); drop(B[1], S.SMACK2, 0.05, 1.5, 0.66, 13); break;
      case 5: { for (let i = 0; i < 46; i++) { const x = (hh(i, 1) - 0.5) * 5.4, z = 1.6 - 5 * hh(i, 2), y = (hh(i, 3) * 6 + 6 - ((f - 340) / 30) * 0.95) % 6; if (Math.abs(x) < 0.75 && z > -0.5) continue; R.add(x + 0.22 * Math.sin(t * 2 + i), y, z, 0.26 + 0.12 * hh(i, 4), 0.9 + 0.5 * Math.sin(t * 2.4 + i), i, 0.5 * Math.sin(t * 1.8 + i * 2)); } const u = f - S.HAT; put(B[2], 0.02, 2.36 + (u < 0 ? -u * 0.04 : thud(f, S.HAT, 0.06, 4)), 0.12, 0.6, 0.46, 0.2 + (u < 0 ? 0.4 * Math.sin(u * 0.2) : 0), 0.05); break; }
      case 6: shower(420, 330, 470, -6.5, 6.5, -7.5, 4, 0.42, 9, 20); break;
      case 7: { for (let i = 0; i < 430; i++) { const x = (hh(i, 1) - 0.5) * 7.0, z = (hh(i, 2) - 0.5) * 14.2; R.fall(f, 420 + 52 * hh(i, 3), x, z, 0.3 + 0.18 * hh(i, 4), i, 12); } break; }
      case 8: put(B[3], 0, 1.09, -0.05, 0.4, 0.62 * pop(f, 516, 3), 0.05); for (let i = 0; i < 9; i++) R.add((hh(i, 1) - 0.5) * 3.2, 1.04, -1.3 - 1.4 * hh(i, 2), 0.45 + 0.15 * hh(i, 3), 0, i, 0); break;
      case 9: { drop(B[4], S.HAND, -0.52, -0.1, 0.98, 9, 1.06); break; }
      case 10: { const u = ramp(f, 660, 722); put(B[0], 0, mix(4.3, 2.95, u) + 0.04 * Math.sin(f / 7), 0.35, f * 0.03, 0.62, 1.1); ground(70); break; }
      case 11: case 12: put(this.stump, 0, 0, 0.5, 0, 0.86); put(this.plate, 0, 0.65, 0.5, 0, 0.9); put(B[5], 0, 0.78, 0.5, 0.2, 0.52, 0.3); ground(60, 3); break;
      case 13: { ground(60, 3); const u = ramp(f, S.GRAB, S.GRAB + 9); for (const s of [-1, 1]) put(B[s > 0 ? 6 : 7], s * mix(0.52, 0.34, u), mix(0.08, 1.75, u), mix(1.1, 0.5, u), 0.4, 0.46, mix(0.1, 1.2, u)); break; }
      case 14: ground(50, 3); break;
      case 15: ground(50, 3); break;
      case 17: { const k = f < S.JELLY ? 0 : Math.exp(-(f - S.JELLY) / 16) * Math.sin((f - S.JELLY) * 0.75), sw = ramp(f, S.SWELL[0], S.SWELL[1]), s = mix(0.28, 0.5, sw) * (1 + 0.03 * Math.sin(f * 0.8) * sw); put(this.plate, 0, 1.02, 0.25, 0, 1.15); put(this.jelly, 0, 1.12 + s * 0.62, 0.25, 0, 1, 0, 0.12 * k); this.jelly.scale.set(s * (1.12 + 0.14 * k), s * (0.75 - 0.14 * k), s * (1.12 + 0.14 * k)); break; }
      case 18: ground(60, 3); put(this.kettle, 1.55, 0, -0.9, 0, 1); break;
      case 19: put(this.scope, 0.22, 1.02, 0.25, 0, 1.05); break;
      case 21: put(this.plate, 0, 1.02, 0.3, 0, 1.3); put(B[5], 0, 1.24 + thud(f, 1346, 0.12, 5), 0.3, 0.2 * Math.sin(f / 6), 0.66, 0.4); break;
      case 22: { const x = mix(2.6, -1.0, ramp(f, 1362, 1420)); put(B[0], x, 4.3 + 0.18 * Math.sin(f * 0.35), 0, 0.3, 1.0, 1.05, -0.1); break; }
      case 23: { const u = pop(f, S.VULT, 3); if (u > 0.02) this.birds[0].pose(f, 0.62, mix(-1.2, 0.98, u), 0.5, FRONT - 0.35, 1.05, { lx: -0.2, wide: 1.1, tilt: 0.15 * Math.sin(f * 0.3), jaw: f > 1492 && f < 1498 ? 0.5 : 0 }); break; }
      case 24: { put(this.perch, 0.35, 0, 0); const st = f - S.STARTLE, a = st < 0 ? 0 : 1, g = f > 1544 && f < S.UP ? Math.sin((f - 1544) * 0.6) : 0, up = f >= S.UP && f < S.UP + 16; this.birds[0].pose(f, 0.4, 1.26 + thud(f, S.STARTLE, 0.5, 5), 0.05, FRONT - 0.75, 1.0, { ruffle: a && f < 1546 ? 1 : 0, wide: 1 + 0.35 * a, jaw: up ? 1.1 : a && f < 1546 ? 0.6 : 0, gulp: up ? 0.9 : g, nod: up ? 0.35 : f < S.STARTLE ? 0.1 : 0, lid: f < S.STARTLE ? 0.45 : f > S.UP + 16 ? 0.4 : 0, ly: f > S.UP + 14 ? -0.7 : 0 }); for (let i = 0; i < 6; i++) { const q = lob(f, i); if (q && q.y > 0) R.add(q.x, q.y, q.z, 0.3, f * 0.2 + i, i, f * 0.13); } break; }
      case 25: { const spot: [number, number, number][] = [[0.1, 10.3, 0], [-1.35, 8.6, -0.6], [1.35, 8.4, -0.4], [-1.0, 6.3, 0.2], [1.2, 6.1, 0]]; spot.forEach(([x, y, z], i) => { const n = S.FLOCK[i], j = f - n, X = x + (f - 1620) * -0.012, Y = y + 0.12 * Math.sin(f / 8 + i * 2), yaw = FRONT - 0.5; this.birds[i].pose(f, X, Y, z, yaw, 0.82, { fly: f / 19 + i * 0.3, jaw: j > 0 && j < 14 ? 1.1 : 0, nod: j > 0 ? 0.5 * Math.exp(-j / 20) : 0, gulp: j > -8 && j < 0 ? 0.8 : 0, lx: j < 0 && i ? (x > 0 ? -0.8 : 0.8) : 0, ly: i > 2 && j < 0 ? 0.8 : 0, wide: j > -8 && j < 4 ? 1.25 : 1 }); for (let k = 0; k < 7; k++) { const u = (j - k * 2.4) / 30; if (u < 0) continue; const b = this.birds[i].beak; R.add(b.x - 0.5 * u + 0.25 * (hh(k, i) - 0.5), b.y - 0.1 + 0.5 * u - 6.5 * u * u, b.z + 0.3 * u, 0.42, f * 0.17 + k, k, f * 0.1); } }); break; }
      case 26: ground(60, 3); break;
      case 28: { ground(70, 3); if (f > 1890) { const u = ramp(f, 1893, 1908); this.birds[0].pose(f, 0.0, mix(0.2, 1.42, u), -0.75, FRONT - 0.1, 1.12, { tilt: 0.16 * ramp(f, 1940, 1948), wink: f > S.WINK && f < S.WINK + 14 ? 1 : 0, lid: 0.15, lx: f < 1940 ? 0.7 * Math.sin((f - 1905) * 0.14) : 0 }); put(this.perch, 0, 0.12, -0.85); } else put(this.perch, 0, 0.12, -0.85); break; }
    }
    R.end();
    if (this.sets.field.visible) { this.lines.forEach((m, i) => { const u = ramp(f, S.LINES + (i > 10 ? 0 : i * 1.2), S.LINES + 8 + (i > 10 ? 6 : i * 1.2)); m.visible = u > 0.01; if (i > 10) m.scale.z = Math.max(0.01, u); else m.scale.x = Math.max(0.01, u); }); this.goals.forEach((g, i) => { const u = pop(f, S.LINES + 12 + i * 3, 3); g.visible = u > 0.02; g.scale.setScalar(Math.max(0.01, u)); }); }
    void clamp01;
  }
}

// Sets and moving models of the pig short.
import * as THREE from "three";
import { Batch, V, lam } from "../bridge/build";
import { planksHD } from "../bridge/paint";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { hh } from "../common/cast";
import { Pig, sheep } from "../common/critters";
import { Sea, tintSea, waterMat } from "../ducks/props";
import { grassTex } from "../bear/props";
import { glow } from "../lake/props";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";
const { PI, ramp, clamp01, mix, pop, thud, at } = S, FRONT = -PI / 2;
export const SHIPS: [number, number, number][] = [[-6.2, -16, -0.9], [2.4, -20, -0.75], [9.0, -29, -0.9], [-13, -36, -0.8], [-1.0, -44, -0.85]];

export class World extends BaseWorld {
  private W = waterMat(); private sea = new Sea(this.W.m); private pig = new Pig(); private ghost = new Pig("#f6f1ff", "#e4dcf4", "#f7c6cf", "#ffffff"); private sheep = Array.from({ length: 9 }, (_, i) => sheep(i)); private guns = Array.from({ length: 7 }, () => P.cannon()); private ships = SHIPS.map(() => P.frigate());
  private jack = new P.Flag("pgjackm", P.jackTex); private jack2 = new P.Flag("pgjackm", P.jackTex); private stars = new P.Flag("pgstarsm", P.starsTex); private pigFlag = new P.Flag("pgpigm", P.pigTex, 1, 0.62); private poles: THREE.Group[]; private camps: THREE.Group[]; private dots: THREE.Mesh[] = []; private tomb = P.grave(); private spud = P.spud(0.16); private bite = P.spud(0.12); private miniPole: THREE.Group; private backs: Record<string, THREE.Group> = {}; private trough = P.trough(); private feast = P.table(); private sheepSmall: THREE.Group[];
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["hill", "isle", "map", "farm", "post", "fence", "bay", "grave", "party", "hall", "park"]);
    const { hill, isle, map, farm, post, fence, bay, grave, party, hall, park } = this.sets, col = P.col, grass = () => mesh(flat(-900, 900, -900, 900, 0, 11), lam("beargrass", () => ({ map: repeat(grassTex()) })));
    this.root.add(this.sea.mesh, this.pig.root, this.ghost.root, ...this.sheep, ...this.guns, ...this.ships, this.jack.mesh, this.jack2.mesh, this.stars.mesh, this.pigFlag.mesh, this.tomb, this.spud, this.bite, this.trough);
    this.poles = [0, 1].map(() => P.group((b) => { P.cyl(b, "#fbf6ea", 0.045, 0, 0, 2.7, 0); b.add(new THREE.SphereGeometry(0.08, 12, 10), col("#ffd23c"), P.M(0, 2.74, 0)); })); this.root.add(...this.poles);
    const meadow = (g: THREE.Group, seed: number, near = -16, extra?: (b: Batch) => void) => { g.add(grass()); const b = new Batch(); P.backdrop(b, seed, near); b.add(flat(-300, 300, -105, -46, 0.05), col("#4f9fce")); for (let i = 0; i < 70; i++) P.tuft(b, (hh(i, seed + 11) - 0.5) * 26, 3.4 - 16 * hh(i, seed + 12), 0.8 + 0.6 * hh(i, seed + 13), i); extra?.(b); b.build(g); };
    meadow(hill, 3); meadow(grave, 9, -13, (b) => { P.fence(b, -6.8, 6.8, -3.2); }); meadow(party, 14, -15, (b) => { for (const [x, z, c] of [[-4.6, -7, "#fbf6ea"], [-2.2, -8.2, "#fbf6ea"], [2.6, -7.6, "#f3ead8"], [5, -7, "#fbf6ea"]] as const) P.tent(b, x, z, 2.1, c); for (let i = 0; i < 15; i++) { const x = -5 + i * 0.72, y = 3.9 - 0.55 * Math.sin((((i % 7) + 0.5) / 7) * PI); b.add(new THREE.ConeGeometry(0.2, 0.42, 3).rotateZ(PI), col(["#d8353f", "#fbf6ea", "#2c4a96"][i % 3]), P.M(x, y, -3)); } for (const x of [-5.2, 0, 5.2]) P.cyl(b, "#a5764a", 0.07, x, 0, 4.1, -3.05); });
    // ---- the farm: cabin, potato rows, fence ----
    meadow(farm, 5, -15, (b) => { P.cabin(b, -1.9, -7.2); P.fence(b, 2.4, 14, -5.2); P.fence(b, -14, -5, -5.2); for (let r = 0; r < 3; r++) { b.add(new THREE.SphereGeometry(1, 40, 8, 0, 7, 0, PI / 2).scale(4.4, 0.14, 0.42), col(r % 2 ? "#8a5f42" : "#7d543a"), P.M(0.2, 0, -0.55 - r * 1.1)); for (let i = 0; i < 11; i++) { const x = -3.7 + i * 0.76; if (r === 0 && Math.abs(x - 0.3) < 1.5) { if (i % 2) b.add(new THREE.SphereGeometry(1, 14, 6).scale(0.2, 0.05, 0.14), col("#523628"), P.M(x, 0.13, -0.5)); continue; } P.plant(b, x, -0.55 - r * 1.1, i + r); } } });
    meadow(fence, 21, -14, (b) => { for (const x of [0]) { for (const y of [0.45, 0.88]) P.box(b, "#b98a5a", x - 0.05, y - 0.06, -9, x + 0.05, y + 0.06, 1.6); for (let i = 0; i < 6; i++) P.box(b, "#9a7048", x - 0.08, 0, 1.3 - i * 1.9, x + 0.08, 1.15, 1.46 - i * 1.9); } for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) P.plant(b, -4.6 + i * 0.75, -1.6 - r * 1.2, i + r); });
    meadow(post, 27, -13, (b) => { P.post(b); P.fence(b, -9, -4.8, -3.6); });
    party.add(this.feast);
    // ---- toy island and map on water ----
    isle.add(mesh(flat(-900, 900, -900, 900, 0, 8), this.W.m), P.island()); this.camps = [P.camp("#fbf6ea", 1), P.camp("#f0e2c4", -1)]; isle.add(...this.camps); this.sheepSmall = [0, 1, 2, 3].map((i) => { const g = sheep(i); g.scale.setScalar(0.42); g.position.set(-1.2 + i * 0.8, P.isleY(-1.2 + i * 0.8, 1.6) - 0.02, 1.6 + 0.3 * (i % 2)); g.rotation.y = i * 1.1; isle.add(g); return g; });
    { map.add(mesh(flat(-900, 900, -900, 900, 0, 8), this.W.m)); const b = new Batch(); P.mapLand(b); b.build(map); } for (let i = 0; i < 80; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.34), glow("#ff5a4a", 1)); this.dots.push(d); map.add(d); }
    // ---- bay ----
    bay.add(mesh(new THREE.PlaneGeometry(260, 46).rotateX(-PI / 2).translate(0, 0, 17), col("#ecd6a0"))); { const b = new Batch(); for (let i = 0; i < 10; i++) { const h = 22 + 16 * hh(i, 3); b.add(new THREE.ConeGeometry(20, h, 11, 3), col(["#8fa3c4", "#9fb0cc"][i % 2]), P.M(-95 + i * 21, h / 2 - 2, -185)); b.add(new THREE.ConeGeometry(8, h * 0.38, 11), col("#fbfcff"), P.M(-95 + i * 21, h * 0.815 - 2, -185)); } for (let i = 0; i < 9; i++) b.add(new THREE.SphereGeometry(1, 18, 9, 0, 7, 0, PI / 2).scale(22, 6 + 5 * hh(i, 4), 9), col(i % 2 ? "#6f9f72" : "#629468"), P.M(-88 + i * 22, -1, -130)); for (const [x, z, r] of [[-6, -3.4, 0.8], [6.4, -2.4, 1.0], [-7.4, 1, 0.7], [7.6, 3, 0.8]]) b.add(new THREE.IcosahedronGeometry(r, 1).scale(1.25, 0.8, 1), col("#a39a92"), P.M(x, r * 0.3, z)); b.build(bay); }
    // ---- throne room ----
    hall.add(mesh(flat(-14, 14, -7, 30, 0, 3), lam("swfloor", () => ({ map: repeat(planksHD()) })))); { const b = new Batch(); P.hall(b); b.build(hall); } { const m = P.group((b) => { P.box(b, "#8a5a3c", -0.95, 0.72, -0.45, 0.95, 0.82, 0.5); for (const x of [-0.85, 0.77]) P.box(b, "#8a5a3c", x, 0, -0.35, x + 0.08, 0.72, 0.4); b.add(flat(-0.8, 0.8, -0.36, 0.42, 0.835), col("#7fc4dc")); b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 12).scale(0.9, 1, 0.8), col("#7db556"), P.M(0, 0.86, 0.02)); for (const s of [-1, 1]) b.add(new THREE.BoxGeometry(0.28, 0.04, 0.72), col("#8dbd5f"), P.M(s * 0.64, 0.86, 0.03)); }); m.position.set(0, 0, 0.7); hall.add(m); }
    // ---- the park today ----
    meadow(park, 33, -15, (b) => { P.blockhouse(b, -3.4, -8); P.cyl(b, "#fbf6ea", 0.09, 0.5, 0, 6.6, 0); b.add(new THREE.SphereGeometry(0.17, 14, 12), col("#ffd23c"), P.M(0.5, 6.7, 0)); P.cyl(b, "#cfc6bb", 0.5, 0.5, 0, 0.16, 0); }); this.miniPole = P.group((b) => P.cyl(b, "#b98a5a", 0.035, 0, 0, 1.75, 0)); park.add(this.miniPole);
    void this.backs; void V;
  }
  protected pose(id: number, f: number) {
    const set = S.SHOTS[id - 1].set, t = f / S.FPS, put = (g: THREE.Object3D, x: number, y: number, z: number, yaw = 0, s = 1, rz = 0, rx = 0) => { g.visible = s > 0.01; g.position.set(x, y, z); g.rotation.set(rx, yaw, rz, "YXZ"); g.scale.setScalar(Math.max(s, 0.01)); }, B = this.pig, G = this.ghost;
    B.hide(); G.hide(); for (const g of [...this.sheep, ...this.guns, ...this.ships, this.jack.mesh, this.jack2.mesh, this.stars.mesh, this.pigFlag.mesh, this.tomb, this.spud, this.bite, this.trough, ...this.poles]) g.visible = false; this.camps.forEach((c) => (c.visible = false)); this.feast.visible = id === 27;
    this.sea.mesh.visible = set === "bay"; tintSea(this.W.U, "day"); this.W.U.wFlow.value.set(0.3 * t, 0.12 * t); const wy = (x: number, z: number) => 0.1 * (0.62 * Math.sin(0.34 * x + 0.2 * z + 1.2 * t) + 0.4 * Math.sin(-0.22 * x + 0.45 * z + 1.5 * t + 1)); if (set === "bay") this.sea.set((x, z) => wy(x, z) + (z > -6.4 ? -0.4 : -0.14), -20);
    const chew = (a = 0.5) => a * (0.5 + 0.5 * Math.sin(f * 0.75)), munch = (x: number, z: number, yaw: number, s: number, o = {}) => { B.pose(f, x, 0, z, yaw, s, { jaw: chew(0.6), ...o }); };
    const inMouth = (sc = 1) => { this.bite.visible = true; this.bite.position.copy(B.mouth); this.bite.scale.setScalar(sc); this.bite.rotation.set(0, 0.4, 0.1 * Math.sin(f * 0.75)); };
    const flagOn = (F: P.Flag, k: 0 | 1, x: number, y: number, z: number, s = 1, up = 1, fs = 0.72) => { const p = this.poles[k]; put(p, x, y, z, 0, s); F.set(f, x + 0.05 * s, y + (0.75 + 1.9 * up) * s, z, s * fs); };
    switch (id) {
      case 1: put(this.guns[0], -1.95, 0, 1.3, 0, 1.05); put(this.guns[1], 1.95, 0, 1.3, PI, 1.05); put(this.guns[2], -2.2, 0, -3.5, 0); put(this.guns[3], 2.2, 0, -3.5, PI); { flagOn(this.stars, 0, -2.0, 0, -2.0, 1.45, 1, 0.6); flagOn(this.jack, 1, 0.55, 0, -2.0, 1.45, 1, 0.6); } break;
      case 2: { const g = f < 116 ? 0 : 1; munch(0.35, 0, FRONT - 0.55, 1.12, { jaw: g ? 0 : chew(0.7), lx: g ? 0.3 : -0.2, wide: 1 + 0.1 * g, ear: g }); inMouth(1.1); put(this.guns[0], -2.6, 0, -1.6, 0); put(this.guns[1], 2.6, 0, -1.6, PI); break; }
      case 3: case 25: { const c = id === 25; S.CAMPS.forEach((n, i) => { const g = this.camps[i], u = c ? pop(f, n, 3) : 0; g.visible = u > 0.02; g.scale.set(1, Math.max(0.01, u), 1); }); if (c) { if (f > S.CAMPS[0]) this.stars.set(f, 4.55, 4.35 * pop(f, S.CAMPS[0], 3), -0.9, 0.85); if (f > S.CAMPS[1]) this.jack.set(f, -4.45, 4.35 * pop(f, S.CAMPS[1], 3), -0.9, 0.85); } this.sheepSmall.forEach((g, i) => { g.children[1].rotation.z = -0.7 * clamp01(Math.sin(t * 1.4 + i)); }); break; }
      case 4: { const u = S.PLANT.map((n) => (f < n ? 1.1 * (1 - ramp(f, n - 7, n) ** 2) : -thud(f, n, 0.08, 3))); flagOn(this.stars, 0, -0.72, u[0], 0.55, 1.35, 1, 0.42); flagOn(this.jack, 1, 0.62, u[1], 0.4, 1.35, 1, 0.42); break; }
      case 7: { this.sheep.forEach((g, i) => { const x = 0.7 + 1.0 * (i % 3) + 0.3 * hh(i), z = 1.2 - 1.6 * Math.floor(i / 3) - 0.5 * hh(i, 1); if (i === 0) return put(g, 0.65, 0, 2.2, FRONT + 0.7, 1.05); put(g, x, 0, z - 1, i * 1.3, 1); g.children[1].rotation.z = -0.95 * clamp01(0.5 + Math.sin(t * 1.5 + i * 2)); g.children[1].position.y = 1.02 - 0.3 * clamp01(0.5 + Math.sin(t * 1.5 + i * 2)); }); break; }
      case 8: { const g = f < S.GLANCE ? 0 : ramp(f, S.GLANCE, S.GLANCE + 5) * (1 - ramp(f, 496, 501)), off = ramp(f, 499, 506); put(this.sheep[0], 0.72, 0, 0, FRONT - 0.1, 1.3); this.sheep[0].children[1].rotation.set(0, -0.75 * g + 0.8 * off, 0.12 * off, "YXZ"); this.sheep[0].children[1].position.y = 1.02; put(this.sheep[1], 2.0, 0, -2.6, 0.4); put(this.sheep[2], -2.4, 0, -4, 1.4); break; }
      case 10: { const s = f >= S.CAUGHT + 24 ? 1 : 0; munch(0.6, 0.15, FRONT - 0.65, 1.15, { nod: 0.38 * (1 - ramp(f, S.CAUGHT + 20, S.CAUGHT + 25)), lx: 0, wide: 1 + 0.12 * s, jaw: s ? 0 : chew(0.8), ear: s }); inMouth(1.15); put(this.spud, -0.55, 0.13, 0.75, 0.4); break; }
      case 11: { const u = clamp01((f - 674) / 38); munch(0.66, 0.1, FRONT - 0.25, 1.15, { nod: -0.05, jaw: chew(0.7), lid: 0.35, lx: -0.5 * ramp(f, 690, 695), tilt: 0.1 * Math.sin(u * 5), ear: 0.5 }); inMouth(1.05); put(this.spud, -0.5, 0.13, 0.7, 0.4); break; }
      case 13: { this.trough.visible = true; put(this.trough, -0.75, 0, 1.5, 0.12, 1.0); this.jack.set(f, 3.98, 6.45, -4.6, 1.15); put(this.sheep[0], 2.55, 0, -1.8, FRONT + 0.5, 0.95); break; }
      case 14: case 15: case 16: case 17: put(this.sheep[0], 2.3, 0, -4.4, FRONT + 0.4, 0.95); put(this.sheep[1], 1.3, 0, -6.4, 0.4, 0.95); break;
      case 18: flagOn(this.stars, 0, 0.0, 0, at(f, 1106, -3.4, 1.25), 1.5); break;
      case 19: put(this.ships[0], at(f, 1182, -7.5, 5.2), wy(0, -14), -14, -0.55, 1, 0.02 * Math.sin(f / 14)); this.jack.set(f, at(f, 1182, -7.5, 5.2) - 4.6, 10.6, -17, 1.2); break;
      case 20: SHIPS.forEach(([x, z, yaw], i) => { const u = i === 0 ? 1 : ramp(f, 1226 + i * 5, 1262 + i * 5); put(this.ships[i], x + (1 - u) * 26, wy(x, z), z, yaw, 1, 0.02 * Math.sin(f / 14 + i)); }); break;
      case 21: [-1.75, 0.05, 1.8].forEach((x, i) => put(this.guns[i], x, 0, 1.3, FRONT + 0.75 - i * 0.12, 0.95)); flagOn(this.stars, 0, 0.1, 0, -1.9, 1.5); break;
      case 22: put(this.tomb, 0, 0, 0); put(this.spud, 0, 0.42, 0.62, 0.3, 0.8); break;
      case 23: case 24: SHIPS.forEach(([x, z, yaw], i) => { if (i < 4) put(this.ships[i], x, wy(x, z), z - 14, yaw, 1, 0.02 * Math.sin(f / 14 + i)); }); break;
      case 26: flagOn(this.stars, 0, -1.7, 0, -2.4, 1.35, 1, 0.58); flagOn(this.jack, 1, 0.3, 0, -2.4, 1.35, 1, 0.58); break;
      case 31: { put(this.tomb, 0, 0, -0.3); const u = f < S.RISE ? 0 : ramp(f, S.RISE, S.RISE + 34); if (u > 0) G.pose(f, 0.15, mix(-0.6, 1.75, u) + 0.05 * Math.sin(f / 6), 0.35, FRONT - 0.3, mix(0.5, 1.0, Math.min(1, u * 2)), { halo: true, flap: Math.sin(f * 0.7), lx: 0, ly: 0.2, ear: 0.6 }); break; }
      case 32: { const h = S.hoist(f); this.jack.set(f, 0.58, mix(1.75, 6.45, h), 0, 1.25, 0.6 + h); break; }
      case 33: { this.jack.set(f, 0.58, 6.45, 0, 1.25, 1.2); const u = pop(f, S.OWN, 4), up = ramp(f, S.OWN, S.OWN + 16), sad = 1 - ramp(f, S.OWN - 2, S.OWN + 4); put(this.miniPole, 0.72, 0, 1.8, 0, 1.1); if (u > 0.02) this.pigFlag.set(f, 0.76, mix(0.95, 1.9, up), 1.8, 0.92 * Math.min(1, u)); G.pose(f, -0.5, 0.02, 1.4, FRONT + 0.35 * (1 - sad) - 0.12, 1.0, { sit: 1, halo: true, flap: sad ? 0 : Math.sin(f * 0.6), nod: 0.2 * sad - 0.1, lid: 0.35 * sad, ly: sad ? 0.8 * (1 - ramp(f, 2128, 2134)) - 0.6 * ramp(f, 2128, 2134) : 0.1, lx: sad ? 0.3 : 0, wink: f > 2178 && f < 2191 ? 1 : 0, ear: 0.9 - 1.3 * sad }); break; }
    }
    if (set === "map") { const n = this.dots.length; this.dots.forEach((d, i) => { const two = id === 6, side = two ? (i % 2 ? 1 : -1) : 0, u = two ? (Math.floor(i / 2) + 0.5) / (n / 2) : (i + 0.5) / n; const prog = two ? (side < 0 ? 0.24 + 0.8 * ramp(f, 351, 364) : 0.24 + 0.8 * ramp(f, 362, 376)) : 0.5 * ramp(f, 288, 334); const on = two || i % 2 === 0; const [x, z] = P.border(side, u), [x2, z2] = P.border(side, u + 0.01); d.visible = on && u < prog; d.position.set(x, 0.07, z); d.rotation.y = Math.atan2(x2 - x, z2 - z); }); }
  }
}

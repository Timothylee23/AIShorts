// Sets and moving models of the rooftop town short.
import * as THREE from "three";
import { Batch, lam } from "../bridge/build";
import { planksHD } from "../bridge/paint";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { hh } from "../common/cast";
import { grassTex } from "../bear/props";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";
const { PI, ramp, clamp01, mix, pop, thud } = S, FRONT = -PI / 2;

export class World extends BaseWorld {
  private huts = Array.from({ length: 6 }, (_, i) => P.hutModel(i)); private trees = [0, 1, 2].map((i) => P.featherTree(2.7, i)); private wire = P.wireTree(); private barrel = P.barrel(); private cars = ["#e2553f", "#f0b93a", "#4f9ac8"].map(P.plyCar); private post = P.signPost(); private plates = [0, 1].map(P.plateSign); private chair = P.lounger();
  private planes = [0, 1, 2].map(() => P.bomber()); private flyer = P.bomber(false); private stand = P.stand(); private bare = new THREE.Group(); private lawn = new THREE.Group(); private roads: THREE.Group[]; private miniHuts: THREE.Group[]; private miniTrees: THREE.Group[]; private saw = P.modelSaw(); private town = P.modelTown(); private mini1 = P.hutModel(0); private mini2 = P.hutModel(1); private model = P.modelPlant();
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["roof", "mini", "plant", "studio", "office"]);
    const { roof, mini, plant, studio, office } = this.sets, col = P.col, grass = () => mesh(flat(-900, 900, -900, 900, 0, 11), lam("beargrass", () => ({ map: repeat(grassTex()) }))), floor = () => mesh(flat(-26, 26, -28, 30, 0, 3), lam("swfloor", () => ({ map: repeat(planksHD()) })));
    this.root.add(...this.huts, ...this.trees, this.wire, this.barrel, ...this.cars, this.post, ...this.plates, this.chair, ...this.planes, this.flyer, this.stand);
    // ---- street level on the roof ----
    { const b = new Batch(); P.roofGround(b); P.rainier(b); for (let r = 0; r < 6; r++) for (const s of [-1, 1]) { P.hut(b, s * (3.55 + 0.2 * hh(r, s + 2)), -4.2 - r * 4.2, r * 2 + (s > 0 ? 1 : 0)); if (r < 5) P.hut(b, s * 8.4, -3.4 - r * 4.4, r * 3 + 2); } b.build(roof); for (let i = 0; i < 9; i++) { const t = P.featherTree(2.3 + 0.8 * hh(i), i); t.position.set((i % 2 ? 1 : -1) * (i < 6 ? 5.9 : 2.15), 0, -5.2 - i * 2.4); roof.add(t); } }
    // ---- the plant in miniature ----
    mini.add(grass()); { const b = new Batch(); P.shell(b); P.surround(b); P.rainier(b, -240, 0.9); b.build(mini); const r = new Batch(); P.bareRoof(r); r.build(this.bare); const l = new Batch(); P.roofLawn(l); l.build(this.lawn); mini.add(this.bare, this.lawn); }
    this.roads = P.ROADS.map(([a, c, d, e]) => { const g = P.group((b) => P.box(b, "#8f8d96", 0, 0, 0, d - a, 0.05, e - c)); g.position.set(a, P.RY + 0.18, c); mini.add(g); return g; });
    this.miniHuts = P.PLOTS.slice(0, 53).map(([x, z], i) => { const g = P.group((b) => P.hut(b, 0, 0.45, i * 5 + 1, 0.56)); g.position.set(x, P.RY + 0.18, z); mini.add(g); return g; }); this.miniTrees = P.PLOTS.slice(0, 53).filter((_, i) => i % 2 === 0).map(([x, z], i) => { const g = P.featherTree(1.5, i); g.position.set(x + 1.2, P.RY + 0.18, z + 0.5); mini.add(g); return g; });
    // ---- inside the plant ----
    plant.add(mesh(flat(-26, 26, -28, 20, 0, 1), col("#b9b4b0"))); { const b = new Batch(); P.plant(b); b.build(plant); } plant.add(P.lampRow());
    // ---- film studio ----
    studio.add(floor()); { const b = new Batch(); P.studio(b); b.build(studio); } { const f = P.facade(); f.position.z = -1; studio.add(f); for (const [x, z] of [[-4.7, 2.6], [6.6, 6.4]]) { const s = P.spot(); s.position.set(x, 0, z); s.rotation.y = x < 0 ? 0.6 + PI : 2.4; studio.add(s); } const p = P.palmTree(); p.position.set(-5.6, 0, -1.2); studio.add(p); }
    // ---- office ----
    office.add(floor(), P.workTable()); { const b = new Batch(); P.office(b); b.build(office); } office.add(this.model, this.saw, this.town, this.mini1, this.mini2);
  }
  protected pose(id: number, f: number) {
    const put = (g: THREE.Object3D, x: number, y: number, z: number, yaw = 0, s = 1, rz = 0, rx = 0) => { g.visible = s > 0.01; g.position.set(x, y, z); g.rotation.set(rx, yaw, rz, "YXZ"); g.scale.setScalar(Math.max(s, 0.01)); }, H = this.huts, T = this.trees;
    for (const g of [...H, ...T, this.wire, this.barrel, ...this.cars, this.post, ...this.plates, this.chair, ...this.planes, this.flyer, this.stand]) g.visible = false;
    const spin = (g: THREE.Object3D, v = 0.9) => g.children.slice(1).forEach((p, i) => (p.rotation.x = f * v + i));
    const set = S.SHOTS[id - 1].set;
    if (set === "roof" && ![15, 17, 27, 30].includes(id)) { put(H[0], -3.5, 0, -0.2); put(H[1], 3.5, 0, -0.2); }
    switch (id) {
      case 1: put(T[0], -2.0, 0, -1.2); put(this.cars[0], 0.1, 0.02, -2.6, FRONT, 1.1); break;
      case 14: put(this.wire, 0.15, 0, 0.1, f * 0.03, 1.05 * pop(f, 890, 3)); put(T[1], -2.3, 0, -2.2); break;
      case 15: { put(this.barrel, 0, 0, 0); const d = f < S.DIP + 4 ? mix(1.5, 1.2, ramp(f, 920, S.DIP + 4)) : f < S.LIFT ? mix(1.2, -0.75, ramp(f, S.DIP + 4, S.LIFT - 3)) : mix(-0.75, 1.02, ramp(f, S.LIFT, S.LIFT + 8)) + thud(f, S.LIFT + 8, 0.12, 5); put(f < S.LIFT ? this.wire : T[0], 0, d, 0, f * 0.05); break; }
      case 16: put(this.cars[0], 0.02, 0.02, 0.75, 0.32, 1.02); put(this.cars[1], -0.2, 0.02, -3.2, 0, 1.02); put(this.cars[2], 1.2, 0.02, -6.5, 0.5, 1.02); break;
      case 17: put(H[2], -1.0, 0, -0.7, 0, 1); put(H[4], 4.6, 0, -1.6); put(T[2], -2.6, 0, -1.6); break;
      case 18: put(this.cars[1], 0.9, 0.02, 3.2, 0, 1); put(this.cars[0], 0, 0.02, -3.4, FRONT); put(T[0], -2.6, 0, 1.0); put(T[1], 3.0, 0, 1.4); break;
      case 20: case 21: { const x = id === 21 ? 0 : 1.2, z = id === 21 ? 0 : 2.2; put(this.post, x, 0, z); this.plates.forEach((g, i) => { const u = id === 20 ? 0 : pop(f, S.SIGNS[i], 3); put(g, x + (i ? 0.1 : -0.1), 2.72 - i * 0.5, z + 0.08 + 0.02 * i, i ? 0.16 : -0.12, u, i ? -0.03 : 0.03); }); if (id === 20) put(this.cars[2], -1.0 + 0.0 * f, 0.02, 4.6, 0); put(T[1], -2.5, 0, -1.8); break; }
      case 22: put(T[0], -2.5, 0, -0.6); put(T[1], 2.5, 0, -0.8); put(this.cars[1], 0, 0.02, -3, FRONT); break;
      case 24: put(this.chair, -0.85, 0, 0.6, FRONT + 0.2, 1.1); put(H[3], 0.7, 0, -1.4, 0, 0.98); put(T[1], -2.1, 0, -1.6); break;
      case 25: case 26: put(T[0], -2.2, 0, -1.4); put(T[1], 2.3, 0, -1.8); break;
      case 27: { const u = ramp(f, S.OFF, S.OFF + 6), x = f > S.OFF + 6 ? (f - S.OFF - 6) * 0.035 : 0; put(H[2], x, 1.55 * u + 0.03 * Math.sin(f * 0.8) * u, 0.7, 0, 0.98, 0.03 * Math.sin(f * 0.5) * u); put(H[4], 4.0, 0, -2.2); put(T[2], -2.6, 0, -3.6); break; }
      case 29: put(T[0], -2.2, 0, 0.2); put(T[1], 2.3, 0, 0); put(this.cars[0], 0, 0.02, -2.6, FRONT); break;
      case 30: put(H[2], -0.35, 0, -0.2, 0, 1.0, f >= S.BONK ? 0.05 * Math.exp(-(f - S.BONK) / 7) * Math.sin((f - S.BONK) * 0.9) : 0); put(T[0], 2.4, 0, -1.6); put(T[1], -2.7, 0, -1.4); break;
      case 4: put(this.planes[0], -0.6, 0, -5.0, FRONT + 0.75, 0.8); put(this.stand, -1.15, 0, 0.2, 0, 0.9); break;
      case 5: case 23: { this.planes.forEach((g, i) => { put(g, [0, -8.5, 8.8][i] + (id === 23 && i === 0 ? 0 : 0), 0, [-8, -19, -19][i] + (id === 23 ? (f - 1470) * 0.018 : 0), FRONT - 0.32 * (i === 0 ? 1 : 0), 0.95); if (id === 23) spin(g, i === 0 ? 0.9 : 0.5); }); if (id === 5) put(this.stand, 3.7, 0, -2.4, 0.2, 1.1); break; }
      case 19: { const x = mix(-16, 16, clamp01((f - 1219) / 78)); put(this.flyer, x, 22, -10 - x * 0.35, -0.3, 0.62); spin(this.flyer, 1.4); break; }
    }
    if (set === "mini") {
      this.planes.forEach((g, i) => put(g, -7.3 + i * 7.3, 0.08, -4.6, FRONT, 0.34)); const build = id === 12 || id === 13, off = id === 28, plain = id === 6; this.bare.visible = plain || (id === 12 && f < S.LAWNS) || (off && f >= S.GONE[1]); this.lawn.visible = !plain && !(id === 12 && f < S.LAWNS) && !(off && f >= S.GONE[1]);
      if (id === 12) { const u = ramp(f, S.LAWNS, S.LAWNS + 10); this.lawn.scale.set(1, 1, Math.max(0.01, u)); this.bare.visible = u < 0.99; this.bare.scale.set(1, Math.max(0.01, 1 - ramp(f, 772, 790)), 1); this.bare.position.y = P.RY * ramp(f, 772, 790); } else { this.lawn.scale.set(1, 1, 1); this.bare.scale.set(1, 1, 1); this.bare.position.y = 0; }
      this.roads.forEach((g, i) => { const u = plain ? 0 : id === 12 ? ramp(f, S.STREETS + i * 3, S.STREETS + 10 + i * 3) : off ? 1 - ramp(f, S.GONE[1], S.GONE[1] + 6) : 1; g.visible = u > 0.01; g.scale.set(i < 2 ? Math.max(u, 0.01) : 1, 1, i < 2 ? 1 : Math.max(u, 0.01)); });
      this.miniHuts.forEach((g, i) => { const n = (i * 17) % 53, u = plain || id === 12 ? 0 : id === 13 ? pop(f, S.HOMES + n * 0.75, 2.4) : off ? 1 - ramp(f, S.GONE[0] + n * 0.3, S.GONE[0] + 4 + n * 0.3) : 1; g.visible = u > 0.01; g.scale.set(1, Math.max(u, 0.01), 1); g.position.y = P.RY + 0.18 + (off ? 2.5 * (1 - u) : 0); });
      this.miniTrees.forEach((g, i) => { const last = i === this.miniTrees.length - 14, u = plain || id === 12 ? 0 : id === 13 ? pop(f, S.HOMES + 12 + i, 2.4) : off ? (last ? 1 - ramp(f, S.LASTTREE + 2, S.LASTTREE + 7) : 1 - ramp(f, S.GONE[2] + i * 0.7, S.GONE[2] + 4 + i * 0.7)) : 1; if (off && last) g.position.set(0, P.RY + 0.1 + 1.2 * ramp(f, S.LASTTREE, S.LASTTREE + 6), -9.5); g.visible = u > 0.01; g.scale.setScalar(Math.max(u * (off && last ? 1.9 : 1), 0.01)); }); void build;
    }
    if (set === "office") { const k = 0.98; for (const g of [this.model, this.saw, this.town]) g.scale.setScalar(0.66); this.model.position.set(0, k, 0.1); this.saw.position.set(0, k, 0.1); this.town.position.set(0, k, 0.1); const gone = id === 10 && f >= S.DROP + 4, h = id === 11 && f >= S.HOUSE1 - 8; this.model.visible = !gone; this.saw.visible = !gone && !h; this.town.visible = h; const drop = (g: THREE.Object3D, n: number, x: number, z: number) => { const u = f - n; g.visible = id === 11 && u > -9; g.position.set(x, k + 0.277 + (u < 0 ? 0.16 * u * u * 0.1 : thud(f, n, 0.08, 4)), z); g.scale.setScalar(0.125); }; drop(this.mini1, S.HOUSE1, -0.26, 0.24); drop(this.mini2, S.HOUSE1 + 8, 0.26, 0.24); }
  }
}

// Four sets for the marathon short: the dusty country road, the stadium, its gate, and a Boston street.
import * as THREE from "three";
import { Batch, V, boxGeo, house, kitClone, lam, prop } from "../bridge/build";
import { cobbleHD, brick, grassHD } from "../bridge/paint";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { hh } from "../common/cast";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";

const VEG = ["tree_oak", "tree_fat", "tree_detailed", "tree", "tree_default", "tree-high-round"];
export class World extends BaseWorld {
  private cars = [P.car("#c8452f"), P.car("#3f6fb5"), P.car("#3f8a5c")]; private tape: THREE.Mesh; private tape2: THREE.Mesh; private doors = [P.door(), P.door()]; private tort = P.tortoise(); private crate = P.crate();
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["road", "stadium", "gate", "town"]);
    const { road, stadium, gate, town } = this.sets, dust = lam("mrdust", () => ({ map: repeat(P.dustRoad()) })), grass = lam("grassHD", () => ({ map: grassHD() })), col = P.col;
    this.root.add(...this.cars);
    // ---- road through the fields ----
    road.add(mesh(flat(-420, 420, -3.6, 3.6, 0.02, 7.2), dust), mesh(flat(-900, 900, -900, 900, 0, 4), grass));
    const b = new Batch();
    for (const [x0, x1, z0, z1, c] of [[-160, -90, -60, -24, "#e3c04f"], [-60, 4, -70, -30, "#d8b84a"], [30, 96, -58, -26, "#c9b04a"], [104, 170, -76, -34, "#e3c04f"]] as const) b.add(flat(x0, x1, z0, z1, 0.03), col(c));
    for (let i = 0; i < 190; i++) { const s = i % 4 === 0 ? 1 : -1, x = -230 + i * 2.5 + 3 * hh(i), z = s < 0 ? -11 - 46 * hh(i, 1) ** 1.6 : 26 + 40 * hh(i, 1); if (Math.abs(x - S.TREE) < 7 && z > -14) continue; if (Math.abs(x - S.WELL) < 5 && z > -13) continue; if (x > 94 && x < 118 && z > -19 && z < 0) continue; prop(b, {}, i % 5 === 1 ? "plant_bushLarge" : VEG[i % 6], x, 0, z, i % 5 === 1 ? 1.7 : 5.5 + 4 * hh(i, 2), i); }
    for (let i = 0; i < 70; i++) { const x = -200 + i * 6 + 2 * hh(i, 7); if (Math.abs(x - S.WELL) < 6 || Math.abs(x - S.TREE) < 3 || (x > 94 && x < 118)) continue; prop(b, {}, "plant_bush", x, 0, -4.8 - 1.2 * hh(i, 8), 0.6 + 0.5 * hh(i, 9), i); }
    // split-rail fence and telegraph poles along the far side
    for (let x = -220; x < 240; x += 3) { if (Math.abs(x - S.WELL) < 7 || Math.abs(x - S.TREE) < 7 || (x > 92 && x < 118)) continue; P.box(b, "#a9825a", x - 0.07, 0, -7.6, x + 0.07, 1.1, -7.46); for (const y of [0.45, 0.88]) P.box(b, "#b98f63", x, y, -7.58, x + 3, y + 0.1, -7.5); }
    for (let x = -210; x < 240; x += 22) { P.box(b, "#7a4f33", x - 0.1, 0, -9.1, x + 0.1, 7.4, -8.9); P.box(b, "#7a4f33", x - 0.09, 6.7, -9.9, x + 0.09, 6.85, -8.1); }
    house(b, -118, -20, 0.05, 9, 7, 5, 0, 0); house(b, 18, -24, -0.1, 9, 7, 5, 3, 0); house(b, 84, -21, 0, 8, 7, 5, 2, 0); house(b, -34, -27, 0.1, 10, 7, 5.4, 1, 0);
    // stadium in the distance at the end of the road
    P.box(b, "#dcc9a4", 196, 0, -24, 236, 9, 16); P.box(b, "#c8452f", 195, 9, -25, 237, 9.9, 17); for (let z = -22; z <= 14; z += 6) { P.box(b, "#efe6d4", 195.4, 0, z - 0.4, 196, 9, z + 0.4); P.cyl(b, "#8a5a3c", 0.12, 196.5, 9.9, 13.5, z); P.box(b, ["#e9b430", "#3f6fb5", "#c8452f"][Math.abs(z + 22) / 6 % 3], 194.2, 12.3, z - 0.04, 196.4, 13.4, z + 0.04); }
    b.build(road);
    const w = P.well(); w.position.set(S.WELL, 0, -4.9); road.add(w);
    const cr = this.crate; cr.position.set(S.WELL - 40, 0, -0.3); road.add(cr);
    const t = kitClone({}, "tree_oak", 6.4); if (t) { t.position.set(S.TREE - 1.9, 0, -7.2); t.traverse((o) => (o.castShadow = true)); road.add(t); }
    const ap = new Batch(); for (let i = 0; i < 16; i++) { const a = hh(i, 1) * 2.6 + 0.3, r = 2.35; ap.add(new THREE.SphereGeometry(0.13, 12, 10), col("#e2453c"), P.M(S.TREE - 1.9 + r * Math.cos(a), 3.6 + 2.0 * hh(i, 2), -7.2 + r * Math.sin(a))); }
    for (const [x, z] of [[-2.6, -5.0], [-1.3, -4.7], [1.6, -5.6], [0.9, -4.6], [-3.1, -5.8]]) ap.add(new THREE.SphereGeometry(0.12, 12, 10), col("#e2453c"), P.M(S.TREE + x, 0.12, z)); ap.build(road);
    // ---- stadium ----
    stadium.add(mesh(flat(-140, 140, -5.4, 4.2, 0.02, 7.2), dust), mesh(flat(-900, 900, -900, 900, 0, 4), grass));
    const s = new Batch(), white = col("#f7f2e6");
    P.grandstand(s, -45, 45);
    for (const z of [-5.4, 4.1]) s.add(boxGeo(V(-140, 0, z), V(140, 0.09, z + 0.12)), white); s.add(flat(-0.15, 0.15, -5.3, 4.1, 0.035), white);
    for (const z of [-2.1, 2.1]) { P.cyl(s, "#c8452f", 0.07, 0, 0, 2.7, z); s.add(new THREE.SphereGeometry(0.14, 14, 10), col("#e9b430"), P.M(0, 2.78, z)); }
    for (let i = 0; i < 60; i++) { const x = -190 + i * 6.4; if (Math.abs(x) < 50) continue; prop(s, {}, VEG[i % 6], x, 0, -14 - 26 * hh(i, 3), 7 + 4 * hh(i, 4), i); }
    s.build(stadium); const pd = P.podium(); pd.position.set(S.PODIUM, 0, 6); stadium.add(pd);
    // ---- stadium gate ----
    gate.add(mesh(flat(-60, 60, -0.4, 40, 0.02, 7.2), dust), mesh(flat(-900, 900, -900, 900, 0, 4), grass));
    const g = new Batch(), br = lam("mrbrick", () => ({ map: repeat(brick()) }));
    for (const k of [-1, 1]) { g.add(boxGeo(V(Math.min(k * 1.9, k * 26), 0, -0.5), V(Math.max(k * 1.9, k * 26), 4.6, 0.3), 2.4), br); P.box(g, "#efe6d4", Math.min(k * 1.85, k * 2.55), 0, -0.6, Math.max(k * 1.85, k * 2.55), 5.3, 0.5); g.add(new THREE.SphereGeometry(0.42, 18, 14), col("#e9b430"), P.M(k * 2.2, 5.7, -0.05)); prop(g, {}, "plant_bushLarge", k * 4.2, 0, 1.4, 1.6, k); prop(g, {}, "plant_bush", k * 6.2, 0, 1.6, 1.1, k + 3); }
    P.box(g, "#efe6d4", -26, 4.6, -0.65, 26, 4.85, 0.45); P.box(g, "#efe6d4", -1.9, 3.6, -0.5, 1.9, 5.0, 0.35); P.box(g, "#c8452f", -1.6, 3.85, 0.35, 1.6, 4.75, 0.42);
    for (let i = 0; i < 26; i++) prop(g, {}, VEG[i % 6], -40 + i * 3.2, 0, -14 - 12 * hh(i), 7 + 4 * hh(i, 1), i); g.build(gate);
    this.doors[0].position.set(-1.88, 0, -0.1); this.doors[1].position.set(1.88, 0, -0.1); gate.add(...this.doors);
    // ---- Boston street ----
    const cob = lam("mrcobble", () => ({ map: repeat(cobbleHD()) }));
    town.add(mesh(flat(-120, 120, -4.2, 4.2, 0.02, 5), cob), mesh(flat(-900, 900, -900, 900, 0, 4), grass));
    const n = new Batch(); P.box(n, "#cfc4b4", -120, 0, -8.6, 120, 0.14, -4.2); P.box(n, "#cfc4b4", -120, 0, 4.2, 120, 0.14, 5.4);
    for (let i = 0; i < 24; i++) house(n, -100 + i * 8.6, -12.4, 0, 8.4, 7, 7 + 1.6 * hh(i, 2), [7, 2, 5, 7, 3, 1][i % 6], 0.1);
    for (const z of [-2.4, 2.4]) { P.cyl(n, "#3f6fb5", 0.07, 0, 0, 2.8, z); n.add(new THREE.SphereGeometry(0.14, 14, 10), col("#e9b430"), P.M(0, 2.88, z)); }
    for (let x = -36; x < 60; x += 12) { P.cyl(n, "#3a3540", 0.06, x + 4, 0.1, 3.4, -4.7); n.add(new THREE.SphereGeometry(0.24, 14, 12), col("#fff3cf"), P.M(x + 4, 3.6, -4.7)); }
    n.build(town);
    // ---- finish ribbons (bow a little until the chest takes them) ----
    const ribbon = () => { const m = mesh(new THREE.BoxGeometry(0.03, 0.12, 4.2), col("#f4efe2")); m.position.y = 1.18; return m; };
    this.tape = ribbon(); this.tape2 = ribbon(); this.tape2.scale.z = 4.8 / 4.2; stadium.add(this.tape, this.tort); town.add(this.tape2);
  }
  protected pose(id: number, f: number) {
    const t = f / 30, put = (i: number, x: number | null, z: number, shake = 0) => { const c = this.cars[i]; c.visible = x !== null; if (x === null) return; c.position.set(x, 0.02 + 0.012 * Math.sin(t * 23 + i) + shake * 0.05 * Math.sin(f * 2.4), z); c.rotation.z = 0.008 * Math.sin(t * 17 + i) + shake * 0.03 * Math.sin(f * 1.9); for (let k = 1; k < 5; k++) c.children[k].rotation.z = -x / 0.475; };
    put(0, id === 2 ? S.hookCar(f) : id === 15 ? S.pickupCar(f) : id === 16 ? S.rideCar(f) : id === 17 ? S.deadCar(f) : id === 18 ? 143 : id === 30 ? 32.6 : null, id === 15 ? -2.1 : id === 30 ? -2.2 : 0, id === 17 && f >= S.BREAK - 6 ? Math.exp(-Math.max(0, f - S.BREAK) / 12) : 0);
    put(1, id === 5 ? S.officials(f) : id === 6 ? S.officials(f) - 4 : null, id === 5 ? 2.3 : -2.6); put(2, id === 5 ? S.officials(f) - 7.5 : null, 2.0);
    this.tape.visible = (id === 1 && S.lorzHook(f) < -0.2) || (id === 25 || (id === 26 && f < 1792)); this.tape2.visible = id === 29 && S.boston(f) < -0.2;
    const o = S.gateOpen(f); this.doors[0].rotation.y = 1.9 * o; this.doors[1].rotation.y = Math.PI - (id === 28 ? 0 : 1.9 * o); if (id === 27) this.doors[1].rotation.y = Math.PI - 1.9 * o;
    this.crate.visible = id === 22; this.tort.visible = id === 26; const x = S.at(f, 1766, 0.1, 1.25); this.tort.position.set(x, 0.02, 1.7); this.tort.scale.setScalar(0.72); for (let k = 1; k < 5; k++) this.tort.children[k].rotation.z = 0.5 * Math.sin(t * 9 + (k % 3 ? 0 : Math.PI));
  }
}

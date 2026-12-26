// Four sets for the Sweden short: the town street, the country road (ditch, border, forest), the voting hall, and the yard with its stage.
import * as THREE from "three";
import { Batch, V, boxGeo, house, lam, prop } from "../bridge/build";
import { grassHD, planksHD, stoneHD } from "../bridge/paint";
import { duck } from "../lake/props";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { hh } from "../common/cast";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";

const PAINT = ["#d8463a", "#f0b93a", "#5fae9a", "#efe6d2", "#e07a46", "#7fa6dc", "#8cbf5f", "#b9525f", "#f0d26a", "#4f9a8a", "#c9cfda", "#d98a9a", "#a8c8e0", "#e9a05a"];
const VEG = ["tree_oak", "tree_fat", "tree_detailed", "tree", "tree_default"];
export class World extends BaseWorld {
  private cars = [...PAINT.map((c, i) => P.auto(c, i % 3)), P.auto("#3f7fc4", 3), P.lorryModel(), P.busModel(), P.towModel()];
  private clock = P.clock(); private ducks = Array.from({ length: 5 }, () => duck()); private vote = P.ballotBox(); private riser: THREE.Group; private barrier: THREE.Group;
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["street", "country", "hall", "yard"]);
    const { street, country, hall, yard } = this.sets, col = P.col, grass = lam("grassHD", () => ({ map: grassHD() })), asph = lam("swasph", () => ({ map: repeat(P.asphalt()) })), pave = lam("swpave", () => ({ map: repeat(stoneHD("swpave", ["#ddd3c4", "#d3c8b8", "#e5dccf", "#cabfb0"], "#b3a899")) })), white = col("#f7f4ea");
    this.root.add(...this.cars, ...this.ducks);
    const lines = (b: Batch, x0: number, x1: number, edge: boolean) => { for (let x = x0; x < x1; x += 4) b.add(flat(x, x + 2.1, -0.09, 0.09, 0.035), white); if (edge) for (const z of [-4.15, 4.05]) b.add(flat(x0, x1, z, z + 0.11, 0.035), white); };
    // ---- town street ----
    street.add(mesh(flat(-260, 260, -4.4, 4.4, 0.02, 9), asph), mesh(flat(-900, 900, -900, 900, 0, 4), grass));
    const b = new Batch(); lines(b, -200, 220, false);
    for (const s of [-1, 1]) { b.add(boxGeo(V(-200, 0, s < 0 ? -7.8 : 4.4), V(220, 0.14, s < 0 ? -4.4 : 7.8), 3), pave); P.box(b, "#b9b1a6", -200, 0, s < 0 ? -4.5 : 4.36, 220, 0.16, s < 0 ? -4.36 : 4.5); }
    for (let i = 0; i < 42; i++) house(b, -170 + i * 8.5, -12.2, 0, 8.3, 7, 6.6 + 2.6 * hh(i, 2), [0, 1, 6, 4, 7, 2, 3, 5][i % 8], 0.1);
    for (let i = 0; i < 42; i++) house(b, -170 + i * 8.5, 19, Math.PI, 8.3, 7, 6.6 + 2.6 * hh(i, 4), [3, 6, 0, 7, 1, 4, 5][i % 7], 0.1);
    for (let x = -160; x < 210; x += 17) { if (Math.abs(x - S.CLOCK) < 4 || (x > 14 && x < 27) || (x > S.SIGNS - 12 && x < S.SIGNS + 10)) continue; P.cyl(b, "#3a4a5c", 0.07, x, 0.1, 4.4, -4.9); b.add(new THREE.SphereGeometry(0.26, 16, 12), col("#fff3cf"), P.M(x, 4.6, -4.9)); if (x + 8.5 < 14 || x + 8.5 > 27) prop(b, {}, VEG[Math.abs(x) % 5], x + 8.5, 0.12, -6.6, 4.4 + hh(x), x); }
    const F = ["wrap", "wrap", "arrow", "wrap", "tri", "wrap", "badge", "wrap"] as const;
    for (let i = 0; i < 30; i++) P.sign(b, S.SIGNS - 9 + i * 0.62, i % 2 ? -5.0 : -6.5, (i % 2 ? 2.1 : 3.1) + 0.5 * hh(i, 3), F[(i * 3 + (i >> 3)) % 8], 0.4 + 0.08 * hh(i, 5));
    for (const x of [-52, -28, 4, 70, 94]) P.sign(b, x, -4.8, 2.7, "arrow");
    b.build(street); this.clock.position.set(S.CLOCK, 0.12, -5.3); street.add(this.clock);
    // ---- country road ----
    country.add(mesh(flat(-420, 420, -4.3, 4.3, 0.02, 9), asph), mesh(flat(-900, 900, -900, 900, 0, 4), grass));
    const c = new Batch(); lines(c, -300, 320, true);
    c.add(flat(-300, 320, -7.0, -4.75, 0.025), col("#9a8a5e")); c.add(flat(-300, 320, -6.6, -5.2, 0.035), col("#5fa9c4"));
    for (let i = 0; i < 260; i++) { const x = -200 + i * 1.9 + hh(i), z = hh(i, 1) < 0.5 ? -4.95 : -6.85; if (x > -23 && x < -10 && z < -6) continue; for (let k = 0; k < 3; k++) c.add(new THREE.ConeGeometry(0.045, 0.35 + 0.3 * hh(i, k), 5).rotateZ(0.3 * (k - 1)), col(k % 2 ? "#5d9a3f" : "#79b54c"), P.M(x + 0.09 * k, 0.2, z)); }
    for (let i = 0; i < 230; i++) { const near = i % 5 === 0, x = -190 + i * 2.1 + 2 * hh(i), z = near ? 19 + 34 * hh(i, 1) : -11 - 44 * hh(i, 1) ** 1.5, hgt = 6 + 5 * hh(i, 2); if (!near && z > -19 && [-62, -14, 34, 92, 158].some((q) => Math.abs(x - q) < 7.5)) continue; if (Math.abs(x - S.BORDER) < 5 && z > -14 && !near) continue; if (i % 3 === 1) P.birch(c, x, z, hgt, i); else P.spruce(c, x, z, hgt, i); }
    for (const [i, x] of [-62, -14, 34, 158].entries()) { P.cottage(c, x, -14.5 - i % 2, 7 - (i % 2)); prop(c, {}, "plant_bushLarge", x - 4.6, 0, -11.5, 1.4, i); prop(c, {}, "plant_bush", x + 4.4, 0, -11.2, 0.9, i + 4); }
    for (let i = 0; i < 90; i++) { const x = -190 + i * 5 + 3 * hh(i, 6), z = i % 2 ? 5.4 + 4 * hh(i, 7) : -8 - 2 * hh(i, 7); c.add(new THREE.SphereGeometry(0.11, 8, 6), col(["#ffffff", "#ffd23c", "#e88ab0"][i % 3]), P.M(x, 0.34, z)); c.add(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 5), col("#5d9a3f"), P.M(x, 0.15, z)); }
    P.flag(c, S.BORDER - 4.2, -8.4, 7.4, "#2f6fc0", "#ffd23c"); P.flag(c, S.BORDER + 1.4, -8.4, 7.4, "#d8403a", "#f7f4ea");
    P.box(c, "#efe6d2", S.BORDER - 1.3, 0, -8.6, S.BORDER + 0.9, 2.6, -7.3); P.box(c, "#c8452f", S.BORDER - 1.5, 2.6, -8.8, S.BORDER + 1.1, 2.8, -7.0); P.box(c, "#8fc4de", S.BORDER - 0.8, 1.2, -7.3, S.BORDER + 0.4, 2.2, -7.26);
    c.add(flat(S.BORDER - 0.12, S.BORDER + 0.12, -4.2, 4.2, 0.04), col("#ffd23c")); c.build(country);
    this.barrier = P.group((g) => { P.box(g, "#5b5664", -0.2, 0, -0.2, 0.2, 1.15, 0.2); for (let i = 0; i < 10; i++) P.box(g, i % 2 ? "#f7f4ea" : "#d8403a", -0.06, 1.15 + i * 0.5, -0.06, 0.06, 1.65 + i * 0.5, 0.06); }); this.barrier.position.set(S.BORDER, 0, -4.9); country.add(this.barrier);
    // ---- the hall ----
    hall.add(mesh(flat(-60, 60, -30, 40, 0, 3.4), lam("swfloor", () => ({ map: repeat(planksHD()) }))));
    const q = new Batch(); P.box(q, "#a9c6d8", -60, 0, -3.9, 60, 14, -3.6); P.box(q, "#f2ead8", -60, 0, -3.62, 60, 1.05, -3.5); P.box(q, "#e6b53c", -60, 1.05, -3.62, 60, 1.17, -3.46); P.box(q, "#f2ead8", -60, 5.6, -3.62, 60, 5.9, -3.4);
    for (let x = -30; x <= 40; x += 5) { P.box(q, "#f2ead8", x - 0.2, 0, -3.62, x + 0.2, 5.6, -3.38); P.box(q, "#e6b53c", x - 0.28, 5.2, -3.62, x + 0.28, 5.5, -3.34); if ((x / 5) % 2) { P.box(q, "#f7f4ea", x + 1.45, 1.7, -3.62, x + 3.55, 5.0, -3.48); for (const u of [0, 1]) for (const v of [0, 1, 2]) P.box(q, "#d6eefa", x + 1.58 + u * 0.96, 1.82 + v * 1.05, -3.5, x + 2.44 + u * 0.96, 2.76 + v * 1.05, -3.44); } }
    q.add(flat(-3.2, 3.2, -2.6, 2.4, 0.02), col("#3f6fb5")); q.add(flat(-2.9, 2.9, -2.3, 2.1, 0.03), col("#5a86c4")); q.build(hall); hall.add(this.vote);
    this.riser = P.group((g) => { P.box(g, P.wood(), -2.4, 0, -1.7, 2.4, 1.2, -0.75, 1.6); P.box(g, "#e6b53c", -2.42, 1.1, -0.77, 2.42, 1.2, -0.73); }); hall.add(this.riser);
    const dk = P.desk(); dk.position.set(S.DESK, 0, 0); hall.add(dk);
    // ---- yard and stage ----
    yard.add(mesh(flat(-900, 900, -900, 900, 0, 4), grass)); const y = new Batch();
    P.cottage(y, -1.5, -9, 8); P.cottage(y, S.LINE + 1, -11, 7); for (let i = 0; i < 60; i++) { const x = -30 + i * 1.7, z = -16 - 16 * hh(i, 1); if (i % 3) P.birch(y, x, z, 6 + 4 * hh(i, 2), i); else P.spruce(y, x, z, 7 + 4 * hh(i, 2), i); }
    for (let x = -14; x < 32; x += 0.42) { P.box(y, "#f7f4ea", x, 0, -5.7, x + 0.26, 1.0 + 0.12 * (Math.round(x / 0.42) % 2), -5.62); } P.box(y, "#f7f4ea", -14, 0.62, -5.75, 32, 0.74, -5.7);
    for (const [x, z, h] of [[-3.3, -4.4, 1.1], [3.2, -4.6, 0.9], [S.LINE - 3.6, -4.4, 1.0], [S.LINE + 3.8, -4.2, 1.2], [S.STAGE - 5.6, -2, 1.5], [S.STAGE + 5.4, -2.2, 1.4]]) prop(y, {}, "plant_bush", x, 0, z, h, x);
    for (const x of [S.LINE - 2.5, S.LINE + 2.5]) { P.cyl(y, "#8a5a3c", 0.07, x, 0, 2.75, 0); P.box(y, "#8a5a3c", x - 0.05, 2.55, -0.5, x + 0.05, 2.65, 0.5); } P.box(y, "#f2ead8", S.LINE - 2.5, 2.6, -0.02, S.LINE + 2.5, 2.635, 0.02); y.build(yard);
    const tb = P.table(); tb.position.set(S.TABLE, 0, 0); const st = P.stageModel(); st.position.set(S.STAGE, 0, -1.2); yard.add(tb, st);
  }
  protected pose(id: number, f: number) {
    for (const c of this.cars) c.visible = false;
    for (const c of S.traffic(id, f)) { const o = this.cars[c.m]; o.visible = true; o.position.set(c.x, 0.02 + (c.y ?? 0) + (id === 31 || id === 27 ? 0 : 0.008 * Math.sin(f * 0.8 + c.m)), c.z); o.rotation.set(c.roll ?? 0, c.yaw, (c.y ?? 0) * 0.25, "YXZ"); }
    const min = id === 25 ? 59 + S.clamp01((f - 1458) / 12) : id === 20 ? 49 + S.clamp01((f - 1196) / 10) : id < 20 ? 47 : id < 25 ? 55 : 65, hour = 4 + min / 60;
    this.clock.children[1].rotation.z = (-min / 60) * Math.PI * 2; this.clock.children[2].rotation.z = (-hour / 12) * Math.PI * 2;
    this.vote.visible = id === 10; this.riser.visible = id === 11; this.barrier.rotation.x = f < 250 ? 0.25 : 1.35 * S.ramp(f, 250, 264);
    this.ducks.forEach((d, i) => { d.visible = id === 8 || id === 30; const k = i ? 1.35 : 2.3; d.scale.setScalar(k); if (id === 8) { d.position.set(-19.6 + i * 1.35 + 0.4 * S.at(f, 437, 0, 0.9), 0.0 + 0.03 * Math.sin(f / 5 + i), -5.9 + 0.25 * hh(i)); d.rotation.set(0, 0.3 * Math.sin(f / 14 + i), 0.06 * Math.sin(f / 5 + i)); } else { d.position.set(S.DUCKS + 0.12 * Math.sin(i * 2), 0.05 + 0.05 * Math.abs(Math.sin(f / 3 + i)), S.at(f, 1680, 0.2 - (i ? 0.45 + i * 0.75 : 0), 1.7)); d.rotation.set(0.12 * Math.sin(f / 3 + i), -Math.PI / 2, 0, "YXZ"); } });
  }
}

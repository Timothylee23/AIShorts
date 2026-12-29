// Sets and moving models of the island short.
import * as THREE from "three";
import { Batch, V, lam } from "../bridge/build";
import { planksHD } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { BaseWorld, flat, mesh, repeat } from "../common/base";
import { hh } from "../common/cast";
import { plane } from "../common/critters";
import { Sea, tintSea, waterMat } from "../ducks/props";
import { quayTex, bollard } from "../bear/props";
import { kangaroo } from "../emu/props";
import { skiff } from "../lake/props";
import { glow } from "../lake/props";
import * as P from "./props";
import * as S from "./story";
import { stage } from "./cast";
const { PI, ramp, clamp01, mix, pop, thud } = S;
const OPEN = new Set(["sea", "aus", "dock", "shore"]);

export class World extends BaseWorld {
  private W = waterMat(); private sea = new Sea(this.W.m); private ship = P.sweeper(); private rocky = P.sweeper(true); private hull = new THREE.Group(); private trees = P.TREES.map((_, k) => P.treeOn(k)); private bushes = P.BUSHES.map((_, k) => P.bushOn(k)); private others = [0, 1, 2].map(() => P.sweeper()); private planes = [0, 1, 2].map(() => plane());
  private coast: THREE.Group; private isles: THREE.Group; private above: THREE.Group; private nightSky: THREE.Group; private canopy: THREE.Group; private chain: THREE.Mesh; private falling: THREE.Group; private mapShips: THREE.Group[]; private mini: THREE.Group; private dots: THREE.Mesh[] = []; private boat = skiff("#e9b430"); private roo = kangaroo(); private mine = P.mine(); private scope = P.scope(); private last = P.treeOn(0); private deckCoast: THREE.Group; private ausBack: THREE.Group; private sunBall: THREE.Mesh;
  protected stage = stage;
  constructor() {
    super(S.SHOTS, ["sea", "deck", "map", "shore", "hull", "aus", "dock"]);
    const { sea, deck, map, shore, hull, aus, dock } = this.sets, col = P.col, sand = col("#f1dda6"), planks = lam("swfloor", () => ({ map: repeat(planksHD()) }));
    this.hull.add(this.ship, this.rocky, ...this.trees, ...this.bushes); this.trees.forEach((t, k) => { const [x, y, z] = P.TREES[k]; t.position.set(x, y, z); }); this.bushes.forEach((t, k) => { const [x, y, z] = P.BUSHES[k]; t.position.set(x, y, z); });
    this.root.add(this.sea.mesh, this.hull, ...this.others, ...this.planes, this.boat, this.mine, this.scope);
    // ---- open water with coast, islands, night sky ----
    this.coast = P.group((b) => P.coast(b, -80)); this.isles = P.group((b) => { P.isle(b, -17, -34, 6.5, 2); P.isle(b, 19, -46, 8, 5); P.isle(b, -30, -70, 9, 8); P.isle(b, 9, -88, 10, 11); }); this.above = P.group((b) => { P.isle(b, -7.5, -10, 4.4, 2); P.isle(b, 9.5, -17, 4.2, 5); P.isle(b, -6.0, 8, 3.6, 8); P.isle(b, -1, -27, 5, 12); });
    this.nightSky = new THREE.Group(); { const b = new Batch(); b.add(new THREE.SphereGeometry(6, 30, 20), glow("#fff6d8", 1.25), P.M(26, 78, -190)); for (let i = 0; i < 80; i++) b.add(new THREE.SphereGeometry(0.35 + 0.35 * hh(i), 6, 5), glow("#ffffff", 1.2), P.M((hh(i, 1) - 0.5) * 280, 24 + 110 * hh(i, 2), -210)); b.build(this.nightSky, false); }
    this.sunBall = new THREE.Mesh(new THREE.SphereGeometry(9, 40, 26), glow("#ffe2a0", 1.35)); this.chain = mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 8), col("#5a5564")); sea.add(this.coast, this.isles, this.above, this.nightSky, this.sunBall, this.chain);
    // ---- on deck ----
    deck.add(mesh(flat(-30, 30, -3.2, 30, 0, 3.2), planks), mesh(flat(-900, 900, -900, -3.2, -2.4, 11), this.W.m)); { const b = new Batch(); P.box(b, "#8fa3b5", -30, -2.4, -3.4, 30, 0.12, -3.2); for (let x = -9; x <= 9; x += 1.5) P.cyl(b, "#e8edf1", 0.05, x, 0, 1.15, -3.1); for (const y of [0.6, 1.12]) P.box(b, "#e8edf1", -30, y - 0.035, -3.14, 30, y + 0.035, -3.06); b.build(deck); }
    this.deckCoast = P.group((b) => P.coast(b, -90)); this.ausBack = P.group((b) => { for (let i = 0; i < 12; i++) b.add(new THREE.SphereGeometry(1, 18, 9, 0, 7, 0, PI / 2).scale(24 + 12 * hh(i), 5 + 5 * hh(i, 1), 10), col(["#d99a5a", "#c98a50", "#a9a860"][i % 3]), P.M(-110 + i * 20, -3, -85 - 12 * hh(i, 2))); });
    this.canopy = P.group((b) => { for (let i = 0; i < 26; i++) P.bush(b, -4.4 + (i % 13) * 0.74, 3.0 + 0.3 * hh(i, 1) + (i > 12 ? 0.5 : 0), i > 12 ? -1.8 : -0.4 + 0.3 * hh(i, 3), 0.55 + 0.25 * hh(i, 2), i); for (const [x, z, h, i] of [[-2.35, -1.2, 3.4, 1], [2.45, -1.4, 3.5, 2], [-3.3, -2.4, 3.8, 3], [3.4, -2.5, 3.6, 6], [0.9, -2.7, 3.2, 4]]) P.tree(b, x, 0, z, h, i); for (const [x, z, r] of [[-2.7, -0.2, 0.6], [2.8, -0.4, 0.65], [-1.7, -2.2, 0.5], [1.7, -2.3, 0.55]]) P.bush(b, x, 0, z, r, Math.round(x + 9)); }); deck.add(this.deckCoast, this.ausBack, this.canopy);
    // ---- toy map ----
    { map.add(mesh(flat(-900, 900, -900, 900, 0, 7), this.W.m)); const b = new Batch(); P.mapLand(b); b.build(map); } this.mapShips = [0, 1, 2, 3].map(() => { const g = P.sweeper(); map.add(g); return g; }); this.mini = new THREE.Group(); this.mini.add(P.sweeper(true), P.group((b) => { P.TREES.forEach(([x, y, z, h, i]) => P.tree(b, x, y, z, h * 1.25, i)); P.BUSHES.forEach(([x, y, z, r], k) => P.bush(b, x, y, z, r * 1.2, k)); })); map.add(this.mini); for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.09), glow("#fff6dc", 1)); this.dots.push(d); map.add(d); }
    // ---- jungle shore ----
    shore.add(mesh(new THREE.PlaneGeometry(80, 26, 1, 1).rotateX(-PI / 2).translate(0, 0, 4), sand)); { const b = new Batch(); P.coast(b, -70, 0.8); for (const [x, z, h, i] of [[-3.2, -2.6, 5.4, 3], [3.4, -3.4, 5.8, 6], [-4.4, -5, 5, 1], [4.9, -5.2, 5, 2], [-5.4, 0.2, 4.2, 5], [5.8, -1, 4.6, 7]]) P.tree(b, x, 0, z, h, i); for (const [x, z, r] of [[-2.4, -3.4, 0.7], [2.6, -4.2, 0.8], [-4, 0.6, 0.6], [4.2, 0.2, 0.7]]) P.bush(b, x, 0, z, r, Math.round(x + 9)); for (const x of [-1.6, 1.9]) { P.cyl(b, "#a9794c", 0.24, x, 0, 0.5, -1.2); P.cyl(b, "#e9c08c", 0.21, x, 0.5, 0.52, -1.2); } b.build(shore); }
    this.falling = P.group((b) => P.palm(b, 0, 0, 0, 5.2, 4)); shore.add(this.falling);
    // ---- the ship's side ----
    { const b = new Batch(); P.box(b, "#8fa3b5", -12, -0.4, -0.5, 12, 5.2, -0.3); P.box(b, "#b8402f", -12, -2.4, -0.52, 12, 0.35, -0.28); P.box(b, "#5f7386", -12, 5.2, -0.6, 12, 5.4, -0.1); for (let x = -9; x < 10; x += 2.5) P.box(b, "#7c90a2", x, 0.35, -0.31, x + 0.06, 5.2, -0.28); for (let i = 0; i < 14; i++) P.bush(b, -6.4 + i, 5.4 + 0.2 * hh(i), -0.5, 0.6 + 0.3 * hh(i, 1), i); for (const [x, h, i] of [[-3, 3, 3], [-1, 3.4, 1], [1.4, 3.2, 6], [3.2, 3.4, 2]]) P.tree(b, x, 5.4, -1.2, h, i); P.box(b, P.wood(), -3.1, 1.15, 0.0, 1.3, 1.27, 0.95, 1.5); for (const x of [-2.9, 1.1]) b.add(P.beam(V(x, 1.2, 0.45), V(x, 5.6, -0.1), 0.05), col("#e6d3a3")); b.build(hull); hull.add(mesh(flat(-900, 900, -0.3, 900, -0.55, 9), this.W.m)); }
    // ---- Australian jetty ----
    { const b = new Batch(); P.harbour(b); b.build(aus); const back = P.group((q) => { q.add(new THREE.SphereGeometry(1, 30, 8, 0, 7, 0, PI / 2).scale(150, 1.4, 22), sand, P.M(0, -0.7, -72)); for (let i = 0; i < 11; i++) q.add(new THREE.SphereGeometry(1, 18, 9, 0, 7, 0, PI / 2).scale(18 + 9 * hh(i), 4 + 5 * hh(i, 1), 10), col(["#d99a5a", "#c98a50", "#a9a860"][i % 3]), P.M(-80 + i * 16, -1, -78 - 10 * hh(i, 2))); for (let i = 0; i < 6; i++) { const x = -20 + i * 7.6, z = -60; P.box(q, ["#f2ead8", "#e8c9a0", "#d8e2e4"][i % 3], x - 2.2, 0, z - 3, x + 2.2, 3, z); q.add(new THREE.ConeGeometry(3.4, 1.7, 4).rotateY(PI / 4).scale(1, 1, 0.75), col(["#b8402f", "#8f9aa4"][i % 2]), P.M(x, 3.8, z - 1.5)); } }); aus.add(back); }
    aus.add(this.roo);
    // ---- museum quay ----
    dock.add(mesh(flat(-900, 900, -3.4, 900, 0.5, 6), lam("bearquay", () => ({ map: repeat(quayTex()) })))); { const b = new Batch(); P.box(b, "#a79d92", -200, -3, -3.8, 200, 0.62, -3.3); for (let i = -4; i < 5; i++) { b.add(new THREE.CylinderGeometry(0.3, 0.3, 0.6, 16), col("#4a4f5c"), P.M(i * 3.6 + 1.4, 0.8, -2.9)); } for (let i = 0; i < 9; i++) P.gable(b, -21 + i * 5.1, -30, 4.7, 6 + 2.6 * hh(i, 1), ["#c8604a", "#e3b56a", "#8fae9a", "#d98a6a", "#7f9ab4"][i % 5], i); P.box(b, "#a79d92", -200, -2, -33, 200, 0.05, -28.5); b.build(dock); void bollard; } dock.add(this.last);
    void twoTone;
  }
  protected pose(id: number, f: number) {
    const set = S.SHOTS[id - 1].set, t = f / S.FPS, p = S.shipAt(id, f), open = OPEN.has(set), put = (g: THREE.Object3D, x: number, y: number, z: number, yaw = 0, s = 1, rz = 0, rx = 0) => { g.visible = s > 0.01; g.position.set(x, y, z); g.rotation.set(rx, yaw, rz, "YXZ"); g.scale.setScalar(Math.max(s, 0.01)); };
    this.sea.mesh.visible = open; tintSea(this.W.U, [5, 19, 20].includes(id) ? "storm" : "day"); this.W.U.wFlow.value.set(0.3 * t, 0.12 * t);
    if (open) { const top = set === "dock" ? 0 : set === "shore" ? -0.25 : 0; this.sea.set((x, z) => S.seaY(id, f, x, z) + top, id === 17 ? -6 : 0); }
    for (const g of [...this.others, ...this.planes, this.boat, this.mine, this.scope, this.chain, this.last]) g.visible = false; this.roo.visible = id === 23;
    // the ship and its disguise
    this.hull.visible = p.on && open; const y = open ? S.shipY(id, f) : 0, jig = id === 19 ? 0.05 * Math.sin(f * 1.7) * ramp(f, S.ENGINE - 2, S.ENGINE + 3) : 0; this.hull.position.set(p.x, y + jig, p.z); this.hull.rotation.set(0.018 * Math.sin(f / 21) * (id === 8 || id === 9 ? 2 : 1), p.yaw, (id === 8 ? 0.035 : 0.01) * Math.sin(f / 15), "YXZ"); this.hull.scale.setScalar(1);
    this.rocky.visible = p.rock; this.ship.visible = !p.rock; const nT = this.trees.length, nB = this.bushes.length; const grown = (k: number, n: number) => (id === 12 ? pop(f, S.GROW + 2 + (k / n) * 38, 3) : p.leaf > 0.5 ? 1 : 0);
    this.trees.forEach((g, k) => { const s = grown((k * 7) % nT, nT); g.visible = s > 0.02; g.scale.setScalar(Math.max(0.01, s)); g.rotation.z = 0.02 * Math.sin(f / 14 + k); }); this.bushes.forEach((g, k) => { const s = grown((k * 11) % nB, nB); g.visible = s > 0.02; g.scale.setScalar(Math.max(0.01, s)); });
    // scenery of the open-water shots
    this.coast.visible = [3, 7, 9, 12, 25].includes(id); this.isles.visible = [1, 2, 14, 15, 18, 19, 21, 22].includes(id); this.above.visible = id === 17; this.nightSky.visible = id === 19; this.sunBall.visible = id === 18; if (id === 18) this.sunBall.position.set(-20, mix(46, 14, clamp01((f - 1200) / 38)), -170);
    this.deckCoast.visible = id === 4 || id === 10 || id === 16; this.ausBack.visible = id === 24; this.canopy.visible = id === 16 || id === 24;
    if (id === 15 || id === 14 || id === 2) { const [ax, az] = S.onShip(id, f, 8.6, 0.9), a = V(ax, 1.6 + y, az), b = V(ax + 1.5, -0.8, az + 1.2), d = b.clone().sub(a); this.chain.visible = true; this.chain.position.copy(a).addScaledVector(d, 0.5); this.chain.scale.set(1, d.length(), 1); this.chain.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }
    const fly = (k: number, x: number, y0: number, z: number, yaw: number, s: number, rz = 0, rx = 0) => { const g = this.planes[k]; put(g, x, y0, z, yaw, s, rz, rx); g.children[1].rotation.x = f * 1.9; };
    switch (id) {
      case 1: for (let k = 0; k < 3; k++) fly(k, S.at(f, 0, -20 - k * 5.5, 13), 14.4 + 1.6 * (k === 1 ? 1 : k * 0.6) + 0.2 * Math.sin(f / 9 + k), -12 - k * 2, 0, 0.62, 0.02, 0.12); break;
      case 5: for (let k = 0; k < 3; k++) put(this.others[k], [-9, 7, -3][k], S.seaY(id, f, k * 4, -30) - (k === 1 ? 0.8 : 0.1), [-34, -40, -56][k], [0.4, 2.7, 0.2][k], 1, k === 1 ? 0.14 : 0.03); break;
      case 7: for (let k = 0; k < 3; k++) if (f < S.VANISH + k * 6) put(this.others[k], [-7.0, 2.35, 7.0][k], S.seaY(id, f, k * 5, 0) * 0.8, S.at(f, 370, [-6, -4, -7][k], 1.0), -PI / 2, 1, 0.012 * Math.sin(f / 13 + k)); break;
      case 9: for (let k = 0; k < 3; k++) { const z = -120 + (f - 549 - k * 5) * 7.2; if (z < 40) fly(k, [0.3, -4.6, 5.4][k], [9.6, 11.8, 13.2][k] + 0.012 * Math.max(0, z), z, -PI / 2, 0.9, 0, 0.12 * Math.sin(f / 5 + k)); } break;
      case 17: fly(0, S.at(f, 1132, -8.6, 7.6), 15 + 0.2 * Math.sin(f / 7), 1.6, 0.25, 0.72, 0, 0.3 * Math.sin(f / 11)); break;
      case 21: put(this.boat, -1.0, S.seaY(id, f, -1, 1) - 0.1, 0.4, PI / 2 - 0.35, 1, 0.04 * Math.sin(f / 13), 0.05 * Math.sin(f / 17)); break;
      case 22: for (let k = 0; k < 2; k++) fly(k, S.at(f, 1457, -4 + k * 4, 9), 13.5 + k * 1.6, -34, 0, 0.6); break;
      case 23: put(this.roo, 2.15, 0.95 + thud(f, S.DOCKED + 2, 0.5, 9), 0.4, PI + 0.5, 0.95); this.roo.children[1].rotation.y = f > 1532 ? 0 : -0.7; break;
      case 25: { const a = pop(f, S.PERI, 4), m = pop(f, S.MINE, 4); put(this.scope, 3.7, -2.6 + 2.65 * a + S.seaY(id, f, 3.7, 5), 5, -0.7, 0.85); put(this.mine, -0.8, -1.8 + 2.0 * m + S.seaY(id, f, -0.8, 6), 6.2, f / 40, 1, 0.1 * Math.sin(f / 9)); break; }
      case 26: case 27: { const k = this.last; k.visible = true; k.position.set(-1.5, 5.75 + this.hull.position.y, -6.5); k.scale.setScalar(0.62); k.rotation.z = 0.05 * Math.sin(f / 12); if (id === 26) k.visible = false; break; }
    }
    if (set === "map") { const n = this.dots.length, prog = id === 6 ? ramp(f, 322, 368) : 0.18 + 0.62 * ramp(f, 1296, 1358); this.dots.forEach((d, i) => { const k = (i + 0.5) / n, [x, z] = P.route(k), [x2, z2] = P.route(k + 0.01); d.visible = k < prog - 0.03; d.position.set(x, 0.06, z); d.rotation.y = -Math.atan2(z2 - z, x2 - x); });
      this.mapShips.forEach((g, i) => { g.visible = id === 6; const k = Math.max(0, prog - i * 0.13), [x, z] = P.route(k), [x2, z2] = P.route(k + 0.02); g.position.set(x + (i ? (i % 2 ? 0.75 : -0.75) : 0), 0.04, z); g.rotation.y = -Math.atan2(z2 - z, x2 - x); g.scale.setScalar(0.095); }); const [mx, mz] = P.route(prog); put(this.mini, mx, 0.05 + 0.03 * Math.sin(f / 5), mz, -1.0, id === 20 ? 0.17 : 0); }
    if (set === "shore") { const u = f < S.FALL - 14 ? 0 : clamp01((f - S.FALL + 14) / 14) ** 2; this.falling.position.set(0.15, 0.1, -2.4); this.falling.rotation.set(0, 0, -1.45 * u - thud(f, S.FALL, 0.1, 4) * -1 + (f < S.FALL - 14 ? 0.03 * Math.sin(f * 0.8) : 0)); }
  }
}

// The five sets of the lake short as one three.js scene; update(id, f, camera) poses everything for shot id at frame f
// (pure function of id + f). Look (two-tone light, ink, grade) comes from ../bridge.
import * as THREE from "three";
import { Batch, V, boxGeo, kitClone, lam, prop, house } from "../bridge/build";
import { cloudHD, ctex, grassHD, waterFar, waterNear } from "../bridge/paint";
import { LIGHTS, LOOK, LightPreset } from "../bridge/lights";
import { CHAR, LFB, TONE, untone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { Actor, Fx, Pool } from "../bridge/cast";
import { stage } from "./cast";
import * as P from "./props";
import * as S from "./story";
import { GROUND, LAKE_R, FALL_H, FPS, V3 } from "./story";

const MINE: LightPreset = { ...LIGHTS.day, el: 58, lit: [1.42, 1.22, 0.98], shade: [0.42, 0.38, 0.56], lift: [0.05, 0.04, 0.1], charTint: [1, 0.93, 0.86], fog: "#6d6396", fogNear: 16, fogFar: 85 };

export const WDECL = `#include <common>
varying vec3 vWP;
uniform vec3 wNearC, wMidC, wFarC, wCrest, wTrough, wGlint, wShade;
uniform sampler2D wNearTex, wFarTex;
uniform vec2 wFlow; uniform float wSwirl, wAng, wScale;`;
export const WCOL = `
  vec3 wV = vWP - cameraPosition;
  float wd = length(wV) * wScale;
  float wDep = asin(clamp(-wV.y / length(wV), 0.0, 1.0));
  float wf = 1.0 - smoothstep(0.0, 0.42, wDep);
  vec3 wc = mix(mix(wNearC, wMidC, smoothstep(0.0, 0.55, wf)), wFarC, smoothstep(0.55, 1.0, wf));
  float wr = length(vWP.xz) * wScale + 0.001;
  float tw = wSwirl * (wAng + 1.6 * log(wr));                 // spiral shear of the ripple texture
  vec2 wp = mat2(cos(tw), -sin(tw), sin(tw), cos(tw)) * vWP.xz * wScale + wFlow;
  vec4 mk = mix(texture2D(wNearTex, wp / 8.0), texture2D(wFarTex, wp / 40.0 + 0.37), smoothstep(25.0, 90.0, wd));
  wc = mix(wc, wTrough, mk.g * 0.6);
  wc = mix(wc, wCrest, mk.r * 0.7);
  wc = mix(wc, wGlint, mk.b * (0.3 + 0.5 * wf));
  if (wSwirl > 0.001) {                                       // painted foam arms winding into the hole
    float th = atan(vWP.z, vWP.x) + 0.12 * sin(wr * 0.9) ;
    float a1 = sin(3.0 * (th + wAng) + 7.0 * log(wr)), a2 = sin(5.0 * (th + wAng * 1.3) + 11.0 * log(wr) + 1.7);
    float edge = 1.0 - smoothstep(30.0, 52.0, wr);
    float deep = 1.0 - smoothstep(1.5, 15.0, wr);
    wc = mix(wc, wTrough, wSwirl * edge * (0.55 * deep + 0.35 * smoothstep(0.2, 0.9, -a1)));
    wc = mix(wc, wCrest, wSwirl * edge * smoothstep(0.78, 0.86, a1) * 0.85);
    wc = mix(wc, wGlint, wSwirl * edge * smoothstep(0.93, 0.96, a2) * 0.9);
  }
  diffuseColor.rgb = wc;`;

/** polar water sheet centred on the origin, reshaped every frame by y(r) */
class Sheet {
  mesh: THREE.Mesh; private rs: number[] = [];
  constructor(mat: THREE.Material, R: number, private sz = 1, private nr = 90, private ns = 128) {
    for (let i = 0; i < nr; i++) this.rs.push(R * (i / (nr - 1)) ** 1.7);
    const g = new THREE.BufferGeometry(), n = nr * ns, idx: number[] = [];
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (let i = 0; i < nr - 1; i++) for (let j = 0; j < ns; j++) { const a = i * ns + j, b = i * ns + ((j + 1) % ns), c = a + ns, d = b + ns; idx.push(a, b, d, a, d, c); }
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true;
  }
  set(y: (r: number) => number) {
    const p = this.mesh.geometry.attributes.position.array as Float32Array, n = this.mesh.geometry.attributes.normal.array as Float32Array;
    for (let i = 0; i < this.nr; i++) {
      const r = this.rs[i], h = y(r), sl = (y(r + 0.05) - h) / 0.05, l = Math.hypot(1, sl);
      for (let j = 0; j < this.ns; j++) { const a = (j / this.ns) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), o = (i * this.ns + j) * 3; p[o] = r * c; p[o + 1] = h; p[o + 2] = r * s * this.sz; n[o] = (-sl * c) / l; n[o + 1] = 1 / l; n[o + 2] = (-sl * s) / l; }
    }
    this.mesh.geometry.attributes.position.needsUpdate = true; this.mesh.geometry.attributes.normal.needsUpdate = true;
  }
}
/** surface of revolution / ring terrain, faces up; uv in metres / tile */
const ringGeo = (rs: number[], y: (r: number) => number, ns: number, tile: number) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  rs.forEach((r) => { for (let j = 0; j <= ns; j++) { const a = (j / ns) * Math.PI * 2; pos.push(r * Math.cos(a), y(r), r * Math.sin(a)); uv.push((r * Math.cos(a)) / tile, (r * Math.sin(a)) / tile); } });
  for (let i = 0; i < rs.length - 1; i++) for (let j = 0; j < ns; j++) { const a = i * (ns + 1) + j, b = a + 1, c = a + ns + 1, d = c + 1; idx.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = false) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const flat = (x0: number, x1: number, z0: number, z1: number, y: number, tile = 1) => {
  const g = new THREE.BufferGeometry(), u = (x1 - x0) / tile, v = (z1 - z0) / tile;
  g.setAttribute("position", new THREE.Float32BufferAttribute([x0, y, z1, x1, y, z1, x1, y, z0, x0, y, z1, x1, y, z0, x0, y, z0], 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(Array(6).fill([0, 1, 0]).flat(), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, u, 0, u, v, 0, 0, u, v, 0, v], 2));
  return g;
};
/** upright panel facing +z (dir 1) or -z (dir -1) with uv given by a function of x, y */
const panel = (x0: number, x1: number, y0: number, y1: number, z: number, uv: (x: number, y: number) => [number, number], dir = 1) => {
  const c: [number, number][] = dir > 0 ? [[x0, y0], [x1, y0], [x1, y1], [x0, y0], [x1, y1], [x0, y1]] : [[x1, y0], [x0, y0], [x0, y1], [x1, y0], [x0, y1], [x1, y1]];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(c.flatMap(([x, y]) => [x, y, z]), 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(c.flatMap(() => [0, 0, dir]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(c.flatMap(([x, y]) => uv(x, y)), 2));
  return g;
};
const repeat = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; };
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

export class World {
  root = new THREE.Group();
  private sets: Record<S.SetName, THREE.Group> = { lake: new THREE.Group(), cut: new THREE.Group(), mine: new THREE.Group(), tub: new THREE.Group(), canal: new THREE.Group() };
  private pool = new Pool(); private actors: Actor[] = []; private fxs: Fx[] = [];
  private sun = new THREE.DirectionalLight("#fff0d6", 2.6);
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial; private clouds: THREE.Mesh[] = [];
  private fog = new THREE.Fog("#bccbec", 25, 300);
  private WU: Record<string, THREE.IUniform>; private fall: THREE.MeshLambertMaterial;
  private sunCache = new Map<number, THREE.Vector3>();
  private lakeW: Sheet; private rig = P.rig(); private barges: THREE.Group[] = []; private skiffs: THREE.Group[] = []; private scars: THREE.Mesh[] = []; private land: { o: THREE.Object3D; x: number; z: number; i: number }[] = [];
  private cutRig = P.rig(); private bit: THREE.Group; private hole: THREE.Mesh; private cutLake: THREE.Mesh; private cutTop: THREE.Mesh; private caveW: THREE.Mesh;
  private mineW: THREE.Mesh; private pour: THREE.Mesh; private alarm: THREE.MeshBasicMaterial; private lift = P.lift(); private truck = P.truck(); private red: THREE.Mesh;
  private tubW: Sheet; private porc = P.porcelain(); private sugar = P.sugarTub(); private duck = P.duck(); private plug: THREE.Group; private drain: THREE.Mesh; private toys: THREE.Group[] = [];
  private boat = P.shrimper(); private weeds: THREE.Group[] = [];
  private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();

  constructor() {
    const R = this.root, { lake, cut, mine, tub, canal } = this.sets;
    R.add(lake, cut, mine, tub, canal);
    // ---- sky, clouds, sun ----
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0)); vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el)); c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el)); gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    LOOK.day.sky.c.forEach((h, i) => untone(h, this.skyMat.uniforms["c" + i].value));
    const e = LOOK.day.sky.e.map((d) => THREE.MathUtils.degToRad(d)); this.skyMat.uniforms.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), this.skyMat);
    this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK); R.add(this.sky);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2, d = 620 + (i % 3) * 60, w = 130 + (i % 4) * 34;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: cloudHD(i % 4, LOOK.day.cloud), color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, depthWrite: false, fog: false }));
      m.position.set(Math.cos(a) * d, 100 + (i % 4) * 42, Math.sin(a) * d); m.scale.set(w, w / 2, 1); m.layers.set(NOINK); this.clouds.push(m); R.add(m);
    }
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096); R.add(this.sun, this.sun.target);

    // ---- water material (shared by every set; uniforms change per shot) ----
    const wN = waterNear(), wF = waterFar();
    for (const t of [wN, wF]) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 16; t.needsUpdate = true; }
    const wc = LOOK.day.water, C = (h: string) => ({ value: untone(h) });
    this.WU = { wNearC: C(wc.near), wMidC: C(wc.mid), wFarC: C(wc.far), wCrest: C(wc.crest), wTrough: C(wc.trough), wGlint: C(wc.glint), wShade: { value: new THREE.Vector3(...wc.shade) },
      wNearTex: { value: wN }, wFarTex: { value: wF }, wFlow: { value: new THREE.Vector2() }, wSwirl: { value: 0 }, wAng: { value: 0 }, wScale: { value: 1 } };
    const water = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    water.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.WU);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;").replace("#include <project_vertex>", "#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", WDECL).replace("#include <map_fragment>", WCOL).replace("#include <lights_fragment_begin>", "float sunVis = 1.0;\n" + LFB)
        .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n  reflectedLight.directDiffuse = diffuseColor.rgb * mix(wShade, vec3(1.0), sunVis);\n  reflectedLight.indirectDiffuse = vec3(0.0);");
    };
    water.customProgramCacheKey = () => "lakeWater2";
    this.fall = lam("lkfall", () => ({ map: repeat(P.fallTex()), side: THREE.DoubleSide }));
    const grass = lam("grassHD", () => ({ map: grassHD() })), mud = lam("lkmud", () => ({ map: repeat(P.mudTex()) })), salt = lam("lksalt", () => ({ map: repeat(P.saltTex()) })), sand = P.col("#dcc08a");

    // ================ lake ================
    const rs = Array.from({ length: 60 }, (_, i) => 1 + (LAKE_R * 1.0 - 1) * (i / 59));
    lake.add(mesh(ringGeo(rs, S.bedY, 96, 9), mud));
    lake.add(mesh(ringGeo([LAKE_R - 0.6, LAKE_R + 1.6], () => GROUND + 0.03, 96, 6), sand));
    lake.add(mesh(ringGeo([LAKE_R, 90, 200, 900], () => GROUND, 96, 4), grass));
    this.lakeW = new Sheet(water, LAKE_R - 2.4); lake.add(this.lakeW.mesh);
    const b = new Batch(), veg = ["tree_oak", "tree_fat", "tree_detailed", "tree", "tree_default", "tree-high-round"];
    for (let i = 0; i < 150; i++) {
      const a = i * 2.39996, r = 74 + 100 * Math.sqrt(hh(i, 1)) + 6 * hh(i, 2), x = r * Math.cos(a), z = r * Math.sin(a);
      if ((z > 40 && Math.abs(x) < 36) || (x < -38 && z < -30 && r < 86)) continue; // camera side, sliding shore
      prop(b, {}, veg[i % 6], x, GROUND, z, 7 + 6 * hh(i, 3), hh(i, 4) * 6);
    }
    for (let i = 0; i < 54; i++) { const a = i * 0.1164 * 1.02, r = 61.5 + 5 * hh(i, 5), z = r * Math.sin(a); if (z > 48) continue; prop(b, {}, i % 3 ? "plant_bush" : "plant_bushLarge", r * Math.cos(a), GROUND, z, 1.1 + 1.3 * hh(i, 6), i); }
    house(b, 22, -84, 0, 9, 8, 6, 0, GROUND); house(b, 38, -80, -0.2, 8, 7, 5.4, 2, GROUND); house(b, -16, -88, 0.1, 9, 8, 6, 3, GROUND);
    // small jetty
    for (let k = 0; k < 6; k++) for (const x of [24.2, 26.8]) b.add(boxGeo(V(x - 0.12, -4, 58 - k * 2.4), V(x + 0.12, GROUND + 0.7, 58.24 - k * 2.4)), P.col("#7a4f33"));
    b.add(boxGeo(V(24, GROUND, 45), V(27, GROUND + 0.18, 60), 0, true), P.col("#b07c4c"));
    b.build(lake); lake.add(this.rig);
    for (let i = 0; i < 11; i++) { const o = P.barge(i); this.barges.push(o); lake.add(o); }
    this.skiffs = [P.skiff("#efe6d4"), P.skiff("#3f8a5c")]; lake.add(...this.skiffs);
    [[-39, -46, 8], [-31, -53, 6.5], [-47, -38, 7], [-26, -58, 5.5], [-52, -28, 6]].forEach(([x, z, r], i) => {
      const g = P.landChunk(r); for (let k = 0; k < 3; k++) { const t = kitClone({}, veg[(i + k) % 6], 6 + 3 * hh(i, k)); if (t) { t.position.set((hh(i, k + 3) - 0.5) * r, 0, (hh(i, k + 7) - 0.5) * r); t.traverse((o) => (o.castShadow = true)); g.add(t); } }
      this.land.push({ o: g, x, z, i }); const sc = mesh(new THREE.CircleGeometry(r * 1.03, 11).rotateX(-Math.PI / 2), mud); sc.position.set(x, GROUND + 0.05 + 0.01 * i, z); this.scars.push(sc); lake.add(g, sc);
    });

    // ================ cutaway: a slab of ground 60 m wide, lake on top, cavern below ================
    const strata = lam("lkstrata", () => ({ map: P.strataTex() })), uv = (x: number, y: number): [number, number] => [(x + 30) / 60, (y + 68.8) / 66], c0 = new Batch(), CX = 13;
    for (const [x0, x1, y0, y1] of [[-30, 30, S.CAVE_TOP, -2.8], [-30, -CX, S.CAVE_BOT, S.CAVE_TOP], [CX, 30, S.CAVE_BOT, S.CAVE_TOP], [-30, 30, -68.8, S.CAVE_BOT]]) c0.add(panel(x0, x1, y0, y1, 0, uv), strata);
    const m8 = (x: number, y: number): [number, number] => [x / 8, y / 8];
    c0.add(panel(-CX, CX, S.CAVE_BOT, S.CAVE_TOP, -9, m8), salt); c0.add(flat(-CX, CX, -9, 0, S.CAVE_BOT, 8), salt);
    c0.add(boxGeo(V(-CX - 0.3, S.CAVE_BOT, -9), V(-CX, S.CAVE_TOP, 0), 8), salt); c0.add(boxGeo(V(CX, S.CAVE_BOT, -9), V(CX + 0.3, S.CAVE_TOP, 0), 8), salt);
    c0.add(boxGeo(V(-CX, S.CAVE_TOP - 0.02, -9), V(CX, S.CAVE_TOP + 0.2, 0), 8, true), salt);
    for (const x of [-9.5, 9.5]) c0.add(boxGeo(V(x - 1.4, S.CAVE_BOT, -6.5), V(x + 1.4, S.CAVE_TOP, -3.5), 8), salt);
    c0.add(boxGeo(V(-30, -2.95, -16), V(-23, GROUND, 0)), P.col("#8a6243")); c0.add(boxGeo(V(23, -2.95, -16), V(30, GROUND, 0)), P.col("#8a6243"));
    c0.add(boxGeo(V(-30, GROUND, -16), V(-22.6, GROUND + 0.35, 0.15)), P.col("#6aab4f")); c0.add(boxGeo(V(22.6, GROUND, -16), V(30, GROUND + 0.35, 0.15)), P.col("#6aab4f"));
    for (const x of [-5, 0, 5]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), P.glow("#ffd890", 2.2)); o.position.set(x, S.CAVE_TOP - 1.6, -4); cut.add(o); }
    { const o = P.truck(); o.position.set(4.6, S.CAVE_BOT, -5.5); o.rotation.y = 0.3; o.scale.setScalar(1.15); cut.add(o); }
    c0.build(cut, false);
    for (const [x, n, h] of [[-26, "tree_oak", 7], [26.5, "tree_fat", 6.5], [-24, "plant_bush", 1.6]] as const) { const t = kitClone({}, n, h); if (t) { t.position.set(x, GROUND + 0.35, -6); cut.add(t); } }
    const lakeBlue = P.col("#2f9fc4");
    this.cutLake = mesh(panel(-23, 23, 0, 1, 0.05, () => [0, 0]), lakeBlue); this.cutTop = mesh(flat(-23, 23, -16, 0.05, 0), P.col("#5cc3dc")); cut.add(this.cutLake, this.cutTop);
    this.caveW = mesh(panel(-CX, CX, 0, 1, 0.1, () => [0, 0]), lakeBlue); cut.add(this.caveW);
    this.cutRig.position.set(0, 0, -7); cut.add(this.cutRig);
    // drill string: pipe with tool joints and a tricone bit, hanging in a dark bore
    this.bit = P.group((q) => {
      q.add(new THREE.CylinderGeometry(0.34, 0.34, 60, 18).translate(0, 32.2, 0), P.col("#8b96a3"));
      for (let y = 5; y < 60; y += 6) q.add(new THREE.CylinderGeometry(0.5, 0.5, 0.9, 18).translate(0, y, 0), P.col("#c8452f"));
      q.add(new THREE.CylinderGeometry(0.45, 0.95, 1.3, 18).translate(0, 1.6, 0), P.col("#e9b430"));
      for (const a of [0.5, 2.6, 4.7]) q.add(new THREE.ConeGeometry(0.62, 1.2, 10).rotateX(Math.PI).translate(Math.cos(a) * 0.45, 0.45, Math.sin(a) * 0.45), P.col("#565f6c"));
    }, false);
    cut.add(this.bit);
    const hg = new THREE.BufferGeometry(); hg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(48 * 2 * 3), 3)); hg.setAttribute("normal", new THREE.Float32BufferAttribute(Array(96).fill([0, 0, 1]).flat(), 3)); hg.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(96 * 2), 2));
    const hi: number[] = []; for (let i = 0; i < 47; i++) { const a = i * 2; hi.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } hg.setIndex(hi);
    this.hole = mesh(hg, this.fall); this.hole.frustumCulled = false; cut.add(this.hole);

    // ================ salt mine ================
    const m0 = new Batch();
    m0.add(flat(-22, 22, -60, 18, 0, 8), salt); m0.add(panel(-22, 22, 0, 10, -58, m8), salt);
    m0.add(boxGeo(V(-23, 0, -60), V(-21, 10, 18), 8), salt); m0.add(boxGeo(V(21, 0, -60), V(23, 10, 18), 8), salt); m0.add(boxGeo(V(-23, 9.2, -60), V(23, 10, 18), 8, true), salt);
    m0.build(mine, false);
    const m1 = new Batch();
    for (const x of [-12, 0, 12]) for (const z of [-22, -36, -50]) m1.add(boxGeo(V(x - 2.7, 0, z - 2.7), V(x + 2.7, 9.2, z + 2.7), 8), salt);
    m1.add(boxGeo(V(-13, 0, -13), V(-8, 9.2, -7), 8), salt); m1.add(boxGeo(V(10.5, 0, -12), V(16, 9.2, -6), 8), salt);
    for (const [x, z, r] of [[-6, -9, 1.5], [-7.4, -7.6, 1], [7.4, -9, 1.3], [8.3, -5, 0.8], [-5.2, -5, 0.6]]) m1.add(new THREE.IcosahedronGeometry(r, 0), salt, new THREE.Matrix4().makeTranslation(x, r * 0.5, z));
    m1.add(boxGeo(V(-3.75, 0.9, -1.75), V(-2.85, 2.35, -1.5)), P.col("#5f7a86")); m1.add(boxGeo(V(-3.62, 1.05, -1.52), V(-2.98, 2.2, -1.47)), P.col("#8fa9b4")); // fuse box
    for (const x of [-3.55, -3.05]) m1.add(boxGeo(V(x - 0.05, 0, -1.68), V(x + 0.05, 0.9, -1.58)), P.col("#4a5160"));
    for (let i = 0; i < 6; i++) m1.add(boxGeo(V(-3.52 + 0.2 * (i % 3), 1.75 - 0.4 * Math.floor(i / 3), -1.48), V(-3.42 + 0.2 * (i % 3), 1.98 - 0.4 * Math.floor(i / 3), -1.4)), P.col(i % 2 ? "#e2453c" : "#e9b430"));
    m1.build(mine);
    const lamp = P.glow("#ffd890", 2.4);
    for (const [x, z] of [[-4, -4], [4, -4], [-4, -14], [4, -14], [0, -28], [6, -30], [-6, -30]]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), lamp); o.position.set(x, 7.9, z); const w = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 6), P.col("#33363f")); w.position.set(x, 8.6, z); mine.add(o, w); }
    this.alarm = P.glow("#ff3b2a", 1); const al = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.12, 6, 16), this.alarm); al.position.set(-3.3, 2.6, -1.62); mine.add(al);
    this.red = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: "#ff2a1a", transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false })); this.red.renderOrder = 6; this.red.layers.set(NOINK); mine.add(this.red);
    this.mineW = mesh(flat(-21, 21, -58, 18, 0), water); mine.add(this.mineW);
    this.pour = mesh(new THREE.CylinderGeometry(1.0, 1.7, 9.2, 28, 1, true).translate(2.2, 4.6, -12.5), this.fall); mine.add(this.pour);
    this.truck.position.set(3.4, 0, -4.5); this.truck.rotation.y = -0.45; mine.add(this.truck, this.lift);

    // ================ bathroom with the sugar tub ================
    const tile = lam("lktile", () => ({ map: repeat(ctex("lktile", 512, 512, (g) => { g.fillStyle = "#7fc4c0"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#f3efe4"; g.fillRect(0, 0, 256, 256); g.fillRect(256, 256, 256, 256); g.strokeStyle = "#55958f"; g.lineWidth = 7; g.strokeRect(0, 0, 256, 256); g.strokeRect(256, 256, 256, 256); g.strokeRect(0, 0, 512, 512); })) }));
    const wall = lam("lkwall", () => ({ map: repeat(ctex("lkwall", 512, 512, (g) => { g.fillStyle = "#f2b98a"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "#d1946a"; g.lineWidth = 8; for (let y = 0; y < 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 128) % 2 ? 128 : 0; x <= 512; x += 256) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } } })) }));
    const t0 = new Batch(); t0.add(flat(-8, 8, -2.6, 9, 0, 1.5), tile); t0.add(panel(-8, 8, 0, 9, -2.6, (x, y) => [x / 2, y / 2]), wall); t0.add(boxGeo(V(-8, 0, -2.6), V(8, 0.28, -2.48)), P.col("#f7f2ea"));
    t0.add(boxGeo(V(-2.3, 0.02, 1.35), V(1.0, 0.07, 3.0)), P.col("#e2453c")); t0.build(tub, false);
    this.tubW = new Sheet(water, 1.75, 0.98 / 1.75, 60, 96); const floor = mesh(new THREE.CircleGeometry(1, 60).rotateX(-Math.PI / 2).scale(1.78, 1, 1.0), P.col("#efe7e2")); floor.position.y = 0.15;
    this.drain = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#1a2438" })); this.drain.position.y = 0.17;
    this.plug = P.group((q) => { q.add(new THREE.CylinderGeometry(0.13, 0.1, 0.12, 20), P.col("#33363f")); for (let i = 0; i < 9; i++) q.add(new THREE.SphereGeometry(0.03, 8, 6), P.col("#b9c0c8"), new THREE.Matrix4().makeTranslation(0, 0.1 + i * 0.085, 0)); });
    for (let i = 0; i < 4; i++) { const o = P.barge(i); o.scale.setScalar(0.075); this.toys.push(o); tub.add(o); }
    tub.add(this.tubW.mesh, floor, this.drain, this.plug, this.porc, this.sugar, this.duck);

    // ================ canal + waterfall (canal along z, empty lake basin at z < 0) ================
    const k0 = new Batch(), W = 6, dirt = P.col("#a07650"), m12 = (x: number, y: number): [number, number] => [(x + 30) / 60, 1 + ((y - 1) * 0.72) / 66];
    for (const s of [-1, 1]) k0.add(flat(Math.min(s * W, s * 400), Math.max(s * W, s * 400), 0, 700, 1, 4), grass);
    k0.add(panel(-400, 400, -FALL_H - 3, 1, 0, m12, -1), lam("lkcliff", () => ({ map: repeat(P.strataTex()) })));
    for (const s of [-1, 1]) k0.add(boxGeo(V(s > 0 ? W : -W - 0.4, -2, 0), V(s > 0 ? W + 0.4 : -W, 1.02, 700)), P.col("#8a6243"));
    for (let i = 0; i < 26; i++) { const x = (hh(i, 1) - 0.5) * 110, y = -4 - 38 * hh(i, 2), r = 1.2 + 2.6 * hh(i, 3); if (Math.abs(x) > 9) k0.add(new THREE.IcosahedronGeometry(r, 1).scale(1, 0.7, 0.6), dirt, new THREE.Matrix4().makeTranslation(x, y, 0.2)); }
    k0.build(canal, false);
    const k1 = new Batch();
    for (let i = 0; i < 90; i++) { const s = i % 2 ? 1 : -1, x = s * (11 + 45 * hh(i, 4) ** 1.4), z = 9 + 130 * hh(i, 5); if (s < 0 && z < 14 && x > -20) continue; prop(k1, {}, i % 4 === 3 ? "plant_bushLarge" : veg[i % 6], x, 1, z, i % 4 === 3 ? 1.8 : 6 + 5 * hh(i, 6), i); }
    k1.build(canal);
    canal.add(mesh(flat(-W, W, -0.1, 700, 0), water)); canal.add(mesh(flat(-200, 200, -200, 0, -FALL_H), water));
    const fg = new THREE.BufferGeometry(), fp: number[] = [], fu: number[] = [], fi: number[] = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24, y = 0.03 - FALL_H * u ** 1.25, z = -0.2 - 6 * Math.sqrt(u), w = W + 1.6 * u; for (let j = 0; j <= 8; j++) { const x = (j / 4 - 1) * w; fp.push(x, y, z - 0.7 * (1 - (j / 4 - 1) ** 2)); fu.push(j / 5, -y / 14); } }
    for (let i = 0; i < 24; i++) for (let j = 0; j < 8; j++) { const a = i * 9 + j; fi.push(a, a + 9, a + 1, a + 1, a + 9, a + 10); }
    fg.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3)); fg.setAttribute("uv", new THREE.Float32BufferAttribute(fu, 2)); fg.setIndex(fi); fg.computeVertexNormals(); canal.add(mesh(fg, this.fall));
    canal.add(this.boat);
    for (let i = 0; i < 9; i++) { const g = P.group((q) => { for (let k = 0; k < 3; k++) q.add(new THREE.CylinderGeometry(0.5 + 0.25 * hh(i, k), 0.55 + 0.25 * hh(i, k), 0.1, 14), P.col(k % 2 ? "#5aa83c" : "#7bbf4b"), new THREE.Matrix4().makeTranslation(k * 0.8 - 0.8, 0.05, hh(i, k + 3))); }, false); this.weeds.push(g); canal.add(g); }
  }

  private shotSun(s: S.ShotDef, L: LightPreset) {
    let v = this.sunCache.get(s.id);
    if (v) return v;
    const c = S.camAt(s.id, s.a + 2); let fx = c.look[0] - c.pos[0], fz = c.look[2] - c.pos[2]; const n = Math.hypot(fx, fz) || 1; fx /= n; fz /= n;
    const az = THREE.MathUtils.degToRad(s.az ?? L.az), el = THREE.MathUtils.degToRad(s.el ?? L.el);
    v = V((fx * Math.cos(az) - fz * Math.sin(az)) * Math.cos(el), Math.sin(el), (fz * Math.cos(az) + fx * Math.sin(az)) * Math.cos(el)).normalize();
    this.sunCache.set(s.id, v);
    return v;
  }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const s = S.SHOTS[id - 1], L = s.light === "mine" ? MINE : LIGHTS.day, c = S.camAt(id, f), t = f / FPS;
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.2; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const focus = V(...c.look), dist = cam.position.distanceTo(focus), sun = this.shotSun(s, L);
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI; this.sun.position.copy(focus).addScaledVector(sun, 220); this.sun.target.position.copy(focus);
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 4, 7, 95), sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 480; sc.updateProjectionMatrix(); this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = id === 8 || id === 12 ? 0.86 : LOOK.day.sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    this.sky.position.copy(cam.position); untone(L.fog, this.fog.color); this.fog.near = L.fogNear; this.fog.far = L.fogFar; scene.fog = this.fog; scene.background = null;
    for (const m of this.clouds) m.lookAt(cam.position.x, m.position.y, cam.position.z);
    for (const [k, g] of Object.entries(this.sets)) g.visible = k === s.set;
    const W = this.WU; W.wSwirl.value = 0; W.wAng.value = 0; W.wScale.value = 1; W.wFlow.value.set(0.35 * t, 0);
    this.fall.map!.offset.y = (t * 1.35) % 1;
    if (s.set === "lake") this.poseLake(id, f); else if (s.set === "cut") this.poseCut(id, f); else if (s.set === "mine") this.poseMine(f, cam); else if (s.set === "tub") this.poseTub(id, f); else this.poseCanal(f);

    // ---- cast + effects ----
    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0), l2 = Math.round(Math.atan2(-sun.y, sun.dot(right)) / (Math.PI / 4)) * (Math.PI / 4);
    const st = stage(id, f, cam.position, l2);
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const A: Actor[] = [], E: Fx[] = [];
    for (const p of st.places) {
      const k = p.scale ?? 1;
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y + 1.1 * k, p.z), 2.5 * k))) continue;
      while (this.actors.length <= A.length) this.actors.push(new Actor(this.root));
      const a = this.actors[A.length], [w, h, q] = p.size!;
      a.r = this.pool.req(p.key, w, h, q, p.draw); a.mesh.visible = true; a.mesh.position.set(p.x, p.y, p.z);
      a.mesh.rotation.set(0, Math.atan2(cam.position.x - p.x, cam.position.z - p.z), p.roll ?? 0); a.mesh.scale.set(p.mirror ? -k : k, k, k); a.mesh.castShadow = false; A.push(a);
    }
    for (let i = A.length; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    for (const p of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y, p.z), Math.max(p.w, p.h)))) continue;
      while (this.fxs.length <= E.length) this.fxs.push(new Fx(this.root));
      const e = this.fxs[E.length]; e.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw); e.use(!!p.soft); e.mesh.visible = true; e.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) e.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0); else { e.mesh.quaternion.copy(cam.quaternion); e.mesh.rotateZ(p.rot ?? 0); }
      e.mesh.scale.set(p.w, p.h, 1); E.push(e);
    }
    for (let i = E.length; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush(); for (const a of A) a.bind(); for (const e of E) e.bind();
    return focus;
  }

  private poseLake(id: number, f: number) {
    const L = S.lakeAt(id, f), t = f / FPS;
    this.WU.wSwirl.value = L.swirl; this.WU.wAng.value = S.spinAt(id, f);
    this.lakeW.set((r) => S.waterY(L, r));
    const r = S.rigAt(id, f); this.rig.visible = !!r; if (r) { this.rig.rotation.set(0, r.yaw, r.roll); this.rig.position.y = r.y; }
    this.barges.forEach((o, i) => { const p = S.bargeAt(id, f, i); o.visible = !!p; if (p) { o.position.set(p.x, p.y, p.z); o.rotation.set(p.roll, p.yaw, p.pitch, "YXZ"); } });
    this.skiffs[0].visible = id === 4; this.skiffs[1].visible = id === 2;
    const b = S.boatAt(f); this.skiffs[0].position.set(b.x, 0.12 + 0.06 * Math.sin(t * 9), b.z); this.skiffs[0].rotation.set(-0.08, 0.24, 0);
    this.skiffs[1].position.set(11.2, 0.02 + 0.05 * Math.sin(t * 2), 30); this.skiffs[1].rotation.set(0, 0.9, 0.02 * Math.sin(t * 1.6));
    const g = S.landAt(id, f); this.scars.forEach((m) => (m.visible = g > 0));
    for (const l of this.land) { const u = S.clamp01(g * 1.5 - 0.1 * l.i), k = 1 - 0.55 * u; l.o.visible = u < 1; l.o.position.set(l.x * k, GROUND + 0.12 - 15 * u * u, l.z * k); l.o.rotation.set(-0.5 * u, 0.5 * u, 0.55 * u); }
  }
  private poseCut(id: number, f: number) {
    const drain = id === 10 ? S.ramp(f, 1290, 1376) : 0, top = -2.8 * drain * 0.93, drill = id === 3 && f < S.STUCK;
    this.cutLake.position.y = -2.8; this.cutLake.scale.y = 2.8 + top; this.cutTop.position.y = top;
    this.cutRig.visible = id !== 10; this.bit.visible = id !== 10;
    this.bit.position.set(!drill && id === 3 ? 0.05 * Math.sin(f * 2.6) * Math.exp(-(f - S.STUCK) / 12) : 0, S.bitAt(id, f) - 0.3, 0.55); this.bit.rotation.y = drill ? f * 0.5 : S.STUCK * 0.5;
    this.hole.visible = this.caveW.visible = id === 10;
    if (id === 10) {
      const w = S.holeAt(f), p = this.hole.geometry.attributes.position.array as Float32Array, u = this.hole.geometry.attributes.uv.array as Float32Array;
      for (let i = 0; i < 48; i++) {
        const k = i / 47, y = -2.6 + (S.caveWater(f) + 2.6) * k, inSalt = S.smooth((S.SALT_Y + 3 - y) / 6), funnel = 1.6 * Math.exp((y + 2.6) / 2.2);
        const ww = (0.35 + 0.35 * (w - 0.35)) * (1 - inSalt) + w * inSalt + funnel * Math.min(1.6, w * 0.6), j = (n: number) => 0.11 * ww * Math.sin(y * 0.55 + n * 2.1) + 0.04 * ww * Math.sin(y * 1.1 + n);
        p.set([-ww + j(1), y, 0.6, ww + j(2), y, 0.6], i * 6); u.set([-ww / 9, y / 14, ww / 9, y / 14], i * 4);
      }
      this.hole.geometry.attributes.position.needsUpdate = true; this.hole.geometry.attributes.uv.needsUpdate = true;
      this.caveW.position.y = S.CAVE_BOT; this.caveW.scale.y = S.caveWater(f) - S.CAVE_BOT;
    }
  }
  private poseMine(f: number, cam: THREE.Camera) {
    const wet = f >= 655; this.pour.visible = wet && f < 692; this.mineW.visible = wet;
    this.mineW.position.y = f < 692 ? 0.05 + 0.006 * (f - 655) : f < 727 ? 0.12 : 0.5 + 0.02 * (f - 727); this.WU.wFlow.value.set(0.05 * f, 0.03 * f);
    const on = f >= 692, pulse = on ? 0.5 + 0.5 * Math.sin((f - 692) * 0.42) : 0;
    this.alarm.color.set("#ff3b2a").multiplyScalar(on ? 0.6 + 3 * pulse : 0.35);
    const m = this.red.material as THREE.MeshBasicMaterial; m.opacity = 0.2 * pulse; this.red.visible = on;
    this.red.position.copy(cam.position).add(V(0, 0, -1).applyQuaternion(cam.quaternion)); this.red.quaternion.copy(cam.quaternion); this.red.scale.setScalar(3);
    this.lift.visible = f >= 700; this.lift.position.set(6.1, 5.2 * S.ramp(f, 735, 800), 0);
    this.truck.visible = f < 655;
  }
  private poseTub(id: number, f: number) {
    const u = S.tubAt(id, f), t = f / FPS, sugar = id === 9 && f >= S.SUGAR, y = 0.17 + u.level;
    this.porc.visible = !sugar; this.sugar.visible = sugar;
    this.WU.wSwirl.value = u.swirl; this.WU.wAng.value = id === 9 ? 0.16 * Math.max(0, f - S.PLUG) : 0; this.WU.wScale.value = 9; this.WU.wFlow.value.set(0.8 * t, 0);
    const d = (y - 0.02) * 1.25 * u.swirl, rad = Math.max(0.05, 1.25 * u.hole);
    this.tubW.set((r) => Math.max(0.12, y - 0.005 * Math.sin(r * 9 - t * 7) - d / (1 + (r / rad) ** 2)));
    this.drain.scale.set(u.hole, 1, u.hole); this.drain.visible = id === 9;
    this.plug.visible = id === 9 && u.plug > 0 && f < 1112; this.plug.position.set(-0.18 * u.plug, 0.3 + 1.25 * u.plug, -0.25 - 0.55 * u.plug); this.plug.rotation.z = 0.12 * Math.sin(t * 5);
    const a = id === 9 ? 0.6 + 0.045 * Math.max(0, f - S.PLUG) : 0.7 + 0.2 * Math.sin(t * 1.5), rr = id === 9 ? 1.15 - 0.55 * S.ramp(f, S.PLUG, 1230) : 0.4, bob = 0.02 * Math.sin(t * 4.2);
    this.duck.position.set(rr * Math.cos(a), y - 0.03 + bob - (id === 9 ? d / (1 + (rr / rad) ** 2) + 2.2 * S.clamp01((f - 1214) / 20) ** 2 : 0), 0.52 * rr * Math.sin(a) * (id === 9 ? 1 - 0.8 * S.ramp(f, 1196, 1222) : 1) + (id === 14 ? 0.2 : 0)); this.duck.rotation.set(0.08 * Math.sin(t * 3), id === 9 ? -a - 1.57 : -0.35, 0.09 * Math.sin(t * 3.7));
    this.toys.forEach((o, i) => { o.visible = id === 14; const n = Math.max(0, f - 1946 + 4), pop = 0.16 * Math.exp(-n / 9) * Math.cos(n * 0.42 + i); o.position.set([-0.62, 0.1, 0.72, -0.35][i], y + 0.02 + pop + 0.018 * Math.sin(t * 4 + i * 2), [0.0, -0.5, -0.2, 0.52][i]); o.rotation.set(0.1 * Math.sin(t * 3.4 + i), [0.5, -0.3, 0.9, -0.2][i], 0.08 * Math.sin(t * 4 + i * 1.3)); });
  }
  private poseCanal(f: number) {
    const d = S.canalFlow(f), t = f / FPS;
    this.WU.wFlow.value.set(0, -d);
    this.boat.position.set(-1.4, 0.05 * Math.sin(t * 2), 24 + 0.8 * d); this.boat.rotation.set(0.03 * Math.sin(t * 2.3), f < S.REVERSE ? 0 : 0.5 * S.ramp(f, S.REVERSE, S.REVERSE + 40), 0.05 * Math.sin(t * 1.9)); this.boat.visible = f < 1528;
    this.weeds.forEach((g, i) => { const z = 4 + i * 4.3 + 1.0 * d; g.visible = f < 1528 && z > 0.5; g.position.set((hh(i, 9) - 0.5) * 9, 0.02, z); g.rotation.y = i + 0.1 * d; });
  }
}

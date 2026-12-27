// Shared video wrapper: same post chain as the lake short (ink -> lens blur -> bloom + neutral tone map + grade).
// Sizes are given at 1080x1920 and scale with the output. One canvas per visible shot; `fades` crossfade into a shot.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../bridge/ink";
import { LensBlur } from "../bridge/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../bridge/grade";
import type { BaseWorld, CamS, Shot } from "./base";

export type Story = { shots: Shot[]; kicks?: [number, number][]; flashAt?: number; fades?: Record<number, number>; /** frames shown before story frame 0 (story time = video frame - lead) */ lead?: number; makeWorld: () => BaseWorld };
const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip); mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
/** camera of a shot plus a short, decaying shake after every impact in `kicks` ([frame, strength]) */
const camOf = (s: Shot, f: number, kicks: [number, number][]): CamS => {
  const c = s.cam(f); let a = 0;
  for (const [f0, g] of kicks) { const n = Math.floor(f - f0); if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5; }
  if (!a) return c;
  const L = Math.hypot(...c.look.map((v, i) => v - c.pos[i])), m = (3 / 640) * Math.tan(((c.fov ?? 40) * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] + m, c.look[1] + 0.6 * m, c.look[2]], roll: (c.roll ?? 0) + a * 0.004 };
};
const Inner: React.FC<{ id: number; story: Story }> = ({ id, story }) => {
  const f = useCurrentFrame() - (story.lead ?? 0), { camera, scene } = useThree(), cam = camera as THREE.PerspectiveCamera, s = story.shots[id - 1];
  const world = useMemo(() => story.makeWorld(), [story]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, cam), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day) }), [cam, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      {[fx.ink, fx.lens.pre, fx.lens.main, fx.bloom, fx.tone, fx.grade].map((o, i) => <primitive key={i} object={o} dispose={null} />)}
    </EffectComposer>
  ), [fx]);
  const c = camOf(s, f, story.kicks ?? []), target = world.update(id, f, cam, scene, c);
  noInkFallback(world.root);
  cam.getWorldDirection(fwd); const foc = typeof s.focus === "function" ? s.focus(f) : s.focus;
  if (foc) fpt.set(...foc); else fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = s.blur ?? 0; gradeFor(fx.grade, "day");
  return <><primitive object={world.root} dispose={null} />{post}</>;
};
const View: React.FC<{ id: number; alpha: number; story: Story }> = ({ id, alpha, story }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} story={story} />
    </ThreeCanvas>
  </AbsoluteFill>
);
export const makeShort = (story: Story): React.FC => () => {
  const f = useCurrentFrame() - (story.lead ?? 0), at = story.flashAt ?? -99, flash = f >= at && f < at + 4 ? [1, 0.75, 0.45, 0.2][f - at] : 0;
  const n = story.shots.length, cur = Math.min(n, story.shots.findIndex((s) => f < s.b) + 1 || n);
  let layers = [{ id: cur, alpha: 1 }];
  for (const [k, x] of Object.entries(story.fades ?? {})) { const id = Number(k), a = story.shots[id - 1].a; if (f >= a - x / 2 && f < a + x / 2) layers = [{ id: id - 1, alpha: 1 }, { id, alpha: (f - (a - x / 2) + 1) / (x + 1) }]; }
  return (
    <AbsoluteFill style={{ background: "#cfe3f2" }}>
      {layers.map((l, i) => <View key={i ? "over" : "base"} id={l.id} alpha={l.alpha} story={story} />)}
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
    </AbsoluteFill>
  );
};

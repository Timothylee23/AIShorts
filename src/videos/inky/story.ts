// Timeline of "The Octopus Who Broke Out", timed to inky-short/voice/words.json (30 fps).
import { at, push } from "../common/timing";
import { Shot, wide, day, deep, morn, night, soft } from "../common/things";
export const TOTAL = 1722;
export const NAME = 137, POT = 299, SCAR = 318, BLOTCHY = 455, PUSH = 533, CRACK = 673, THATS = 691, BONES = 756, THROUGH = 801, SLID = 859, FLOOR = 893, WIDE6 = 1039, L160 = 1090, OCEAN = 1177, DRAIN = 1274, NOINKY = 1326, BLOT2 = 1592, STAYED = 1644, BREAKFAST = 1658;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 110, ...night("hall", 1), cam: (f) => { const x = at(f, 0, -1.6, 0.85); return { pos: [x * 0.7 + 0.2, 1.5, 5.9 - 0.004 * f], look: [x * 0.7, 1.05, 0], fov: 42 }; } },
  { a: 110, b: 158, ...deep("reef", 1), cam: push(110, [0, 1.2, 4.7], [0, 0.85, 0], 0.005) },
  { a: 158, b: 254, ...day("shore"), cam: push(158, [0.6, 3.2, 15], [0, 2.4, 0], 0.003) },
  { a: 254, b: 378, ...morn("open"), cam: push(254, [0.3, 1.9, 7.0], [0, 1.2, 0], 0.003) },
  { a: 378, b: 475, ...deep("tank"), cam: push(378, [0.1, 1.8, 7.4], [0, 1.45, 0], 0.003) },
  { a: 475, b: 564, ...deep("tank", 1), cam: push(475, [0, 1.6, 6.2], [0, 1.15, 0], 0.003) },
  { a: 564, b: 688, ...night("lab"), cam: push(564, [0.2, 2.6, 8.9], [0, 1.8, 0], 0.003) },
  { a: 688, b: 727, ...deep("tank", 1), cam: push(688, [0, 1.3, 3.3], [0, 1.15, 0], 0.006) },
  { a: 727, b: 845, ...soft("class", 1), cam: push(727, [0, 1.8, 6.2], [0, 1.35, 0], 0.003) },
  { a: 845, b: 912, ...night("lab", 1), cam: push(845, [0.3, 1.9, 7.2], [0, 1.35, 0], 0.003) },
  { a: 912, b: 989, ...night("lab"), cam: (f) => { const x = at(f, 912, -1.4, 1.1); return { pos: [x + 0.3, 1.6, 5.6], look: [x, 0.8, 0], fov: 42 }; } },
  { a: 989, b: 1080, ...night("lab", 1), cam: push(989, [0, 1.9, 6.0], [0, 0.95, 0], 0.003) },
  { a: 1080, b: 1199, ...soft("pipe"), cam: (f) => { const x = -3.0 + 7.4 * Math.min(1, (f - 1080) / 98); return { pos: [x, 1.6, 8.0], look: [x, 1.4, 0], fov: 42 }; } },
  { a: 1199, b: 1302, ...morn("lab"), cam: push(1199, [0.1, 2.5, 7.8], [0, 1.35, 0], 0.003) },
  { a: 1302, b: 1350, ...soft("pipe2"), cam: push(1302, [0, 1.6, 6.4], [0, 1.4, 0], 0.005) },
  { a: 1350, b: 1460, ...soft("press", 1), cam: push(1350, [0, 1.9, 6.6], [0, 1.55, 0], 0.003) },
  { a: 1460, b: 1510, ...deep("reef", 1), cam: push(1460, [0.1, 1.4, 5.7], [0, 1.0, 0], 0.005) },
  { a: 1510, b: 1562, ...deep("reef"), cam: push(1510, [0, 1.7, 8.0], [0, 1.9, 0], 0.003) },
  { a: 1562, b: 1640, ...deep("tank"), cam: push(1562, [0, 1.8, 6.8], [0, 1.6, 0], 0.003) },
  { a: 1640, b: TOTAL, ...deep("tank", 1), cam: push(1640, [0, 1.45, 5.0], [0, 1.15, 0], 0.004) },
]);
export const KICKS: [number, number][] = [[FLOOR + 3, 0.35]];

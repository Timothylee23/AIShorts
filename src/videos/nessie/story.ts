// Timeline of "The Hippo Foot at Loch Ness", timed to nessie-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft, night } from "../common/things";
export const TOTAL = 1758;
export const HUNTER = 74, LOCH = 105, PRINTS = 182, ENORM = 228, WILD = 298, NAME = 367, CASTS = 426, MUSEUM = 467, WAITED = 520, ANSWER = 605, HIPPO = 664, WHOLE = 696, FOOT = 753, DRIED = 772, STAND = 824, ST1 = 914, ST2 = 930, ST3 = 944, LAUGH = 989, NOTYET = 1034, FAMILY = 1080, MONSTER = 1132, SUB = 1175, NECK = 1213, FLOAT = 1262, PHOTO = 1300, DOCTOR = 1362, PAPER = 1410, FAMOUS = 1455, SIXTY = 1535, CONF = 1585, TALL = 1656, CLOCK = 1698;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 141, ...morn("loch"), cam: push(-8, [0, 2.0, 8.0], [0, 1.7, 0], 0.001) },
  { a: 141, b: 212, ...day("shore"), cam: go(141, 212, [-0.8, 2.6, 7.6], [0.4, 2.4, 6.8], [0, 1.1, 0], [0, 1.0, 0]) },
  { a: 212, b: 270, ...day("shore", 1), cam: push(212, [0, 2.6, 6.2], [0, 1.0, 0], 0.0016) },
  { a: 270, b: 331, ...day("street"), cam: push(270, [0, 1.8, 7.4], [0, 1.5, 0], 0.0016) },
  { a: 331, b: 398, ...soft("study", 1), cam: push(331, [0, 1.7, 5.4], [0, 1.4, 0], 0.0014) },
  { a: 398, b: 499, ...day("shore"), cam: push(398, [0, 1.8, 6.4], [0, 1.4, 0], 0.0012) },
  { a: 499, b: 549, ...dusk("street"), cam: push(499, [0, 1.8, 7.2], [0, 1.5, 0], 0.0016) },
  { a: 549, b: 625, ...soft("museum", 1), cam: push(549, [0, 1.8, 6.4], [0, 1.5, 0], 0.0014) },
  { a: 625, b: 681, ...soft("museum", 1), cam: push(625, [0, 1.8, 6.8], [0, 1.4, 0], 0.0016) },
  { a: 681, b: 730, ...soft("museum", 1), cam: push(681, [0, 1.8, 6.6], [0, 1.4, 0], 0.0014) },
  { a: 730, b: 784, ...soft("museum", 1), cam: push(730, [0, 1.6, 5.0], [0, 1.35, 0], 0.002) },
  { a: 784, b: 850, ...soft("hallway", 1), cam: push(784, [0, 1.6, 5.4], [0, 1.25, 0], 0.0016) },
  { a: 850, b: 962, ...night("shore"), cam: ride(850, -1.0, 0.5, [0.2, 2.1, 7.0], [0.2, 1.35, 0]) },
  { a: 962, b: 1017, ...day("street"), cam: push(962, [0, 1.8, 6.6], [0, 1.45, 0], 0.0016) },
  { a: 1017, b: 1062, ...soft("study", 1), cam: push(1017, [0, 1.6, 4.4], [0, 1.6, 0], 0.003) },
  { a: 1062, b: 1150, ...soft("study", 1), cam: push(1062, [0, 1.7, 5.8], [0, 1.45, 0], 0.0014) },
  { a: 1150, b: 1246, ...soft("bench", 1), cam: push(1150, [0, 1.7, 5.0], [0, 1.4, 0], 0.0014) },
  { a: 1246, b: 1318, ...morn("water"), cam: push(1246, [0, 1.5, 6.4], [0, 0.9, 0], 0.0016) },
  { a: 1318, b: 1430, ...soft("study", 1), cam: push(1318, [0, 1.7, 5.8], [0, 1.45, 0], 0.0012) },
  { a: 1430, b: 1516, ...soft("press", 1), cam: push(1430, [0, 1.9, 6.0], [0, 1.9, 0], 0.0014) },
  { a: 1516, b: 1614, ...dusk("study", 1), cam: push(1516, [0, 1.7, 5.6], [0, 1.45, 0], 0.0014) },
  { a: 1614, b: 1677, ...day("water", 1), cam: push(1614, [0, 1.0, 4.2], [0, 0.72, 0], 0.0016) },
  { a: 1677, b: TOTAL, ...dusk("water", 1), cam: push(1677, [0, 0.9, 3.8], [0, 0.62, 0], 0.0014) },
]);
export const KICKS: [number, number][] = [[ST1, 0.25], [ST2, 0.25], [ST3, 0.35]];

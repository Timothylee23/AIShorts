// Timeline of "The Cat Who Was Mayor", timed to mayor-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, night, soft } from "../common/things";
export const TOTAL = 1934;
export const CATW = 79, FOUND = 204, PICK = 283, NOTAIL = 304, NAME = 343, MAYOR = 410, WROTE = 513, SMALL = 618, NOMAYOR = 636, MINDED = 718, RAN = 766, USUAL = 894, WATER = 916, CATNIP = 934, MARG = 957, TOURISTS = 1022, MAIL = 1086, FELL = 1184, OFF = 1251, TRUCK = 1290, HURT = 1382, HELPED = 1424, OUT = 1506, SENATE = 1638, DIED = 1732, NOSC = 1804, SLEPT = 1834;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 92, ...day("town", 1), cam: push(-8, [0.2, 1.6, 6.3], [0, 1.3, 0], 0.003) },
  { a: 92, b: 196, ...morn("store"), cam: push(92, [0.2, 2.0, 8.4], [0, 1.6, 0], 0.003) },
  { a: 196, b: 272, ...morn("store", 1), cam: push(196, [0, 1.7, 5.4], [0, 0.95, 0], 0.004) },
  { a: 272, b: 365, ...morn("store", 1), cam: push(272, [0, 1.7, 6.2], [0, 1.4, 0], 0.003) },
  { a: 365, b: 423, ...day("town", 1), cam: push(365, [0, 1.6, 6.0], [0, 1.45, 0], 0.005) },
  { a: 423, b: 482, ...soft("hall", 1), cam: push(423, [0, 1.9, 6.4], [0, 1.6, 0], 0.004) },
  { a: 482, b: 548, ...soft("hall", 1), cam: push(482, [0, 1.8, 5.8], [0, 1.35, 0], 0.004) },
  { a: 548, b: 594, ...soft("counter", 1), cam: push(548, [0, 1.9, 5.6], [0, 1.85, 0], 0.006) },
  { a: 594, b: 665, ...day("wide"), cam: push(594, [0, 5.4, 17], [0, 2.4, 0], 0.004) },
  { a: 665, b: 740, ...dusk("river"), cam: push(665, [0.1, 1.9, 7.2], [0, 1.3, 0], 0.003) },
  { a: 740, b: 809, ...soft("counter", 1), cam: push(740, [0, 1.9, 6.0], [0, 1.8, 0], 0.004) },
  { a: 809, b: 912, ...day("street", 1), cam: ride(809, -2.2, 1.2, [0.3, 1.5, 5.6], [0.2, 1.0, 0]) },
  { a: 912, b: 994, ...dusk("bar", 1), cam: push(912, [0, 1.8, 5.6], [0, 1.4, 0], 0.003) },
  { a: 994, b: 1068, ...day("town", 1), cam: push(994, [0, 1.8, 7.2], [0, 1.3, 0], 0.003) },
  { a: 1068, b: 1128, ...soft("office", 1), cam: push(1068, [0, 1.7, 5.8], [0, 1.2, 0], 0.004) },
  { a: 1128, b: 1176, ...soft("office", 1), cam: push(1128, [0, 1.7, 5.0], [0, 1.4, 0], 0.005) },
  { a: 1176, b: 1266, ...soft("kitchen", 1), cam: push(1176, [0, 1.9, 5.6], [0, 1.45, 0], 0.003) },
  { a: 1266, b: 1334, ...day("road"), cam: ride(1266, -2.0, 2.4, [0.4, 2.0, 7.8], [0, 1.5, 0]) },
  { a: 1334, b: 1404, ...dusk("town", 1), cam: push(1334, [0, 1.5, 7.0], [0, 1.0, 0], 0.004) },
  { a: 1404, b: 1468, ...soft("vet", 1), cam: push(1404, [0, 1.8, 7.0], [0, 1.4, 0], 0.003) },
  { a: 1468, b: 1537, ...morn("vetout", 1), cam: push(1468, [0, 1.7, 6.6], [0, 1.2, 0], 0.004) },
  { a: 1537, b: 1656, ...day("capitol"), cam: push(1537, [0, 2.1, 8.6], [0, 1.75, 0], 0.003) },
  { a: 1656, b: 1775, ...dusk("counter", 1), cam: push(1656, [0, 1.9, 6.0], [0, 1.75, 0], 0.002) },
  { a: 1775, b: TOTAL, ...soft("hall", 1), cam: go(1775, 1900, [0, 2.0, 6.8], [0, 1.6, 5.4], [0, 1.5, 0], [0, 1.3, 0]) },
]);
export const KICKS: [number, number][] = [[FELL + 12, 0.35]];

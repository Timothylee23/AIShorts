// Timeline of "The CIA's Spy Cat", timed to spycat-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, night, soft } from "../common/things";
export const TOTAL = 1868;
export const SPY = 106, SIMPLE = 143, LOOK2 = 242, MIC = 293, RADIO = 340, ANT = 386, KITTY = 446, COST = 536, TWENTY = 554, PROB = 618, CATW = 650, HUNGRY = 679, DISTR = 731, FELT = 871, NOTW = 889, HEARD = 935, TAXI = 1013, NEVER = 1089, JOKE = 1181, GAVE = 1252, YES = 1314, SHORT = 1364, NOTP = 1443, BACKOUT = 1503, HAPPY = 1631, QUIT = 1741, SECRET = 1767, DINNER = 1795;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 122, ...night("office", 1), cam: push(-10, [0.2, 1.8, 6.4], [0, 1.25, 0], 0.0012) },
  { a: 122, b: 158, ...soft("office", 1), cam: push(122, [0, 1.9, 5.6], [0, 1.7, 0], 0.005) },
  { a: 158, b: 216, ...day("park"), cam: push(158, [0.2, 1.9, 7.4], [0, 1.25, 0], 0.003) },
  { a: 216, b: 272, ...day("park", 1), cam: push(216, [0, 1.3, 5.4], [0, 0.85, 0], 0.004) },
  { a: 272, b: 424, ...soft("lab", 1), cam: push(272, [0, 1.9, 6.4], [0, 1.6, 0], 0.0006) },
  { a: 424, b: 480, ...dusk("stage"), cam: push(424, [0, 1.7, 6.0], [0, 1.35, 0], 0.005) },
  { a: 480, b: 597, ...soft("office", 1), cam: push(480, [0, 1.9, 7.0], [0, 1.6, 0], 0.003) },
  { a: 597, b: 664, ...soft("lab", 1), cam: go(597, 660, [0, 1.6, 6.2], [0, 1.1, 4.5], [0, 1.0, 0], [0, 1.0, 0]) },
  { a: 664, b: 722, ...day("market", 1), cam: push(664, [0, 1.6, 6.0], [0, 1.05, 0], 0.003) },
  { a: 722, b: 777, ...day("park", 1), cam: ride(722, -0.8, 1.1, [0.2, 1.5, 6.2], [0, 1.0, 0]) },
  { a: 777, b: 921, ...soft("yard"), cam: push(777, [0, 3.2, 8.4], [0, 0.9, 0], 0.002) },
  { a: 921, b: 1030, ...dusk("street", 1), cam: push(921, [0.1, 1.7, 7.6], [0, 1.1, 0], 0.003) },
  { a: 1030, b: 1106, ...soft("press", 1), cam: push(1030, [0, 1.9, 6.6], [0, 1.65, 0], 0.003) },
  { a: 1106, b: 1200, ...soft("bar", 1), cam: push(1106, [0, 1.8, 5.8], [0, 1.4, 0], 0.003) },
  { a: 1200, b: 1270, ...dusk("office", 1), cam: push(1200, [0, 1.8, 6.0], [0, 1.45, 0], 0.004) },
  { a: 1270, b: 1402, ...soft("desk", 1), cam: push(1270, [0, 2.0, 7.2], [0, 1.75, 0], 0.002) },
  { a: 1402, b: 1474, ...soft("desk", 1), cam: push(1402, [0, 2.1, 5.6], [0, 1.95, 0], 0.004) },
  { a: 1474, b: 1527, ...soft("lab", 1), cam: push(1474, [0.1, 1.8, 6.1], [0.08, 1.3, 0], 0.001) },
  { a: 1527, b: 1655, ...morn("home", 1), cam: push(1527, [0.2, 1.6, 5.8], [0, 1.0, 0], 0.001) },
  { a: 1655, b: 1733, ...dusk("home", 1), cam: push(1655, [0, 1.5, 5.2], [0, 1.05, 0], 0.003) },
  { a: 1733, b: TOTAL, ...dusk("home", 1), cam: push(1733, [0, 1.5, 5.7], [0, 1.15, 0], 0.0008) },
]);
export const KICKS: [number, number][] = [[TWENTY + 14, 0.3], [TAXI, 0.4], [NEVER, 0.4], [NOTP, 0.4]];

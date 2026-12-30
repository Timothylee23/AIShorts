// Timeline of "The Baboon Who Worked for the Railway", timed to jack-short/voice/words.json (30 fps).
import { push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft } from "../common/things";
export const TOTAL = 1752;
export const BABOON = 95, NAME = 127, WIDE = 198, ACC = 286, LEGS = 366, TROLLEY = 396, OX = 471, HOME = 630, SWEPT = 677, PUSHED = 699, PULL = 801, WHISTLE = 849, LEARN = 918, HIM = 981, LOOK = 1048, SIGNALS = 1118, COMPLAIN = 1143, BOSSES = 1207, TEST = 1235, RIGHT = 1351, JOB = 1392, CENTS = 1409, BEER = 1441, NINE = 1518, MISTAKE = 1590, PAID = 1686;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 108, ...day("yard"), cam: push(-10, [0.2, 1.8, 6.6], [0, 1.45, 0], 0.0012) },
  { a: 108, b: 224, ...morn("yard", 1), cam: push(108, [0, 1.6, 6.0], [0, 1.25, 0], 0.0012) },
  { a: 224, b: 331, ...dusk("line"), cam: push(224, [0, 1.9, 8.4], [0, 1.6, 0], 0.0012) },
  { a: 331, b: 418, ...soft("hut", 1), cam: push(331, [0, 1.6, 5.8], [0, 1.2, 0], 0.0012) },
  { a: 418, b: 522, ...day("market"), cam: ride(418, -1.6, 1.0, [0.2, 2.0, 7.6], [0, 1.4, 0]) },
  { a: 522, b: 596, ...day("market", 1), cam: push(522, [0, 2.0, 6.4], [0, 1.75, 0], 0.0016) },
  { a: 596, b: 653, ...dusk("line"), cam: ride(596, -1.0, 1.3, [0.2, 1.7, 7.0], [0.2, 1.2, 0]) },
  { a: 653, b: 732, ...soft("hut", 1), cam: push(653, [0, 1.6, 5.8], [0, 1.1, 0], 0.0012) },
  { a: 732, b: 826, ...morn("yard", 1), cam: push(732, [0, 1.7, 6.4], [0, 1.35, 0], 0.0012) },
  { a: 826, b: 950, ...day("line"), cam: push(826, [0, 2.2, 9.4], [0, 1.9, 0], 0.0012) },
  { a: 950, b: 1023, ...day("yard", 1), cam: push(950, [0, 1.5, 5.4], [0, 1.25, 0], 0.002) },
  { a: 1023, b: 1094, ...day("carriage"), cam: push(1023, [0, 1.9, 5.4], [0, 1.75, 0], 0.0016) },
  { a: 1094, b: 1132, ...day("yard", 1), cam: push(1094, [0, 1.5, 4.4], [0, 1.3, 0], 0.0024) },
  { a: 1132, b: 1167, ...day("carriage"), cam: push(1132, [0, 1.9, 4.6], [0, 1.8, 0], 0.002) },
  { a: 1167, b: 1250, ...soft("yard", 1), cam: push(1167, [0, 1.8, 6.8], [0, 1.4, 0], 0.0012) },
  { a: 1250, b: 1362, ...day("yard"), cam: push(1250, [0, 2.0, 7.2], [0, 1.65, 0], 0.0012) },
  { a: 1362, b: 1401, ...soft("hut", 1), cam: push(1362, [0, 1.6, 5.2], [0, 1.35, 0], 0.002) },
  { a: 1401, b: 1493, ...soft("hut", 1), cam: push(1401, [0, 1.7, 5.6], [0, 1.4, 0], 0.0012) },
  { a: 1493, b: 1538, ...day("yard", 1), cam: push(1493, [0, 1.7, 6.4], [0, 1.45, 0], 0.0016) },
  { a: 1538, b: 1628, ...morn("line"), cam: push(1538, [0, 2.2, 8.8], [0, 1.9, 0], 0.0012) },
  { a: 1628, b: TOTAL, ...dusk("line"), cam: push(1628, [0, 1.6, 6.2], [0, 1.25, 0], 0.0012) },
]);
export const KICKS: [number, number][] = [[ACC, 0.4]];

// Timeline of "The Prank That Broke London", timed to berners-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft, night } from "../common/things";
export const TOTAL = 1906;
export const BET = 36, HOUSE = 84, FAMOUS = 107, WEEK = 131, ORD = 170, BERN = 246, SAT = 299, LETTERS = 324, THOUS = 345, FIVE = 385, KNOCK = 435, SEND = 497, SWEEP2 = 545, SWEEP3 = 575, COAL = 602, CAKES = 660, BUTCH = 699, FISH = 725, BAKE = 760, TARTS = 822, PIANO = 879, COFFIN = 937, DOCS = 965, DANCE = 986, BIG = 1035, IMP = 1108, BANK = 1158, MAYOR = 1206, DARK = 1310, WINDOW = 1385, WROTE = 1436, HOOK = 1487, LAUGH = 1522, FLOOR = 1569, NEVER = 1602, BOOK = 1690, MAN = 1721, DID = 1745, LADY = 1800, TART = 1849;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 148, ...day("street"), cam: push(-8, [0, 1.9, 7.0], [0, 1.65, 0], 0.001) },
  { a: 148, b: 286, ...morn("street"), cam: push(148, [0, 2.4, 9.4], [0, 2.1, -1], 0.0014) },
  { a: 286, b: 337, ...night("study", 1), cam: push(286, [0, 1.7, 5.6], [0, 1.35, 0], 0.002) },
  { a: 337, b: 372, ...night("study", 1), cam: push(337, [0, 1.9, 6.6], [0, 1.6, 0], 0.002) },
  { a: 372, b: 462, ...dusk("street"), cam: push(372, [0, 1.8, 6.8], [0, 1.5, -1], 0.0014) },
  { a: 462, b: 520, ...morn("street"), cam: push(462, [0, 1.7, 5.8], [0, 1.5, -1], 0.002) },
  { a: 520, b: 582, ...morn("street"), cam: push(520, [0, 1.8, 6.6], [0, 1.5, -1], 0.0014) },
  { a: 582, b: 630, ...day("street"), cam: push(582, [0, 2.0, 9.6], [0, 1.6, 0], 0.0016) },
  { a: 630, b: 675, ...day("street"), cam: push(630, [0, 1.8, 6.6], [0, 1.6, 0], 0.0016) },
  { a: 675, b: 766, ...day("street"), cam: push(675, [0, 2.4, 8.4], [0, 1.7, 0], 0.001) },
  { a: 766, b: 847, ...day("street"), cam: go(766, 830, [0, 1.6, 5.6], [0, 2.4, 8.2], [0, 1.0, 0], [0, 1.8, 0]) },
  { a: 847, b: 901, ...day("street"), cam: push(847, [0, 1.8, 6.6], [0, 1.4, 0], 0.0016) },
  { a: 901, b: 949, ...day("street"), cam: push(901, [0, 1.8, 6.2], [0, 1.5, 0], 0.002) },
  { a: 949, b: 1086, ...day("street"), cam: go(949, 1080, [0, 2.0, 6.4], [0, 4.6, 11], [0, 1.6, 0], [0, 1.8, -1]) },
  { a: 1086, b: 1187, ...day("street"), cam: push(1086, [0, 1.8, 6.4], [0, 1.6, 0], 0.0012) },
  { a: 1187, b: 1264, ...day("street"), cam: push(1187, [0, 2.0, 9.8], [0, 1.8, 0], 0.0014) },
  { a: 1264, b: 1336, ...night("street"), cam: go(1264, 1336, [-0.6, 3.6, 10.5], [0.6, 3.2, 9.4], [0, 1.9, -1], [0, 1.8, -1]) },
  { a: 1336, b: 1461, ...dusk("rented"), cam: go(1336, 1440, [0, 3.0, 8.4], [0, 2.9, 5.6], [0, 2.7, 0], [0, 2.6, 0]) },
  { a: 1461, b: 1585, ...soft("study", 1), cam: push(1461, [0, 1.6, 5.8], [0, 1.25, 0], 0.001) },
  { a: 1585, b: 1631, ...night("street"), cam: ride(1585, -0.6, 1.2, [0.2, 1.7, 6.6], [0.2, 1.4, 0]) },
  { a: 1631, b: 1703, ...soft("study", 1), cam: push(1631, [0, 1.8, 5.8], [0, 1.6, 0], 0.0016) },
  { a: 1703, b: 1771, ...soft("study", 1), cam: push(1703, [0, 1.8, 5.0], [0, 1.75, 0], 0.0016) },
  { a: 1771, b: TOTAL, ...dusk("street"), cam: push(1771, [0, 1.7, 6.6], [0, 1.4, 0], 0.0012) },
]);
export const KICKS: [number, number][] = [[KNOCK, 0.12]];

// Timeline of "The Kids Who Went by Mail", timed to mail-short/voice/words.json (30 fps).
import { go, push, ride } from "../common/timing";
import { Shot, wide, day, dusk, morn, soft, night } from "../common/things";
export const TOTAL = 1880;
export const STAMP = 43, KID = 60, GRAN = 90, DIDIT = 131, POST = 191, BIG = 240, EGGS = 300, BEES = 345, BABIES = 415, MATH = 480, UNDER = 530, LIMIT = 556, CENTS = 590, FIFTY = 628, HANDED = 664, MILE = 734, GM = 768, IDAHO = 845, FAR = 878, MAY = 907, FIVE = 938, STUCK = 975, CHEAP = 1012, TICKET = 1040, CAR = 1084, S73 = 1110, COUSIN = 1210, HANDS = 1244, DOOR = 1302, NOB = 1349, BAGS = 1390, TRUST = 1450, FAMILY = 1500, BOSS = 1537, BANNED = 1603, SLIP = 1644, OVER = 1678, PACK = 1718, DAMAGED = 1776, HUNGRY = 1826;
export const SHOTS: Shot[] = wide([
  { a: 0, b: 110, ...day("street"), cam: push(-8, [0, 1.6, 6.0], [0, 1.4, 0], 0.0014) },
  { a: 110, b: 156, ...day("street"), cam: push(110, [0, 1.5, 4.8], [0, 1.3, 0], 0.002) },
  { a: 156, b: 280, ...soft("office"), cam: push(156, [0, 1.9, 6.8], [0, 1.65, 0], 0.001) },
  { a: 280, b: 364, ...soft("office", 1), cam: push(280, [0, 1.8, 5.8], [0, 1.6, 0], 0.0014) },
  { a: 364, b: 435, ...soft("office", 1), cam: push(364, [0, 1.8, 5.6], [0, 1.65, 0], 0.0014) },
  { a: 435, b: 499, ...soft("home", 1), cam: push(435, [0, 1.7, 5.6], [0, 1.5, 0], 0.002) },
  { a: 499, b: 567, ...soft("office", 1), cam: push(499, [0, 1.6, 5.2], [0, 1.4, 0], 0.0016) },
  { a: 567, b: 696, ...morn("street"), cam: push(567, [0, 1.8, 6.2], [0, 1.5, 0], 0.001) },
  { a: 696, b: 797, ...day("lane"), cam: ride(696, -1.2, 1.0, [0.2, 1.8, 7.0], [0.3, 1.45, 0]) },
  { a: 797, b: 889, ...soft("office", 1), cam: push(797, [0, 1.9, 5.8], [0, 1.85, 0], 0.0012) },
  { a: 889, b: 956, ...morn("station"), cam: push(889, [0, 1.4, 5.2], [0, 1.2, 0], 0.0014) },
  { a: 956, b: 1055, ...morn("station"), cam: push(956, [0, 1.4, 5.0], [0, 1.25, 0], 0.0012) },
  { a: 1055, b: 1166, ...day("pass"), cam: go(1055, 1166, [-1.0, 2.8, 12.5], [1.0, 3.2, 11.5], [0, 2.4, 0], [0, 2.5, 0]) },
  { a: 1166, b: 1267, ...soft("car", 1), cam: push(1166, [0, 1.6, 5.4], [0, 1.4, 0], 0.0014) },
  { a: 1267, b: 1328, ...night("porch"), cam: push(1267, [0, 1.7, 6.4], [0, 1.4, 0], 0.0016) },
  { a: 1328, b: 1422, ...soft("office", 1), cam: push(1328, [0, 1.7, 5.6], [0, 1.4, 0], 0.0014) },
  { a: 1422, b: 1519, ...dusk("street"), cam: push(1422, [0, 1.7, 6.2], [0, 1.45, 0], 0.0014) },
  { a: 1519, b: 1625, ...soft("office", 1), cam: push(1519, [0, 1.8, 5.8], [0, 1.6, 0], 0.0014) },
  { a: 1625, b: 1699, ...soft("office"), cam: push(1625, [0, 1.8, 6.4], [0, 1.6, 0], 0.0014) },
  { a: 1699, b: 1798, ...day("porch"), cam: push(1699, [0, 1.6, 5.8], [0, 1.25, 0], 0.0014) },
  { a: 1798, b: TOTAL, ...day("porch"), cam: push(1798, [0, 1.6, 5.4], [0, 1.35, 0], 0.0014) },
]);
export const KICKS: [number, number][] = [[BANNED, 0.3], [OVER, 0.2]];

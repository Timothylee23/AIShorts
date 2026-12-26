// "The Worst Marathon Ever Run": 67.5 s short built on the shared engine in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, FLASH_AT, TOTAL } from "./story";
import { World } from "./world";
export const MARATHON_FRAMES = TOTAL;
export const MarathonShort = makeShort({ shots: SHOTS, kicks: KICKS, flashAt: FLASH_AT, makeWorld: () => new World() });

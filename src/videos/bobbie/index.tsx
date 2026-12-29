// "The Dog Who Walked Home": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const BOBBIE_FRAMES = TOTAL;
export const BobbieShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

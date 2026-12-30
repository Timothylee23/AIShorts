// "The Sheep Who Skipped Six Haircuts": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const SHREK_FRAMES = TOTAL;
export const ShrekShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

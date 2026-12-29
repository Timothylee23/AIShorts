// "The CIA's Spy Cat": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const SPYCAT_FRAMES = TOTAL;
export const SpycatShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

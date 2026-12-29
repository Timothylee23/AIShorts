// "The Robot That Was Just a Guy": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const TURK_FRAMES = TOTAL;
export const TurkShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

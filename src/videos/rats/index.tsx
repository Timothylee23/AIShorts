// "The Lawyer Who Defended Rats": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const RATS_FRAMES = TOTAL;
export const RatsShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

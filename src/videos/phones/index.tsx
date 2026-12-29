// "The Phones That Wouldn't Stop Washing Up": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const PHONES_FRAMES = TOTAL;
export const PhonesShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

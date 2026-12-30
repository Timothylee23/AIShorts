// "The Hippo Foot at Loch Ness": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const NESSIE_FRAMES = TOTAL;
export const NessieShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

// "The Cat on the Airship": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const KIDDO_FRAMES = TOTAL;
export const KiddoShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

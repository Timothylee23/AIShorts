// "The Baboon Who Worked for the Railway": built on the shared animal kit in ../common.
import { makeShort } from "../common/Short";
import { SHOTS, KICKS, TOTAL } from "./story";
import { World } from "./scene";
export const JACK_FRAMES = TOTAL;
export const JackShort = makeShort({ shots: SHOTS, kicks: KICKS, makeWorld: () => new World() });

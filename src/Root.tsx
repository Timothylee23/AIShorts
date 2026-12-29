import React from "react";
import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { LakeShort, LAKE_FRAMES } from "./videos/lake/Lake";
import { SwedenShort, SWEDEN_FRAMES } from "./videos/sweden";
import { DucksShort, DUCKS_FRAMES } from "./videos/ducks";
import { EmuShort, EMU_FRAMES } from "./videos/emu";
import { BearShort, BEAR_FRAMES } from "./videos/bear";
import { IslandShort, ISLAND_FRAMES } from "./videos/island";
import { PigShort, PIG_FRAMES } from "./videos/pig";
import { MeatShort, MEAT_FRAMES } from "./videos/meat";
import { MarathonShort, MARATHON_FRAMES } from "./videos/marathon";

export const Root: React.FC = () => (
  <>
    <Composition id="IslandShort" component={IslandShort} durationInFrames={ISLAND_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MeatShort" component={MeatShort} durationInFrames={MEAT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PigShort" component={PigShort} durationInFrames={PIG_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EmuShort" component={EmuShort} durationInFrames={EMU_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BearShort" component={BearShort} durationInFrames={BEAR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="DucksShort" component={DucksShort} durationInFrames={DUCKS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SwedenShort" component={SwedenShort} durationInFrames={SWEDEN_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MarathonShort" component={MarathonShort} durationInFrames={MARATHON_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LakeShort" component={LakeShort} durationInFrames={LAKE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
  </>
);

// Cover: roter und gelber Farbklecks auf Schwarz – „ROT + GELB = HUNGER?“
import React from "react";
import { AbsoluteFill } from "remotion";
import { SAFE } from "../../basis/Cover";
import { HEAD, rgba } from "../../basis/lib";
import { CoverBild } from "./Video";

export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0d0f14" }}>
    <CoverBild />
    <div style={{ position: "absolute", top: SAFE.oben + 40, left: 0, right: 0, textAlign: "center", fontFamily: HEAD, fontWeight: 900, lineHeight: 0.98 }}>
      <div style={{ fontSize: 130, color: "#ffffff", textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>ROT + GELB</div>
      <div style={{ fontSize: 150, color: "#ffc72c", textShadow: `0 0 40px ${rgba("#ffc72c", 0.5)}, 0 6px 24px rgba(0,0,0,0.6)` }}>= HUNGER?</div>
    </div>
  </AbsoluteFill>
);

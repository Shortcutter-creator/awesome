// Cover: Person richtet sich vor dem Fahrstuhlspiegel die Haare – „WARUM DER SPIEGEL?“
import React from "react";
import { AbsoluteFill } from "remotion";
import { SAFE } from "../../basis/Cover";
import { HEAD, rgba } from "../../basis/lib";
import { CoverBild } from "./Video";

export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#2b2620" }}>
    <AbsoluteFill style={{ transform: "scale(1.12)", transformOrigin: "540px 1100px" }}>
      <CoverBild />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,14,20,0.85) 0%, rgba(10,14,20,0.0) 40%)" }} />
    <div style={{ position: "absolute", top: SAFE.oben + 40, left: 0, right: 0, textAlign: "center", fontFamily: HEAD, fontWeight: 900, lineHeight: 0.98 }}>
      <div style={{ fontSize: 120, color: "#ffffff", textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>WARUM DER</div>
      <div style={{ fontSize: 150, color: "#ffc94a", textShadow: `0 0 40px ${rgba("#ffc94a", 0.5)}, 0 6px 24px rgba(0,0,0,0.6)` }}>SPIEGEL?</div>
    </div>
  </AbsoluteFill>
);

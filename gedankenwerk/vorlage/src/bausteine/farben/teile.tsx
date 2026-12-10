// Farben-Bausteine (Fast-Food-Farben): Farbklecks, Markenschilder (nur Name in Markenfarben, keine Logo-Nachbauten),
// Farbflächen, Sale-Schild, Stoppschild, Burger-Box, Nacht-Autobahn mit Leuchtschild, Burger (auch blau), Auto von hinten.
import React from "react";
import { HEAD, MONO, rgba } from "../../basis/lib";

export const NACHT = "#0d0f14";
export const CREME = "#f6f3ec";
export const ROT = "#e3262b";
export const GELB = "#ffc72c";
export const GRUEN_F = "#1e7a46";

export type Marke = { name: string; bg: string; fg: string; rand?: string };
export const MARKEN: Record<string, Marke> = {
  mcd: { name: "McDonald's", bg: "#da291c", fg: "#ffc72c" },
  mcdEU: { name: "McDonald's", bg: "#264f36", fg: "#ffc72c" },
  bk: { name: "Burger King", bg: "#f5a040", fg: "#c8102e" },
  kfc: { name: "KFC", bg: "#e4002b", fg: "#ffffff" },
  ph: { name: "Pizza Hut", bg: "#ee3124", fg: "#ffffff" },
  wendys: { name: "Wendy's", bg: "#e2203d", fg: "#ffffff" },
  five: { name: "Five Guys", bg: "#d2202f", fg: "#ffffff" },
  sb: { name: "Starbucks", bg: "#00704a", fg: "#ffffff" },
  subway: { name: "Subway", bg: "#008c15", fg: "#ffc600" },
};

/** Markenschild: abgerundete Fläche mit dem Namen in Markenfarben. */
export const Schild: React.FC<{ m: Marke; x: number; y: number; p: number; w?: number; size?: number; rot?: number }> = ({ m, x, y, p, w = 520, size = 72, rot = 0 }) =>
  p <= 0.001 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(-50%,-50%) scale(${p}) rotate(${rot}deg)`, background: m.bg, color: m.fg, borderRadius: 30, padding: "26px 10px 32px", textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: size, lineHeight: 1, boxShadow: `0 14px 40px rgba(0,0,0,0.5), inset 0 -8px 0 rgba(0,0,0,0.15)`, whiteSpace: "nowrap", border: `6px solid ${rgba("#ffffff", 0.18)}` }}>
      {m.name}
    </div>
  );

/** Farbklecks mit Spritzern (SVG). */
export const Klecks: React.FC<{ x: number; y: number; r: number; farbe: string; p: number; seed?: number; dreh?: number }> = ({ x, y, r, farbe, p, seed = 1, dreh = 0 }) => {
  if (p <= 0.001) return null;
  const n = 14;
  const pts = Array.from({ length: n }, (_, i) => {
    const w = (i / n) * Math.PI * 2;
    const rr = r * (0.82 + 0.28 * Math.abs(Math.sin(i * 2.3 + seed * 1.7)) + (i % 3 === 0 ? 0.18 : 0));
    return [Math.cos(w) * rr, Math.sin(w) * rr];
  });
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    d += ` Q${a[0] * 1.12},${a[1] * 1.12} ${mx},${my}`;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${p})`}>
      <path d={d + " Z"} fill={farbe} />
      {Array.from({ length: 9 }, (_, i) => {
        const w = (i / 9) * Math.PI * 2 + seed;
        const dd = r * (1.25 + 0.35 * Math.abs(Math.sin(i * 3.1 + seed)));
        return <circle key={i} cx={Math.cos(w) * dd} cy={Math.sin(w) * dd} r={r * (0.05 + 0.06 * Math.abs(Math.cos(i * 1.7 + seed)))} fill={farbe} />;
      })}
      <ellipse cx={-r * 0.3} cy={-r * 0.35} rx={r * 0.28} ry={r * 0.14} fill="rgba(255,255,255,0.22)" transform={`rotate(-25 ${-r * 0.3} ${-r * 0.35})`} />
    </g>
  );
};

/** Sale-Schild (rotes Preisschild). */
export const SaleSchild: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200,-120 L140,-120 L220,0 L140,120 L-200,120 Z" fill={ROT} />
    <circle cx={150} cy={0} r={22} fill={NACHT} />
    <text x={-40} y={-10} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={110} fill="#ffffff">SALE</text>
    <text x={-40} y={86} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={72} fill={GELB}>−50 %</text>
  </g>
);

/** Stoppschild (Achteck). */
export const Stoppschild: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 200 }) => {
  const pkt = (rr: number) => Array.from({ length: 8 }, (_, i) => {
    const w = (i / 8) * Math.PI * 2 + Math.PI / 8;
    return `${x + Math.cos(w) * rr},${y + Math.sin(w) * rr}`;
  }).join(" ");
  return (
    <g>
      <rect x={x - 14} y={y + r * 0.8} width={28} height={420} fill="#9aa3ad" />
      <polygon points={pkt(r)} fill="#ffffff" />
      <polygon points={pkt(r * 0.92)} fill={ROT} />
      <text x={x} y={y + r * 0.2} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={r * 0.62} fill="#ffffff">STOP</text>
    </g>
  );
};

/** Burger-Box (rot, gelber Streifen). */
export const BurgerBox: React.FC<{ x: number; y: number; s?: number; auf?: number }> = ({ x, y, s = 1, auf = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={150} rx={260} ry={30} fill="rgba(0,0,0,0.35)" />
    <path d="M-240,20 L240,20 L210,150 L-210,150 Z" fill="#c81f25" />
    <rect x={-240} y={60} width={480} height={26} fill={GELB} />
    <g transform={`rotate(${-auf * 35} -240 20)`}>
      <path d="M-240,20 L240,20 L210,-90 Q0,-150 -210,-90 Z" fill={ROT} />
      <path d="M-200,-40 Q0,-100 200,-40" fill="none" stroke={GELB} strokeWidth={22} strokeLinecap="round" />
    </g>
  </g>
);

/** Burger (Seitenansicht); blau = blaues Brötchen und Patty. */
export const Burger: React.FC<{ x: number; y: number; s?: number; blau?: boolean }> = ({ x, y, s = 1, blau = false }) => {
  const bun = blau ? "#3a6fe0" : "#e0a046";
  const bunHell = blau ? "#6b98ff" : "#f2c46b";
  const patty = blau ? "#1d3d9e" : "#6b3a1f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={170} rx={250} ry={26} fill="rgba(0,0,0,0.35)" />
      <path d="M-230,110 Q-230,170 0,170 Q230,170 230,110 Z" fill={bun} />
      <rect x={-240} y={56} width={480} height={58} rx={29} fill={patty} />
      <path d="M-250,50 Q-180,20 -120,52 Q-60,20 0,52 Q60,20 120,52 Q180,20 250,50 L250,62 L-250,62 Z" fill={blau ? "#7fb2ff" : "#5fc75f"} />
      <rect x={-230} y={30} width={460} height={28} rx={8} fill={blau ? "#9ec2ff" : "#ffcf3a"} />
      <path d="M-240,34 Q-240,-150 0,-150 Q240,-150 240,34 Z" fill={bun} />
      <path d="M-200,-10 Q-190,-120 0,-128 Q-150,-100 -200,-10 Z" fill={bunHell} opacity={0.6} />
      {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-150 + (i % 5) * 75 + (i > 4 ? 35 : 0)} cy={-90 + (i > 4 ? 40 : 0)} rx={10} ry={5} fill={blau ? "#d6e4ff" : "#fff3d0"} />)}
    </g>
  );
};

/** Nacht-Autobahn in Zentralperspektive, Fluchtpunkt (540, horizont). fahrt = Strichversatz. */
export const NachtAutobahn: React.FC<{ fahrt: number; horizont?: number }> = ({ fahrt, horizont = 760 }) => {
  const fx = 540, fy = horizont;
  const striche = Array.from({ length: 10 }, (_, i) => {
    const u = ((i + fahrt) % 10) / 10; // 0 = Horizont, 1 = vorne
    const z1 = u ** 2.2, z2 = Math.min(1, (u + 0.045) ** 2.2);
    return { z1, z2 };
  });
  return (
    <g>
      <defs>
        <linearGradient id="nacht-h" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070912" />
          <stop offset="100%" stopColor="#1b2340" />
        </linearGradient>
      </defs>
      <rect width={1080} height={fy} fill="url(#nacht-h)" />
      {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 337) % 1080} cy={(i * 197) % (fy - 60)} r={i % 6 === 0 ? 2.6 : 1.4} fill="#ffffff" opacity={0.5} />)}
      <rect y={fy} width={1080} height={1920 - fy} fill="#0b0d12" />
      <path d={`M${fx - 8},${fy} L${fx + 8},${fy} L1080,1920 L0,1920 Z`} fill="#22252c" />
      {/* Randlinien */}
      <path d={`M${fx - 6},${fy} L40,1920`} stroke="#d8d8d8" strokeWidth={6} opacity={0.7} />
      <path d={`M${fx + 6},${fy} L1040,1920`} stroke="#d8d8d8" strokeWidth={6} opacity={0.7} />
      {striche.map((s, i) => {
        const y1 = fy + (1920 - fy) * s.z1, y2 = fy + (1920 - fy) * s.z2;
        const w1 = 2 + 16 * s.z1, w2 = 2 + 16 * s.z2;
        return <path key={i} d={`M${fx - w1 / 2},${y1} L${fx + w1 / 2},${y1} L${fx + w2 / 2},${y2} L${fx - w2 / 2},${y2} Z`} fill="#e8e8e8" opacity={0.85} />;
      })}
    </g>
  );
};

/** Hohes Leuchtschild (Pylon) in Rot/Gelb am Straßenrand. leuchten 0..1. */
export const Pylon: React.FC<{ x: number; y: number; s?: number; leuchten?: number; gruen?: boolean }> = ({ x, y, s = 1, leuchten = 1, gruen = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-560} r={300} fill={rgba(gruen ? "#2bd27a" : "#ffb02e", 0.22 * leuchten)} />
    <rect x={-14} y={-420} width={28} height={420} fill="#4a4f58" />
    <rect x={-170} y={-720} width={340} height={300} rx={26} fill={gruen ? GRUEN_F : ROT} />
    <rect x={-150} y={-700} width={300} height={140} rx={16} fill={GELB} opacity={0.6 + 0.4 * leuchten} />
    <text x={0} y={-604} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={84} fill={gruen ? GRUEN_F : ROT}>BURGER</text>
    <text x={0} y={-470} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={76} fill={GELB}>24 h</text>
  </g>
);

/** Auto von hinten (Nacht), Blinker rechts. */
export const AutoHinten: React.FC<{ x: number; y: number; s?: number; blink: boolean; farbe?: string }> = ({ x, y, s = 1, blink, farbe = "#4a5568" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={240} ry={26} fill="rgba(0,0,0,0.5)" />
    <rect x={-210} y={-40} width={60} height={50} rx={10} fill="#111" />
    <rect x={150} y={-40} width={60} height={50} rx={10} fill="#111" />
    <path d="M-230,-30 L-230,-170 Q-220,-210 -170,-220 L170,-220 Q220,-210 230,-170 L230,-30 Z" fill={farbe} />
    <path d="M-160,-220 L-120,-330 Q-110,-350 -80,-350 L80,-350 Q110,-350 120,-330 L160,-220 Z" fill={farbe} />
    <path d="M-135,-228 L-102,-318 L102,-318 L135,-228 Z" fill="#1a2230" />
    <rect x={-80} y={-130} width={160} height={46} rx={6} fill="#e8e8e8" />
    <text x={0} y={-96} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#222">GW 2025</text>
    <rect x={-222} y={-190} width={70} height={36} rx={8} fill="#a01818" />
    <rect x={152} y={-190} width={70} height={36} rx={8} fill={blink ? "#ffa31a" : "#a01818"} />
    {blink ? <circle cx={187} cy={-172} r={70} fill={rgba("#ffa31a", 0.45)} /> : null}
    <circle cx={-187} cy={-172} r={50} fill="rgba(255,40,40,0.25)" />
  </g>
);

/** Pille mit Text. */
export const Pille: React.FC<{ x: number; y: number; text: React.ReactNode; p: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ x, y, text, p, bg = CREME, fg = NACHT, size = 56, rot = 0 }) =>
  p <= 0.001 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(-50%) scale(${p}) rotate(${rot}deg)`, background: bg, color: fg, fontFamily: HEAD, fontWeight: 900, fontSize: size, padding: "8px 28px 12px", borderRadius: 20, whiteSpace: "nowrap", boxShadow: "0 10px 28px rgba(0,0,0,0.4)" }}>{text}</div>
  );

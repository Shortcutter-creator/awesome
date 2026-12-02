// Fahrstuhl-Bausteine: Kabine (Frontansicht mit Tiefe), Spiegel an der Rückwand (mit Spiegelbild über children),
// Schiebetüren, Etagenanzeige, Figuren von vorne/hinten (Hand an die Haare, Blick, Erröten), Skyline, Uhren,
// Rollstuhl (Seitenansicht). SVG in Bildkoordinaten (1080 × 1920).
import React from "react";
import { HEAD, MONO, rgba } from "../../basis/lib";

export const NACHT = "#10141c";
export const CREME = "#f6f3ec";
export const GOLD = "#ffc94a";
export const ROT = "#ff5a5a";
export const GRUEN = "#3ecf7a";
export const BLAU = "#4ea3ff";
export const STAHL = "#b9c2cc";

// Geometrie der Kabine (Frontansicht)
export const K = { l: 120, r: 960, o: 360, u: 1720, bl: 300, br: 780, bo: 520, bu: 1460 };
export const SPIEGEL = { l: 340, r: 740, o: 600, u: 1250 };

/** Kabine: Wände, Decke mit Licht, Boden, Rückwand mit Spiegel. spiegelInhalt wird gespiegelt im Spiegel gezeichnet. */
export const Kabine: React.FC<{ id: string; spiegelInhalt?: React.ReactNode; licht?: number; spiegel?: number }> = ({ id, spiegelInhalt, licht = 1, spiegel = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`kw-${id}`} x1="0" x2="1">
        <stop offset="0%" stopColor="#8b6a4b" />
        <stop offset="100%" stopColor="#a3805c" />
      </linearGradient>
      <linearGradient id={`kwr-${id}`} x1="1" x2="0">
        <stop offset="0%" stopColor="#7a5c41" />
        <stop offset="100%" stopColor="#9a7656" />
      </linearGradient>
      <linearGradient id={`sp-${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#cfe2ee" />
        <stop offset="50%" stopColor="#9fb6c6" />
        <stop offset="100%" stopColor="#7f97a8" />
      </linearGradient>
      <clipPath id={`spc-${id}`}><rect x={SPIEGEL.l} y={SPIEGEL.o} width={SPIEGEL.r - SPIEGEL.l} height={SPIEGEL.u - SPIEGEL.o} rx={10} /></clipPath>
    </defs>
    {/* Decke */}
    <path d={`M${K.l},${K.o} L${K.r},${K.o} L${K.br},${K.bo} L${K.bl},${K.bo} Z`} fill="#d8d4cc" />
    {[0.3, 0.5, 0.7].map((f) => (
      <ellipse key={f} cx={K.l + (K.r - K.l) * f} cy={(K.o + K.bo) / 2} rx={46} ry={14} fill={rgba("#fffbe6", 0.9 * licht)} />
    ))}
    {/* Seitenwände (Holz) mit Paneelen */}
    <path d={`M${K.l},${K.o} L${K.bl},${K.bo} L${K.bl},${K.bu} L${K.l},${K.u} Z`} fill={`url(#kw-${id})`} />
    <path d={`M${K.r},${K.o} L${K.br},${K.bo} L${K.br},${K.bu} L${K.r},${K.u} Z`} fill={`url(#kwr-${id})`} />
    {[0.33, 0.66].map((f) => (
      <g key={f}>
        <line x1={K.l + (K.bl - K.l) * f} y1={K.o + (K.bo - K.o) * f} x2={K.l + (K.bl - K.l) * f} y2={K.u + (K.bu - K.u) * f} stroke="rgba(0,0,0,0.18)" strokeWidth={3} />
        <line x1={K.r + (K.br - K.r) * f} y1={K.o + (K.bo - K.o) * f} x2={K.r + (K.br - K.r) * f} y2={K.u + (K.bu - K.u) * f} stroke="rgba(0,0,0,0.18)" strokeWidth={3} />
      </g>
    ))}
    {/* Bedienfeld rechts */}
    <path d={`M${K.r - 60},${K.o + 330} L${K.r - 20},${K.o + 300} L${K.r - 20},${K.o + 720} L${K.r - 60},${K.o + 700} Z`} fill="#c9ced6" />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={K.r - 40} cy={K.o + 360 + i * 44} r={11} fill="#7c8592" stroke="#eef1f4" strokeWidth={2} />)}
    {/* Rückwand */}
    <rect x={K.bl} y={K.bo} width={K.br - K.bl} height={K.bu - K.bo} fill="#b28d66" />
    {/* Spiegel */}
    <g opacity={spiegel}>
      <rect x={SPIEGEL.l - 12} y={SPIEGEL.o - 12} width={SPIEGEL.r - SPIEGEL.l + 24} height={SPIEGEL.u - SPIEGEL.o + 24} rx={16} fill={STAHL} />
      <rect x={SPIEGEL.l} y={SPIEGEL.o} width={SPIEGEL.r - SPIEGEL.l} height={SPIEGEL.u - SPIEGEL.o} rx={10} fill={`url(#sp-${id})`} />
      <g clipPath={`url(#spc-${id})`}>
        {/* Spiegelbild der Kabine: gegenüberliegende Tür, Licht */}
        <rect x={SPIEGEL.l} y={SPIEGEL.o} width={SPIEGEL.r - SPIEGEL.l} height={SPIEGEL.u - SPIEGEL.o} fill="#8aa0b0" />
        <rect x={SPIEGEL.l + 70} y={SPIEGEL.o + 90} width={SPIEGEL.r - SPIEGEL.l - 140} height={SPIEGEL.u - SPIEGEL.o - 90} fill="#6f8494" />
        <line x1={(SPIEGEL.l + SPIEGEL.r) / 2} x2={(SPIEGEL.l + SPIEGEL.r) / 2} y1={SPIEGEL.o + 90} y2={SPIEGEL.u} stroke="#5d7080" strokeWidth={4} />
        <g opacity={0.92}>{spiegelInhalt}</g>
        <rect x={SPIEGEL.l} y={SPIEGEL.o} width={SPIEGEL.r - SPIEGEL.l} height={SPIEGEL.u - SPIEGEL.o} fill="rgba(190,225,245,0.16)" />
        <path d={`M${SPIEGEL.l + 40},${SPIEGEL.u} L${SPIEGEL.l + 230},${SPIEGEL.o} L${SPIEGEL.l + 300},${SPIEGEL.o} L${SPIEGEL.l + 110},${SPIEGEL.u} Z`} fill="rgba(255,255,255,0.13)" />
        <path d={`M${SPIEGEL.l + 150},${SPIEGEL.u} L${SPIEGEL.l + 340},${SPIEGEL.o} L${SPIEGEL.l + 360},${SPIEGEL.o} L${SPIEGEL.l + 170},${SPIEGEL.u} Z`} fill="rgba(255,255,255,0.1)" />
      </g>
    </g>
    {/* Handlauf */}
    <rect x={K.bl + 10} y={1290} width={K.br - K.bl - 20} height={16} rx={8} fill="#dfe4ea" />
    <rect x={K.bl + 40} y={1306} width={10} height={30} fill="#aab2bc" />
    <rect x={K.br - 50} y={1306} width={10} height={30} fill="#aab2bc" />
    {/* Boden */}
    <path d={`M${K.l},${K.u} L${K.r},${K.u} L${K.br},${K.bu} L${K.bl},${K.bu} Z`} fill="#4a4f58" />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={K.bl + ((K.br - K.bl) * i) / 5} y1={K.bu} x2={K.l + ((K.r - K.l) * i) / 5} y2={K.u} stroke="rgba(255,255,255,0.06)" strokeWidth={3} />
    ))}
  </g>
);

/** Türrahmen mit Schiebetüren (auf 0..1) und Etagenanzeige darüber. */
export const Tueren: React.FC<{ auf: number; etage: number; pfeil?: number }> = ({ auf, etage, pfeil = 1 }) => {
  const breit = (K.r - K.l) / 2;
  const dx = breit * auf * 0.98;
  return (
    <g>
      {/* Wand um die Tür */}
      <path d={`M0,0 L1080,0 L1080,1920 L0,1920 Z M${K.l},${K.o} L${K.l},${K.u} L${K.r},${K.u} L${K.r},${K.o} Z`} fill="#d9d3c7" fillRule="evenodd" />
      <path d={`M0,${K.u + 40} L1080,${K.u + 40} L1080,1920 L0,1920 Z`} fill="#8f8a80" />
      <rect x={K.l - 30} y={K.o - 30} width={K.r - K.l + 60} height={K.u - K.o + 30} fill="none" stroke={STAHL} strokeWidth={30} />
      {/* Türflügel */}
      <defs>
        <linearGradient id="tuer" x1="0" x2="1">
          <stop offset="0%" stopColor="#c7cdd4" />
          <stop offset="50%" stopColor="#e6eaee" />
          <stop offset="100%" stopColor="#b8bfc7" />
        </linearGradient>
        <clipPath id="tuerclip"><rect x={K.l} y={K.o} width={K.r - K.l} height={K.u - K.o} /></clipPath>
      </defs>
      <g clipPath="url(#tuerclip)">
        <rect x={K.l - dx} y={K.o} width={breit} height={K.u - K.o} fill="url(#tuer)" stroke="#9aa3ad" strokeWidth={3} />
        <rect x={K.l + breit + dx} y={K.o} width={breit} height={K.u - K.o} fill="url(#tuer)" stroke="#9aa3ad" strokeWidth={3} />
      </g>
      {/* Anzeige */}
      <rect x={390} y={150} width={300} height={150} rx={18} fill="#14181f" stroke={STAHL} strokeWidth={8} />
      <text x={470} y={262} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={96} fill="#ff7a3c" opacity={pfeil}>▲</text>
      <text x={610} y={262} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={100} fill="#ff7a3c">{Math.round(etage)}</text>
    </g>
  );
};

/** Etagenanzeige allein (für Einblendungen). */
export const Anzeige: React.FC<{ x: number; y: number; etage: number; s?: number }> = ({ x, y, etage, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-80} width={340} height={160} rx={20} fill="#14181f" stroke={STAHL} strokeWidth={8} />
    <text x={-80} y={36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={100} fill="#ff7a3c">▲</text>
    <text x={60} y={38} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={104} fill="#ff7a3c">{String(Math.round(etage)).padStart(2, "0")}</text>
  </g>
);

export type Look = { haut: string; haare: string; jacke: string; hose: string; frisur: "kurz" | "lang" | "dutt" | "glatze" | "locken"; helm?: boolean };
export const LOOKS: Look[] = [
  { haut: "#f1c7a2", haare: "#4a3324", jacke: "#2f80ed", hose: "#2b2f3a", frisur: "kurz" },
  { haut: "#c98d63", haare: "#1d1612", jacke: "#e84a5f", hose: "#3a3f4b", frisur: "lang" },
  { haut: "#8d5a3b", haare: "#120d0a", jacke: "#27ae60", hose: "#2b2f3a", frisur: "locken" },
  { haut: "#f3d2b5", haare: "#c98a3a", jacke: "#9b51e0", hose: "#3d4350", frisur: "dutt" },
  { haut: "#e0b08a", haare: "#6b6b6b", jacke: "#f2994a", hose: "#2b2f3a", frisur: "glatze" },
];

/**
 * Figur, Füße bei (x, y), Höhe ≈ 600·s. ansicht vorne/hinten. hand: 0..1 rechte Hand zu den Haaren (wuscheln mit t).
 * blick: Pupillen-Versatz (-1..1), mund: "laecheln" | "neutral" | "o" | "grinsen" | "genervt", rot: Erröten 0..1.
 */
export const Figur: React.FC<{
  x: number; y: number; s?: number; look: Look; ansicht?: "vorne" | "hinten"; hand?: number; t?: number; blick?: number; blickY?: number;
  mund?: "laecheln" | "neutral" | "o" | "grinsen" | "genervt"; rot?: number; spiegeln?: boolean; drehen?: number; arme?: "unten" | "hoch" | "verschraenkt";
}> = ({ x, y, s = 1, look, ansicht = "vorne", hand = 0, t = 0, blick = 0, blickY = 0, mund = "neutral", rot = 0, spiegeln = false, drehen = 1, arme = "unten" }) => {
  const kopfY = -470;
  const wackel = hand > 0.5 ? Math.sin(t * 14) * 10 * hand : 0;
  const hinten = ansicht === "hinten";
  // rechter Arm (aus Betrachtersicht links bei vorne)
  const schulterX = 105;
  const oberarm = hand > 0 ? -150 * hand : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${(spiegeln ? -1 : 1) * s * drehen} ${s})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill="rgba(0,0,0,0.25)" />
      {/* Beine */}
      <rect x={-70} y={-200} width={60} height={196} rx={18} fill={look.hose} />
      <rect x={10} y={-200} width={60} height={196} rx={18} fill={look.hose} />
      <ellipse cx={-42} cy={-4} rx={44} ry={16} fill="#1b1b1f" />
      <ellipse cx={42} cy={-4} rx={44} ry={16} fill="#1b1b1f" />
      {/* Körper */}
      <path d="M-115,-360 Q-120,-405 -60,-412 L60,-412 Q120,-405 115,-360 L100,-180 L-100,-180 Z" fill={look.jacke} />
      {!hinten ? <path d="M-28,-412 L0,-360 L28,-412 Z" fill={rgba("#ffffff", 0.85)} /> : null}
      {!hinten ? <line x1={0} y1={-360} x2={0} y2={-185} stroke="rgba(0,0,0,0.18)" strokeWidth={4} /> : <line x1={0} y1={-405} x2={0} y2={-185} stroke="rgba(0,0,0,0.12)" strokeWidth={4} />}
      {/* linker Arm (unten) */}
      {arme === "verschraenkt" ? (
        <path d="M-100,-330 Q-60,-260 60,-270 L60,-240 Q-70,-225 -110,-290 Z" fill={look.jacke} stroke="rgba(0,0,0,0.15)" strokeWidth={3} />
      ) : (
        <g transform={`rotate(${arme === "hoch" ? 160 : 8} -${schulterX} -380)`}>
          <rect x={-schulterX - 22} y={-390} width={44} height={200} rx={20} fill={look.jacke} />
          <circle cx={-schulterX} cy={-185} r={22} fill={look.haut} />
        </g>
      )}
      {/* rechter Arm: hebt sich zu den Haaren */}
      <g transform={`rotate(${-8 + oberarm} ${schulterX} -380)`}>
        <rect x={schulterX - 22} y={-390} width={44} height={110} rx={20} fill={look.jacke} />
        <g transform={`rotate(${hand * 120 + wackel} ${schulterX} -290)`}>
          <rect x={schulterX - 20} y={-300} width={40} height={100} rx={18} fill={look.jacke} />
          <circle cx={schulterX} cy={-195} r={22} fill={look.haut} />
        </g>
      </g>
      {/* Hals, Kopf */}
      <rect x={-22} y={-430} width={44} height={40} fill={look.haut} />
      <circle cx={-68} cy={kopfY} r={16} fill={look.haut} />
      <circle cx={68} cy={kopfY} r={16} fill={look.haut} />
      <ellipse cx={0} cy={kopfY} rx={66} ry={76} fill={look.haut} />
      {/* Haare */}
      {look.frisur === "kurz" ? (
        hinten ? <path d={`M-68,${kopfY + 10} Q-72,${kopfY - 85} 0,${kopfY - 86} Q72,${kopfY - 85} 68,${kopfY + 10} Q60,${kopfY + 50} 0,${kopfY + 56} Q-60,${kopfY + 50} -68,${kopfY + 10} Z`} fill={look.haare} />
          : <path d={`M-68,${kopfY - 4} Q-70,${kopfY - 90} 0,${kopfY - 88} Q70,${kopfY - 90} 68,${kopfY - 4} Q52,${kopfY - 54} 0,${kopfY - 52} Q-40,${kopfY - 56} -68,${kopfY - 4} Z`} fill={look.haare} />
      ) : look.frisur === "lang" ? (
        <path d={`M-74,${kopfY + (hinten ? 120 : 90)} Q-84,${kopfY - 92} 0,${kopfY - 90} Q84,${kopfY - 92} 74,${kopfY + (hinten ? 120 : 90)} ${hinten ? "" : `L52,${kopfY + 90} Q58,${kopfY - 40} 0,${kopfY - 54} Q-58,${kopfY - 40} -52,${kopfY + 90}`} Z`} fill={look.haare} />
      ) : look.frisur === "dutt" ? (
        <g>
          <circle cx={0} cy={kopfY - 92} r={30} fill={look.haare} />
          <path d={`M-68,${kopfY + (hinten ? 30 : -6)} Q-70,${kopfY - 88} 0,${kopfY - 86} Q70,${kopfY - 88} 68,${kopfY + (hinten ? 30 : -6)} Q${hinten ? "40" : "50"},${kopfY - (hinten ? -20 : 50)} 0,${kopfY - (hinten ? -24 : 46)} Q-${hinten ? "40" : "50"},${kopfY - (hinten ? -20 : 50)} -68,${kopfY + (hinten ? 30 : -6)} Z`} fill={look.haare} />
        </g>
      ) : look.frisur === "locken" ? (
        <g>{Array.from({ length: 11 }, (_, i) => {
          const w = Math.PI * (1.05 + (i / 10) * 0.9);
          return <circle key={i} cx={Math.cos(w) * 66} cy={kopfY + Math.sin(w) * 72 + (hinten ? 10 : 0)} r={26} fill={look.haare} />;
        })}{hinten ? <ellipse cx={0} cy={kopfY + 10} rx={64} ry={60} fill={look.haare} /> : null}</g>
      ) : (
        hinten ? <path d={`M-66,${kopfY + 20} Q0,${kopfY + 60} 66,${kopfY + 20} L66,${kopfY + 40} Q0,${kopfY + 76} -66,${kopfY + 40} Z`} fill={look.haare} /> : <path d={`M-68,${kopfY + 4} Q-66,${kopfY - 30} -56,${kopfY - 40} L-50,${kopfY - 4} Z M68,${kopfY + 4} Q66,${kopfY - 30} 56,${kopfY - 40} L50,${kopfY - 4} Z`} fill={look.haare} />
      )}
      {look.helm ? <path d={`M-80,${kopfY - 30} Q-76,${kopfY - 120} 0,${kopfY - 122} Q76,${kopfY - 120} 80,${kopfY - 30} L96,${kopfY - 24} L-96,${kopfY - 24} Z`} fill={GOLD} stroke="#c9961e" strokeWidth={4} /> : null}
      {/* Gesicht */}
      {!hinten ? (
        <g>
          {[-24, 24].map((ex) => (
            <g key={ex}>
              <ellipse cx={ex} cy={kopfY - 6} rx={13} ry={15} fill="#ffffff" />
              <circle cx={ex + blick * 6} cy={kopfY - 5 + blickY * 6} r={7.5} fill="#1d1d1f" />
              <circle cx={ex + blick * 6 + 2.5} cy={kopfY - 8 + blickY * 6} r={2.5} fill="#ffffff" />
            </g>
          ))}
          <path d={mund === "genervt" ? `M-42,${kopfY - 32} L-10,${kopfY - 24} M42,${kopfY - 32} L10,${kopfY - 24}` : `M-40,${kopfY - 30} Q-24,${kopfY - 38} -10,${kopfY - 30} M40,${kopfY - 30} Q24,${kopfY - 38} 10,${kopfY - 30}`} stroke="#3a2a1e" strokeWidth={6} strokeLinecap="round" fill="none" />
          {mund === "laecheln" ? <path d={`M-24,${kopfY + 30} Q0,${kopfY + 50} 24,${kopfY + 30}`} stroke="#7a3b2a" strokeWidth={6} strokeLinecap="round" fill="none" />
            : mund === "grinsen" ? <path d={`M-30,${kopfY + 24} Q0,${kopfY + 64} 30,${kopfY + 24} Z`} fill="#7a3b2a" />
            : mund === "o" ? <ellipse cx={0} cy={kopfY + 36} rx={12} ry={16} fill="#7a3b2a" />
            : mund === "genervt" ? <path d={`M-22,${kopfY + 40} Q0,${kopfY + 26} 22,${kopfY + 40}`} stroke="#7a3b2a" strokeWidth={6} strokeLinecap="round" fill="none" />
            : <line x1={-18} y1={kopfY + 36} x2={18} y2={kopfY + 36} stroke="#7a3b2a" strokeWidth={6} strokeLinecap="round" />}
          {rot > 0 ? <g opacity={rot}><ellipse cx={-38} cy={kopfY + 16} rx={16} ry={9} fill="#ff6b7a" /><ellipse cx={38} cy={kopfY + 16} rx={16} ry={9} fill="#ff6b7a" /></g> : null}
        </g>
      ) : null}
    </g>
  );
};

/** Hochhaus (wächst von unten): x, Breite, Bodenhöhe, Höhe, wachsen 0..1. */
export const Turm: React.FC<{ x: number; w: number; boden: number; h: number; wachsen: number; farbe: string; seed: number; t: number }> = ({ x, w, boden, h, wachsen, farbe, seed, t }) => {
  const hh = h * wachsen;
  const reihen = Math.floor(hh / 46);
  return (
    <g>
      <rect x={x} y={boden - hh} width={w} height={hh} fill={farbe} />
      <rect x={x + w - 14} y={boden - hh} width={14} height={hh} fill="rgba(0,0,0,0.15)" />
      {Array.from({ length: reihen }, (_, r) =>
        Array.from({ length: Math.floor((w - 20) / 34) }, (_, c) => {
          const an = (r * 7 + c * 3 + seed) % 5 !== 0;
          return <rect key={`${r}-${c}`} x={x + 12 + c * 34} y={boden - 30 - r * 46} width={20} height={26} fill={an ? "#ffe39a" : "#2b3448"} opacity={an ? 0.85 + 0.15 * Math.sin(t + r + c) : 1} />;
        }),
      )}
      {wachsen > 0.98 ? <rect x={x + w / 2 - 3} y={boden - hh - 40} width={6} height={40} fill="#9aa3ad" /> : null}
    </g>
  );
};

/** Sprechblase. */
export const Blase: React.FC<{ x: number; y: number; text: string; p: number; links?: boolean; farbe?: string; size?: number }> = ({ x, y, text, p, links = false, farbe = "#ffffff", size = 44 }) =>
  p <= 0.001 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-100%) scale(${p})`, transformOrigin: links ? "20% 100%" : "80% 100%" }}>
      <div style={{ position: "relative", background: farbe, color: NACHT, fontFamily: HEAD, fontWeight: 900, fontSize: size, padding: "10px 26px 14px", borderRadius: 26, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(0,0,0,0.35)" }}>
        {text}
        <div style={{ position: "absolute", bottom: -22, [links ? "left" : "right"]: 36, width: 0, height: 0, borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: `26px solid ${farbe}` }} />
      </div>
    </div>
  );

/** Uhr mit einem Zeiger (winkel in Grad). */
export const Uhr: React.FC<{ x: number; y: number; r: number; winkel: number; farbe: string; titel: string; dunkel?: boolean }> = ({ x, y, r, winkel, farbe, titel, dunkel }) => (
  <g>
    <circle cx={x} cy={y} r={r + 16} fill={farbe} />
    <circle cx={x} cy={y} r={r} fill={dunkel ? "#e6e2da" : CREME} />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={x} y1={y - r + 12} x2={x} y2={y - r + (i % 3 === 0 ? 46 : 30)} stroke={NACHT} strokeWidth={i % 3 === 0 ? 10 : 5} transform={`rotate(${i * 30} ${x} ${y})`} />
    ))}
    <line x1={x} y1={y} x2={x} y2={y - r * 0.78} stroke={farbe} strokeWidth={14} strokeLinecap="round" transform={`rotate(${winkel} ${x} ${y})`} />
    <circle cx={x} cy={y} r={16} fill={NACHT} />
    <text x={x} y={y + r + 90} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={58} fill={farbe}>{titel}</text>
  </g>
);

/** Rollstuhl mit Person, Seitenansicht (schaut nach links), Räder drehen mit rad (Grad). */
export const Rollstuhl: React.FC<{ x: number; y: number; s?: number; rad: number; look: Look }> = ({ x, y, s = 1, rad, look }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={160} ry={18} fill="rgba(0,0,0,0.25)" />
    {/* großes Rad */}
    <g transform={`translate(30 -120) rotate(${rad})`}>
      <circle r={118} fill="none" stroke="#2b2f3a" strokeWidth={18} />
      <circle r={100} fill="none" stroke="#9aa3ad" strokeWidth={6} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={0} y2={-98} stroke="#c7cdd4" strokeWidth={4} transform={`rotate(${i * 45})`} />)}
      <circle r={12} fill="#2b2f3a" />
    </g>
    <circle cx={-110} cy={-30} r={30} fill="none" stroke="#2b2f3a" strokeWidth={12} />
    {/* Sitz, Lehne */}
    <path d="M-110,-30 L-100,-200 L90,-200 L90,-215 L-110,-215" fill="none" stroke="#3a3f4b" strokeWidth={14} />
    <path d="M90,-215 L100,-420" stroke="#3a3f4b" strokeWidth={14} strokeLinecap="round" />
    {/* Person: Beine, Körper, Kopf (Blick nach links) */}
    <path d="M70,-230 L-60,-230 L-80,-60 L-40,-60 L-30,-190" fill="none" stroke={look.hose} strokeWidth={48} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M40,-420 Q100,-410 95,-330 L90,-230 L-10,-230 L-6,-380 Q0,-420 40,-420 Z" fill={look.jacke} />
    <path d="M20,-360 Q-40,-320 -40,-250" stroke={look.jacke} strokeWidth={40} strokeLinecap="round" fill="none" />
    <circle cx={-44} cy={-246} r={18} fill={look.haut} />
    <rect x={22} y={-456} width={36} height={40} fill={look.haut} />
    <ellipse cx={34} cy={-500} rx={58} ry={64} fill={look.haut} />
    <path d="M-20,-512 Q-14,-574 40,-572 Q96,-568 94,-500 Q80,-540 40,-536 Q0,-540 -20,-512 Z" fill={look.haare} />
    <circle cx={6} cy={-504} r={8} fill="#1d1d1f" />
    <path d="M-22,-470 Q-8,-462 4,-470" stroke="#7a3b2a" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** Pille mit Text. */
export const Pille: React.FC<{ x: number; y: number; text: React.ReactNode; p: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ x, y, text, p, bg = CREME, fg = NACHT, size = 56, rot = 0 }) =>
  p <= 0.001 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(-50%) scale(${p}) rotate(${rot}deg)`, background: bg, color: fg, fontFamily: HEAD, fontWeight: 900, fontSize: size, padding: "8px 28px 12px", borderRadius: 20, whiteSpace: "nowrap", boxShadow: "0 10px 28px rgba(0,0,0,0.4)" }}>{text}</div>
  );

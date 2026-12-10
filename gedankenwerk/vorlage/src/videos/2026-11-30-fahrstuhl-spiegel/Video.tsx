// Video „Warum hat fast jeder Fahrstuhl einen Spiegel?“ – Skript des Nutzers (eine Aussage abgeschwächt: Platzangst).
// Eigene Stimme: Frage am Anfang neugierig/ungläubig (steigend, kurze Pause), danach bestimmt. Keine Untertitel, kein Outro.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, HEAD, MONO, at, ease, pop, rgba, type Voice } from "../../basis/lib";
import { kamera, sz } from "../../bausteine/verkehr/teile";
import {
  Anzeige, BLAU, Blase, CREME, Figur, GOLD, K, Kabine, LOOKS, NACHT, Pille, ROT, Rollstuhl, SPIEGEL, Tueren, Turm, Uhr, type Look,
} from "../../bausteine/fahrstuhl/teile";
import daten from "./woerter.json";

const GN = "#3ecf7a"; // Grün
const V = daten as unknown as Voice;
const WD = V.words;
const Z = (n: number) => V.zeilen[Math.min(n, V.zeilen.length - 1)].s;
const A = (w: string, n: number | { ab: number } = 1) => at(WD, w, n);

export const DAUER = Math.ceil((V.dauer + 1.8) * FPS);

const aSpiegel1 = A("Spiegel", 1);
const aAnschaust = A("anschaust");
const aFahrt = A("Fahrt");
const aKuerzer = A("kürzer");
const aErzaehlt = A("erzählt");
const aHaeuser = A("Häuser");
const aHoeher = A("höher");
const aBeschwerten = A("beschwerten");
const aLangsam = A("langsam");
const aSchneller = A("Schnellere");
const aTeuer = A("teuer");
const aBilliger = A("billigere");
const aIdee = A("Idee");
const aSpiegel2 = A("Spiegel", 2);
const aTrick = A("Trick");
const aKlappt = A("klappt");
const aWartezeit = A("Wartezeit");
const aLaenger = A("länger");
const aNichts = A("nichts");
const aBeschaeftigt = A("beschäftigt");
const aSchneller2 = A("schneller");
const aLiebsten = A("liebsten");
const aSelbst2 = A("selbst", 2);
const aMehr = A("mehr");
const aKabine = A("Kabine");
const aGroesser = A("größer");
const aPlatzangst = A("Platzangst");
const aBeruhigen = A("beruhigen");
const aRolli = A("Rollstuhlfahrer");
const aRueck = A("Rückwärts-Rausfahren");
const aHinter1 = A("hinter", 1);
const aSiehst = A("siehst");
const aWer = A("wer");
const aSteht = A("steht");
const aAlso = A("Also");
const aSchaust = A("schaust");
const aDafuer = A("dafür");
const aErtappt = A("ertappt");
const aAlle = A("alle");

const KAMERA = [aSpiegel1, aAnschaust, aKuerzer, aHaeuser, aBeschwerten, aLangsam, aTeuer, aIdee, aSpiegel2, aKlappt, aWartezeit, aNichts, aLaenger, aBeschaeftigt, aLiebsten, aSelbst2,
  aMehr, aGroesser, aBeruhigen, aRolli, aHinter1, aWer, aSchaust, aDafuer, aErtappt, aAlle];

const SX = (SPIEGEL.l + SPIEGEL.r) / 2;
const SY = (SPIEGEL.o + SPIEGEL.u) / 2;

/** Person vor dem Spiegel (von hinten) + ihr Spiegelbild (von vorne, gespiegelt). */
const VorSpiegel: React.FC<{ t: number; look: Look; x: number; hand: number; mund?: "laecheln" | "neutral" | "o" | "grinsen" | "genervt"; rot?: number; xs?: number }> = ({ t, look, x, hand, mund = "laecheln", rot = 0, xs }) => (
  <g>
    <Figur x={x} y={1700} s={1.3} look={look} ansicht="hinten" hand={hand} t={t} />
  </g>
);
const Spiegelbild: React.FC<{ t: number; look: Look; x: number; hand: number; mund?: "laecheln" | "neutral" | "o" | "grinsen" | "genervt"; rot?: number; blick?: number; s?: number; y?: number }> = ({ t, look, x, hand, mund = "laecheln", rot = 0, blick = 0, s = 0.95, y = 1330 }) => (
  <Figur x={x} y={y} s={s} look={look} ansicht="vorne" hand={hand} t={t} mund={mund} rot={rot} blick={blick} spiegeln />
);

// ---- 1 · Frage: Tür öffnet sich, Spiegel, Kamera fährt heran ----------------------------------------------
const Frage: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const auf = ease(t, 0.1, 1.1);
  const zoom = 1 + 0.45 * ease(t, 0.5, Z(1) + 0.3);
  const etage = 3;
  const pF = pop(t, aSpiegel1 - 0.1, 200, 10);
  return (
    <AbsoluteFill style={{ opacity: o, background: "#d9d3c7" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: `${SX}px ${SY}px` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Kabine id="f1" />
          <Tueren auf={auf} etage={etage} pfeil={0.4} />
          {pF > 0 ? (
            <text x={SX} y={SY + 110} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={320} fill={GOLD} stroke={NACHT} strokeWidth={10} paintOrder="stroke"
              transform={`translate(${SX} ${SY}) scale(${pF}) translate(${-SX} ${-SY})`}>?</text>
          ) : null}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- 2 · These: Person richtet die Haare, Etagenanzeige rast ---------------------------------------------------
const These: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const look = LOOKS[0];
  const hand = ease(t, aAnschaust - 0.3, aAnschaust + 0.3);
  const etage = 3 + 39 * ease(t, aFahrt - 0.4, aKuerzer + 0.8);
  const zoom = 1.12 + 0.06 * ease(t, Z(1), Z(2));
  return (
    <AbsoluteFill style={{ opacity: o, background: "#2b2620" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "540px 1000px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Kabine id="f2" spiegelInhalt={<Spiegelbild t={t} look={look} x={630} hand={hand} mund={hand > 0.5 ? "grinsen" : "laecheln"} />} />
          <VorSpiegel t={t} look={look} x={390} hand={hand} />
        </svg>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Anzeige x={540} y={250} etage={etage} s={1.1} />
      </svg>
      <Pille x={540} y={1650} text="FÜHLT SICH KÜRZER AN" p={pop(t, aKuerzer - 0.1)} bg={GOLD} fg={NACHT} size={62} />
    </AbsoluteFill>
  );
};

// ---- 3 · Geschichte: Häuser wachsen, Beschwerden, teuer, Idee: Spiegel ----------------------------------------
const Geschichte: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const boden = 1180;
  const wachs = (i: number) => ease(t, aHaeuser - 0.2 + i * 0.12, aHoeher + 0.9 + i * 0.12);
  const leute = ease(t, aBeschwerten - 0.4, aBeschwerten + 0.1) * (1 - ease(t, aBilliger - 0.4, aBilliger));
  const pTeuer = pop(t, aSchneller - 0.1) * (1 - ease(t, aBilliger - 0.4, aBilliger));
  const ing = ease(t, aBilliger - 0.3, aBilliger + 0.3);
  const bulb = pop(t, aIdee - 0.15, 220, 9);
  const spieg = pop(t, aSpiegel2 - 0.1, 220, 11);
  const kabY = boden - 900 * wachs(2) + (1 - ((t * 0.08) % 1)) * 0; // Kabine im Glasschacht
  const kabFahrt = ease(t, aLangsam - 1.2, aSchneller + 0.6);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="g-himmel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2c48d" />
            <stop offset="100%" stopColor="#f7e3c4" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#g-himmel)" />
        <circle cx={860} cy={420} r={110} fill="#fff1d0" opacity={0.8} />
        {[[40, 150, 520, "#7b6a8f"], [200, 170, 760, "#5f6f8f"], [390, 190, 900, "#6c7d99"], [600, 160, 680, "#8a7a6a"], [780, 200, 840, "#5d6b7d"], [950, 140, 560, "#7d6f8c"]].map(([x, w, h, f], i) => (
          <Turm key={i} x={x as number} w={w as number} boden={boden} h={h as number} wachsen={wachs(i)} farbe={f as string} seed={i} t={t} />
        ))}
        {/* Glasschacht mit langsamer Kabine im mittleren Turm */}
        {wachs(2) > 0.9 ? (
          <g>
            <rect x={455} y={boden - 900} width={60} height={900} fill="rgba(200,230,255,0.35)" stroke="#dfe8f0" strokeWidth={3} />
            <rect x={460} y={boden - 80 - 700 * kabFahrt} width={50} height={70} rx={6} fill={GOLD} />
            <text x={485} y={boden - 92 - 700 * kabFahrt} textAnchor="middle" fontSize={44}>🐌</text>
          </g>
        ) : null}
        <rect x={0} y={boden} width={1080} height={1920 - boden} fill="#6b6255" />
        <rect x={0} y={boden} width={1080} height={26} fill="#57503f" />
        {/* genervte Leute */}
        {leute > 0
          ? [160, 400, 640].map((x, i) => (
              <g key={x} opacity={leute} transform={`translate(0 ${(1 - leute) * 200})`}>
                <Figur x={x} y={1880} s={0.95} look={LOOKS[(i + 1) % LOOKS.length]} ansicht="vorne" mund="genervt" arme="verschraenkt" blick={i === 2 ? -1 : 0.5} />
              </g>
            ))
          : null}
        {/* Ingenieur mit Spiegel */}
        {ing > 0 ? (
          <g opacity={ing} transform={`translate(${(1 - ing) * 300} 0)`}>
            <Figur x={760} y={1880} s={1.05} look={{ ...LOOKS[4], helm: true }} ansicht="vorne" mund={spieg > 0.5 ? "grinsen" : "o"} blick={-0.6} />
            {spieg > 0 ? (
              <g transform={`translate(560 1420) scale(${spieg}) rotate(-8)`}>
                <rect x={-110} y={-170} width={220} height={340} rx={18} fill="#b9c2cc" />
                <rect x={-94} y={-154} width={188} height={308} rx={12} fill="#a9c3d4" />
                <path d="M-80,140 L20,-150 L60,-150 L-40,140 Z" fill="rgba(255,255,255,0.35)" />
              </g>
            ) : null}
            {bulb > 0 ? (
              <g transform={`translate(760 1180) scale(${bulb})`}>
                <circle r={90} fill={rgba("#fff3a8", 0.45)} />
                <circle cy={-6} r={46} fill="#ffe066" stroke="#c9a400" strokeWidth={5} />
                <rect x={-20} y={34} width={40} height={30} rx={6} fill="#9aa3ad" />
                {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={-74} x2={0} y2={-104} stroke="#ffe066" strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45 - 90 + 22})`} />)}
              </g>
            ) : null}
          </g>
        ) : null}
      </svg>
      <Pille x={540} y={250} text="MAN ERZÄHLT SICH …" p={pop(t, aErzaehlt - 0.15)} bg={rgba(NACHT, 0.85)} fg={CREME} size={54} />
      <Blase x={190} y={1300} text="Zu langsam!" p={pop(t, aBeschwerten - 0.05) * (1 - ease(t, aBilliger - 0.4, aBilliger))} links />
      <Blase x={460} y={1240} text="Ewig!" p={pop(t, aLangsam - 0.2) * (1 - ease(t, aBilliger - 0.4, aBilliger))} links />
      <Blase x={720} y={1300} text="Das dauert!" p={pop(t, aLangsam + 0.15) * (1 - ease(t, aBilliger - 0.4, aBilliger))} />
      {pTeuer > 0 ? (
        <div style={{ position: "absolute", left: 540, top: 470, transform: `translateX(-50%) scale(${pTeuer}) rotate(-3deg)`, background: CREME, borderRadius: 30, padding: "26px 40px 30px", textAlign: "center", boxShadow: "0 16px 44px rgba(0,0,0,0.4)" }}>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 54, color: NACHT }}>🚀 Schnellere Aufzüge</div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 110, color: ROT, lineHeight: 1.05, opacity: ease(t, aTeuer - 0.1, aTeuer + 0.15) }}>€€€ TEUER</div>
        </div>
      ) : null}
      <Pille x={540} y={470} text="💡 BILLIGER: EIN SPIEGEL" p={pop(t, aSpiegel2 - 0.05)} bg={GN} fg={NACHT} size={60} />
    </AbsoluteFill>
  );
};

// ---- 4 · Warum es funktioniert: Uhren, „Mit uns selbst“ ---------------------------------------------------------
const Wirkung: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const pL = pop(t, aWartezeit - 0.1);
  const pR = pop(t, aBeschaeftigt - 0.15);
  const t0 = aWartezeit;
  const wL = Math.max(0, t - t0) * 6; // kriecht
  const wR = Math.max(0, t - aBeschaeftigt) * 300; // fliegt
  const raus = ease(t, aLiebsten - 0.6, aLiebsten - 0.1);
  const selbst = ease(t, aLiebsten - 0.2, aSelbst2 - 0.1);
  const look = LOOKS[1];
  return (
    <AbsoluteFill style={{ opacity: o, background: "#1b2230" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g opacity={1 - raus}>
          {pL > 0 ? <g transform={`translate(280 900) scale(${pL}) translate(-280 -900)`}><Uhr x={280} y={900} r={190} winkel={wL} farbe="#9aa3ad" titel="LANGEWEILE" dunkel /></g> : null}
          {pR > 0 ? <g transform={`translate(800 900) scale(${pR}) translate(-800 -900)`}><Uhr x={800} y={900} r={190} winkel={wR} farbe={GN} titel="BESCHÄFTIGT" /></g> : null}
          {pL > 0 ? <text x={280} y={1420} textAnchor="middle" fontSize={120} opacity={pL}>😐</text> : null}
          {pR > 0 ? <text x={800} y={1420} textAnchor="middle" fontSize={120} opacity={pR}>🤳</text> : null}
        </g>
        {selbst > 0 ? (
          <g opacity={selbst} transform={`translate(540 960) scale(${0.8 + 0.2 * selbst}) translate(-540 -960)`}>
            <rect x={240} y={420} width={600} height={1000} rx={30} fill="#b9c2cc" />
            <rect x={262} y={442} width={556} height={956} rx={22} fill="#9fb6c6" />
            <clipPath id="sp-gross"><rect x={262} y={442} width={556} height={956} rx={22} /></clipPath>
            <g clipPath="url(#sp-gross)">
              <rect x={262} y={442} width={556} height={956} fill="#8aa0b0" />
              <Figur x={540} y={1700} s={1.6} look={look} ansicht="vorne" mund="grinsen" hand={ease(t, aSelbst2 - 0.4, aSelbst2)} t={t} spiegeln />
              <path d="M300,1398 L540,442 L600,442 L360,1398 Z" fill="rgba(255,255,255,0.14)" />
            </g>
            {[0, 1, 2].map((i) => {
              const p = pop(t, aSelbst2 + 0.05 + i * 0.12, 220, 10);
              return p > 0 ? <text key={i} x={[300, 780, 700][i]} y={[600, 560, 1300][i]} fontSize={110} transform={`translate(${[300, 780, 700][i]} ${[600, 560, 1300][i]}) scale(${p}) translate(${-[300, 780, 700][i]} ${-[600, 560, 1300][i]})`}>💖</text> : null;
            })}
          </g>
        ) : null}
      </svg>
      <Pille x={540} y={250} text="✓ DER TRICK KLAPPT" p={pop(t, aKlappt - 0.15) * (1 - ease(t, aWartezeit - 0.2, aWartezeit + 0.1))} bg={GN} fg={NACHT} size={64} />
      <Pille x={540} y={250} text="NICHTS ZU TUN …" p={pop(t, aNichts - 0.1) * (1 - ease(t, aLaenger - 0.3, aLaenger - 0.05))} bg={rgba(CREME, 0.95)} fg={NACHT} size={56} />
      <Blase x={420} y={1330} text="Gähn …" p={pop(t, aNichts + 0.2) * (1 - ease(t, aBeschaeftigt - 0.3, aBeschaeftigt))} links size={46} />
      <Pille x={540} y={250} text="LEERE ZEIT DAUERT LÄNGER" p={pop(t, aLaenger - 0.1) * (1 - ease(t, aSchneller2 - 0.3, aSchneller2))} bg={rgba(CREME, 0.95)} fg={NACHT} size={50} />
      <Pille x={540} y={250} text="BESCHÄFTIGT VERGEHT SIE SCHNELLER" p={pop(t, aSchneller2 - 0.1) * (1 - ease(t, aLiebsten - 0.6, aLiebsten - 0.3))} bg={GN} fg={NACHT} size={46} />
      <Pille x={540} y={250} text="WOMIT AM LIEBSTEN?" p={pop(t, aLiebsten - 0.3) * (1 - ease(t, aSelbst2 - 0.3, aSelbst2))} bg={GOLD} fg={NACHT} size={60} />
      <Pille x={540} y={250} text="MIT UNS SELBST" p={pop(t, aSelbst2 - 0.1)} bg={ROT} fg="#ffffff" size={72} />
    </AbsoluteFill>
  );
};

// ---- 5 · Der Spiegel kann noch mehr: größer, Rollstuhl, wer hinter dir steht -------------------------------------
const Mehr: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const pMehr = pop(t, aMehr - 0.2) * (1 - ease(t, aKabine - 0.3, aKabine));
  const tief = ease(t, aGroesser - 0.3, aGroesser + 0.5);
  const angst = ease(t, aPlatzangst - 0.2, aPlatzangst + 0.1);
  const ruhig = ease(t, aBeruhigen - 0.1, aBeruhigen + 0.3);
  const rolli = ease(t, aRolli - 0.35, aRolli + 0.05) * (1 - ease(t, aSiehst - 0.5, aSiehst - 0.2));
  const hinten = ease(t, aSiehst - 0.4, aSiehst - 0.1);
  const look = LOOKS[3];
  // Spiegelbild der Kabine: verlängerter Gang (wirkt doppelt so tief)
  const tiefe = (
    <g opacity={tief}>
      <path d={`M${SPIEGEL.l},${SPIEGEL.o} L${SPIEGEL.l + 110},${SPIEGEL.o + 150} L${SPIEGEL.l + 110},${SPIEGEL.u - 120} L${SPIEGEL.l},${SPIEGEL.u} Z`} fill="#8b6a4b" opacity={0.8} />
      <path d={`M${SPIEGEL.r},${SPIEGEL.o} L${SPIEGEL.r - 110},${SPIEGEL.o + 150} L${SPIEGEL.r - 110},${SPIEGEL.u - 120} L${SPIEGEL.r},${SPIEGEL.u} Z`} fill="#7a5c41" opacity={0.8} />
      <rect x={SPIEGEL.l + 110} y={SPIEGEL.o + 150} width={SPIEGEL.r - SPIEGEL.l - 220} height={SPIEGEL.u - SPIEGEL.o - 270} fill="#c9ced6" />
      <line x1={SX} x2={SX} y1={SPIEGEL.o + 150} y2={SPIEGEL.u - 120} stroke="#9aa3ad" strokeWidth={4} />
      <path d={`M${SPIEGEL.l},${SPIEGEL.u} L${SPIEGEL.r},${SPIEGEL.u} L${SPIEGEL.r - 110},${SPIEGEL.u - 120} L${SPIEGEL.l + 110},${SPIEGEL.u - 120} Z`} fill="#4a4f58" />
    </g>
  );
  const ichLook = LOOKS[0], andererLook = LOOKS[2];
  const wer = ease(t, aWer - 0.2, aWer + 0.3);
  return (
    <AbsoluteFill style={{ opacity: o, background: "#2b2620" }}>
      {/* Kabine wirkt größer / Platzangst */}
      <AbsoluteFill style={{ opacity: 1 - rolli }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Kabine id="f5" spiegelInhalt={
            <g>
              {hinten > 0 ? null : tiefe}
              {hinten > 0 ? (
                <g>
                  <Spiegelbild t={t} look={ichLook} x={640} hand={0} mund="neutral" blick={-0.6} />
                  <g opacity={wer}><Figur x={450} y={1260} s={0.72} look={andererLook} ansicht="vorne" mund="laecheln" blick={0.4} spiegeln /></g>
                </g>
              ) : (
                <Spiegelbild t={t} look={look} x={600} hand={0} mund={ruhig > 0.5 ? "laecheln" : angst > 0.5 ? "o" : "neutral"} s={0.8} y={1250} />
              )}
            </g>
          } />
          {hinten > 0 ? <VorSpiegel t={t} look={ichLook} x={420} hand={0} /> : <VorSpiegel t={t} look={look} x={420} hand={0} />}
          {tief > 0 && hinten <= 0 ? (
            <g opacity={tief}>
              <path d={`M${SPIEGEL.l - 40},${SPIEGEL.o - 60} L${SPIEGEL.r + 40},${SPIEGEL.o - 60}`} stroke={GOLD} strokeWidth={8} strokeDasharray="20 12" />
            </g>
          ) : null}
        </svg>
        {hinten <= 0 ? <Pille x={540} y={250} text="WIRKT DOPPELT SO GROSS" p={pop(t, aGroesser - 0.1)} bg={GOLD} fg={NACHT} size={58} /> : null}
        {hinten <= 0 ? <Blase x={250} y={720} text={ruhig > 0.5 ? "😌" : "😰"} p={pop(t, aPlatzangst - 0.1)} links size={90} /> : null}
        {hinten <= 0 ? <Pille x={540} y={1650} text="HILFT BEI PLATZANGST" p={pop(t, aBeruhigen - 0.1)} bg={GN} fg={NACHT} size={56} /> : null}
        {hinten > 0 ? <Pille x={540} y={250} text="👀 WER STEHT HINTER DIR?" p={pop(t, aWer - 0.15)} bg={GOLD} fg={NACHT} size={56} /> : null}
      </AbsoluteFill>
      {/* Rollstuhl: Seitenansicht */}
      {rolli > 0 ? (
        <AbsoluteFill style={{ opacity: rolli, background: "#e9e4da" }}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {/* Kabine im Schnitt: Rückwand links mit Spiegel, Tür rechts offen */}
            <rect x={120} y={560} width={720} height={900} fill="#c9a77f" />
            <rect x={120} y={560} width={30} height={900} fill="#8b6a4b" />
            <rect x={150} y={640} width={26} height={560} rx={6} fill="#9fb6c6" stroke="#b9c2cc" strokeWidth={6} />
            <rect x={120} y={1460} width={900} height={40} fill="#4a4f58" />
            <rect x={840} y={560} width={30} height={260} fill="#8b6a4b" />
            <rect x={870} y={1500} width={210} height={420} fill="#8f8a80" />
            {/* Sichtlinie: Auge → Spiegel → hinter dem Rollstuhl */}
            {(() => {
              const fahrt = ease(t, aRueck - 0.4, aSiehst - 0.5);
              const rx = 420 + 260 * fahrt;
              const auge = { x: rx + 6 * 0.9, y: 1460 - 500 * 0.9 };
              const sp = { x: 176, y: 920 };
              const ziel = { x: 960, y: 1440 };
              const l = ease(t, aRueck + 0.2, aHinter1 + 0.2);
              return (
                <g>
                  <Rollstuhl x={rx} y={1460} s={0.9} rad={-fahrt * 360} look={LOOKS[2]} />
                  <g opacity={l}>
                    <line x1={auge.x - 30} y1={auge.y} x2={sp.x} y2={sp.y} stroke={BLAU} strokeWidth={8} strokeDasharray="22 14" />
                    <line x1={sp.x} y1={sp.y} x2={sp.x + (ziel.x - sp.x) * l} y2={sp.y + (ziel.y - sp.y) * l} stroke={BLAU} strokeWidth={8} strokeDasharray="22 14" />
                    <circle cx={ziel.x} cy={ziel.y - 20} r={34} fill="none" stroke={ROT} strokeWidth={8} opacity={ease(t, aHinter1, aHinter1 + 0.3)} />
                  </g>
                  <path d={`M${rx + 200},1330 l70,0 m-24,-24 l24,24 l-24,24`} stroke={NACHT} strokeWidth={10} fill="none" strokeLinecap="round" opacity={ease(t, aRueck - 0.2, aRueck + 0.2)} />
                </g>
              );
            })()}
          </svg>
          <Pille x={540} y={250} text="♿ RÜCKWÄRTS RAUS" p={pop(t, aRolli - 0.1)} bg={BLAU} fg="#ffffff" size={58} />
          <Pille x={540} y={370} text="SPIEGEL ZEIGT, WAS HINTER DIR IST" p={pop(t, aHinter1 - 0.1)} bg={CREME} fg={NACHT} size={44} />
        </AbsoluteFill>
      ) : null}
      <Pille x={540} y={250} text="+ DER SPIEGEL KANN NOCH MEHR" p={pMehr} bg={CREME} fg={NACHT} size={54} />
    </AbsoluteFill>
  );
};

// ---- 6 · Abschluss: alle schauen in den Spiegel – dann ertappt in die Kamera ------------------------------------------
const Schluss: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const leute = [{ look: LOOKS[0], x: 260 }, { look: LOOKS[3], x: 540 }, { look: LOOKS[2], x: 820 }];
  const dreh = ease(t, aErtappt - 0.25, aErtappt + 0.1);
  const hand = ease(t, aSchaust - 0.3, aSchaust + 0.2) * (1 - ease(t, aErtappt - 0.4, aErtappt - 0.1));
  const zoom = 1 + 0.05 * ease(t, aErtappt - 0.2, aErtappt + 0.6);
  return (
    <AbsoluteFill style={{ opacity: o, background: "#2b2620" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "540px 1100px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Kabine id="f6" spiegelInhalt={
            <g>
              {leute.map((p, i) => (
                <Figur key={i} x={1080 - p.x + (p.x - 540) * 0.25 - 0} y={1300} s={0.68} look={p.look} ansicht={dreh > 0.5 ? "hinten" : "vorne"} hand={i === 1 ? hand : i === 0 ? hand * 0.6 : 0} t={t + i} mund="grinsen" spiegeln />
              ))}
            </g>
          } />
          {leute.map((p, i) => {
            const d = dreh < 0.5 ? 1 - dreh * 2 : (dreh - 0.5) * 2; // Drehung: schmal werden, dann wieder breit
            return (
              <Figur key={i} x={p.x} y={1780} s={1.0} look={p.look} ansicht={dreh > 0.5 ? "vorne" : "hinten"} drehen={Math.max(0.08, d)} hand={dreh > 0.5 ? 0 : i === 1 ? hand : i === 0 ? hand * 0.6 : 0} t={t + i}
                mund={dreh > 0.5 ? "o" : "laecheln"} rot={dreh > 0.5 ? ease(t, aErtappt + 0.1, aErtappt + 0.5) : 0} blickY={dreh > 0.5 ? 0.2 : 0} />
            );
          })}
          {dreh > 0.6 ? leute.map((p, i) => {
            const pp = pop(t, aErtappt + 0.15 + i * 0.08, 240, 10);
            return pp > 0 ? <text key={i} x={p.x + 70} y={1780 - 600} fontSize={70} transform={`translate(${p.x + 70} ${1180}) scale(${pp}) translate(${-(p.x + 70)} ${-1180})`}>💧</text> : null;
          }) : null}
        </svg>
      </AbsoluteFill>
      <Pille x={540} y={250} text="GENAU DAFÜR HÄNGT ER DA" p={pop(t, aDafuer - 0.15) * (1 - ease(t, aErtappt - 0.3, aErtappt))} bg={GOLD} fg={NACHT} size={56} />
      <Pille x={540} y={250} text="ERTAPPT? 😳" p={pop(t, aErtappt - 0.05) * (1 - ease(t, aAlle - 0.3, aAlle))} bg={ROT} fg="#ffffff" size={66} />
      <Pille x={540} y={250} text="DAS MACHEN ALLE 😄" p={pop(t, aAlle - 0.1)} bg={GN} fg={NACHT} size={66} />
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const k = kamera(t, KAMERA);
  return (
    <AbsoluteFill style={{ background: "#2b2620", overflow: "hidden" }}>
      <Audio src={staticFile(V.audio)} />
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: "540px 900px" }}>
        <Frage t={t} o={sz(t, 0, Z(1) - 0.05, 0.15)} />
        <These t={t} o={sz(t, Z(1) - 0.05, Z(2) - 0.1, 0.15)} />
        <Geschichte t={t} o={sz(t, Z(2) - 0.1, Z(6))} />
        <Wirkung t={t} o={sz(t, Z(6), Z(11))} />
        <Mehr t={t} o={sz(t, Z(11), Z(15))} />
        <Schluss t={t} o={sz(t, Z(15), 999)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Für das Cover: Person vor dem Spiegel, Spiegelbild grinst. */
export const CoverBild: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <Kabine id="cov" spiegelInhalt={<Spiegelbild t={2} look={LOOKS[0]} x={630} hand={1} mund="grinsen" />} />
    <Figur x={390} y={1700} s={1.3} look={LOOKS[0]} ansicht="hinten" hand={1} t={2} />
  </svg>
);

export { MONO, K };

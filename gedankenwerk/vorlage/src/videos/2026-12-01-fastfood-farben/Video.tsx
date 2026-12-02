// Video „Warum Fast-Food-Logos rot und gelb sind“ – Skript des Nutzers (eine Aussage abgeschwächt: „wirkt aufregend“).
// Stimme aus dem Reel-Anhang (Klon „reel“), neutral und klar. Marken nur als Namensschilder in Markenfarben, keine Logos.
// Keine Untertitel, kein Outro.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, HEAD, MONO, at, ease, pop, rgba, type Voice } from "../../basis/lib";
import { kamera, sz } from "../../bausteine/verkehr/teile";
import {
  AutoHinten, Burger, BurgerBox, CREME, GELB, GRUEN_F, Klecks, MARKEN, NACHT, NachtAutobahn, Pille, Pylon, ROT, SaleSchild, Schild, Stoppschild, type Marke,
} from "../../bausteine/farben/teile";
import daten from "./woerter.json";

const V = daten as unknown as Voice;
const WD = V.words;
const Z = (n: number) => V.zeilen[Math.min(n, V.zeilen.length - 1)].s;
const A = (w: string, n: number | { ab: number } = 1) => at(WD, w, n);

export const DAUER = Math.ceil((V.dauer + 1.8) * FPS);

const aManip = A("manipuliert");
const aZwei = A("zwei");
const aFarben = A("Farben");
const aMcd1 = A("McDonald's", 1);
const aBK = A("Burger");
const aKFC = A("KFC");
const aPH = A("Pizza");
const aAuf = A("auf", { ab: Z(2) });
const aRot1 = A("Rot", { ab: Z(3) });
const aGelb1 = A("Gelb", { ab: Z(3) });
const aEnergie = A("Energie");
const aDringl = A("Dringlichkeit");
const aSofort = A("sofort");
const aAufregend = A("aufregend");
const aSale = A("Rabattschilder");
const aStopp = A("Stoppschilder");
const aRot6 = A("rot", { ab: Z(6) });
const aJetzt1 = A("Jetzt", 1);
const aSchnell = A("Schnell");
const aZugreifen = A("Zugreifen");
const aFroehlich = A("fröhlich");
const aSonnig = A("sonnig");
const aEntfernung = A("Entfernung");
const aKontrast = A("Kontrast");
const aAutobahn = A("Autobahn");
const aHunger2 = A("Hunger", 2);
const aGegen = A("Gegenbeispiele");
const aStarbucks = A("Starbucks");
const aRuhe = A("Ruhe");
const aBleiben = A("bleiben");
const aSubway = A("Subway");
const aGesund = A("gesundes");
const aMcd2 = A("McDonald's", 2);
const aEuropa = A("Europa");
const aGruen3 = A("Grün", { ab: Z(14) });
const aNachhaltig = A("nachhaltiger");
const aBlau = A("Blau");
const aNie = A("nie");
const aNatur = A("Natur");
const aKaum = A("kaum");
const aSchild = A("Schild");
const aPloetzlich = A("plötzlich");
const aZufall = A("Zufall");

const KAMERA = [aManip, aZwei, aFarben, aMcd1, aBK, aKFC, aPH, aAuf, aRot1, aGelb1, aEnergie, aSofort, aSale, aStopp, aRot6, aJetzt1, aSchnell, aZugreifen, aFroehlich, aEntfernung, aKontrast, aHunger2,
  aGegen, aStarbucks, aRuhe, aSubway, aGesund, aMcd2, aGruen3, aBlau, aNie, aNatur, aKaum, aSchild, aZufall];

// ---- 1 · Hook: Schwarz, zwei Farbkleckse --------------------------------------------------------------------
const Hook: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const pR = pop(t, aZwei - 0.1, 260, 9);
  const pG = pop(t, aFarben - 0.1, 260, 9);
  const pM = pop(t, aManip - 0.1);
  const zitter = pR > 0 && t < aZwei + 0.3 ? Math.sin(t * 90) * 8 * (1 - (t - aZwei) / 0.3) : 0;
  return (
    <AbsoluteFill style={{ opacity: o, background: NACHT, transform: `translateX(${zitter}px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Klecks x={380} y={820} r={300} farbe={ROT} p={pR} seed={1} dreh={-10} />
        <Klecks x={700} y={1160} r={270} farbe={GELB} p={pG} seed={3} dreh={20} />
      </svg>
      <Pille x={540} y={300} text="DEIN HUNGER?" p={pM * (1 - ease(t, aZwei - 0.3, aZwei))} bg={CREME} fg={NACHT} size={96} />
      <div style={{ position: "absolute", left: 540, top: 1500, transform: `translateX(-50%) scale(${pop(t, aFarben + 0.2)})`, fontFamily: HEAD, fontWeight: 900, fontSize: 120, color: "#ffffff", whiteSpace: "nowrap", textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>2 FARBEN</div>
    </AbsoluteFill>
  );
};

// ---- 2 · Beobachtung: Markenschilder → Farbflächen -----------------------------------------------------------
const RASTER: { k: string; x: number; y: number; a: () => number; label: string }[] = [
  { k: "mcd", x: 290, y: 700, a: () => aMcd1, label: "Rot + Gelb" },
  { k: "bk", x: 790, y: 700, a: () => aBK, label: "Rot-Orange" },
  { k: "kfc", x: 290, y: 1000, a: () => aKFC, label: "Rot" },
  { k: "ph", x: 790, y: 1000, a: () => aPH, label: "Rot" },
  { k: "wendys", x: 290, y: 1300, a: () => aRot1 - 0.4, label: "Rot" },
  { k: "five", x: 790, y: 1300, a: () => aRot1 - 0.2, label: "Rot" },
];
const Beobachtung: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const abstrakt = ease(t, aRot1 + 0.1, aRot1 + 0.6);
  const gelb = ease(t, aGelb1 - 0.1, aGelb1 + 0.3);
  return (
    <AbsoluteFill style={{ opacity: o, background: "#14161c" }}>
      {RASTER.map((r) => {
        const m = MARKEN[r.k] as Marke;
        const p = pop(t, r.a() - 0.12, 240, 12);
        if (p <= 0.001) return null;
        return (
          <div key={r.k} style={{ position: "absolute", left: r.x, top: r.y, width: 440, height: 240, transform: `translate(-50%,-50%) scale(${p})` }}>
            <div style={{ position: "absolute", inset: 0, background: m.bg, borderRadius: 30 + 0 * abstrakt, boxShadow: "0 14px 40px rgba(0,0,0,0.5)" }} />
            {r.k === "mcd" ? <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 70 * gelb, background: GELB, borderRadius: "0 0 30px 30px" }} /> : null}
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 62, color: m.fg, opacity: 1 - abstrakt, whiteSpace: "nowrap" }}>{m.name}</div>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 700, fontSize: 40, letterSpacing: 3, color: "#ffffff", opacity: abstrakt }}>{r.label.toUpperCase()}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 540, top: 1460, transform: `translateX(-50%) scale(${pop(t, aAuf - 0.1) * (1 - ease(t, aRot1 - 0.2, aRot1))})`, fontFamily: HEAD, fontWeight: 900, fontSize: 200, color: GELB }}>?</div>
      <Pille x={540} y={1530} text="FAST ÜBERALL ROT" p={pop(t, aRot1 - 0.05)} bg={ROT} fg="#ffffff" size={72} />
      <Pille x={540} y={1660} text="… UND OFT GELB" p={pop(t, aGelb1 - 0.05)} bg={GELB} fg={NACHT} size={60} />
    </AbsoluteFill>
  );
};

// ---- 3 · Rot: Energie, Sale, Stopp, Burger-Box, Jetzt. Schnell. Zugreifen. ----------------------------------------------
const Rot: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const puls = 0.5 + 0.5 * Math.sin(t * 8);
  const zeige = (a: number, b: number) => pop(t, a - 0.1, 240, 11) * (1 - ease(t, b - 0.15, b + 0.05));
  const pSale = zeige(aSale, aStopp);
  const pStopp = zeige(aStopp, aRot6);
  const pBox = zeige(aRot6, aJetzt1);
  const pK = pop(t, aSofort - 0.1, 240, 10) * (1 - ease(t, aSale - 0.3, aSale));
  const worte = [["JETZT.", aJetzt1], ["SCHNELL.", aSchnell], ["ZUGREIFEN.", aZugreifen]] as const;
  return (
    <AbsoluteFill style={{ opacity: o, background: `radial-gradient(circle at 50% 45%, ${rgba(ROT, 0.55 + 0.1 * puls)} 0%, #2a0607 70%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Klecks x={540} y={900} r={300} farbe={ROT} p={pK} seed={5} />
        {pSale > 0 ? <g transform={`translate(540 900) scale(${pSale}) translate(-540 -900)`}><SaleSchild x={540} y={900} s={1.5} /></g> : null}
        {pStopp > 0 ? <g transform={`translate(540 880) scale(${pStopp}) translate(-540 -880)`}><Stoppschild x={540} y={820} r={260} /></g> : null}
        {pBox > 0 ? <g transform={`translate(540 960) scale(${pBox}) translate(-540 -960)`}><BurgerBox x={540} y={960} s={1.4} auf={ease(t, aRot6 + 0.2, aRot6 + 0.7)} /></g> : null}
      </svg>
      <div style={{ position: "absolute", left: 540, top: 900, transform: `translate(-50%,-50%) scale(${pop(t, Z(4) - 0.1, 220, 10) * (1 - ease(t, aSofort - 0.3, aSofort))})`, fontFamily: HEAD, fontWeight: 900, fontSize: 330, color: "#ffffff", textShadow: "0 12px 40px rgba(0,0,0,0.5)" }}>ROT</div>
      <Pille x={540} y={260} text="ROT = ENERGIE" p={pop(t, aEnergie - 0.1) * (1 - ease(t, aJetzt1 - 0.3, aJetzt1))} bg={CREME} fg={ROT} size={72} />
      <Pille x={540} y={380} text="& DRINGLICHKEIT" p={pop(t, aDringl - 0.1) * (1 - ease(t, aJetzt1 - 0.3, aJetzt1))} bg={ROT} fg="#ffffff" size={60} />
      <Pille x={540} y={1430} text="FÄLLT SOFORT AUF" p={pop(t, aSofort) * (1 - ease(t, aSale - 0.3, aSale))} bg={GELB} fg={NACHT} size={60} />
      {worte.map(([w, a], i) => {
        const p = pop(t, a - 0.08, 260, 10);
        return p > 0 ? (
          <div key={w} style={{ position: "absolute", left: 540, top: 640 + i * 230, transform: `translateX(-50%) scale(${p}) rotate(${(i - 1) * 3}deg)`, fontFamily: HEAD, fontWeight: 900, fontSize: 170, color: i === 2 ? GELB : "#ffffff", textShadow: "0 8px 30px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>{w}</div>
        ) : null;
      })}
    </AbsoluteFill>
  );
};

// ---- 4 · Gelb: fröhlich/sonnig, dann Nacht-Autobahn mit Leuchtschild, Magen knurrt -----------------------------------------
const Gelb: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const nacht = ease(t, Z(9) - 0.3, Z(9) + 0.2);
  const naeher = ease(t, aEntfernung, Z(11) - 0.2);
  const knurr = pop(t, aHunger2 - 0.15, 240, 9);
  return (
    <AbsoluteFill style={{ opacity: o, background: "#ffd23f" }}>
      {/* Sonne */}
      <AbsoluteFill style={{ opacity: 1 - nacht }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect width={1080} height={1920} fill="#ffd84d" />
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d="M540,900 L520,300 L560,300 Z" fill="#ffe98a" transform={`rotate(${i * 22.5 + t * 12} 540 900)`} />
          ))}
          <g transform={`translate(540 900) scale(${pop(t, aFroehlich - 0.2, 200, 11)})`}>
            <circle r={240} fill="#ffb300" />
            <circle cx={-80} cy={-40} r={26} fill={NACHT} />
            <circle cx={80} cy={-40} r={26} fill={NACHT} />
            <path d="M-110,50 Q0,150 110,50" stroke={NACHT} strokeWidth={22} fill="none" strokeLinecap="round" />
          </g>
        </svg>
        <Pille x={540} y={260} text="GELB = FRÖHLICH" p={pop(t, aFroehlich - 0.1)} bg={NACHT} fg={GELB} size={72} />
        <Pille x={540} y={1400} text="☀ SONNIG" p={pop(t, aSonnig - 0.1)} bg={CREME} fg={NACHT} size={66} />
      </AbsoluteFill>
      {/* Nacht-Autobahn */}
      {nacht > 0 ? (
        <AbsoluteFill style={{ opacity: nacht }}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <NachtAutobahn fahrt={t * 2.2} />
            <Pylon x={560 + 230 * naeher} y={760 + 820 * naeher ** 1.6} s={0.25 + 0.6 * naeher} leuchten={0.75 + 0.25 * Math.sin(t * 5)} />
          </svg>
          <Pille x={540} y={260} text="AUS DER FERNE SICHTBAR" p={pop(t, aEntfernung - 0.15) * (1 - ease(t, aKontrast - 0.3, aKontrast))} bg={GELB} fg={NACHT} size={56} />
          <Pille x={540} y={260} text="ROT + GELB = KONTRAST" p={pop(t, aKontrast - 0.1)} bg={ROT} fg={GELB} size={60} />
          {knurr > 0 ? (
            <div style={{ position: "absolute", left: 300, top: 1360, transform: `translate(-50%,-50%) scale(${knurr}) rotate(${Math.sin(t * 30) * 4}deg)`, background: CREME, borderRadius: 40, padding: "18px 36px 22px", fontFamily: HEAD, fontWeight: 900, fontSize: 80, color: NACHT, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
              Grrrr … 🍔
            </div>
          ) : null}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ---- 5 · Vergleich: Rot/Gelb vs. Grün, McDonald's Europa wird grün -------------------------------------------------------
const LINKS = ["mcd", "bk", "kfc", "ph", "wendys", "five"];
const Vergleich: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const split = ease(t, Z(11) - 0.1, Z(11) + 0.5);
  const mcd = ease(t, aMcd2 - 0.3, aMcd2 + 0.1);
  const gruen = ease(t, aGruen3 - 0.15, aGruen3 + 0.6);
  const mix = (a: string, b: string, k: number) => {
    const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
    const [x, y] = [h(a), h(b)];
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(",")})`;
  };
  return (
    <AbsoluteFill style={{ opacity: o, background: "#14161c" }}>
      {/* linke Hälfte */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: `linear-gradient(180deg, ${ROT} 0%, #b3121a 60%, ${GELB} 140%)`, transform: `translateX(${-(1 - split) * 540}px)`, opacity: 1 - 0.75 * mcd }} />
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: `linear-gradient(180deg, #2f9e5b 0%, ${GRUEN_F} 100%)`, transform: `translateX(${(1 - split) * 540}px)`, opacity: 1 - 0.75 * mcd }} />
      <div style={{ opacity: 1 - mcd }}>
        <div style={{ position: "absolute", left: 270, top: 240, transform: `translateX(-50%) scale(${split})`, fontFamily: HEAD, fontWeight: 900, fontSize: 60, color: GELB, textAlign: "center", lineHeight: 1.05 }}>schnell<br />& hungrig</div>
        <div style={{ position: "absolute", left: 810, top: 240, transform: `translateX(-50%) scale(${split})`, fontFamily: HEAD, fontWeight: 900, fontSize: 60, color: "#eafff1", textAlign: "center", lineHeight: 1.05 }}>ruhig<br />& gesund</div>
        {LINKS.map((k, i) => (
          <Schild key={k} m={MARKEN[k]} x={270} y={560 + i * 190} p={pop(t, Z(11) + 0.3 + i * 0.12)} w={420} size={54} />
        ))}
        <Schild m={MARKEN.sb} x={810} y={600} p={pop(t, aStarbucks - 0.1)} w={420} size={60} />
        <Schild m={MARKEN.subway} x={810} y={1000} p={pop(t, aSubway - 0.1)} w={420} size={60} />
        <div style={{ position: "absolute", left: 810, top: 740, transform: `translateX(-50%) scale(${pop(t, aRuhe - 0.1)})`, fontFamily: HEAD, fontWeight: 900, fontSize: 46, color: "#ffffff", whiteSpace: "nowrap", textAlign: "center" }}>☕ Ruhe – bleib sitzen</div>
        <div style={{ position: "absolute", left: 810, top: 1140, transform: `translateX(-50%) scale(${pop(t, aGesund - 0.15)})`, fontFamily: HEAD, fontWeight: 900, fontSize: 46, color: "#ffffff", whiteSpace: "nowrap", textAlign: "center" }}>🥗 frisch & gesund</div>
      </div>
      {/* McDonald's in Europa: Rot → Grün */}
      {mcd > 0 ? (
        <div style={{ opacity: mcd }}>
          <Schild m={{ name: "McDonald's", bg: mix("#da291c", "#264f36", gruen), fg: GELB }} x={540} y={900} p={pop(t, aMcd2 - 0.2)} w={760} size={110} />
          <Pille x={540} y={560} text="🇪🇺 EUROPA, AB 2009" p={pop(t, aEuropa - 0.1)} bg={CREME} fg={NACHT} size={56} />
          <Pille x={540} y={1180} text="🌱 SOLL NACHHALTIGER WIRKEN" p={pop(t, aNachhaltig - 0.15)} bg="#2f9e5b" fg="#ffffff" size={52} />
          <div style={{ position: "absolute", left: 540, top: 1350, transform: `translateX(-50%)`, fontFamily: MONO, fontWeight: 700, fontSize: 40, letterSpacing: 3, color: rgba(CREME, 0.85 * gruen) }}>ROT → GRÜN</div>
        </div>
      ) : null}
      <Pille x={540} y={1700} text="GEGENBEISPIELE" p={pop(t, aGegen - 0.1) * (1 - ease(t, aStarbucks - 0.3, aStarbucks))} bg={CREME} fg={NACHT} size={60} />
    </AbsoluteFill>
  );
};

// ---- 6 · Blau: blauer Burger, kaum blaue Lebensmittel -------------------------------------------------------------------------
const ESSEN = [["🍓", "🍅", "🌶️"], ["🍌", "🌽", "🍋"], ["🥦", "🥒", "🥬"], ["🫐", "", ""]];
const Blau: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const natur = ease(t, aNatur - 0.3, aNatur + 0.2);
  const pB = pop(t, aBlau - 0.1, 220, 10);
  const wuerg = pop(t, aNie - 0.15, 260, 9);
  return (
    <AbsoluteFill style={{ opacity: o, background: "#0f1a33" }}>
      <AbsoluteFill style={{ opacity: 1 - natur }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {pB > 0 ? <g transform={`translate(540 980) scale(${pB}) translate(-540 -980)`}><Burger x={540} y={980} s={1.5} blau /></g> : null}
        </svg>
        <Pille x={540} y={300} text="UND BLAU?" p={pop(t, aBlau - 0.15)} bg="#3a6fe0" fg="#ffffff" size={90} />
        {wuerg > 0 ? <div style={{ position: "absolute", left: 820, top: 640, fontSize: 200, transform: `translate(-50%,-50%) scale(${wuerg}) rotate(${Math.sin(t * 20) * 6}deg)` }}>🤢</div> : null}
        <Pille x={540} y={1400} text="BEI ESSEN FAST NIE" p={pop(t, aNie)} bg={CREME} fg={NACHT} size={60} />
      </AbsoluteFill>
      {natur > 0 ? (
        <AbsoluteFill style={{ opacity: natur }}>
          {ESSEN.map((reihe, r) => (
            <div key={r} style={{ position: "absolute", left: 0, right: 0, top: 480 + r * 280, display: "flex", justifyContent: "center", gap: 60 }}>
              {reihe.map((e, i) => (e ? (
                <div key={i} style={{ fontSize: 170, transform: `scale(${pop(t, aNatur + (r * 3 + i) * 0.07, 240, 12)})` }}>{e}</div>
              ) : <div key={i} style={{ width: 170 }} />))}
            </div>
          ))}
          <div style={{ position: "absolute", left: 650, top: 1350, transform: `translate(-50%,-50%) scale(${pop(t, aKaum - 0.1)})`, fontFamily: HEAD, fontWeight: 900, fontSize: 64, color: "#9ec2ff", whiteSpace: "nowrap" }}>← Blau? Kaum.</div>
          <Pille x={540} y={260} text="IN DER NATUR KAUM BLAU" p={pop(t, aNatur - 0.1)} bg="#3a6fe0" fg="#ffffff" size={58} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ---- 7 · Abschluss: Auto blinkt rechts zum rot-gelben Schild --------------------------------------------------------------------
const Schluss: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  const blink = t > aSchild - 0.2 && Math.floor(t * 2.6) % 2 === 0;
  const naeher = ease(t, Z(17) - 0.3, V.dauer + 1.5);
  const spur = ease(t, aPloetzlich, V.dauer + 1.5);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <NachtAutobahn fahrt={t * 2.4} />
        <Pylon x={700 + 150 * naeher} y={760 + 420 * naeher ** 1.5} s={0.35 + 0.4 * naeher} leuchten={0.8 + 0.2 * Math.sin(t * 5)} />
        <AutoHinten x={540 + 140 * spur} y={1640} s={1.3} blink={blink} />
      </svg>
      <Pille x={540} y={260} text="HUNGER? 🍔" p={pop(t, aPloetzlich - 0.1) * (1 - ease(t, aZufall - 0.4, aZufall - 0.1))} bg={GELB} fg={NACHT} size={70} />
      <Pille x={540} y={260} text="KEIN ZUFALL." p={pop(t, aZufall - 0.1)} bg={ROT} fg="#ffffff" size={96} />
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const k = kamera(t, KAMERA);
  return (
    <AbsoluteFill style={{ background: NACHT, overflow: "hidden" }}>
      <Audio src={staticFile(V.audio)} />
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: "540px 900px" }}>
        <Hook t={t} o={sz(t, 0, Z(1) - 0.05, 0.12)} />
        <Beobachtung t={t} o={sz(t, Z(1) - 0.05, Z(4))} />
        <Rot t={t} o={sz(t, Z(4), Z(8))} />
        <Gelb t={t} o={sz(t, Z(8), Z(11))} />
        <Vergleich t={t} o={sz(t, Z(11), Z(15))} />
        <Blau t={t} o={sz(t, Z(15), Z(17))} />
        <Schluss t={t} o={sz(t, Z(17), 999)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Für das Cover: roter und gelber Klecks auf Schwarz. */
export const CoverBild: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect width={1080} height={1920} fill={NACHT} />
    <Klecks x={380} y={1000} r={320} farbe={ROT} p={1} seed={1} dreh={-10} />
    <Klecks x={720} y={1360} r={280} farbe={GELB} p={1} seed={3} dreh={20} />
  </svg>
);

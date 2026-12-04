import React from "react";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useFontsReady } from "../fonts";

// Babak "bandingan dua watak tudung" gaya 2D rata (rujukan ustaz): watak pink berdiri atas jongkong 50 g,
// watak hijau di belakang 50 keping jongkong kecil. Bilik krim, lantai kayu, lampu gantung, tetingkap.
const C = {
  wall: "#FCE3C8",
  wallShade: "#F7D6B4",
  floor: "#C7945C",
  floorDark: "#B58246",
  skin: "#FBDDC3",
  brown: "#6B3E2A",
  navy: "#26336B",
  navyDark: "#1C2756",
  legs: "#3A2E2C",
};

type Look = {
  hijab: [string, string]; // atas-kiri cerah, bawah gelap
  ring: string;
  top: string;
  skirt: string;
  arm: string;
  hand: string;
  handStroke: string;
  faded?: boolean;
};
const PINK: Look = { hijab: ["#EE6F92", "#D64A72"], ring: "#C63F66", top: "#26336B", skirt: "#26336B", arm: "#26336B", hand: "#FFFFFF", handStroke: "#26336B" };
const GREEN: Look = { hijab: ["#93D192", "#4FA862"], ring: "#3F8F52", top: "#EADBC4", skirt: "#EFE6D6", arm: "#E6D5BC", hand: "#F3C9A9", handStroke: "#E6D5BC", faded: true };

// Watak rata (viewBox 300x600). Pusat x=150, atas tudung y=0, tapak kaki y=595.
const Girl: React.FC<{ look: Look; id: string; blink: number; lift?: number }> = ({ look: L, id, blink, lift = 0 }) => (
  <svg width={330} height={660} viewBox="0 0 300 600" style={{ overflow: "visible" }}>
    <defs>
      <linearGradient id={`${id}-h`} x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0" stopColor={L.hijab[0]} />
        <stop offset="1" stopColor={L.hijab[1]} />
      </linearGradient>
    </defs>
    <g transform={`translate(0 ${-lift})`}>
      {/* kaki */}
      <rect x="95" y="548" width="42" height="48" fill={L.faded ? "#CDB89C" : C.legs} />
      <rect x="167" y="548" width="42" height="48" fill={L.faded ? "#CDB89C" : C.legs} />
      {/* skirt */}
      <path d="M 84 400 L 216 400 L 232 553 L 68 553 Z" fill={L.skirt} />
      {/* badan atas */}
      <rect x="70" y="330" width="160" height="80" fill={L.top} />
      {/* lengan */}
      <line x1="58" y1="326" x2="34" y2="495" stroke={L.arm} strokeWidth="46" strokeLinecap="round" />
      <line x1="242" y1="326" x2="266" y2="495" stroke={L.arm} strokeWidth="46" strokeLinecap="round" />
      <circle cx="33" cy="497" r="19" fill={L.hand} stroke={L.handStroke} strokeWidth="5" />
      <circle cx="268" cy="497" r="19" fill={L.hand} stroke={L.handStroke} strokeWidth="5" />
      {/* tudung panjang */}
      <path
        d="M150 0 C 75 0 17 56 17 142 C 17 232 22 292 32 335 L 52 405 L 248 405 L 268 335 C 278 292 283 232 283 142 C 283 56 225 0 150 0 Z"
        fill={`url(#${id}-h)`}
      />
      {/* muka */}
      <circle cx="150" cy="158" r="100" fill={L.ring} />
      <circle cx="150" cy="158" r="94" fill={C.skin} />
      {/* kening */}
      <path d="M 92 113 Q 112 98 132 108" fill="none" stroke={C.brown} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 168 108 Q 188 98 208 113" fill="none" stroke={C.brown} strokeWidth="5.5" strokeLinecap="round" />
      {/* mata */}
      <ellipse cx="112" cy="152" rx="12" ry={21 * blink} fill="#1E1A1A" />
      <ellipse cx="188" cy="152" rx="12" ry={21 * blink} fill="#1E1A1A" />
      <circle cx="116" cy="143" r="3.6" fill="#fff" opacity={blink > 0.5 ? 1 : 0} />
      <circle cx="192" cy="143" r="3.6" fill="#fff" opacity={blink > 0.5 ? 1 : 0} />
      {/* pipi & senyum */}
      <ellipse cx="86" cy="190" rx="21" ry="12" fill="#F4A9A0" opacity="0.5" />
      <ellipse cx="214" cy="190" rx="21" ry="12" fill="#F4A9A0" opacity="0.5" />
      <path d="M 124 192 Q 150 218 176 192" fill="none" stroke={C.brown} strokeWidth="5.5" strokeLinecap="round" />
    </g>
  </svg>
);

const LOGO = staticFile("img/public-gold-logo.png");
const TinyBar: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: 40, height: 56, borderRadius: 4, background: "linear-gradient(135deg,#F2CF74 0%,#C9922E 55%,#8E5F14 100%)", boxShadow: "inset 0 0 0 2px rgba(255,236,170,0.7), inset 0 0 0 3px rgba(110,70,10,0.5)", position: "relative", transform: `scale(${s})`, opacity: s }}>
    <div style={{ position: "absolute", left: 4, top: 4, right: 4, bottom: 4, background: "linear-gradient(135deg,#A9772F,#8A5D1E)", borderRadius: 2 }} />
    <div style={{ position: "absolute", left: 5, top: 7, width: 30, height: 20, background: "#F4D68C", WebkitMaskImage: `url(${LOGO})`, WebkitMaskSize: "100% 100%", WebkitMaskRepeat: "no-repeat" }} />
    <div style={{ position: "absolute", left: 10, right: 10, bottom: 8, height: 2, background: "#F4D68C", opacity: 0.8 }} />
  </div>
);

export const BandingEmas: React.FC<{ gram?: string; kepingan?: number }> = ({ gram = "50 g", kepingan = 50 }) => {
  useFontsReady();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (d: number, damping = 13) => spring({ frame: frame - d, fps, config: { damping, stiffness: 150 } });
  const bob = Math.sin(frame / 16) * 3;
  const cyc = frame % 96;
  const blink = cyc > 90 ? 1 - Math.sin(((cyc - 90) / 6) * Math.PI) * 0.9 : 1;

  const FLOOR_Y = 1306;
  const LEFT_X = 205;
  const RIGHT_X = 852;
  const CHAR_TOP = 525;
  const barIn = pop(2, 15);
  const leftIn = pop(8);
  const rightIn = pop(18);
  const cols = 10;
  const rows = Math.ceil(kepingan / cols);

  return (
    <AbsoluteFill style={{ background: C.wall }}>
      {/* dinding */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${C.wall} 0%, ${C.wallShade} 100%)` }} />
      {/* tetingkap */}
      <div style={{ position: "absolute", left: 620, top: -10, width: 470, height: 290, background: "#fff", borderRadius: "0 0 18px 18px" }}>
        <div style={{ position: "absolute", left: 14, top: 10, right: 14, bottom: 16, background: "linear-gradient(180deg,#B7C9EA,#A6BAE0)", display: "flex", gap: 10 }}>
          <div style={{ flex: 2, background: "linear-gradient(180deg,#C6D6F2,#B0C3E8)", position: "relative" }}>
            <div style={{ position: "absolute", left: 22, bottom: 0, width: 70, height: 150, background: "#9BB0DB" }} />
            <div style={{ position: "absolute", left: 100, bottom: 0, width: 50, height: 100, background: "#A6B9E2" }} />
          </div>
          <div style={{ flex: 3, background: "linear-gradient(180deg,#C0D1F0,#A9BDE4)" }} />
        </div>
      </div>
      {/* lampu gantung */}
      <div style={{ position: "absolute", left: 494, top: 0, width: 4, height: 330, background: "#1B1B1B" }} />
      <svg style={{ position: "absolute", left: 420, top: 324 }} width={230} height={110} viewBox="0 0 230 110">
        <path d="M 38 0 L 112 0 L 150 56 L 4 56 Z" fill="#F8D77A" />
        <path d="M 4 56 L 150 56 L 140 68 L 14 68 Z" fill="#E9BE55" />
        <path d="M 4 56 L 150 56 L 224 70 L 80 70 Z" fill="none" />
      </svg>

      {/* lantai kayu */}
      <div style={{ position: "absolute", left: 0, right: 0, top: FLOOR_Y, bottom: 0, background: `linear-gradient(180deg, ${C.floor} 0%, ${C.floorDark} 100%)` }}>
        {[120, 320, 560].map((y) => (
          <div key={y} style={{ position: "absolute", left: 0, right: 0, top: y, height: 3, background: "rgba(90,52,20,0.18)" }} />
        ))}
      </div>

      {/* watak hijau (belakang), kabur */}
      <div style={{ position: "absolute", left: RIGHT_X - 165, top: CHAR_TOP, opacity: rightIn, transform: `translateY(${interpolate(rightIn, [0, 1], [60, 0])}px)` }}>
        <Girl look={GREEN} id="gr" blink={blink} lift={bob} />
      </div>

      {/* grid jongkong kecil */}
      <div style={{ position: "absolute", left: RIGHT_X - 220, top: 1128, display: "grid", gridTemplateColumns: `repeat(${cols}, 40px)`, gap: "6px 4px" }}>
        {Array.from({ length: rows * cols }).map((_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const s = i < kepingan ? Math.min(1, Math.max(0, spring({ frame: frame - (26 + (r * cols + c) * 0.9), fps, config: { damping: 12, stiffness: 220 } }))) : 0;
          return <TinyBar key={i} s={s} />;
        })}
      </div>

      {/* jongkong 50 g + watak pink */}
      <div style={{ position: "absolute", left: LEFT_X - 157, top: 1180, width: 314, height: 170, transform: `translateY(${interpolate(barIn, [0, 1], [260, 0])}px)`, opacity: barIn }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: "linear-gradient(160deg,#FBE08A 0%,#EDBE4C 55%,#D9A332 100%)", boxShadow: "0 10px 0 #B8861F" }} />
        <div style={{ position: "absolute", left: 16, top: 16, right: 16, bottom: 16, borderRadius: 14, border: "3px solid rgba(255,244,190,0.9)", background: "linear-gradient(160deg,#F7D774,#E8B84B)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 68, color: "#6B4A12" }}>{gram}</div>
      </div>
      <div style={{ position: "absolute", left: LEFT_X - 165, top: 1180 - 595 * 1.1 + 4, opacity: leftIn, transform: `translateY(${interpolate(leftIn, [0, 1], [-80, 0])}px)` }}>
        <Girl look={PINK} id="pk" blink={blink} lift={bob} />
      </div>
    </AbsoluteFill>
  );
};

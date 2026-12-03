import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

// Latar gelap estetik: gradien arang-navy, sinaran emas hangat (kanan atas) + teal lembut (kiri bawah),
// habuk emas halus yang hanyut perlahan, bingkai garis emas nipis, bijirin filem, dan bayang bawah untuk sari kata.
const DUST = Array.from({ length: 46 }, (_, i) => ({
  x: random(`dx-${i}`) * 1080,
  y0: random(`dy-${i}`) * 1920,
  r: 1.5 + random(`dr-${i}`) * 3.5,
  speed: 0.12 + random(`ds-${i}`) * 0.32, // px per frame (naik perlahan)
  phase: random(`dp-${i}`) * Math.PI * 2,
  sway: 8 + random(`dw-${i}`) * 22,
  o: 0.25 + random(`do-${i}`) * 0.5,
}));

export const DarkBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.85 + 0.15 * Math.sin(frame / 55);
  const pulse2 = 0.85 + 0.15 * Math.sin(frame / 70 + 2);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B1018 0%, #0A0D14 55%, #07090D 100%)", overflow: "hidden" }}>
      {/* sinaran emas kanan atas */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 760px 720px at 900px 240px, rgba(232,184,75,${0.2 * pulse}) 0%, rgba(232,184,75,0) 70%)`,
        }}
      />
      {/* sinaran teal lembut kiri bawah */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 820px 760px at 120px 1560px, rgba(64,120,140,${0.2 * pulse2}) 0%, rgba(64,120,140,0) 70%)`,
        }}
      />
      {/* sinaran tengah sangat halus di belakang kad */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 900px 700px at 540px 800px, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
      {/* habuk emas */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="dust">
            <stop offset="0%" stopColor="#FFE2A0" stopOpacity="1" />
            <stop offset="100%" stopColor="#E8B84B" stopOpacity="0" />
          </radialGradient>
        </defs>
        {DUST.map((d, i) => {
          const y = (((d.y0 - frame * d.speed) % 1960) + 1960) % 1960 - 20;
          const x = d.x + Math.sin(frame / 80 + d.phase) * d.sway;
          const tw = 0.55 + 0.45 * Math.sin(frame / 22 + d.phase * 3);
          return <circle key={i} cx={x} cy={y} r={d.r * 3} fill="url(#dust)" opacity={d.o * tw} />;
        })}
      </svg>
      {/* bingkai garis emas nipis */}
      <div
        style={{
          position: "absolute",
          inset: 30,
          border: "1.5px solid rgba(232,184,75,0.2)",
          borderRadius: 44,
        }}
      />
      {/* bayang bawah supaya sari kata jelas */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,0.5) 100%)" }} />
      {/* bijirin filem */}
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay" }}>
        <svg width="100%" height="100%">
          <filter id="grain-dark">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="5" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain-dark)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

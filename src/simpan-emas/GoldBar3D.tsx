import React from "react";
import { useCurrentFrame } from "remotion";

// Jongkong emas 3D (kuboid CSS 3D) berjenama Public Gold, ikut rupa jongkong sebenar:
// muka berbingkai timbul, wordmark PUBLIC GOLD dengan "G" italic besar, berat, 999.9 FINE GOLD, petak Penang Assayer.
// Nombor siri tidak dipaparkan (elak nombor palsu). Kilau bergerak + goyangan perlahan supaya terasa 3D.
const GOLD_FACE =
  "linear-gradient(135deg,#8C6313 0%,#D9A93E 16%,#FFF1A8 30%,#E8B84B 44%,#B98A20 60%,#F7DC8E 78%,#C0902A 100%)";
const PANEL =
  "linear-gradient(135deg,#C79A2E 0%,#F2D27A 28%,#FFEFA6 42%,#E2B648 60%,#B88820 100%)";
const ENGRAVE: React.CSSProperties = {
  color: "#946A12",
  textShadow: "0 1.2px 0 rgba(255,246,196,0.95), 0 -1px 0 rgba(84,52,0,0.55)",
};

const FaceArt: React.FC<{ weight?: string }> = ({ weight }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    {/* bingkai timbul */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 12,
        background: GOLD_FACE,
        boxShadow: "inset 0 0 0 5px rgba(255,243,176,0.6), inset 0 0 0 8px rgba(108,72,4,0.55), inset 0 -10px 18px rgba(96,62,0,0.35)",
      }}
    />
    {/* panel tenggelam */}
    <div
      style={{
        position: "absolute",
        left: 16,
        right: 16,
        top: 16,
        bottom: 16,
        borderRadius: 6,
        background: PANEL,
        boxShadow: "inset 0 3px 6px rgba(92,60,0,0.55), inset 0 -2px 4px rgba(255,244,190,0.8)",
      }}
    />
    {/* wordmark PUBLIC GOLD */}
    <div style={{ position: "absolute", left: 30, top: 28, width: 120, height: 86 }}>
      <div style={{ position: "absolute", left: 52, top: 4, fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 21, letterSpacing: 0.3, ...ENGRAVE }}>
        PUBLIC
      </div>
      <div style={{ position: "absolute", left: -2, top: -2, fontFamily: '"Playfair Display", serif', fontWeight: 600, fontStyle: "italic", fontSize: 74, lineHeight: 1, ...ENGRAVE }}>
        G
      </div>
      <div style={{ position: "absolute", left: 62, top: 36, fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 21, letterSpacing: 0.3, ...ENGRAVE }}>
        OLD
      </div>
    </div>
    {/* butiran */}
    <div style={{ position: "absolute", left: 16, right: 16, top: 112, textAlign: "center", fontFamily: '"Poppins", sans-serif', fontWeight: 600, ...ENGRAVE }}>
      {weight && <div style={{ fontSize: 21, lineHeight: 1.15 }}>{weight}</div>}
      <div style={{ fontSize: 21, lineHeight: 1.15 }}>999.9</div>
      <div style={{ fontSize: 18, lineHeight: 1.2, letterSpacing: 0.4 }}>FINE GOLD</div>
    </div>
    {/* petak Penang Assayer */}
    <div
      style={{
        position: "absolute",
        left: 34,
        right: 34,
        top: 194,
        height: 32,
        border: "2px solid #946A12",
        borderRadius: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        boxShadow: "0 1.2px 0 rgba(255,246,196,0.9)",
      }}
    >
      <div style={{ width: 16, height: 16, border: "2px solid #946A12", transform: "rotate(45deg)", borderRadius: 2 }} />
      <div style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 8.5, lineHeight: 1.1, letterSpacing: 0.4, color: "#946A12" }}>
        PENANG
        <br />
        ASSAYER
      </div>
    </div>
    {/* plat kosong (tempat nombor siri, sengaja dikosongkan) */}
    <div style={{ position: "absolute", left: 18, right: 18, bottom: 14, height: 14, borderRadius: 3, background: "rgba(255,238,160,0.55)", boxShadow: "inset 0 1px 2px rgba(92,60,0,0.45)" }} />
  </div>
);

const W0 = 170;
const H0 = 262;

export const GoldBar3D: React.FC<{
  scale?: number;
  orient?: "portrait" | "landscape";
  rx?: number;
  ry?: number;
  rz?: number;
  spin?: number; // darjah goyangan ry
  phase?: number;
  depth?: number;
  weight?: string;
  shadow?: boolean;
}> = ({ scale = 1, orient = "portrait", rx = -10, ry = -24, rz = 0, spin = 10, phase = 0, depth = 30, weight, shadow }) => {
  const frame = useCurrentFrame();
  const W = orient === "portrait" ? W0 : H0;
  const H = orient === "portrait" ? H0 : W0;
  const sway = Math.sin((frame + phase) / 34) * spin;
  const sway2 = Math.cos((frame + phase) / 47) * spin * 0.4;
  const cyc = ((frame + phase * 3) % 130) / 130; // kilau lalu setiap ~4.3s
  const face: React.CSSProperties = { position: "absolute", left: "50%", top: "50%", backfaceVisibility: "hidden" };
  const edgeH = "linear-gradient(90deg,#6E4A0A 0%,#D9A93E 35%,#F7DC8E 55%,#A9781A 100%)";
  const edgeV = "linear-gradient(180deg,#F7DC8E 0%,#D9A93E 45%,#7A5410 100%)";
  return (
    <div style={{ position: "relative", width: W * scale, height: H * scale, perspective: 1100, flexShrink: 0 }}>
      {shadow && (
        <div
          style={{
            position: "absolute",
            left: "6%",
            right: "6%",
            bottom: -H * scale * 0.06,
            height: H * scale * 0.18,
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(6px)",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: W,
          height: H,
          marginLeft: -W / 2,
          marginTop: -H / 2,
          transformStyle: "preserve-3d",
          transform: `scale(${scale}) rotateX(${rx + sway2}deg) rotateY(${ry + sway}deg) rotateZ(${rz}deg)`,
        }}
      >
        {/* muka depan */}
        <div
          style={{
            ...face,
            width: W,
            height: H,
            marginLeft: -W / 2,
            marginTop: -H / 2,
            transform: `translateZ(${depth / 2}px)`,
            overflow: "hidden",
            borderRadius: 12,
          }}
        >
          {orient === "portrait" ? (
            <div style={{ position: "absolute", left: 0, top: 0, width: W0, height: H0 }}>
              <FaceArt weight={weight} />
            </div>
          ) : (
            <div style={{ position: "absolute", left: (W - W0) / 2, top: (H - H0) / 2, width: W0, height: H0, transform: "rotate(-90deg)" }}>
              <FaceArt weight={weight} />
            </div>
          )}
          {/* kilau bergerak */}
          <div
            style={{
              position: "absolute",
              top: -20,
              bottom: -20,
              width: "34%",
              left: `${-40 + cyc * 190}%`,
              background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)",
              transform: "skewX(-22deg)",
              mixBlendMode: "soft-light",
            }}
          />
        </div>
        {/* belakang */}
        <div style={{ ...face, width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, background: GOLD_FACE, borderRadius: 12, transform: `rotateY(180deg) translateZ(${depth / 2}px)` }} />
        {/* sisi kiri / kanan */}
        <div style={{ ...face, width: depth, height: H, marginLeft: -depth / 2, marginTop: -H / 2, background: edgeH, transform: `rotateY(-90deg) translateZ(${W / 2}px)` }} />
        <div style={{ ...face, width: depth, height: H, marginLeft: -depth / 2, marginTop: -H / 2, background: edgeH, transform: `rotateY(90deg) translateZ(${W / 2}px)` }} />
        {/* atas / bawah */}
        <div style={{ ...face, width: W, height: depth, marginLeft: -W / 2, marginTop: -depth / 2, background: edgeV, transform: `rotateX(90deg) translateZ(${H / 2}px)` }} />
        <div style={{ ...face, width: W, height: depth, marginLeft: -W / 2, marginTop: -depth / 2, background: edgeV, transform: `rotateX(-90deg) translateZ(${H / 2}px)` }} />
      </div>
    </div>
  );
};

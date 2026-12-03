import React from "react";
import { staticFile, useCurrentFrame } from "remotion";

// Jongkong emas 3D (kuboid CSS 3D) berjenama Public Gold, ikut rupa jongkong sebenar:
// muka berbingkai timbul, wordmark PUBLIC GOLD dengan "G" italic besar, berat, 999.9 FINE GOLD, petak Penang Assayer.
// Nombor siri tidak dipaparkan (elak nombor palsu). Kilau bergerak + goyangan perlahan supaya terasa 3D.
const GOLD_FACE =
  "linear-gradient(135deg,#8C6313 0%,#D9A93E 16%,#FFF1A8 30%,#E8B84B 44%,#B98A20 60%,#F7DC8E 78%,#C0902A 100%)";
// Panel tenggelam gelap seperti jongkong sebenar; huruf timbul lebih cerah.
const PANEL = "linear-gradient(135deg,#A9772F 0%,#C58E3F 38%,#B88236 66%,#9C6B27 100%)";
const RAISED: React.CSSProperties = {
  color: "#F4D68C",
  textShadow: "0 1.6px 1px rgba(48,26,0,0.8), 0 -0.5px 0 rgba(255,238,178,0.55)",
};

// Wordmark Public Gold (huruf g skrip + PUBLIC/OLD) diambil terus dari foto jongkong ustaz sebagai topeng alfa.
const LOGO_URL = staticFile("img/public-gold-logo.png");
const maskStyle = (extra: React.CSSProperties): React.CSSProperties => ({
  position: "absolute",
  left: 18,
  top: 15,
  width: 133,
  height: 84,
  WebkitMaskImage: `url(${LOGO_URL})`,
  WebkitMaskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
  ...extra,
});

const FaceArt: React.FC<{ weight?: string }> = ({ weight }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    {/* bingkai nipis berbevel */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 10,
        background: GOLD_FACE,
        boxShadow: "inset 0 0 0 3px rgba(255,243,176,0.65), inset 0 0 0 5px rgba(108,72,4,0.5), inset 0 -8px 16px rgba(96,62,0,0.3)",
      }}
    />
    {/* panel tenggelam */}
    <div
      style={{
        position: "absolute",
        left: 8,
        right: 8,
        top: 8,
        bottom: 8,
        borderRadius: 5,
        background: PANEL,
        boxShadow: "inset 0 3px 6px rgba(60,34,0,0.6), inset 0 -2px 4px rgba(255,226,150,0.55)",
      }}
    />
    {/* wordmark: bayang dahulu, kemudian huruf timbul cerah */}
    <div style={maskStyle({ background: "rgba(44,24,0,0.8)", transform: "translate(1.4px, 1.8px)", filter: "blur(0.6px)" })} />
    <div style={maskStyle({ background: "linear-gradient(160deg,#FFEFB5 0%,#F4D68C 55%,#E3B964 100%)" })} />
    {/* butiran */}
    <div style={{ position: "absolute", left: 8, right: 8, top: weight ? 102 : 114, textAlign: "center", fontFamily: '"Poppins", sans-serif', fontWeight: 600, ...RAISED }}>
      {weight && <div style={{ fontSize: 20, lineHeight: "24.5px" }}>{weight}</div>}
      <div style={{ fontSize: 20, lineHeight: "24.5px" }}>999.9</div>
      <div style={{ fontSize: 18, lineHeight: "24.5px", letterSpacing: 0.3 }}>FINE GOLD</div>
    </div>
    {/* petak Penang Assayer */}
    <div
      style={{
        position: "absolute",
        left: 46,
        right: 46,
        top: 181,
        height: 33,
        border: "1.8px solid #F4D68C",
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        boxShadow: "0 1.4px 1px rgba(48,26,0,0.75)",
      }}
    >
      <div style={{ width: 13, height: 13, border: "1.8px solid #F4D68C", transform: "rotate(45deg)", borderRadius: 2 }} />
      <div style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 6.6, lineHeight: 1.15, letterSpacing: 0.3, color: "#F4D68C" }}>
        PENANG
        <br />
        ASSAYER
      </div>
    </div>
    {/* plat nombor siri (sengaja dikosongkan: tiada nombor palsu) */}
    <div style={{ position: "absolute", left: 18, right: 16, top: 222, height: 26, borderRadius: 2, background: "rgba(244,214,140,0.72)", boxShadow: "inset 0 1px 2px rgba(92,60,0,0.5)" }} />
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

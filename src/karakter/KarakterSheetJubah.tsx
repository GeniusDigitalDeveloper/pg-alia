import React from "react";
import { AbsoluteFill } from "remotion";
import { useFontsReady } from "../fonts";
import { DarkBackground } from "../simpan-emas/DarkBackground";
import { GoldBar3D } from "../simpan-emas/GoldBar3D";
import { KarakterJubah, KARAKTER_JUBAH } from "./KarakterJubah";
import type { Pose } from "./Karakter";

// Helaian rujukan karakter utama v2 (tudung merah jambu, purdah, blazer; mata + dahi kelihatan).
const POSES: { pose: Pose; label: string }[] = [
  { pose: "idle", label: "Berdiri" },
  { pose: "wave", label: "Lambai" },
  { pose: "point", label: "Tunjuk" },
  { pose: "hold", label: "Pegang emas" },
];

const Swatch: React.FC<{ c: string; name: string }> = ({ c, name }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    <div style={{ width: 44, height: 44, borderRadius: 12, background: c, border: "2px solid rgba(255,255,255,0.25)" }} />
    <div style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: 24, color: "#F4EFE3" }}>
      {name} <span style={{ opacity: 0.6, fontWeight: 500 }}>{c}</span>
    </div>
  </div>
);

export const KarakterSheetJubah: React.FC = () => {
  useFontsReady();
  return (
    <AbsoluteFill style={{ background: "#0A0D14" }}>
      <DarkBackground />
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 80, color: "#F4EFE3" }}>
        Draf karakter <span style={{ fontStyle: "italic", color: "#E8B84B" }}>(jubah hitam, muka penuh)</span>
      </div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 215, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        {POSES.map((p, i) => (
          <div key={p.pose} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <KarakterJubah
              id={`kj${i}`}
              height={640}
              pose={p.pose}
              animate={false}
              hold={p.pose === "hold" ? <GoldBar3D scale={0.5} rx={-3} ry={-12} spin={0} depth={26} shadow /> : undefined}
            />
            <div style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 34, color: "#E8B84B", letterSpacing: 2, textTransform: "uppercase" }}>{p.label}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 100, right: 100, bottom: 46, display: "flex", justifyContent: "space-between" }}>
        <Swatch c={KARAKTER_JUBAH.maroon.mid} name="Tudung meroon" />
        <Swatch c={KARAKTER_JUBAH.black.mid} name="Jubah hitam" />
        <Swatch c={KARAKTER_JUBAH.cuff.dark} name="Kolar lengan" />
        <Swatch c={KARAKTER_JUBAH.skin.light} name="Kulit" />
      </div>
    </AbsoluteFill>
  );
};

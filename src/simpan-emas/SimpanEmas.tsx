import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CaptionPill } from "../components/Text";
import { useFontsReady } from "../fonts";
import { AllScenes } from "./Scenes";
import { DarkBackground } from "./DarkBackground";
import { P } from "./palette";
import { fonts } from "../theme";
import { F, SFX, SUBS, TOTAL_FRAMES } from "./data";

const GoldKicker: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [4, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 90, top: 150, opacity: p }}>
      <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 25, letterSpacing: 5, color: P.gold, textTransform: "uppercase" }}>
        Cara simpan emas
      </div>
      <div style={{ height: 3, marginTop: 8, background: P.gold, width: `${p * 100}%` }} />
    </div>
  );
};

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {SUBS.map((c, i) => {
        const since = F(c.from);
        const end = F(c.to);
        if (frame < since - 1 || frame > end + 1) return null;
        const hide = interpolate(frame, [end - 3, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <CaptionPill key={i} text={c.text} since={since} hide={hide} />;
      })}
    </>
  );
};

const Sfx: React.FC = () => (
  <>
    {SFX.map((s, i) => (
      <Sequence key={i} from={F(s.t)} durationInFrames={24} layout="none">
        <Audio src={staticFile(`audio/sfx-${s.kind}.wav`)} volume={s.vol} />
      </Sequence>
    ))}
  </>
);

// Video penuh: 100% infografik + suara asal dari raw. Tiada footage, tiada karakter.
export const SimpanEmas: React.FC = () => {
  useFontsReady();
  return (
    <AbsoluteFill>
      <DarkBackground />
      <GoldKicker />
      <AllScenes />
      <Captions />

      {/* Suara asal paling jelas; muzik ambient jauh di bawah. */}
      <Audio src={staticFile("audio/vo-full.wav")} volume={1} />
      <Audio
        src={staticFile("audio/music-full.wav")}
        volume={(f) =>
          0.8 *
          interpolate(f, [0, 60, TOTAL_FRAMES - 60, TOTAL_FRAMES], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <Sfx />
    </AbsoluteFill>
  );
};

// Preview pendek: tetingkap dari video penuh (suara + visual sama), tanpa render penuh.
export const SimpanEmasWindow: React.FC<{ startFrame: number }> = ({ startFrame }) => (
  <Sequence from={-startFrame}>
    <SimpanEmas />
  </Sequence>
);

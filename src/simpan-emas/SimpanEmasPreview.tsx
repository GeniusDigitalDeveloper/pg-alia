import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Background } from "../components/Background";
import { TornPaper } from "../components/TornPaper";
import { CaptionPill, Kicker } from "../components/Text";
import { useFontsReady } from "../fonts";
import { colors, fonts } from "../theme";
import {
  CLIP_START_SEC,
  CUTAWAY_IN,
  CUTAWAY_OUT,
  FPS,
  PREVIEW_FRAMES,
  SFX,
  SUBS,
  sec,
} from "./data";

// ---------- Pembantu animasi: fade + slide lembut ----------
const ease = Easing.out(Easing.cubic);

const useReveal = (t: number, dur = 0.45, slide = 28) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [sec(t), sec(t) + sec(dur)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return { opacity: p, transform: `translateY(${(1 - p) * slide}px)` } as React.CSSProperties;
};

// ---------- Cutaway infografik penuh skrin (gaya kolaj kertas) ----------
const StepCard: React.FC<{ t: number; top: number; n: number; text: string; rot: number; children?: React.ReactNode }> = ({
  t,
  top,
  n,
  text,
  rot,
  children,
}) => {
  const r = useReveal(t);
  return (
    <div style={{ position: "absolute", left: 90, top, width: 900, height: 250, ...r }}>
      <TornPaper width={900} height={250} color={colors.paper} seed={`kad-${n}`} jag={5} shadow style={{ transform: `rotate(${rot}deg)` }}>
        <div
          style={{
            position: "absolute",
            left: 36,
            top: 14,
            fontFamily: fonts.serif,
            fontWeight: 600,
            fontSize: 150,
            lineHeight: 1,
            color: colors.number,
          }}
        >
          {n}
        </div>
        <div
          style={{
            position: "absolute",
            left: 190,
            right: n === 2 ? 220 : 40,
            top: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            fontFamily: fonts.sans,
            fontWeight: 700,
            fontSize: 54,
            lineHeight: 1.2,
            color: colors.ink,
          }}
        >
          {text}
        </div>
        {children}
      </TornPaper>
    </div>
  );
};

const GoldBar: React.FC<{ width?: number }> = ({ width = 170 }) => (
  <svg width={width} height={width * 0.58} viewBox="0 0 170 98">
    <polygon points="34,0 136,0 170,46 0,46" fill="#F4D98A" />
    <polygon points="0,46 170,46 170,98 0,98" fill="#D9A93E" />
    <polygon points="34,0 136,0 150,20 20,20" fill="#FBEBB8" opacity="0.7" />
    <rect x="14" y="58" width="60" height="8" rx="4" fill="#F4D98A" opacity="0.8" />
  </svg>
);

const DownArrow: React.FC<{ t: number; top: number }> = ({ t, top }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [sec(t), sec(t) + sec(0.4)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <svg style={{ position: "absolute", left: 510, top }} width="60" height="84" viewBox="0 0 60 84">
      <line x1="30" y1="2" x2="30" y2="70" stroke={colors.terracotta} strokeWidth="9" strokeLinecap="round" strokeDasharray="70" strokeDashoffset={(1 - p) * 70} />
      <path d="M10 52 L30 78 L50 52" fill="none" stroke={colors.terracotta} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.8 ? 1 : 0} />
    </svg>
  );
};

const Chip: React.FC<{ t: number; left: number; text: string }> = ({ t, left, text }) => {
  const r = useReveal(t, 0.4, 20);
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: 745,
        width: 420,
        height: 110,
        borderRadius: 55,
        background: colors.sage,
        border: `5px solid ${colors.green}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonts.sans,
        fontWeight: 700,
        fontSize: 52,
        color: colors.ink,
        ...r,
      }}
    >
      {text}
    </div>
  );
};

const Cutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const inP = interpolate(frame, [sec(CUTAWAY_IN), sec(CUTAWAY_IN) + 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const outP = interpolate(frame, [sec(CUTAWAY_OUT), sec(CUTAWAY_OUT) + 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const tag = useReveal(2.45, 0.35, 16);
  const gate = useReveal(3.75, 0.4, 16);
  if (inP <= 0 || outP >= 1) return null;
  const x = (1 - inP) * 1080 - outP * 1080;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)` }}>
      <Background />
      <div style={{ position: "absolute", left: 90, top: 150 }}>
        <Kicker text="Cara simpan emas" delay={sec(0.55)} />
      </div>

      <StepCard t={0.75} top={290} n={1} text="Asingkan duit simpanan terlebih dahulu" rot={-0.8}>
        <div
          style={{
            position: "absolute",
            right: 26,
            top: -26,
            padding: "10px 26px",
            background: colors.tape,
            fontFamily: fonts.sans,
            fontWeight: 600,
            fontSize: 28,
            letterSpacing: 3,
            color: colors.ink,
            transform: "rotate(3deg)",
            ...tag,
          }}
        >
          SETIAP KALI GAJI
        </div>
      </StepCard>

      <DownArrow t={3.5} top={548} />
      <div
        style={{
          position: "absolute",
          left: 90,
          width: 900,
          top: 650,
          textAlign: "center",
          fontFamily: fonts.sans,
          fontWeight: 600,
          fontSize: 38,
          letterSpacing: 4,
          color: colors.kicker,
          textTransform: "uppercase",
          ...gate,
        }}
      >
        Kalau sesuai dengan
      </div>
      <Chip t={4.5} left={90} text="Matlamat" />
      <Chip t={5.25} left={570} text="Kemampuan" />
      <DownArrow t={5.8} top={878} />

      <StepCard t={6.0} top={985} n={2} text="Tukarkan sebahagian kepada emas" rot={0.7}>
        <div style={{ position: "absolute", right: 36, top: 76 }}>
          <GoldBar />
        </div>
      </StepCard>
    </AbsoluteFill>
  );
};

// ---------- Label overlay kecil atas footage (Poppins Bold biru air) ----------
const BLUE = "#4FC3F7";
const labelStyle: React.CSSProperties = {
  fontFamily: fonts.sans,
  fontWeight: 700,
  color: BLUE,
  WebkitTextStroke: "9px #0A2A3B",
  paintOrder: "stroke fill",
  textShadow: "0 4px 0 rgba(0,0,0,0.3)",
  letterSpacing: -0.5,
};

const Arrow: React.FC = () => (
  <svg width="46" height="34" viewBox="0 0 46 34" style={{ marginRight: 16, flexShrink: 0 }}>
    <path d="M3 17 H36 M22 4 L38 17 L22 30" fill="none" stroke="#0A2A3B" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 17 H36 M22 4 L38 17 L22 30" fill="none" stroke={BLUE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const OverlayLine: React.FC<{ t: number; top: number; text: string }> = ({ t, top, text }) => {
  const r = useReveal(t, 0.45, 26);
  return (
    <div style={{ position: "absolute", left: 150, top, display: "flex", alignItems: "center", fontSize: 50, ...labelStyle, ...r }}>
      <Arrow />
      {text}
    </div>
  );
};

const Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const main = useReveal(8.3, 0.4, 24);
  const fade = interpolate(frame, [sec(15.4), sec(15.72)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (frame < sec(8.2)) return null;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <div style={{ position: "absolute", left: 150, top: 150, display: "flex", alignItems: "center", gap: 26, ...main }}>
        <div style={{ fontSize: 88, ...labelStyle }}>EMAS</div>
        <GoldBar width={120} />
      </div>
      <OverlayLine t={9.95} top={290} text="Pelbagaikan simpanan" />
      <OverlayLine t={11.6} top={368} text="Lebih berdisiplin" />
      <OverlayLine t={14.0} top={446} text="Tak mudah boros" />
    </AbsoluteFill>
  );
};

// ---------- Sari kata ucapan (gaya tetap) ----------
const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {SUBS.map((c, i) => {
        const since = sec(c.from);
        const end = sec(c.to);
        if (frame < since - 1 || frame > end + 1) return null;
        const hide = interpolate(frame, [end - 3, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <CaptionPill key={i} text={c.text} since={since} hide={hide} />;
      })}
    </>
  );
};

// ---------- Audio ----------
const Sfx: React.FC = () => (
  <>
    {SFX.map((s, i) => (
      <Sequence key={i} from={sec(s.t)} durationInFrames={sec(0.8)} layout="none">
        <Audio src={staticFile(`audio/sfx-${s.kind}.wav`)} volume={s.vol} />
      </Sequence>
    ))}
  </>
);

export const SimpanEmasPreview: React.FC = () => {
  useFontsReady();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo
        src={staticFile("raw/simpan-emas-pg.mp4")}
        startFrom={Math.round(CLIP_START_SEC * FPS)}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <Cutaway />
      <Overlay />
      <Captions />

      {/* Suara asal (dibersihkan) sentiasa paling jelas; muzik lembut di bawah. */}
      <Audio src={staticFile("audio/vo-preview.wav")} volume={1} />
      <Audio
        src={staticFile("audio/music-ambient.wav")}
        volume={(f) =>
          0.8 *
          interpolate(f, [0, 45, PREVIEW_FRAMES - 40, PREVIEW_FRAMES], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <Sfx />
    </AbsoluteFill>
  );
};

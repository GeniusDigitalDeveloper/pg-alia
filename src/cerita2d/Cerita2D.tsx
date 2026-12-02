import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Character } from "../components/Character";
import { SubtitleText, subtitleStyle } from "../components/Text";
import { useFontsReady } from "../fonts";
import { hookTitle, subtitle, VIDEO } from "../theme";
import type { Cerita2DBeat, Cerita2DScene, Cerita2DSpec, Side } from "./types";

// Palet gaya Cerita 2D (diambil dari video rujukan).
export const c2d = {
  roomWall: "#FCE3C8",
  roomFloor: "#C89A63",
  pink: "#F9DDE3",
  mint: "#DCEFE3",
  mintBg: "#D7ECE4",
  night: "#2E3460",
  nightFloor: "#3A3256",
  cream: "#FBF1DC",
  green: "#1F6B47",
  greenText: "#2E8B57",
  red: "#E5473B",
  redText: "#D9443A",
  ink: "#1E2A3A",
  muted: "#6B7280",
  card: "#FFFFFF",
  gold: "#FFCE45",
  dark: "#0E1530",
};

const sans = '"Poppins", "Helvetica Neue", Arial, sans-serif';

export const beatFrames = (b: Cerita2DBeat) => Math.round(b.duration * VIDEO.fps);
export const cerita2dFrames = (beats: Cerita2DBeat[]) => beats.reduce((n, b) => n + beatFrames(b), 0);

const usePop = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness: 160 } });
};

// Tajuk hook: huruf besar, baris 1 putih, baris 2 kuning, outline hitam tebal.
export const HookTitle: React.FC<{ line1: string; line2?: string }> = ({ line1, line2 }) => {
  const a = usePop(2);
  const b = usePop(12);
  const style = (color: string, s: number): React.CSSProperties => ({
    fontFamily: sans,
    fontWeight: hookTitle.weight,
    fontSize: hookTitle.size,
    letterSpacing: hookTitle.letterSpacing,
    color,
    WebkitTextStroke: `${hookTitle.stroke}px ${hookTitle.strokeColor}`,
    paintOrder: "stroke fill",
    textTransform: "uppercase",
    lineHeight: 1.1,
    opacity: s,
    transform: `translateY(${interpolate(s, [0, 1], [-30, 0])}px)`,
  });
  return (
    <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
      <div style={style(hookTitle.white, a)}>{line1}</div>
      {line2 && <div style={style(hookTitle.yellow, b)}>{line2}</div>}
    </div>
  );
};

const Person: React.FC<{ side: Side; x: number; y: number; delay?: number; width?: number; labelColor?: string }> = ({
  side,
  x,
  y,
  delay = 4,
  width = 620,
  labelColor = c2d.redText,
}) => {
  const s = usePop(delay, 12);
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y,
        width,
        opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
        textAlign: "center",
      }}
    >
      <Character
        variant={side.look?.variant ?? "tudung"}
        shirt={side.look?.shirt}
        scarf={side.look?.scarf}
        lift={0}
        bounce={Math.max(0, Math.sin(frame / 8)) * 3}
        width={width}
      />
      {side.label && (
        <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 34, color: labelColor, marginTop: 4 }}>
          {side.label}
        </div>
      )}
    </div>
  );
};

const Room: React.FC<{ night?: boolean }> = ({ night }) => (
  <AbsoluteFill style={{ background: night ? c2d.night : c2d.roomWall }}>
    {/* tingkap bandar */}
    <div
      style={{
        position: "absolute",
        right: 120,
        top: 360,
        width: 300,
        height: 360,
        border: "10px solid #FFFFFF",
        background: night ? "#1B2148" : "#BFD8F2",
        overflow: "hidden",
      }}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: 0,
            left: i * 60,
            width: 50,
            height: 120 + ((i * 53) % 140),
            background: night ? "#2C356B" : "#A9C3E3",
          }}
        />
      ))}
    </div>
    {/* bingkai gambar */}
    <div
      style={{
        position: "absolute",
        left: 130,
        top: 420,
        width: 160,
        height: 120,
        border: "10px solid #B5713F",
        background: night ? "#5A5F8A" : "#F8C9A0",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1150,
        bottom: 0,
        background: night ? c2d.nightFloor : c2d.roomFloor,
      }}
    />
  </AbsoluteFill>
);

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      background: c2d.card,
      borderRadius: 18,
      boxShadow: "0 8px 22px rgba(0,0,0,0.12)",
      fontFamily: sans,
      ...style,
    }}
  >
    {children}
  </div>
);

const SceneView: React.FC<{ scene: Cerita2DScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  switch (scene.type) {
    case "hook":
      return (
        <>
          <Room />
          <HookTitle line1={scene.line1} line2={scene.line2} />
          <Person side={scene.left} x={300} y={600} />
          <Person side={scene.right} x={780} y={600} delay={8} />
        </>
      );
    case "split":
      return (
        <>
          <AbsoluteFill style={{ background: c2d.pink, right: "50%" }} />
          <AbsoluteFill style={{ background: c2d.mint, left: "50%" }} />
          <Person side={scene.left} x={270} y={560} />
          <Person side={scene.right} x={810} y={560} delay={10} labelColor={c2d.greenText} />
        </>
      );
    case "night": {
      const s = usePop(6);
      return (
        <>
          <Room night />
          {scene.note && (
            <Card
              style={{
                position: "absolute",
                left: 300,
                top: 300,
                padding: "20px 36px",
                transform: `rotate(-3deg) scale(${s})`,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 600, color: c2d.ink }}>{scene.note.small}</div>
              <div style={{ fontSize: 70, fontWeight: 800, color: c2d.redText }}>{scene.note.big}</div>
            </Card>
          )}
          {scene.left && <Person side={scene.left} x={300} y={700} />}
          {scene.right && <Person side={scene.right} x={780} y={700} delay={8} />}
        </>
      );
    }
    case "calc":
      return (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, #E3F1EC, ${c2d.mintBg})` }}>
          <div
            style={{
              position: "absolute",
              top: 200,
              width: "100%",
              textAlign: "center",
              fontFamily: sans,
              fontWeight: 800,
              fontSize: 76,
              color: c2d.green,
            }}
          >
            {scene.title}
          </div>
          {scene.rows.map((r, i) => {
            const s = usePop(10 + i * 18);
            return (
              <Card
                key={i}
                style={{
                  position: "absolute",
                  left: 60,
                  right: 60,
                  top: 520 + i * 130,
                  height: 100,
                  padding: "0 40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: r.accent ? "#FFF6DC" : c2d.card,
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
                }}
              >
                <span style={{ fontSize: 34, fontWeight: 600, color: c2d.ink }}>{r.label}</span>
                <span style={{ fontSize: r.accent ? 46 : 38, fontWeight: 700, color: r.accent ? c2d.redText : c2d.green }}>
                  {r.value}
                </span>
              </Card>
            );
          })}
        </AbsoluteFill>
      );
    case "compare": {
      const s = usePop(2);
      const col = (side: typeof scene.left, color: string, x: number, delay: number) => (
        <div style={{ position: "absolute", left: x, width: 440, top: 560, textAlign: "center", fontFamily: sans }}>
          <div style={{ fontSize: 40, fontWeight: 600, color }}>{side.name}</div>
          {side.rows.map((r, i) => {
            const p = usePop(delay + i * 8);
            return (
              <div key={i} style={{ marginTop: 40, opacity: p }}>
                <div style={{ fontSize: 30, color: c2d.muted }}>{r.label}</div>
                <div style={{ fontSize: 60, fontWeight: 700, color }}>{r.value}</div>
              </div>
            );
          })}
        </div>
      );
      return (
        <AbsoluteFill style={{ background: c2d.cream }}>
          <div style={{ position: "absolute", top: 400, width: "100%", textAlign: "center" }}>
            <span
              style={{
                display: "inline-block",
                background: c2d.red,
                color: "#fff",
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 44,
                padding: "8px 30px",
                borderRadius: 999,
                transform: `scale(${s})`,
              }}
            >
              {scene.badge}
            </span>
          </div>
          <div style={{ position: "absolute", left: 539, top: 560, width: 2, height: 560, background: "#E6D9BD" }} />
          {col(scene.left, c2d.redText, 80, 8)}
          {col(scene.right, c2d.greenText, 560, 14)}
        </AbsoluteFill>
      );
    }
    case "chart": {
      const max = Math.max(...scene.values);
      const barW = Math.min(90, 760 / scene.values.length - 16);
      const t = usePop(8 + scene.values.length * 4);
      return (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, #E3F1EC, ${c2d.mintBg})` }}>
          <div style={{ position: "absolute", top: 200, width: "100%", textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 70, color: c2d.green }}>
            {scene.title}
          </div>
          <div style={{ position: "absolute", left: 140, right: 140, top: 1060, height: 3, background: "#9BB5A8" }} />
          {scene.values.map((v, i) => {
            const g = usePop(8 + i * 4, 18);
            const h = (v / max) * 560 * g;
            return (
              <div key={i} style={{ position: "absolute", left: 160 + i * (barW + 16), top: 1060 - h, width: barW, height: h, background: c2d.greenText, borderRadius: "6px 6px 0 0" }}>
                <div style={{ position: "absolute", top: -40, width: "100%", textAlign: "center", fontFamily: sans, fontSize: 22, fontWeight: 600, color: c2d.green, opacity: g }}>
                  {v.toLocaleString("en-US")}
                </div>
              </div>
            );
          })}
          {scene.total && (
            <div style={{ position: "absolute", top: 1100, width: "100%", textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 70, color: c2d.green, opacity: t }}>
              {scene.total}
            </div>
          )}
        </AbsoluteFill>
      );
    }
    case "card": {
      const s = usePop(0);
      return (
        <AbsoluteFill style={{ background: "#0A0A0F", justifyContent: "center", alignItems: "center", fontFamily: sans }}>
          <div style={{ fontSize: 110, fontWeight: 800, color: "#fff", transform: `scale(${s})` }}>{scene.line1}</div>
          {scene.line2 && <div style={{ fontSize: 84, fontWeight: 800, color: c2d.gold, opacity: usePop(8) }}>{scene.line2}</div>}
        </AbsoluteFill>
      );
    }
    case "quote": {
      const s = usePop(6);
      return (
        <>
          <Room />
          <Card
            style={{
              position: "absolute",
              left: 80,
              top: 300,
              maxWidth: 560,
              padding: "28px 40px",
              fontSize: 40,
              fontWeight: 700,
              color: c2d.green,
              textAlign: "center",
              transform: `scale(${s})`,
              transformOrigin: "bottom left",
            }}
          >
            {scene.text}
          </Card>
          <Person side={scene.left} x={300} y={640} />
          {scene.right && <Person side={scene.right} x={780} y={640} delay={8} />}
        </>
      );
    }
    case "end": {
      const a = usePop(4);
      const b = usePop(14);
      const cta = usePop(26);
      const pulse = 1 + Math.sin(frame / 6) * 0.03;
      return (
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #1D2752, ${c2d.dark})` }}>
          {new Array(40).fill(0).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: random(`x${i}`) * 1080,
                top: random(`y${i}`) * 1920,
                width: 4,
                height: 4,
                borderRadius: 4,
                background: "#fff",
                opacity: 0.2 + 0.6 * Math.abs(Math.sin(frame / 15 + i)),
              }}
            />
          ))}
          <div style={{ position: "absolute", top: 600, width: "100%", textAlign: "center", fontFamily: sans, fontWeight: 700 }}>
            <div style={{ fontSize: 58, color: "#fff", opacity: a }}>{scene.line1}</div>
            <div style={{ fontSize: 64, color: c2d.gold, opacity: b, marginTop: 10 }}>{scene.highlight}</div>
          </div>
          <div style={{ position: "absolute", top: 1180, width: "100%", textAlign: "center" }}>
            <span
              style={{
                display: "inline-block",
                background: `linear-gradient(180deg, #FFDB6E, #F5B73B)`,
                color: c2d.ink,
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 44,
                padding: "22px 70px",
                borderRadius: 999,
                opacity: cta,
                transform: `scale(${cta * pulse})`,
              }}
            >
              {scene.cta}
            </span>
          </div>
        </AbsoluteFill>
      );
    }
  }
};

// Sari kata ucapan (gaya tetap pg-alia) untuk satu beat.
const BeatSubtitle: React.FC<{ text: string }> = ({ text }) => {
  const s = usePop(2, 16);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: subtitle.top,
        display: "flex",
        justifyContent: "center",
        opacity: s,
        transform: `scale(${interpolate(s, [0, 1], [0.9, 1])})`,
      }}
    >
      <div style={subtitleStyle}>
        <SubtitleText text={text} />
      </div>
    </div>
  );
};

// Peralihan E1: cross-dissolve, beat baru bertindih atas beat lama selama XFADE frame.
const XFADE = 15;
const Beat: React.FC<{ beat: Cerita2DBeat; first: boolean }> = ({ beat, first }) => {
  const frame = useCurrentFrame();
  const fade = first ? 1 : interpolate(frame, [0, XFADE], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: fade, overflow: "hidden" }}>
      <SceneView scene={beat.scene} />
      {beat.subtitle && <BeatSubtitle text={beat.subtitle} />}
    </AbsoluteFill>
  );
};

export const Cerita2D: React.FC<Cerita2DSpec> = ({ beats }) => {
  useFontsReady();
  let from = 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {beats.map((b, i) => {
        const dur = beatFrames(b);
        const start = i === 0 ? 0 : from - XFADE;
        const el = (
          <Sequence key={i} from={start} durationInFrames={dur + (i === 0 ? 0 : XFADE)}>
            <Beat beat={b} first={i === 0} />
          </Sequence>
        );
        from += dur;
        return el;
      })}
    </AbsoluteFill>
  );
};

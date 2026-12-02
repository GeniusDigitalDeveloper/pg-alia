import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, subtitle } from "../theme";

const useSpring = (delay: number, damping = 16) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness: 120 } });
};

// Label kecil huruf besar dengan garis bawah, cth. "AWARENESS · HIBAH".
export const Kicker: React.FC<{ text: string; delay?: number }> = ({ text, delay = 8 }) => {
  const s = useSpring(delay);
  return (
    <div style={{ display: "inline-block", opacity: s }}>
      <div
        style={{
          fontFamily: fonts.sans,
          fontWeight: 600,
          fontSize: 25,
          letterSpacing: 5,
          color: colors.kicker,
          textTransform: "uppercase",
        }}
      >
        {text}
      </div>
      <div
        style={{
          height: 3,
          marginTop: 8,
          background: colors.kicker,
          width: `${interpolate(s, [0, 1], [0, 100])}%`,
        }}
      />
    </div>
  );
};

// Nombor babak besar yang pudar di penjuru kad.
export const SceneNumber: React.FC<{ n: number; delay?: number }> = ({ n, delay = 10 }) => {
  const s = useSpring(delay);
  return (
    <div
      style={{
        fontFamily: fonts.serif,
        fontWeight: 600,
        fontSize: 96,
        color: colors.number,
        opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [20, 0])}px)`,
      }}
    >
      {String(n).padStart(2, "0")}
    </div>
  );
};

// Tajuk serif: baris pertama tegak hitam, baris kedua italik hijau. Perkataan muncul berperingkat.
export const Headline: React.FC<{ title: string; italic?: string; delay?: number }> = ({
  title,
  italic,
  delay = 10,
}) => {
  const words = [
    ...title.split(" ").map((w) => ({ w, it: false })),
    ...(italic ? italic.split(" ").map((w) => ({ w, it: true })) : []),
  ];
  const firstItalic = title.split(" ").length;
  return (
    <div style={{ fontFamily: fonts.serif, fontSize: 66, lineHeight: 1.18 }}>
      {words.map(({ w, it }, i) => (
        <React.Fragment key={i}>
          {i === firstItalic && <br />}
          <Word word={w} italic={it} delay={delay + i * 2} />
          {" "}
        </React.Fragment>
      ))}
    </div>
  );
};

const Word: React.FC<{ word: string; italic: boolean; delay: number }> = ({ word, italic, delay }) => {
  const s = useSpring(delay, 14);
  return (
    <span
      style={{
        display: "inline-block",
        fontWeight: italic ? 600 : 700,
        fontStyle: italic ? "italic" : "normal",
        color: italic ? colors.greenText : colors.ink,
        opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [26, 0])}px)`,
      }}
    >
      {word}
    </span>
  );
};

// Sari kata ucapan dalam pil kaca silver (gaya iOS, overlay 50%) di tengah bawah.
// Gaya tetap: Poppins SemiBold, teks kuning #FFD60A, perkataan Inggeris italic
// (tulis sebagai *actually*), teks Arab automatik guna Traditional Arabic tanpa bold/italic.
const isArabic = (t: string) => /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(t);

const SubtitleText: React.FC<{ text: string }> = ({ text }) => {
  // Pecah kepada token: *frasa Inggeris*, kumpulan perkataan Arab, atau teks biasa.
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (/^\*[^*]+\*$/.test(part)) {
          return (
            <span key={i} style={{ fontStyle: "italic" }}>
              {part.slice(1, -1)}
            </span>
          );
        }
        return part.split(/(\s+)/).map((w, j) =>
          isArabic(w) ? (
            <span
              key={`${i}-${j}`}
              style={{
                fontFamily: subtitle.arabic.family,
                fontWeight: subtitle.arabic.weight,
                fontStyle: "normal",
                direction: "rtl",
                unicodeBidi: "isolate",
                fontSize: "1.15em",
              }}
            >
              {w}
            </span>
          ) : (
            <React.Fragment key={`${i}-${j}`}>{w}</React.Fragment>
          ),
        );
      })}
    </>
  );
};

export const CaptionPill: React.FC<{ text: string; since: number; hide: number }> = ({ text, since, hide }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - since, fps, config: { damping: 13, stiffness: 200 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1408,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(pop, 1 - hide),
        transform: `scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
      }}
    >
      <div
        style={{
          background: subtitle.glass.background,
          backdropFilter: `blur(${subtitle.glass.blur}px) saturate(180%)`,
          WebkitBackdropFilter: `blur(${subtitle.glass.blur}px) saturate(180%)`,
          border: subtitle.glass.border,
          color: subtitle.color,
          textShadow: subtitle.textShadow,
          fontFamily: subtitle.family,
          fontWeight: subtitle.weight,
          fontSize: 40,
          padding: "16px 40px",
          borderRadius: 999,
          maxWidth: 900,
          textAlign: "center",
          lineHeight: 1.3,
          boxShadow: `${subtitle.glass.highlight}, ${subtitle.glass.shadow}`,
        }}
      >
        <SubtitleText text={text} />
      </div>
    </div>
  );
};

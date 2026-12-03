import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { fonts } from "../theme";
import { P } from "./palette";
import { GoldBar3D } from "./GoldBar3D";
import { F, SCENES } from "./data";
import {
  Bag,
  Bank,
  Briefcase,
  Cart,
  Chat,
  Check,
  Cross,
  Envelope,
  Loop,
  MoneyNote,
  Question,
  Smile,
  Sparkle,
  UpArrow,
} from "./Icons";

const ease = Easing.out(Easing.cubic);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- Pembantu: cue dalam masa raw asal, fade + slide lembut ----------
const useP = (o: number, dur = 14) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [F(o), F(o) + dur], [0, 1], { ...clamp, easing: ease });
};
const useCue = (o: number, slide = 28, dur = 14): React.CSSProperties => {
  const p = useP(o, dur);
  return { opacity: p, transform: `translateY(${(1 - p) * slide}px)` };
};

// Pembungkus babak: masuk 0.3s sebelum ucapan mula, keluar bersama babak seterusnya (tolak sebelah).
const Scene: React.FC<{ from: number; to?: number; first?: boolean; children: React.ReactNode }> = ({
  from,
  to,
  first,
  children,
}) => {
  const frame = useCurrentFrame();
  const inP = first ? 1 : interpolate(frame, [F(from) - 9, F(from)], [0, 1], { ...clamp, easing: ease });
  const outP = to === undefined ? 0 : interpolate(frame, [F(to) - 9, F(to)], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  if (inP <= 0 || outP >= 1) return null;
  return <AbsoluteFill style={{ transform: `translateX(${(1 - inP) * 1080 - outP * 1080}px)` }}>{children}</AbsoluteFill>;
};

const TONES: Record<string, { bg: string; border: string }> = {
  default: { bg: "linear-gradient(145deg,#1D2431,#121821)", border: "rgba(232,184,75,0.38)" },
  "#FBE9E3": { bg: "linear-gradient(145deg,#2D1C1E,#1A1214)", border: "rgba(224,121,91,0.6)" },
  "#E7F0E4": { bg: "linear-gradient(145deg,#17291F,#0F1A15)", border: "rgba(111,180,131,0.6)" },
  "#F7EFD3": { bg: "linear-gradient(145deg,#2B2412,#19150B)", border: "rgba(232,184,75,0.65)" },
  cta: { bg: "linear-gradient(145deg,#EC8A6B,#C96A53)", border: "rgba(255,255,255,0.3)" },
};
const cardSkin = (c: string): React.CSSProperties => {
  const t = TONES[c] ?? TONES.default;
  return {
    background: t.bg,
    border: `2px solid ${t.border}`,
    boxShadow: "0 24px 50px rgba(0,0,0,0.55), 0 0 46px rgba(232,184,75,0.07), inset 0 1px 0 rgba(255,255,255,0.07)",
  };
};

const Card: React.FC<{
  t: number;
  x: number;
  y: number;
  w: number;
  h: number;
  seed: string;
  rot?: number;
  color?: string;
  column?: boolean;
  gap?: number;
  children?: React.ReactNode;
}> = ({ t, x, y, w, h, seed, rot = 0, color = "default", column, gap = 28, children }) => {
  const r = useCue(t);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...r }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, borderRadius: 30, transform: `rotate(${rot}deg)`, ...cardSkin(color) }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: column ? "column" : "row",
            alignItems: "center",
            justifyContent: column ? "center" : "flex-start",
            padding: column ? "0 26px" : "0 40px",
            gap,
            textAlign: column ? "center" : "left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

const Txt: React.FC<{ size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({
  size = 54,
  color = P.ink,
  children,
  style,
}) => (
  <div style={{ fontFamily: fonts.sans, fontWeight: 700, fontSize: size, lineHeight: 1.2, color, ...style }}>{children}</div>
);

const Tag: React.FC<{ t: number; x: number; y: number; text: string; color?: string; rot?: number }> = ({
  t,
  x,
  y,
  text,
  color = P.tape,
  rot = 3,
}) => {
  const r = useCue(t, 16);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        padding: "10px 26px",
        background: color,
        fontFamily: fonts.sans,
        fontWeight: 600,
        fontSize: 28,
        letterSpacing: 3,
        color: P.dark,
        ...r,
        transform: `${r.transform} rotate(${rot}deg)`,
      }}
    >
      {text}
    </div>
  );
};

const Arrow: React.FC<{ t: number; x: number; y: number; dir?: "down" | "right" }> = ({ t, x, y, dir = "down" }) => {
  const p = useP(t, 12);
  const down = dir === "down";
  return (
    <svg style={{ position: "absolute", left: x, top: y }} width={down ? 60 : 84} height={down ? 84 : 60} viewBox={down ? "0 0 60 84" : "0 0 84 60"}>
      <path
        d={down ? "M30 2 V70" : "M2 30 H70"}
        stroke={P.terracotta}
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray="70"
        strokeDashoffset={(1 - p) * 70}
        fill="none"
      />
      <path
        d={down ? "M10 52 L30 78 L50 52" : "M52 10 L78 30 L52 50"}
        fill="none"
        stroke={P.terracotta}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={p > 0.8 ? 1 : 0}
      />
    </svg>
  );
};

const Headline: React.FC<{ y: number; words: { w: string; t: number; it?: boolean }[]; size?: number; breakAt?: number }> = ({
  y,
  words,
  size = 84,
  breakAt,
}) => (
  <div style={{ position: "absolute", left: 90, width: 900, top: y, fontFamily: fonts.serif, fontSize: size, lineHeight: 1.18, textAlign: "center" }}>
    {words.map((x, i) => (
      <React.Fragment key={i}>
        {breakAt === i && <br />}
        <HWord {...x} />{" "}
      </React.Fragment>
    ))}
  </div>
);
const HWord: React.FC<{ w: string; t: number; it?: boolean }> = ({ w, t, it }) => {
  const r = useCue(t, 26);
  return (
    <span
      style={{
        display: "inline-block",
        fontWeight: it ? 600 : 700,
        fontStyle: it ? "italic" : "normal",
        color: it ? P.gold : P.ink,
        ...r,
      }}
    >
      {w}
    </span>
  );
};

const Kick: React.FC<{ t: number; y: number; text: string }> = ({ t, y, text }) => {
  const r = useCue(t, 16);
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        width: 900,
        top: y,
        textAlign: "center",
        fontFamily: fonts.sans,
        fontWeight: 600,
        fontSize: 40,
        letterSpacing: 5,
        color: P.gold,
        textTransform: "uppercase",
        ...r,
      }}
    >
      {text}
    </div>
  );
};

const Pop: React.FC<{ t: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ t, children, style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [F(t), F(t) + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  return <div style={{ opacity: Math.min(p * 2, 1), transform: `scale(${0.4 + 0.6 * p})`, ...style }}>{children}</div>;
};

// ================= 1. HOOK =================
const Hook: React.FC = () => (
  <Scene from={SCENES.hook} to={SCENES.komen} first>
    <Headline y={250} size={92} words={[{ w: "Satu", t: 0.2 }, { w: "soalan", t: 0.55, it: true }]} />
    <Card t={1.96} x={90} y={430} w={900} h={200} seed="hook-a" rot={-0.6}>
      <Briefcase size={120} />
      <Txt>Siapa dah bekerja?</Txt>
    </Card>
    <Card t={3.8} x={90} y={680} w={900} h={200} seed="hook-b" rot={0.5}>
      <MoneyNote size={120} />
      <Txt>Setiap bulan, gaji masuk</Txt>
    </Card>
    <Arrow t={6.0} x={510} y={900} />
    <Card t={6.4} x={90} y={1000} w={900} h={230} seed="hook-c" rot={-0.5} color="#FBE9E3">
      <Pop t={6.4}>
        <Question size={130} />
      </Pop>
      <Txt size={50}>Hujung bulan, duit pergi mana ya?</Txt>
    </Card>
  </Scene>
);

// ================= 2. KOMEN =================
const Komen: React.FC = () => (
  <Scene from={SCENES.komen} to={SCENES.banding}>
    <Card t={9.4} x={90} y={430} w={900} h={520} seed="komen" rot={-0.8} column gap={34}>
      <Pop t={9.4}>
        <Chat size={190} />
      </Pop>
      <Txt size={62} style={{ textAlign: "center" }}>
        Komen kalau pernah rasa macam ni
      </Txt>
    </Card>
  </Scene>
);

// ================= 3. BANDING =================
const StrikeText: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  const p = useP(t, 18);
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <Txt size={52} style={{ whiteSpace: "nowrap" }}>{children}</Txt>
      <div style={{ position: "absolute", left: 0, top: "52%", height: 8, width: `${p * 100}%`, background: P.terracotta, borderRadius: 4 }} />
    </div>
  );
};

const Banding: React.FC = () => (
  <Scene from={SCENES.banding} to={SCENES.ubah}>
    <Card t={13.1} x={90} y={330} w={900} h={260} seed="band-a" rot={-0.6}>
      <Cross size={100} />
      <StrikeText t={14.4}>Tak cukup pendapatan</StrikeText>
    </Card>
    <Tag t={13.1} x={96} y={296} text="BUKAN" color="#F2C4B8" rot={-3} />
    <Arrow t={16.4} x={510} y={620} />
    <Card t={17.4} x={90} y={740} w={900} h={420} seed="band-b" rot={0.6} color="#E7F0E4">
      <Check size={100} />
      <Txt size={52}>Belum jumpa cara menyimpan yang sesuai dengan diri kita</Txt>
    </Card>
    <Tag t={16.8} x={98} y={706} text="TAPI" color="#BFD8BE" rot={-3} />
  </Scene>
);

// ================= 4. UBAH =================
const Ubah: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = (frame - F(SCENES.ubah)) * 1.5;
  const cue = useCue(SCENES.ubah, 24);
  return (
    <Scene from={SCENES.ubah} to={SCENES.tergoda}>
      <div style={{ position: "absolute", left: 410, top: 330, ...cue }}>
        <Loop size={260} rot={spin} />
      </div>
      <Kick t={20.9} y={640} text="Kalau selalu jadi macam ni" />
      <Headline
        y={740}
        size={88}
        breakAt={2}
        words={[
          { w: "Cuba", t: 22.64 },
          { w: "ubah", t: 22.95 },
          { w: "cara", t: 23.3, it: true },
          { w: "kita", t: 23.5, it: true },
          { w: "menyimpan", t: 23.7, it: true },
        ]}
      />
    </Scene>
  );
};

// ================= 5. TERGODA =================
const Tergoda: React.FC = () => (
  <Scene from={SCENES.tergoda} to={SCENES.gram}>
    <Card t={24.7} x={90} y={300} w={390} h={310} seed="terg-a" rot={-0.6} column gap={16}>
      <Bank size={130} />
      <Txt size={42}>Duit dalam bank</Txt>
    </Card>
    <Arrow t={25.8} x={498} y={425} dir="right" />
    <Card t={26.0} x={600} y={300} w={390} h={310} seed="terg-b" rot={0.6} column gap={16} color="#FBE9E3">
      <Bag size={130} />
      <Txt size={40}>Mudah tergoda nak berbelanja</Txt>
    </Card>
    <Card t={27.8} x={90} y={700} w={390} h={310} seed="terg-c" rot={0.5} column gap={16}>
      <Sparkle size={130} />
      <Txt size={42}>Nampak barang menarik</Txt>
    </Card>
    <Arrow t={29.1} x={498} y={825} dir="right" />
    <Card t={29.3} x={600} y={700} w={390} h={310} seed="terg-d" rot={-0.5} column gap={16} color="#FBE9E3">
      <Cart size={130} />
      <Txt size={42}>Terus nak beli</Txt>
    </Card>
  </Scene>
);

// ================= 6. GRAM DEMI GRAM =================
// Jongkong berdiri menegak (muka depan, teks tegak) atas lantai berkilat; makin tinggi = simpanan bertambah.
const SCALES = [0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
const BAR_GAP = 22;
const BASE_Y = 840;
const BAR_W0 = 170;
const BAR_H0 = 262;
const BAR_TIMES = [33.4, 33.9, 34.4, 34.9, 35.4, 35.9];
const BAR_POS = (() => {
  const total = SCALES.reduce((a, sc) => a + BAR_W0 * sc, 0) + BAR_GAP * (SCALES.length - 1);
  let x = (1080 - total) / 2;
  return SCALES.map((sc, i) => {
    const o = { x, sc, t: BAR_TIMES[i], ry: (2.5 - i) * 5, ph: i * 18 };
    x += BAR_W0 * sc + BAR_GAP;
    return o;
  });
})();
const StackBar: React.FC<{ x: number; sc: number; t: number; ry: number; ph: number }> = ({ x, sc, t, ry, ph }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [F(t), F(t) + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: BASE_Y - BAR_H0 * sc,
        opacity: Math.min(p * 2, 1),
        transform: `translateY(${(1 - p) * 70}px)`,
        WebkitBoxReflect: "below 4px linear-gradient(transparent 62%, rgba(255,255,255,0.3))",
      }}
    >
      <GoldBar3D scale={sc} rx={-3} ry={ry} spin={5} phase={ph} depth={28} />
    </div>
  );
};

const Floor: React.FC = () => {
  const r = useCue(33.3, 0, 12);
  return (
    <div style={{ position: "absolute", left: 0, top: BASE_Y - 40, width: 1080, height: 140, ...r }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 40, height: 100, background: "radial-gradient(ellipse at 50% 0%, rgba(232,184,75,0.22) 0%, rgba(232,184,75,0) 70%)" }} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 40, height: 2, background: "linear-gradient(90deg, rgba(232,184,75,0) 0%, rgba(232,184,75,0.75) 50%, rgba(232,184,75,0) 100%)" }} />
    </div>
  );
};

const Gram: React.FC = () => (
  <Scene from={SCENES.gram} to={SCENES.langkah}>
    <Pop t={31.0} style={{ position: "absolute", left: 90, top: 270, width: 900, display: "flex", alignItems: "center", justifyContent: "center", gap: 28 }}>
      <GoldBar3D scale={0.42} rx={-3} ry={-14} spin={10} depth={24} />
      <Txt size={60}>Mula simpan emas</Txt>
    </Pop>
    <Kick t={33.2} y={420} text="Gram demi gram" />
    <Floor />
    {BAR_POS.map((b, i) => (
      <StackBar key={i} {...b} />
    ))}
    <Card t={36.2} x={90} y={985} w={900} h={150} seed="gram-a" rot={-0.4}>
      <Smile size={90} />
      <Txt size={46}>Lagi banyak kumpul, lagi seronok</Txt>
    </Card>
    <Card t={38.3} x={90} y={1165} w={900} h={150} seed="gram-b" rot={0.4}>
      <UpArrow size={90} />
      <Txt size={46}>Simpanan bertambah</Txt>
    </Card>
  </Scene>
);

// ================= 7. LANGKAH =================
const Langkah: React.FC = () => {
  const tag = useCue(42.65, 16);
  return (
    <Scene from={SCENES.langkah} to={SCENES.faedah}>
      <Card t={40.4} x={90} y={290} w={900} h={250} seed="lk-1" rot={-0.8}>
        <div style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: 150, lineHeight: 1, color: P.number }}>1</div>
        <Txt>Asingkan duit simpanan terlebih dahulu</Txt>
      </Card>
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 262,
          padding: "10px 26px",
          background: P.tape,
          fontFamily: fonts.sans,
          fontWeight: 600,
          fontSize: 28,
          letterSpacing: 3,
          color: P.dark,
          ...tag,
          transform: `${tag.transform} rotate(3deg)`,
        }}
      >
        SETIAP KALI GAJI
      </div>
      <Arrow t={43.7} x={510} y={548} />
      <Kick t={43.97} y={650} text="Kalau sesuai dengan" />
      <Chip t={44.72} x={90} text="Matlamat" />
      <Chip t={45.47} x={570} text="Kemampuan" />
      <Arrow t={46.0} x={510} y={878} />
      <Card t={46.2} x={90} y={985} w={900} h={250} seed="lk-2" rot={0.7}>
        <div style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: 150, lineHeight: 1, color: P.number }}>2</div>
        <Txt style={{ flex: 1 }}>Tukarkan sebahagian kepada emas</Txt>
        <GoldBar3D scale={0.62} rx={-3} ry={-14} spin={12} depth={26} />
      </Card>
    </Scene>
  );
};

const Chip: React.FC<{ t: number; x: number; text: string }> = ({ t, x, text }) => {
  const r = useCue(t, 20);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 745,
        width: 420,
        height: 110,
        borderRadius: 55,
        background: "rgba(111,180,131,0.14)",
        border: `5px solid ${P.green}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonts.sans,
        fontWeight: 700,
        fontSize: 52,
        color: P.ink,
        ...r,
      }}
    >
      {text}
    </div>
  );
};

// ================= 8. FAEDAH EMAS =================
const Faedah: React.FC = () => (
  <Scene from={SCENES.faedah} to={SCENES.soalan}>
    <Pop t={48.5} style={{ position: "absolute", left: 90, top: 245, width: 900, display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
      <GoldBar3D scale={0.88} rx={-3} ry={-14} spin={14} depth={28} weight="100g" />
      <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 128, letterSpacing: 2, color: P.ink }}>EMAS</div>
    </Pop>
    <Card t={50.35} x={90} y={595} w={900} h={190} seed="fd-1" rot={-0.5}>
      <Check size={90} />
      <Txt>Mempelbagaikan simpanan</Txt>
    </Card>
    <Card t={53.0} x={90} y={835} w={900} h={190} seed="fd-2" rot={0.5}>
      <Check size={90} />
      <Txt>Lebih berdisiplin</Txt>
    </Card>
    <Card t={54.4} x={90} y={1075} w={900} h={190} seed="fd-3" rot={-0.4}>
      <Check size={90} />
      <Txt>Tidak mudah boros</Txt>
    </Card>
  </Scene>
);

// ================= 9. SOALAN =================
const Soalan: React.FC = () => (
  <Scene from={SCENES.soalan} to={SCENES.cta}>
    <Headline y={250} size={96} words={[{ w: "Tuan", t: 57.0 }, { w: "puan", t: 57.3, it: true }]} />
    <Kick t={57.84} y={430} text="Kalau ada duit lebih" />
    <Card t={59.7} x={90} y={560} w={410} h={560} seed="sl-a" rot={-0.6} column gap={26} color="#FBE9E3">
      <Bag size={190} />
      <Txt size={48}>Suka berbelanja</Txt>
    </Card>
    <Card t={61.0} x={580} y={560} w={410} h={560} seed="sl-b" rot={0.6} column gap={26} color="#F7EFD3">
      <GoldBar3D scale={0.8} rx={-3} ry={-14} spin={12} depth={26} />
      <Txt size={48}>Suka kumpul simpanan</Txt>
    </Card>
    <Pop
      t={60.5}
      style={{
        position: "absolute",
        left: 485,
        top: 785,
        width: 110,
        height: 110,
        borderRadius: 55,
        background: P.gold,
        color: P.dark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonts.sans,
        fontWeight: 700,
        fontSize: 30,
        letterSpacing: 2,
      }}
    >
      ATAU
    </Pop>
  </Scene>
);

// ================= 10. CTA =================
const Cta: React.FC = () => (
  <Scene from={SCENES.cta}>
    <Headline
      y={280}
      size={84}
      breakAt={4}
      words={[
        { w: "Nak", t: 62.74 },
        { w: "belajar", t: 62.95 },
        { w: "cara", t: 63.25 },
        { w: "menyimpan", t: 63.5 },
        { w: "emas?", t: 63.95, it: true },
      ]}
    />
    <Card t={64.75} x={190} y={760} w={700} h={280} seed="cta" rot={-1} color="cta">
      <Pop t={64.75}>
        <Envelope size={150} />
      </Pop>
      <Txt size={92} color="#fff" style={{ fontWeight: 800 }}>
        DM saya
      </Txt>
    </Card>
    <Kick t={65.7} y={1100} text="InsyaAllah saya bantu sebaiknya" />
  </Scene>
);

export const AllScenes: React.FC = () => (
  <>
    <Hook />
    <Komen />
    <Banding />
    <Ubah />
    <Tergoda />
    <Gram />
    <Langkah />
    <Faedah />
    <Soalan />
    <Cta />
  </>
);

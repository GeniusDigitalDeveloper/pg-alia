import React from "react";
import { useCurrentFrame } from "remotion";
import type { Pose } from "./Karakter";

/**
 * KARAKTER DRAF "JUBAH" (preview, belum dikunci): kartun 3D comel, jubah hitam, tudung meroon, seluruh muka kelihatan (tanpa purdah).
 * Badan dan warna ikut v1 (meroon + abaya hitam + kolar khaki), muka ikut gaya mata v2. Menunggu kelulusan ustaz.
 */
export const KARAKTER_JUBAH = {
  maroon: { light: "#B23A55", mid: "#7E2238", dark: "#4B1424", deep: "#33101A" },
  black: { light: "#34353F", mid: "#16171D", dark: "#0A0A0E" },
  cuff: { light: "#A08F66", dark: "#6B5E42" },
  skin: { light: "#F8D2BA", dark: "#E2A98E" },
  eye: { iris: "#4A2A1E", irisLight: "#8A5A40" },
};
const K = KARAKTER_JUBAH;

const W = 600;
const H = 900;
const SHOULDER_L = { x: 200, y: 498 };
const SHOULDER_R = { x: 400, y: 498 };

// Satu lengan jubah (kiri, menghala ke bawah dari bahu pada 0,0). Lengan kanan dicerminkan.
const Arm: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <path d="M -36 -4 C -58 40 -62 112 -46 160 L 46 160 C 62 112 58 40 36 -4 Z" fill={`url(#${id}-sleeve)`} />
    <ellipse cx="-14" cy="60" rx="14" ry="42" fill="#fff" opacity="0.1" filter={`url(#${id}-b6)`} />
    <rect x="-37" y="152" width="74" height="26" rx="12" fill={`url(#${id}-cuff)`} />
    <rect x="-33" y="155" width="30" height="6" rx="3" fill="#fff" opacity="0.2" />
    <path d="M -24 174 C -30 196 -26 222 -8 230 C 12 238 34 226 36 202 C 38 186 30 176 24 174 Z" fill={`url(#${id}-skin)`} />
    <ellipse cx="-30" cy="196" rx="11" ry="17" transform="rotate(14 -30 196)" fill={`url(#${id}-skin)`} />
    <ellipse cx="-8" cy="196" rx="8" ry="14" fill="#fff" opacity="0.24" filter={`url(#${id}-b4)`} />
  </g>
);

const HIJAB_PATH =
  "M300 92 C415 92 495 170 495 272 C495 345 512 410 482 480 C452 552 376 622 300 688 C224 622 148 552 118 480 C88 410 105 345 105 272 C105 170 185 92 300 92 Z";

export const KarakterJubah: React.FC<{
  height?: number;
  pose?: Pose;
  phase?: number;
  animate?: boolean;
  hold?: React.ReactNode;
  id?: string;
}> = ({ height = 600, pose = "idle", phase = 0, animate = true, hold, id = "kj" }) => {
  const frame = useCurrentFrame();
  const f = animate ? frame + phase : 0;
  const k = height / H;
  const bob = Math.sin(f / 18) * 4;
  const sway = Math.sin(f / 46) * 1.3;
  const wave = Math.sin(f / 5) * 12;
  // kelip mata (kira-kira setiap 3.4s)
  const cyc = f % 104;
  const blink = cyc > 98 ? 1 - Math.sin(((cyc - 98) / 6) * Math.PI) * 0.92 : 1;

  let outL = 8;
  let outR = 8;
  if (pose === "wave") outR = 148 + wave;
  else if (pose === "point") outL = 156;
  else if (pose === "hold") {
    outL = -14;
    outR = -14;
  }
  const anchorL = outL > 90 ? { x: 128, y: 478 } : SHOULDER_L;
  const anchorR = outR > 90 ? { x: 472, y: 478 } : SHOULDER_R;
  const armTf = (s: { x: number; y: number }, out: number, mirror: boolean) =>
    `translate(${s.x} ${s.y}) ${mirror ? "scale(-1 1)" : ""} rotate(${out})`;

  const Eye: React.FC<{ cx: number; flip?: boolean }> = ({ cx, flip }) => {
    const d = flip ? -1 : 1;
    return (
      <g transform={`translate(${cx} 280) scale(1 ${blink})`}>
        {/* kelopak & sklera */}
        <path d="M -30 2 C -26 -22 -8 -28 6 -26 C 24 -24 32 -8 30 6 C 24 24 -4 28 -18 22 C -26 18 -30 10 -30 2 Z" fill="#FFFDFB" />
        <path d="M -30 2 C -26 -22 -8 -28 6 -26 C 24 -24 32 -8 30 6 C 24 24 -4 28 -18 22 C -26 18 -30 10 -30 2 Z" fill={`url(#${id}-lidShade)`} />
        {/* iris */}
        <ellipse cx={d * 1} cy="0" rx="18" ry="21" fill={`url(#${id}-iris)`} />
        <ellipse cx={d * 1} cy="0" rx="9" ry="11" fill="#1A0D09" />
        <ellipse cx={d * -6} cy="-8" rx="6.5" ry="7.5" fill="#fff" />
        <ellipse cx={d * 7} cy="8" rx="3" ry="3.5" fill="#fff" opacity="0.85" />
        {/* garis bulu mata atas */}
        <path d="M -32 4 C -28 -24 -8 -32 8 -29 C 26 -26 36 -10 33 4" fill="none" stroke="#2B1812" strokeWidth="6" strokeLinecap="round" />
        <path d={d > 0 ? "M -32 -4 L -42 -12" : "M 32 -4 L 42 -12"} stroke="#2B1812" strokeWidth="4.5" strokeLinecap="round" />
        <path d={d > 0 ? "M -33 6 L -43 2" : "M 33 6 L 43 2"} stroke="#2B1812" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <div style={{ position: "relative", width: W * k, height: H * k }}>
      <svg width={W * k} height={H * k} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible", position: "absolute", inset: 0 }}>
        <defs>
          <filter id={`${id}-b4`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
          <filter id={`${id}-b6`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
          <filter id={`${id}-b10`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
          <filter id={`${id}-b16`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
          <linearGradient id={`${id}-abaya`} x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0" stopColor="#30323D" />
            <stop offset="0.45" stopColor={K.black.mid} />
            <stop offset="1" stopColor={K.black.dark} />
          </linearGradient>
          <linearGradient id={`${id}-sleeve`} x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0" stopColor="#2E303B" />
            <stop offset="0.5" stopColor={K.black.mid} />
            <stop offset="1" stopColor={K.black.dark} />
          </linearGradient>
          <linearGradient id={`${id}-cuff`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={K.cuff.light} />
            <stop offset="1" stopColor={K.cuff.dark} />
          </linearGradient>
          <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={K.skin.light} />
            <stop offset="1" stopColor={K.skin.dark} />
          </linearGradient>
          <radialGradient id={`${id}-face`} cx="0.5" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FBD9C4" />
            <stop offset="0.7" stopColor={K.skin.light} />
            <stop offset="1" stopColor={K.skin.dark} />
          </radialGradient>
          <radialGradient id={`${id}-hijab`} cx="0.36" cy="0.2" r="0.95">
            <stop offset="0" stopColor={K.maroon.light} />
            <stop offset="0.4" stopColor={K.maroon.mid} />
            <stop offset="0.8" stopColor={K.maroon.dark} />
            <stop offset="1" stopColor={K.maroon.deep} />
          </radialGradient>
          <radialGradient id={`${id}-iris`} cx="0.4" cy="0.35" r="0.8">
            <stop offset="0" stopColor={K.eye.irisLight} />
            <stop offset="0.6" stopColor={K.eye.iris} />
            <stop offset="1" stopColor="#24110B" />
          </radialGradient>
          <linearGradient id={`${id}-lidShade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B88A76" stopOpacity="0.55" />
            <stop offset="0.4" stopColor="#B88A76" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFC0CE" stopOpacity="0" />
            <stop offset="1" stopColor="#FFC0CE" stopOpacity="0.6" />
          </linearGradient>
          <clipPath id={`${id}-hijabClip`}>
            <path d={HIJAB_PATH} />
          </clipPath>
          <clipPath id={`${id}-faceClip`}>
            <path d="M196 262 C196 204 240 168 300 168 C360 168 404 204 404 262 C404 344 372 422 300 432 C228 422 196 344 196 262 Z" />
          </clipPath>
        </defs>

        <g transform={`translate(0 ${bob}) rotate(${sway} 300 860)`}>
          {/* bayang tanah */}
          <ellipse cx="300" cy="866" rx="178" ry="24" fill="#000" opacity="0.5" filter={`url(#${id}-b10)`} />
          {/* kasut kecil */}
          <ellipse cx="246" cy="872" rx="40" ry="15" fill="#1B1415" />
          <ellipse cx="354" cy="872" rx="40" ry="15" fill="#1B1415" />
          <ellipse cx="236" cy="868" rx="16" ry="5" fill="#fff" opacity="0.18" />
          {/* jubah (abaya) hitam */}
          <path d="M205 505 C195 610 168 740 138 846 C232 884 368 884 462 846 C432 740 405 610 395 505 Z" fill={`url(#${id}-abaya)`} />
          <path d="M214 700 C250 730 350 730 386 700" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="8" filter={`url(#${id}-b4)`} />
          <path d="M150 840 C240 872 360 872 450 840" fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="5" filter={`url(#${id}-b4)`} />

          {/* lengan di belakang tudung */}
          <g transform={armTf(anchorL, outL, false)}><Arm id={id} /></g>
          <g transform={armTf(anchorR, outR, true)}><Arm id={id} /></g>

          {/* tudung merah jambu */}
          <path d={HIJAB_PATH} fill={`url(#${id}-hijab)`} />
          <g clipPath={`url(#${id}-hijabClip)`}>
            {/* lipatan kain */}
            <path d="M156 320 C140 400 172 480 236 560" fill="none" stroke={K.maroon.deep} strokeOpacity="0.45" strokeWidth="14" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            <path d="M446 300 C466 380 436 470 372 560" fill="none" stroke={K.maroon.deep} strokeOpacity="0.5" strokeWidth="14" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            <path d="M420 190 C470 250 480 330 452 420" fill="none" stroke={K.maroon.light} strokeOpacity="0.4" strokeWidth="9" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            {/* kilauan 3D */}
            <ellipse cx="226" cy="146" rx="92" ry="40" transform="rotate(-24 226 146)" fill="#fff" opacity="0.32" filter={`url(#${id}-b10)`} />
            <ellipse cx="140" cy="400" rx="22" ry="80" transform="rotate(14 140 400)" fill="#fff" opacity="0.14" filter={`url(#${id}-b10)`} />
            <ellipse cx="300" cy="540" rx="150" ry="56" fill="#000" opacity="0.22" filter={`url(#${id}-b16)`} />
          </g>
          <path d="M492 262 C496 340 508 410 484 476 C462 534 392 588 306 614" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="5" strokeLinecap="round" filter={`url(#${id}-b4)`} />

          {/* DAHI & MATA: bukaan muka (kulit) */}
          <path d="M196 262 C196 204 240 168 300 168 C360 168 404 204 404 262 C404 344 372 422 300 432 C228 422 196 344 196 262 Z" fill={`url(#${id}-face)`} />
          <g clipPath={`url(#${id}-faceClip)`}>
            {/* bayang tudung atas dahi + sisi */}
            <path d="M196 262 C196 204 240 168 300 168 C360 168 404 204 404 262 C404 232 366 200 300 200 C234 200 196 232 196 262 Z" fill="#7B4C3C" opacity="0.38" filter={`url(#${id}-b6)`} />
            <ellipse cx="196" cy="290" rx="16" ry="70" fill="#7B4C3C" opacity="0.32" filter={`url(#${id}-b10)`} />
            <ellipse cx="404" cy="290" rx="16" ry="70" fill="#7B4C3C" opacity="0.32" filter={`url(#${id}-b10)`} />
            {/* kilau dahi */}
            <ellipse cx="282" cy="218" rx="46" ry="16" fill="#fff" opacity="0.28" filter={`url(#${id}-b6)`} />
            {/* pipi merah muda di tepi mata */}
            <ellipse cx="222" cy="344" rx="22" ry="12" fill="#F28A8A" opacity="0.4" filter={`url(#${id}-b6)`} />
            <ellipse cx="378" cy="344" rx="22" ry="12" fill="#F28A8A" opacity="0.4" filter={`url(#${id}-b6)`} />
          </g>
          {/* kening */}
          <path d="M214 244 C230 232 256 230 274 238" fill="none" stroke="#3A2620" strokeWidth="7" strokeLinecap="round" />
          <path d="M386 244 C370 232 344 230 326 238" fill="none" stroke="#3A2620" strokeWidth="7" strokeLinecap="round" />
          {/* mata besar comel */}
          <Eye cx={246} />
          <Eye cx={354} flip />
          {/* bingkai tudung di sekeliling bukaan muka */}
          <path d="M196 262 C196 204 240 168 300 168 C360 168 404 204 404 262 C404 344 372 422 300 432 C228 422 196 344 196 262" fill="none" stroke={K.maroon.deep} strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
          <path d="M190 262 C186 196 236 160 300 160 C364 160 414 196 410 262 C410 348 376 430 300 440 C224 430 190 348 190 262" fill="none" stroke={K.maroon.light} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />

          {/* bayang dagu atas tudung */}
          <ellipse cx="300" cy="438" rx="78" ry="16" fill="#000" opacity="0.32" filter={`url(#${id}-b6)`} />
          {/* hidung kecil */}
          <path d="M292 338 Q300 346 308 338" fill="none" stroke="#B9755E" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="296" cy="332" rx="5" ry="3" fill="#fff" opacity="0.4" />
          {/* mulut senyum */}
          <path d="M270 378 Q300 406 330 378" fill="#C2485A" stroke="#8E2E40" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M280 384 Q300 396 320 384 Q300 389 280 384 Z" fill="#fff" opacity="0.9" />
          <path d="M276 392 Q300 408 324 392" fill="none" stroke="#E87F8F" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </g>
      </svg>
      {hold && (
        <div style={{ position: "absolute", left: 300 * k, top: (702 + bob) * k, transform: "translate(-50%,-50%)" }}>
          {hold}
        </div>
      )}
    </div>
  );
};

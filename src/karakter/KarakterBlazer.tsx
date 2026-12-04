import React from "react";
import { useCurrentFrame } from "remotion";
import type { Pose } from "./Karakter";

/**
 * KARAKTER UTAMA v2 (kunci reka bentuk): kartun 3D comel, tudung merah jambu, purdah hitam, blazer coklat gelap.
 * Dibina daripada foto ustaz (tudung dusty-pink, purdah menutup separuh bawah muka, blazer coklat).
 * Peraturan tetap: MATA dan DAHI kelihatan; hidung, pipi dan mulut sentiasa tertutup purdah.
 * JANGAN ubah warna pakaian atau bentuk purdah tanpa arahan ustaz. Spesifikasi: docs/karakter/spesifikasi.md
 */
export const KARAKTER_V2 = {
  pink: { light: "#E6B9C6", mid: "#C98FA0", dark: "#A56A7E", deep: "#80485C" },
  black: { light: "#34353F", mid: "#16171D", dark: "#0A0A0E" },
  blazer: { light: "#5B4842", mid: "#3B2F2C", dark: "#2A201E", deep: "#1A1312" },
  skin: { light: "#F8D2BA", dark: "#E2A98E" },
  eye: { iris: "#4A2A1E", irisLight: "#8A5A40" },
};
const K = KARAKTER_V2;

const W = 600;
const H = 900;
const SHOULDER_L = { x: 200, y: 498 };
const SHOULDER_R = { x: 400, y: 498 };

// Satu lengan blazer (kiri, menghala ke bawah dari bahu pada 0,0). Lengan kanan dicerminkan.
const Arm: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <path d="M -36 -4 C -58 40 -62 112 -46 168 L 46 168 C 62 112 58 40 36 -4 Z" fill={`url(#${id}-sleeve)`} />
    <ellipse cx="-14" cy="60" rx="14" ry="42" fill="#fff" opacity="0.1" filter={`url(#${id}-b6)`} />
    {/* kelim lengan */}
    <rect x="-47" y="160" width="94" height="12" rx="6" fill={K.blazer.dark} />
    <rect x="-40" y="162" width="30" height="3" rx="1.5" fill="#fff" opacity="0.14" />
    {/* tangan */}
    <path d="M -24 176 C -30 198 -26 224 -8 232 C 12 240 34 228 36 204 C 38 188 30 178 24 176 Z" fill={`url(#${id}-skin)`} />
    <ellipse cx="-30" cy="198" rx="11" ry="17" transform="rotate(14 -30 198)" fill={`url(#${id}-skin)`} />
    <ellipse cx="-8" cy="198" rx="8" ry="14" fill="#fff" opacity="0.24" filter={`url(#${id}-b4)`} />
  </g>
);

const HIJAB_PATH =
  "M300 92 C415 92 495 170 495 272 C495 345 510 410 486 476 C462 536 392 590 300 616 C208 590 138 536 114 476 C90 410 105 345 105 272 C105 170 185 92 300 92 Z";

export const KarakterBlazer: React.FC<{
  height?: number;
  pose?: Pose;
  phase?: number;
  animate?: boolean;
  hold?: React.ReactNode;
  id?: string;
}> = ({ height = 600, pose = "idle", phase = 0, animate = true, hold, id = "kb" }) => {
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
          <linearGradient id={`${id}-blazer`} x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0" stopColor={K.blazer.light} />
            <stop offset="0.45" stopColor={K.blazer.mid} />
            <stop offset="1" stopColor={K.blazer.dark} />
          </linearGradient>
          <linearGradient id={`${id}-sleeve`} x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0" stopColor={K.blazer.light} />
            <stop offset="0.5" stopColor={K.blazer.mid} />
            <stop offset="1" stopColor={K.blazer.dark} />
          </linearGradient>
          <linearGradient id={`${id}-lapel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6A554E" />
            <stop offset="1" stopColor={K.blazer.mid} />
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
            <stop offset="0" stopColor={K.pink.light} />
            <stop offset="0.4" stopColor={K.pink.mid} />
            <stop offset="0.8" stopColor={K.pink.dark} />
            <stop offset="1" stopColor={K.pink.deep} />
          </radialGradient>
          <radialGradient id={`${id}-niqab`} cx="0.34" cy="0.2" r="0.95">
            <stop offset="0" stopColor="#2E2F39" />
            <stop offset="0.5" stopColor={K.black.mid} />
            <stop offset="1" stopColor="#040406" />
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
            <stop offset="0" stopColor="#FFE0E8" stopOpacity="0" />
            <stop offset="1" stopColor="#FFE0E8" stopOpacity="0.6" />
          </linearGradient>
          <clipPath id={`${id}-hijabClip`}>
            <path d={HIJAB_PATH} />
          </clipPath>
          <clipPath id={`${id}-faceClip`}>
            <path d="M196 262 C196 204 240 168 300 168 C360 168 404 204 404 262 L404 346 L196 346 Z" />
          </clipPath>
        </defs>

        <g transform={`translate(0 ${bob}) rotate(${sway} 300 860)`}>
          {/* bayang tanah */}
          <ellipse cx="300" cy="866" rx="178" ry="24" fill="#000" opacity="0.5" filter={`url(#${id}-b10)`} />
          {/* kasut kecil */}
          <ellipse cx="246" cy="872" rx="40" ry="15" fill="#1B1415" />
          <ellipse cx="354" cy="872" rx="40" ry="15" fill="#1B1415" />
          <ellipse cx="236" cy="868" rx="16" ry="5" fill="#fff" opacity="0.18" />
          {/* skirt coklat gelap */}
          <path d="M214 740 C204 790 176 826 150 846 C240 884 360 884 450 846 C424 826 396 790 386 740 Z" fill={K.blazer.deep} />
          <path d="M150 840 C240 872 360 872 450 840" fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="5" filter={`url(#${id}-b4)`} />
          {/* blazer coklat */}
          <path d="M196 500 C186 590 190 670 206 770 C260 792 340 792 394 770 C410 670 414 590 404 500 Z" fill={`url(#${id}-blazer)`} />
          {/* baju dalam gelap (V) */}
          <path d="M262 512 L300 700 L338 512 Z" fill="#1E1718" />
          {/* kolar lapel */}
          <path d="M214 506 L262 512 L300 700 L244 636 L224 560 Z" fill={`url(#${id}-lapel)`} />
          <path d="M386 506 L338 512 L300 700 L356 636 L376 560 Z" fill={`url(#${id}-lapel)`} />
          <path d="M224 560 L246 548 L262 512" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="3" />
          <path d="M376 560 L354 548 L338 512" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="3" />
          <path d="M218 512 L262 516" stroke="#fff" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
          {/* butang */}
          <circle cx="300" cy="724" r="7" fill="#1A1312" />
          <circle cx="298" cy="722" r="2.4" fill="#fff" opacity="0.4" />
          <path d="M214 700 C250 730 350 730 386 700" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="8" filter={`url(#${id}-b4)`} />

          {/* lengan di belakang tudung */}
          <g transform={armTf(anchorL, outL, false)}><Arm id={id} /></g>
          <g transform={armTf(anchorR, outR, true)}><Arm id={id} /></g>

          {/* tudung merah jambu */}
          <path d={HIJAB_PATH} fill={`url(#${id}-hijab)`} />
          <g clipPath={`url(#${id}-hijabClip)`}>
            {/* lipatan kain */}
            <path d="M156 320 C140 400 172 480 236 560" fill="none" stroke={K.pink.deep} strokeOpacity="0.45" strokeWidth="14" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            <path d="M446 300 C466 380 436 470 372 560" fill="none" stroke={K.pink.deep} strokeOpacity="0.5" strokeWidth="14" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            <path d="M420 190 C470 250 480 330 452 420" fill="none" stroke={K.pink.light} strokeOpacity="0.4" strokeWidth="9" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            {/* kilauan 3D */}
            <ellipse cx="226" cy="146" rx="92" ry="40" transform="rotate(-24 226 146)" fill="#fff" opacity="0.32" filter={`url(#${id}-b10)`} />
            <ellipse cx="140" cy="400" rx="22" ry="80" transform="rotate(14 140 400)" fill="#fff" opacity="0.14" filter={`url(#${id}-b10)`} />
            <ellipse cx="300" cy="540" rx="150" ry="56" fill="#000" opacity="0.22" filter={`url(#${id}-b16)`} />
          </g>
          <path d="M492 262 C496 340 508 410 484 476 C462 534 392 588 306 614" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="5" strokeLinecap="round" filter={`url(#${id}-b4)`} />

          {/* DAHI & MATA: bukaan muka (kulit) */}
          <path d="M196 262 C196 204 240 168 300 168 C360 168 404 204 404 262 L404 346 L196 346 Z" fill={`url(#${id}-face)`} />
          <g clipPath={`url(#${id}-faceClip)`}>
            {/* bayang tudung atas dahi + sisi */}
            <path d="M196 262 C196 204 240 168 300 168 C360 168 404 204 404 262 C404 232 366 200 300 200 C234 200 196 232 196 262 Z" fill="#7B4C3C" opacity="0.38" filter={`url(#${id}-b6)`} />
            <ellipse cx="196" cy="290" rx="16" ry="70" fill="#7B4C3C" opacity="0.32" filter={`url(#${id}-b10)`} />
            <ellipse cx="404" cy="290" rx="16" ry="70" fill="#7B4C3C" opacity="0.32" filter={`url(#${id}-b10)`} />
            {/* kilau dahi */}
            <ellipse cx="282" cy="218" rx="46" ry="16" fill="#fff" opacity="0.28" filter={`url(#${id}-b6)`} />
            {/* pipi merah muda di tepi mata */}
            <ellipse cx="218" cy="310" rx="20" ry="11" fill="#F28A8A" opacity="0.4" filter={`url(#${id}-b6)`} />
            <ellipse cx="382" cy="310" rx="20" ry="11" fill="#F28A8A" opacity="0.4" filter={`url(#${id}-b6)`} />
          </g>
          {/* kening */}
          <path d="M214 244 C230 232 256 230 274 238" fill="none" stroke="#3A2620" strokeWidth="7" strokeLinecap="round" />
          <path d="M386 244 C370 232 344 230 326 238" fill="none" stroke="#3A2620" strokeWidth="7" strokeLinecap="round" />
          {/* mata besar comel */}
          <Eye cx={246} />
          <Eye cx={354} flip />
          {/* bingkai tudung di sekeliling bukaan muka */}
          <path d="M196 346 C196 204 240 168 300 168 C360 168 404 204 404 346" fill="none" stroke={K.pink.deep} strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
          <path d="M190 340 C186 196 236 160 300 160 C364 160 414 196 410 340" fill="none" stroke={K.pink.light} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />

          {/* PURDAH hitam: dari bawah mata, panjang ke dada */}
          <path
            d="M186 346 C220 328 258 320 284 324 Q300 306 316 324 C342 320 380 328 414 346 C422 400 418 460 412 506 C408 540 404 562 400 580 Q300 612 200 580 C196 562 192 540 188 506 C182 460 178 400 186 346 Z"
            fill={`url(#${id}-niqab)`}
          />
          {/* bumbung hidung */}
          <path d="M268 336 Q300 352 332 336" fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" filter={`url(#${id}-b4)`} />
          <ellipse cx="296" cy="352" rx="22" ry="14" fill="#fff" opacity="0.08" filter={`url(#${id}-b6)`} />
          {/* tepi atas purdah berkilau halus */}
          <path d="M192 346 C224 330 260 322 284 326 Q300 310 316 326 C340 322 376 330 408 346" fill="none" stroke="#4A4B58" strokeWidth="3.5" strokeOpacity="0.85" strokeLinecap="round" />
          {/* lipatan & kilau kain */}
          <ellipse cx="230" cy="420" rx="22" ry="48" fill="#fff" opacity="0.07" filter={`url(#${id}-b10)`} />
          <path d="M226 400 C218 440 226 490 238 546" fill="none" stroke="#4A4B58" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
          <path d="M300 440 C300 490 300 540 300 596" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" filter={`url(#${id}-b4)`} />
          <path d="M410 372 C412 430 412 500 404 570" fill="none" stroke="#B5C8E0" strokeOpacity="0.26" strokeWidth="4" strokeLinecap="round" filter={`url(#${id}-b4)`} />
          <path d="M202 580 Q300 612 398 580" fill="none" stroke="#3C3D49" strokeWidth="4" strokeOpacity="0.8" strokeLinecap="round" />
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

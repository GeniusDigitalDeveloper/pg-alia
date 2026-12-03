import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * KARAKTER UTAMA (kunci reka bentuk): kartun 3D comel berniqab, watak utama video pendidikan simpanan emas Public Gold.
 * Dibina daripada gambar rujukan ustaz. JANGAN ubah warna pakaian, bentuk niqab atau rupa tanpa arahan ustaz.
 * Peraturan tetap: niqab hitam menutup SELURUH muka (tiada mata/mulut/ciri muka), tudung meroon panjang, abaya hitam,
 * lengan hitam dengan kolar khaki-zaitun di pergelangan, tangan sahaja berkulit.
 * Spesifikasi penuh: docs/karakter/spesifikasi.md
 */
export const KARAKTER = {
  maroon: { light: "#B23A55", mid: "#7E2238", dark: "#4B1424", deep: "#33101A" },
  black: { light: "#34353F", mid: "#16171D", dark: "#0A0A0E" },
  cuff: { light: "#A08F66", dark: "#6B5E42" },
  skin: { light: "#F2C3A7", dark: "#D9967A" },
};
const K = KARAKTER;

export type Pose = "idle" | "wave" | "point" | "hold";

const W = 600;
const H = 900;
const SHOULDER_L = { x: 200, y: 498 };
const SHOULDER_R = { x: 400, y: 498 };

// Satu lengan (versi kiri, menghala ke bawah dari bahu pada 0,0). Lengan kanan dicerminkan.
const Arm: React.FC<{ id: string }> = ({ id }) => (
  <g>
    {/* lengan baju kembang */}
    <path d="M -36 -4 C -58 40 -62 112 -46 160 L 46 160 C 62 112 58 40 36 -4 Z" fill={`url(#${id}-sleeve)`} />
    <ellipse cx="-14" cy="60" rx="14" ry="42" fill="#fff" opacity="0.10" filter={`url(#${id}-b6)`} />
    {/* kolar khaki-zaitun */}
    <rect x="-37" y="152" width="74" height="26" rx="12" fill={`url(#${id}-cuff)`} />
    <rect x="-33" y="155" width="30" height="6" rx="3" fill="#fff" opacity="0.2" />
    {/* tangan (sahaja bahagian ini berkulit) */}
    <path
      d="M -24 174 C -30 196 -26 222 -8 230 C 12 238 34 226 36 202 C 38 186 30 176 24 174 Z"
      fill={`url(#${id}-skin)`}
    />
    <ellipse cx="-30" cy="196" rx="11" ry="17" transform="rotate(14 -30 196)" fill={`url(#${id}-skin)`} />
    <ellipse cx="-8" cy="196" rx="8" ry="14" fill="#fff" opacity="0.22" filter={`url(#${id}-b4)`} />
  </g>
);

export const Karakter: React.FC<{
  height?: number;
  pose?: Pose;
  phase?: number;
  animate?: boolean;
  hold?: React.ReactNode; // contoh jongkong emas, diletak di antara dua tangan (pose "hold")
  id?: string;
}> = ({ height = 600, pose = "idle", phase = 0, animate = true, hold, id = "kr" }) => {
  const frame = useCurrentFrame();
  const f = animate ? frame + phase : 0;
  const k = height / H;
  const bob = Math.sin(f / 18) * 4;
  const sway = Math.sin(f / 46) * 1.3;
  const wave = Math.sin(f / 5) * 12;

  // sudut lengan (positif = ke luar/atas). Kiri = lengan di sebelah kiri penonton.
  let outL = 8;
  let outR = 8;
  let frontL = false;
  let frontR = false;
  if (pose === "wave") {
    outR = 148 + wave;
  } else if (pose === "point") {
    outL = 156;
  } else if (pose === "hold") {
    outL = -14;
    outR = -14;
  }

  // Lengan yang diangkat keluar dari tepi tudung supaya kelihatan jelas.
  const anchorL = outL > 90 ? { x: 128, y: 478 } : SHOULDER_L;
  const anchorR = outR > 90 ? { x: 472, y: 478 } : SHOULDER_R;
  const armTf = (s: { x: number; y: number }, out: number, mirror: boolean) =>
    `translate(${s.x} ${s.y}) ${mirror ? "scale(-1 1)" : ""} rotate(${out})`;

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
          <radialGradient id={`${id}-khimar`} cx="0.36" cy="0.2" r="0.95">
            <stop offset="0" stopColor={K.maroon.light} />
            <stop offset="0.4" stopColor={K.maroon.mid} />
            <stop offset="0.8" stopColor={K.maroon.dark} />
            <stop offset="1" stopColor={K.maroon.deep} />
          </radialGradient>
          <radialGradient id={`${id}-niqab`} cx="0.34" cy="0.28" r="0.9">
            <stop offset="0" stopColor="#2A2B34" />
            <stop offset="0.5" stopColor={K.black.mid} />
            <stop offset="1" stopColor="#040406" />
          </radialGradient>
          <linearGradient id={`${id}-ao`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0.55" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFC0CE" stopOpacity="0" />
            <stop offset="1" stopColor="#FFC0CE" stopOpacity="0.55" />
          </linearGradient>
          <clipPath id={`${id}-khimarClip`}>
            <path d="M300 92 C415 92 495 170 495 272 C495 345 512 410 482 480 C452 552 376 622 300 688 C224 622 148 552 118 480 C88 410 105 345 105 272 C105 170 185 92 300 92 Z" />
          </clipPath>
        </defs>

        <g transform={`translate(0 ${bob}) rotate(${sway} 300 860)`}>
          {/* bayang tanah */}
          <ellipse cx="300" cy="866" rx="178" ry="24" fill="#000" opacity="0.5" filter={`url(#${id}-b10)`} />
          {/* kasut kecil */}
          <ellipse cx="246" cy="872" rx="40" ry="15" fill="#1B1C22" />
          <ellipse cx="354" cy="872" rx="40" ry="15" fill="#1B1C22" />
          <ellipse cx="236" cy="868" rx="16" ry="5" fill="#fff" opacity="0.18" />
          {/* abaya hitam */}
          <path d="M205 505 C195 610 168 740 138 846 C232 884 368 884 462 846 C432 740 405 610 395 505 Z" fill={`url(#${id}-abaya)`} />
          <path d="M214 700 C250 730 350 730 386 700" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="8" filter={`url(#${id}-b4)`} />
          <path d="M150 840 C240 872 360 872 450 840" fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="5" filter={`url(#${id}-b4)`} />

          {/* lengan di belakang tudung */}
          {!frontL && (
            <g transform={armTf(anchorL, outL, false)}>
              <Arm id={id} />
            </g>
          )}
          {!frontR && (
            <g transform={armTf(anchorR, outR, true)}>
              <Arm id={id} />
            </g>
          )}

          {/* tudung meroon panjang */}
          <path
            d="M300 92 C415 92 495 170 495 272 C495 345 512 410 482 480 C452 552 376 622 300 688 C224 622 148 552 118 480 C88 410 105 345 105 272 C105 170 185 92 300 92 Z"
            fill={`url(#${id}-khimar)`}
          />
          <g clipPath={`url(#${id}-khimarClip)`}>
            {/* lipatan kain */}
            <path d="M162 320 C146 400 178 490 236 570" fill="none" stroke={K.maroon.deep} strokeOpacity="0.5" strokeWidth="14" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            <path d="M438 320 C454 400 422 490 364 570" fill="none" stroke={K.maroon.deep} strokeOpacity="0.55" strokeWidth="14" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            <path d="M300 500 C300 560 300 620 300 686" fill="none" stroke={K.maroon.deep} strokeOpacity="0.4" strokeWidth="10" strokeLinecap="round" filter={`url(#${id}-b6)`} />
            {/* kilauan 3D */}
            <ellipse cx="226" cy="150" rx="90" ry="40" transform="rotate(-24 226 150)" fill="#fff" opacity="0.28" filter={`url(#${id}-b10)`} />
            <ellipse cx="146" cy="400" rx="22" ry="80" transform="rotate(14 146 400)" fill="#fff" opacity="0.12" filter={`url(#${id}-b10)`} />
            {/* bayang bawah niqab ke dada */}
            <ellipse cx="300" cy="540" rx="150" ry="56" fill="#000" opacity="0.28" filter={`url(#${id}-b16)`} />
          </g>
          {/* cahaya tepi (rim) */}
          <path d="M492 262 C496 340 510 410 480 480 C454 548 382 616 306 686" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="5" strokeLinecap="round" filter={`url(#${id}-b4)`} />

          {/* niqab hitam: menutup seluruh muka, tiada ciri muka */}
          <path
            d="M176 268 C174 208 228 176 300 176 C372 176 426 208 424 268 C422 326 410 372 414 414 C418 452 424 492 420 522 Q300 552 180 522 C176 492 182 452 186 414 C190 372 178 326 176 268 Z"
            fill={`url(#${id}-niqab)`}
          />
          {/* jalur dahi niqab */}
          <path d="M176 268 C174 208 228 176 300 176 C372 176 426 208 424 268 C392 236 346 226 300 226 C254 226 208 236 176 268 Z" fill="#0B0B10" />
          <path d="M180 266 C212 240 256 230 300 230 C344 230 388 240 420 266" fill="none" stroke="#3A3B46" strokeWidth="3" strokeOpacity="0.8" />
          {/* bayang tudung ke atas niqab */}
          <path d="M176 268 C174 208 228 176 300 176 C372 176 426 208 424 268 C420 300 420 310 416 328 C350 292 250 292 184 328 C180 310 178 290 176 268 Z" fill={`url(#${id}-ao)`} opacity="0.65" />
          {/* kilau lembut pipi (kain menutup, bukan muka) */}
          <ellipse cx="232" cy="338" rx="30" ry="40" fill="#fff" opacity="0.10" filter={`url(#${id}-b10)`} />
          <ellipse cx="368" cy="338" rx="26" ry="36" fill="#fff" opacity="0.06" filter={`url(#${id}-b10)`} />
          {/* lipatan & kilau kain niqab */}
          <path d="M224 300 C216 360 224 420 238 484" fill="none" stroke="#4A4B58" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
          <path d="M300 380 C300 430 300 480 300 540" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" filter={`url(#${id}-b4)`} />
          <path d="M416 270 C412 350 424 440 424 512" fill="none" stroke="#9EC6E8" strokeOpacity="0.28" strokeWidth="4" strokeLinecap="round" filter={`url(#${id}-b4)`} />
          <path d="M182 522 Q300 552 418 522" fill="none" stroke="#3C3D49" strokeWidth="4" strokeOpacity="0.8" strokeLinecap="round" />

          {/* lengan di hadapan (angkat tangan) */}
          {frontL && (
            <g transform={armTf(anchorL, outL, false)}>
              <Arm id={id} />
            </g>
          )}
          {frontR && (
            <g transform={armTf(anchorR, outR, true)}>
              <Arm id={id} />
            </g>
          )}
        </g>
      </svg>
      {hold && (
        <div
          style={{
            position: "absolute",
            left: 300 * k,
            top: (702 + bob) * k,
            transform: "translate(-50%,-50%)",
          }}
        >
          {hold}
        </div>
      )}
    </div>
  );
};

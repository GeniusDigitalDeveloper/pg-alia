import React from "react";
import { colors, fonts } from "../theme";

// Ikon ringkas gaya kolaj kertas (tanpa karakter/manusia). Semua berpusat dalam kotak size x size.
type I = { size?: number };

export const GoldBar: React.FC<{ width?: number }> = ({ width = 170 }) => (
  <svg width={width} height={width * 0.58} viewBox="0 0 170 98">
    <polygon points="34,0 136,0 170,46 0,46" fill="#F4D98A" />
    <polygon points="0,46 170,46 170,98 0,98" fill="#D9A93E" />
    <polygon points="34,0 136,0 150,20 20,20" fill="#FBEBB8" opacity="0.7" />
    <rect x="14" y="58" width="60" height="8" rx="4" fill="#F4D98A" opacity="0.8" />
  </svg>
);

export const Briefcase: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <path d="M46 40 V28 a8 8 0 0 1 8 -8 h22 a8 8 0 0 1 8 8 V40" fill="none" stroke={colors.green} strokeWidth="9" />
    <rect x="12" y="40" width="106" height="72" rx="10" fill={colors.green} />
    <rect x="12" y="68" width="106" height="8" fill={colors.sage} />
    <rect x="56" y="62" width="18" height="22" rx="4" fill={colors.mustard} />
  </svg>
);

export const MoneyNote: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <g transform="rotate(-6 65 65)">
      <rect x="6" y="28" width="118" height="74" rx="8" fill={colors.sage} stroke={colors.green} strokeWidth="5" />
      <circle cx="65" cy="65" r="20" fill="none" stroke={colors.green} strokeWidth="5" />
      <text x="65" y="73" textAnchor="middle" fontFamily={fonts.sans} fontWeight={700} fontSize="22" fill={colors.green}>
        RM
      </text>
    </g>
  </svg>
);

export const Bank: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <polygon points="65,12 120,46 10,46" fill={colors.green} />
    {[22, 48, 74, 100].map((x) => (
      <rect key={x} x={x} y="54" width="14" height="46" fill={colors.sage} />
    ))}
    <rect x="10" y="104" width="110" height="14" rx="3" fill={colors.green} />
    <circle cx="65" cy="32" r="6" fill={colors.mustard} />
  </svg>
);

export const Bag: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <path d="M44 48 V36 a21 21 0 0 1 42 0 V48" fill="none" stroke={colors.terracotta} strokeWidth="9" />
    <path d="M20 44 H110 L118 116 H12 Z" fill={colors.terracotta} />
    <circle cx="47" cy="56" r="5" fill={colors.paper} />
    <circle cx="83" cy="56" r="5" fill={colors.paper} />
  </svg>
);

export const Cart: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <path d="M6 20 H26 L40 78 H102 L116 38 H32" fill="none" stroke={colors.terracotta} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
    <circle cx="48" cy="102" r="10" fill={colors.terracotta} />
    <circle cx="94" cy="102" r="10" fill={colors.terracotta} />
  </svg>
);

export const Sparkle: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <path d="M65 8 L78 52 L122 65 L78 78 L65 122 L52 78 L8 65 L52 52 Z" fill={colors.mustard} />
  </svg>
);

export const Chat: React.FC<I> = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 150 150">
    <path d="M18 20 H132 a10 10 0 0 1 10 10 V98 a10 10 0 0 1 -10 10 H70 L40 134 V108 H18 a10 10 0 0 1 -10 -10 V30 a10 10 0 0 1 10 -10 Z" fill={colors.mustard} />
    {[48, 75, 102].map((x) => (
      <circle key={x} cx={x} cy="64" r="8" fill={colors.paper} />
    ))}
  </svg>
);

export const Check: React.FC<I> = ({ size = 90 }) => (
  <svg width={size} height={size} viewBox="0 0 90 90">
    <circle cx="45" cy="45" r="40" fill={colors.green} />
    <path d="M24 46 L40 62 L68 30" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Cross: React.FC<I> = ({ size = 90 }) => (
  <svg width={size} height={size} viewBox="0 0 90 90">
    <circle cx="45" cy="45" r="40" fill={colors.terracotta} />
    <path d="M28 28 L62 62 M62 28 L28 62" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

export const Question: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <circle cx="65" cy="65" r="58" fill={colors.terracotta} />
    <text x="65" y="94" textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize="90" fill="#fff">
      ?
    </text>
  </svg>
);

export const Envelope: React.FC<I> = ({ size = 130 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130">
    <rect x="8" y="26" width="114" height="80" rx="10" fill="#fff" />
    <path d="M8 36 L65 76 L122 36" fill="none" stroke={colors.terracotta} strokeWidth="8" strokeLinejoin="round" />
  </svg>
);

export const Loop: React.FC<I & { rot?: number }> = ({ size = 260, rot = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 130 130" style={{ transform: `rotate(${rot}deg)` }}>
    <path d="M104 50 A42 42 0 1 0 108 74" fill="none" stroke={colors.green} strokeWidth="12" strokeLinecap="round" />
    <path d="M108 22 L106 52 L78 46" fill="none" stroke={colors.green} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const UpArrow: React.FC<I> = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 90 V16 M20 44 L50 14 L80 44" fill="none" stroke={colors.green} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Smile: React.FC<I> = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="44" fill={colors.mustard} />
    <circle cx="35" cy="42" r="6" fill={colors.ink} />
    <circle cx="65" cy="42" r="6" fill={colors.ink} />
    <path d="M28 60 Q50 84 72 60" fill="none" stroke={colors.ink} strokeWidth="7" strokeLinecap="round" />
  </svg>
);

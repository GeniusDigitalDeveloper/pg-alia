// Palet dan tipografi gaya kolaj kertas. Ubah di sini untuk tukar rupa semua video.
export const colors = {
  bg: "#E8E5DB",
  bgStripe: "#EEEBE3",
  paper: "#F6F5F0",
  ink: "#272725",
  inkSoft: "#5B5A55",
  green: "#476652",
  greenText: "#466652",
  mustard: "#D9A93E",
  sage: "#93AE94",
  terracotta: "#C96A53",
  kicker: "#C4664D",
  number: "#E4DCC6",
  tape: "rgba(239, 226, 180, 0.85)",
  skin: "#EFC9A8",
  cap: "#232323",
  white: "#FFFFFF",
  muted: "#BDB9AE",
};

export const fonts = {
  serif: '"Playfair Display", Georgia, serif',
  sans: '"Poppins", "Helvetica Neue", Arial, sans-serif',
};

// Gaya subtitle ucapan tetap pg-alia (ikut gaya edit video rujukan ustaz, Dis 2026):
// Poppins Bold 700, PUTIH, outline hitam tebal, huruf rapat, tengah, ~75% tinggi skrin, tanpa latar.
// ==frasa== = sorot kuning. *perkataan* = Inggeris italic. Arab = Traditional Arabic (regular).
export const subtitle = {
  family: '"Poppins", "Helvetica Neue", Arial, sans-serif',
  weight: 700,
  color: "#FFFFFF",
  highlight: "#FFCE45",
  strokeColor: "#111111",
  stroke: 10,
  size: 62,
  letterSpacing: -1.5,
  lineHeight: 1.15,
  top: 1380,
  maxWidth: 940,
  arabic: { family: '"Traditional Arabic", "Amiri", serif', weight: 400 },
};

// Gaya tajuk hook (video rujukan): Poppins ExtraBold huruf besar, baris 1 putih, baris 2 kuning, outline hitam.
export const hookTitle = {
  weight: 800,
  size: 64,
  white: "#FFFFFF",
  yellow: "#FFCE45",
  strokeColor: "#111111",
  stroke: 9,
  letterSpacing: -1,
};

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
};

export const theme = {
  bg: "#0B1020",
  fg: "#FFFFFF",
  accent: "#FFB400",
  accent2: "#3DDC97",
  muted: "#8A93A8",
  font: "Inter, 'Segoe UI', system-ui, sans-serif",
};
export const FPS = 30;

// Gaya subtitle tetap (ucapan user sahaja; bukan font infografik). Lihat skill video-subtitle-style.
export const subtitle = {
  family: "Poppins",
  weight: 700, // Bold
  color: "#FFFFFF", // putih
  highlight: "#FFCE45", // sorot kuning
  strokeColor: "#111111", // outline hitam tebal
  stroke: 10,
  size: 62,
  letterSpacing: -1.5,
  bottom: 480, // ~75% tinggi skrin
  englishItalic: true,
  // Arab: Traditional Arabic, regular, tanpa bold/italic, warna sama
  arabic: {family: "'Traditional Arabic'", fallback: "Amiri", weight: 400, size: 72},
};

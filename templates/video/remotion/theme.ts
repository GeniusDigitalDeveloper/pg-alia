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
  weight: 600, // SemiBold, bukan Bold
  color: "#FFD60A", // kuning (iOS system yellow)
  // Latar kaca silver gaya iOS, overlay ~50% + blur
  glass: {background: "rgba(199, 199, 204, 0.5)", blur: 24, border: "1px solid rgba(255, 255, 255, 0.55)", radius: 999},
  textShadow: "0 1px 2px rgba(0, 0, 0, 0.55), 0 0 1px rgba(0, 0, 0, 0.7)",
  strokeColor: "#0B1020",
  stroke: 5,
  size: 64,
  bottom: 260, // safe zone bawah
  englishItalic: true,
  // Arab: Traditional Arabic, regular, tanpa bold/italic, warna sama
  arabic: {family: "'Traditional Arabic'", fallback: "Amiri", weight: 400, size: 72},
};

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

// Gaya subtitle ucapan tetap (ikut IbnuYazidProject, skill video-subtitle-style):
// Poppins SemiBold 600, teks KUNING #FFD60A (iOS system yellow), Inggeris italic (*perkataan*),
// Arab = Traditional Arabic (regular, tanpa bold/italic), Amiri sebagai fallback.
// Latar: kaca silver gaya iOS, overlay ~50% dengan blur.
export const subtitle = {
  family: '"Poppins", "Helvetica Neue", Arial, sans-serif',
  weight: 600,
  color: "#FFD60A",
  strokeColor: "#0B1020",
  stroke: 5,
  // Kaca silver iOS (overlay 50%)
  glass: {
    background: "rgba(199, 199, 204, 0.5)",
    blur: 24,
    border: "1px solid rgba(255, 255, 255, 0.55)",
    highlight: "inset 0 1px 0 rgba(255, 255, 255, 0.6)",
    shadow: "0 10px 30px rgba(0, 0, 0, 0.18)",
  },
  // Bayang gelap nipis supaya kuning jelas di atas kaca silver
  textShadow: "0 1px 2px rgba(0, 0, 0, 0.55), 0 0 1px rgba(0, 0, 0, 0.7)",
  arabic: { family: '"Traditional Arabic", "Amiri", serif', weight: 400 },
};

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
};

// Data video "Cara Simpan Emas PG" (preview). Masa dalam saat, relatif kepada permulaan klip preview.
// Klip diambil dari raw pada 40.22s hingga 56.00s (ayat "Asingkan duit simpanan..." hingga "...tidak mudah boros").
// Suara asal tidak diubah laju dan tidak dipotong tengah ayat.
export const FPS = 30;
export const CLIP_START_SEC = 40.22;
export const PREVIEW_FRAMES = 474; // 15.8s
export const sec = (s: number) => Math.round(s * FPS);

// Cutaway infografik (langkah) masuk/keluar.
export const CUTAWAY_IN = 0.35;
export const CUTAWAY_OUT = 8.15;

// Sari kata ucapan: ==sorot kuning==, ikut ayat dalam raw.
export const SUBS: { from: number; to: number; text: string }[] = [
  { from: 0.1, to: 1.25, text: "Asingkan duit ==simpanan==" },
  { from: 1.28, to: 3.66, text: "terlebih dahulu setiap kali kita ==gaji==" },
  { from: 3.75, to: 5.86, text: "Kalau sesuai dengan matlamat dan kemampuan" },
  { from: 5.96, to: 8.1, text: "Tukarkan sebahagian kepada ==emas==" },
  { from: 8.23, to: 9.9, text: "Emas bukan sahaja membantu" },
  { from: 9.93, to: 11.45, text: "kita mempelbagaikan ==simpanan==" },
  { from: 11.54, to: 13.85, text: "Malah boleh membantu kita lebih ==berdisiplin==" },
  { from: 13.94, to: 15.6, text: "Supaya tidak mudah ==boros==" },
];

// SFX: pop (label utama), tick (halus), whoosh (tukar bahagian). Tak setiap teks ada SFX.
export const SFX: { t: number; kind: "pop" | "tick" | "whoosh"; vol: number }[] = [
  { t: 0.28, kind: "whoosh", vol: 0.9 },
  { t: 0.75, kind: "pop", vol: 0.35 },
  { t: 2.45, kind: "tick", vol: 0.25 },
  { t: 4.5, kind: "tick", vol: 0.25 },
  { t: 5.25, kind: "tick", vol: 0.25 },
  { t: 6.0, kind: "pop", vol: 0.35 },
  { t: 8.05, kind: "whoosh", vol: 0.9 },
  { t: 8.3, kind: "pop", vol: 0.35 },
];

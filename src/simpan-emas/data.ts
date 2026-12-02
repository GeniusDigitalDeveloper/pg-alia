// Video "Cara Simpan Emas PG": 100% infografik Remotion + suara asal dari raw (tiada footage, tiada karakter).
// Semua masa cue ditulis dalam SAAT RAW ASAL (selari dengan transkrip), kemudian dipetakan oleh T()
// kepada garis masa baharu selepas jeda panjang diketatkan (skrip scripts/build-simpan-emas-audio.py).
export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);

// Bahagian senyap yang dibuang daripada raw (saat raw asal). Dijana oleh skrip audio.
export const CUTS: [number, number][] = [
  [12.732, 12.963],
  [24.21, 24.482],
  [40.056, 40.247],
  [55.925, 56.306],
  [62.306, 62.62],
];
export const RAW_END = 67.0;

/** Masa raw asal -> masa garis masa baharu (saat). */
export const T = (o: number) => {
  let r = o;
  for (const [a, b] of CUTS) {
    if (o >= b) r -= b - a;
    else if (o > a) r -= o - a;
  }
  return r;
};
export const TOTAL_SEC = T(RAW_END);
export const TOTAL_FRAMES = Math.ceil(TOTAL_SEC * FPS) + 1;
/** Masa raw asal -> frame. */
export const F = (o: number) => sec(T(o));

// Babak: `from` = masa ucapan mula (raw). Babak masuk 0.3s sebelum `from` (tolak sebelah).
export const SCENES = {
  hook: 0.14,
  komen: 9.34,
  banding: 13.04,
  ubah: 20.77,
  tergoda: 24.56,
  gram: 30.77,
  langkah: 40.32,
  faedah: 48.45,
  soalan: 56.38,
  cta: 62.69,
} as const;
export const SCENE_END = RAW_END;

// Sari kata ucapan (raw asal): ==sorot kuning==. Ikut apa yang dicakap dalam raw.
export const SUBS: { from: number; to: number; text: string }[] = [
  { from: 0.14, to: 1.7, text: "Saya nak tanya satu ==soalan==" },
  { from: 1.96, to: 3.75, text: "Siapa dekat sini dah bekerja" },
  { from: 3.8, to: 5.98, text: "Setiap bulan ada ==gaji== masuk" },
  { from: 6.35, to: 7.45, text: "Tapi bila hujung bulan" },
  { from: 7.55, to: 9.18, text: "==tertanya-tanya==, duit pergi mana ya?" },
  { from: 9.34, to: 10.18, text: "Okey," },
  { from: 10.35, to: 12.66, text: "cuba komen saya kalau pernah rasa macam ni" },
  { from: 13.04, to: 16.39, text: "Sebenarnya masalah kita bukan tak cukup ==pendapatan==" },
  { from: 16.78, to: 17.15, text: "Tapi" },
  { from: 17.31, to: 20.62, text: "kita belum jumpa ==cara menyimpan== yang sesuai dengan diri kita" },
  { from: 20.77, to: 22.23, text: "Kalau selalu jadi macam ni" },
  { from: 22.64, to: 24.14, text: "cuba ==ubah cara== kita menyimpan" },
  { from: 24.56, to: 25.81, text: "Bila ada duit dalam bank" },
  { from: 26.0, to: 27.7, text: "kita mudah ==tergoda== nak berbelanja" },
  { from: 27.75, to: 30.53, text: "Nampak barang menarik sikit, terus langsung nak beli" },
  { from: 30.77, to: 32.9, text: "Tapi bila kita mula menyimpan ==emas==" },
  { from: 32.95, to: 36.05, text: "kita jadi lebih bersemangat nak kumpul ==gram demi gram==" },
  { from: 36.18, to: 38.12, text: "Lagi banyak kita kumpul, lagi ==seronok==" },
  { from: 38.27, to: 39.98, text: "kita tengok simpanan yang ==bertambah==" },
  { from: 40.32, to: 41.45, text: "Asingkan duit ==simpanan==" },
  { from: 41.5, to: 43.9, text: "terlebih dahulu setiap kali kita ==gaji==" },
  { from: 43.97, to: 46.05, text: "Kalau sesuai dengan matlamat dan kemampuan" },
  { from: 46.18, to: 48.3, text: "Tukarkan sebahagian kepada ==emas==" },
  { from: 48.45, to: 50.1, text: "Emas bukan sahaja membantu" },
  { from: 50.15, to: 51.62, text: "kita mempelbagaikan ==simpanan==" },
  { from: 51.75, to: 54.04, text: "Malah boleh membantu kita lebih ==berdisiplin==" },
  { from: 54.16, to: 55.85, text: "Supaya tidak mudah ==boros==" },
  { from: 56.38, to: 57.67, text: "Saya nak tanya ==tuan puan==" },
  { from: 57.84, to: 58.89, text: "Kalau ada duit lebih" },
  { from: 59.05, to: 62.23, text: "tuan puan jenis suka ==berbelanja== atau suka ==kumpul simpanan==?" },
  { from: 62.69, to: 64.6, text: "Kalau nak belajar cara menyimpan ==emas==" },
  { from: 64.7, to: 66.94, text: "==DM== saya, InsyaAllah saya bantu sebaiknya" },
];

// SFX (masa raw asal). pop = label utama, tick = angka/langkah halus, whoosh = tukar bahagian.
const sceneStarts = Object.values(SCENES);
export const SFX: { t: number; kind: "pop" | "tick" | "whoosh"; vol: number }[] = [
  ...sceneStarts.slice(1).map((s) => ({ t: s - 0.3, kind: "whoosh" as const, vol: 0.8 })),
  ...[1.96, 6.4, 9.4, 17.4, 22.64, 31.0, 40.4, 46.2, 48.5, 64.75].map((t) => ({ t, kind: "pop" as const, vol: 0.3 })),
  ...[3.8, 13.1, 24.7, 26.0, 27.8, 29.3, 33.4, 33.9, 34.4, 34.9, 35.4, 35.9, 36.2, 38.3, 42.65, 44.72, 45.47, 50.35, 53.0, 54.4, 59.7, 61.0].map(
    (t) => ({ t, kind: "tick" as const, vol: 0.2 }),
  ),
];

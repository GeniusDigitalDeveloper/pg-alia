// Gaya "Cerita 2D bandingan" (dari video rujukan ustaz, Dis 2026):
// dua watak, skrin belah pink/hijau, kad kiraan, lencana bulan, carta bar, penutup gelap berkilau + CTA.
import type { CharacterLook } from "../components/Character";

export type Side = { name: string; look?: CharacterLook; label?: string; mood?: "happy" | "sad" };

export type Cerita2DScene =
  // Pembuka: tajuk hook 2 baris (putih + kuning) atas bilik, dua watak.
  | { type: "hook"; line1: string; line2?: string; left: Side; right: Side }
  // Skrin belah: kiri pink, kanan hijau, label bawah setiap watak.
  | { type: "split"; left: Side; right: Side }
  // Babak malam (masalah): kad notis di atas, watak sedih.
  | { type: "night"; note?: { small: string; big: string }; left?: Side; right?: Side }
  // Kad kiraan: baris muncul satu demi satu, baris terakhir boleh disorot.
  | { type: "calc"; title: string; rows: { label: string; value: string; accent?: boolean }[] }
  // Bandingan ikut masa: lencana merah + dua lajur nilai.
  | {
      type: "compare";
      badge: string;
      left: { name: string; rows: { label: string; value: string }[] };
      right: { name: string; rows: { label: string; value: string }[] };
    }
  // Carta bar menurun/menaik + jumlah.
  | { type: "chart"; title: string; values: number[]; total?: string }
  // Kad hitam teks besar lompat masa: "X BULAN / KEMUDIAN".
  | { type: "card"; line1: string; line2?: string }
  // Watak bercakap dengan gelembung.
  | { type: "quote"; text: string; left: Side; right?: Side }
  // Penutup: latar gelap berkilau, teks putih + sorot kuning, butang CTA.
  | { type: "end"; line1: string; highlight: string; cta: string };

export type Cerita2DBeat = {
  scene: Cerita2DScene;
  // Sari kata ucapan (gaya tetap pg-alia). ==frasa== = kuning.
  subtitle?: string;
  duration: number; // saat
};

export type Cerita2DSpec = { id: string; beats: Cerita2DBeat[] };

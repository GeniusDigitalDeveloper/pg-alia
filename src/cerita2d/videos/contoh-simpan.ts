import type { Cerita2DSpec } from "../types";

// Contoh demo gaya Cerita 2D. Tukar isi ikut topik ustaz (jangan reka fakta/angka sebenar).
export const contohSimpan: Cerita2DSpec = {
  id: "contoh-cerita-2d",
  beats: [
    {
      scene: {
        type: "hook",
        line1: "GAJI SAMA RM3,000",
        line2: "NASIB LAIN HUJUNG BULAN",
        left: { name: "Ali", look: { variant: "kopiah", shirt: "#2F4A8A" } },
        right: { name: "Abu", look: { variant: "kopiah", shirt: "#3FA066" } },
      },
      subtitle: "Gaji sama-sama RM3,000.",
      duration: 3,
    },
    {
      scene: {
        type: "split",
        left: { name: "Ali", label: "Belanja dulu", look: { variant: "kopiah", shirt: "#2F4A8A" } },
        right: { name: "Abu", label: "Simpan dulu", look: { variant: "kopiah", shirt: "#3FA066" } },
      },
      subtitle: "Ali belanja dulu, Abu ==simpan dulu.==",
      duration: 3,
    },
    {
      scene: {
        type: "calc",
        title: "Kiraan mudah",
        rows: [
          { label: "Simpan 10% sebulan", value: "RM300" },
          { label: "Setahun", value: "RM3,600" },
          { label: "5 tahun", value: "RM18,000", accent: true },
        ],
      },
      subtitle: "Simpan RM300 sebulan, *actually* dah banyak.",
      duration: 4,
    },
    {
      scene: {
        type: "compare",
        badge: "Tahun 5",
        left: { name: "Ali", rows: [{ label: "Simpanan", value: "RM0" }] },
        right: { name: "Abu", rows: [{ label: "Simpanan", value: "RM18,000" }] },
      },
      subtitle: "Lima tahun kemudian, bezanya jauh.",
      duration: 3,
    },
    { scene: { type: "chart", title: "Simpanan Abu", values: [3600, 7200, 10800, 14400, 18000], total: "Total RM18,000" }, subtitle: "Naik sikit demi sikit.", duration: 3.5 },
    { scene: { type: "card", line1: "5 TAHUN", line2: "KEMUDIAN" }, duration: 1.5 },
    {
      scene: { type: "quote", text: "\"Simpan dulu, baru belanja.\"", left: { name: "Abu", look: { variant: "kopiah", shirt: "#3FA066" } } },
      subtitle: "\"Simpan dulu, baru belanja.\"",
      duration: 3,
    },
    { scene: { type: "end", line1: "Mula simpan hari ini", highlight: "sikit demi sikit", cta: "Komen \"SIMPAN\"" }, duration: 3.5 },
  ],
};

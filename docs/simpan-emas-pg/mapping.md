# Cara Simpan Emas PG — transkrip dan mapping (menunggu approve ustaz)

Sumber: `public/raw/simpan-emas-pg.mp4` (720x1280, 30fps, 67.2s, Drive file `1R2liZmNW-k4Cqz1IAEOMEiwO5U0K9YNp`).
Transkrip penuh dengan timestamp perkataan: `transcript.json` (faster-whisper small, `scripts/transcribe-faster-whisper.py`).
Perkataan bertanda ⚠️ masih tekaan. Ustaz sahkan: "tompuan" = tuan puan; ikut apa yang dicakap dalam raw.

## Transkrip
| Masa | Ayat |
|---|---|
| 0.00–1.54 | Saya nak tanya satu soalan |
| 1.54–3.56 | Siapa dekat sini dah bekerja |
| 3.56–5.44 | Setiap bulan ada gaji masuk |
| 6.02–9.16 | Tapi bila hujung bulan ⚠️"tanya-tanya", duit bagaimana ya? |
| 9.64–12.68 | Okey, cuba komen ⚠️(kat) saya kalau pernah rasa macam ni |
| 12.68–16.12 | Sebenarnya masalah kita bukan tak cukup pendapatan |
| 16.12–20.24 | Tapi kita belum jumpa cara menyimpan yang sesuai dengan diri kita |
| 20.24–24.04 | Kalau selalu jadi macam ni, cuba ubah cara kita menyimpan |
| 24.04–27.56 | Bila ada duit dalam bank, kita mudah tergoda nak berbelanja |
| 27.56–30.36 | Nampak barang menarik sikit, terus selalu nak beli |
| 30.36–35.70 | Tapi bila kita mula menyimpan emas, kita jadi lebih bersemangat nak kumpul gram demi gram |
| 35.70–40.00 | Lagi banyak kita kumpul, lagi seronok. Kita tengok simpanan yang bertambah |
| 40.00–43.38 | Asingkan duit simpanan terlebih dahulu setiap kali kita gaji |
| 43.38–48.20 | Kalau sesuai dengan matlamat dan kemampuan, tukarkan sebahagian kepada emas |
| 48.20–54.34 | Emas bukan sahaja membantu kita mempelbagaikan simpanan, malah boleh membantu kita lebih ⚠️berdisiplin (tekaan; raw: "berisi plane") |
| 54.34–55.84 | Supaya tidak mudah boros |
| 55.84–62.16 | Saya nak tanya tuan puan: kalau ada duit lebih, tuan puan jenis suka berbelanja atau suka kumpul simpanan? |
| 62.16–66.78 | Kalau nak belajar cara mula menyimpan emas, DM saya, InsyaAllah saya bantu sebaiknya |

## Mapping timestamp → ayat → infografik
Tiada angka dalam ayat; tiada angka atau fakta direka. VO asal terus jalan dalam semua cutaway.

| # | Masa | Visual | Bentuk |
|---|---|---|---|
| 1 | 0–9 | "GAJI MASUK" → anak panah → "HUJUNG BULAN: DUIT KE MANA?" | Overlay |
| 2 | 12.7–20.2 | ✗ "Tak cukup pendapatan" lawan ✓ "Belum jumpa cara simpan yang sesuai" | Cutaway |
| 3 | 24–30.4 | Ikon bank → anak panah → troli, label "Mudah tergoda" | Overlay |
| 4 | 30.4–40 | Blok emas disusun satu demi satu (tanpa nombor), "Gram demi gram" | Cutaway |
| 5 | 40–48.2 | ① Gaji masuk → ② Asingkan simpanan dulu → ③ Tukar sebahagian kepada emas | Cutaway |
| 6 | 48.2–55.8 | "Pelbagaikan simpanan", "Lebih ⚠️", "Tak mudah boros" | Overlay |
| 7 | 57–62 | "Suka berbelanja" / "Suka kumpul simpanan" | Overlay |
| 8 | 62–66.8 | "DM untuk mula simpan emas" | Overlay |

## Rancangan
- Jeda antara ayat sahaja diketatkan (>0.3s jadi ~0.15s), tiada potong tengah ayat, tiada ubah kelajuan. Jeda: 12.66s, 24.14s, 55.85s.
- Bersihkan suara (hiss ringan, seragam kelantangan), muzik latar lembut dengan ducking.
- SFX: soft pop (label utama), tick halus (langkah ①②③), whoosh pendek (tukar bahagian).
- Preview dicadang 40.0–53.5s: cutaway #5 + overlay #6. Jangan render final.
- Raw ada teks terbakar kiri atas pada frame awal ("Dah lama kerja / Tapi / Simpanan masih tiada"): menunggu keputusan ustaz.

## Preview 15.8s (komposisi `simpan-emas-preview`, raw 40.22–56.00s)
Ustaz arah teruskan tanpa banyak soalan, jadi tekaan terbaik dipakai dan dibaiki kemudian jika silap.

| Masa preview | Babak | Teknik | Teks / visual | Audio / SFX |
|---|---|---|---|---|
| 0.0–0.35 | Footage | Sari kata | "Asingkan duit ==simpanan==" | VO asal |
| 0.35–8.15 | Cutaway langkah (kolaj kertas) | Slide masuk, fade+slide kad | Kicker "Cara simpan emas"; kad 1 "Asingkan duit simpanan terlebih dahulu" + tag "SETIAP KALI GAJI"; "Kalau sesuai dengan" → chip "Matlamat", "Kemampuan"; kad 2 "Tukarkan sebahagian kepada emas" + ikon emas | whoosh 0.28, pop 0.75, tick 2.45/4.5/5.25, pop 6.0 |
| 8.15–15.6 | Footage + overlay label | Fade+slide, Poppins Bold biru air | "EMAS" + ikon, → "Pelbagaikan simpanan" (9.95), → "Lebih berdisiplin" (11.6), → "Tak mudah boros" (14.0) | whoosh 8.05, pop 8.3 |
| 0–15.8 | Sari kata | Gaya tetap | Poppins Bold putih outline hitam, sorot kuning | VO dibersihkan (-14 LUFS), muzik ambient jauh di bawah |

Kod: `src/simpan-emas/`. Audio: `public/audio/`. Render draf: `npx remotion render src/index.ts simpan-emas-preview out/simpan-emas-preview.mp4 --scale=0.5 --crf=26`.

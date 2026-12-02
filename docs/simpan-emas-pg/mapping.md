# Cara Simpan Emas PG: transkrip dan storyboard akhir

Sumber: `public/raw/simpan-emas-pg.mp4` (67.2s). **Hanya suara asal dipakai**; tiada footage dan tiada karakter.
Video 100% infografik Remotion 9:16: komposisi `simpan-emas` dalam `src/simpan-emas/`.
Transkrip: `transcript-medium.json` (faster-whisper medium, lebih tepat) dan `transcript.json` (small).
Ustaz sahkan: "tompuan" / "tuan-tuan" dalam raw = **tuan puan**.

## Transkrip (medium, masa raw asal)
| Masa | Ayat |
|---|---|
| 0–5.7 | Saya nak tanya satu soalan. Siapa dekat sini dah bekerja, setiap bulan ada gaji masuk. |
| 6.1–9.3 | Tapi bila hujung bulan, tertanya-tanya, duit pergi mana ya? |
| 9.8–12.7 | Okey, cuba komen saya kalau pernah rasa macam ni. |
| 13.3–20.4 | Sebenarnya masalah kita bukan tak cukup pendapatan, tapi kita belum jumpa cara menyimpan yang sesuai dengan diri kita. |
| 20.8–24.2 | Kalau selalu jadi macam ni, cuba ubah cara kita menyimpan. |
| 24.2–30.2 | Bila ada duit dalam bank, kita mudah tergoda nak berbelanja. Nampak barang menarik sikit, terus langsung nak beli. |
| 30.8–35.8 | Tapi bila kita mula menyimpan emas, kita jadi lebih bersemangat nak kumpul gram demi gram. |
| 36.3–40.2 | Lagi banyak kita kumpul, lagi seronok kita tengok simpanan yang bertambah. |
| 40.4–43.9 | Asingkan duit simpanan terlebih dahulu setiap kali kita gaji. |
| 44.1–48.3 | Kalau sesuai dengan matlamat dan kemampuan, tukarkan sebahagian kepada emas. |
| 48.3–56.2 | Emas bukan sahaja membantu kita mempelbagaikan simpanan, malah boleh membantu kita lebih berdisiplin supaya tidak mudah boros. |
| 56.5–62.5 | Saya nak tanya tuan puan, kalau ada duit lebih, tuan puan jenis suka berbelanja atau suka kumpul simpanan? |
| 62.7–66.9 | Kalau nak belajar cara menyimpan emas, DM saya, insyaAllah saya bantu sebaiknya. |

## Storyboard (masa raw asal; babak bertukar dengan slide + whoosh)
Tiada angka atau fakta direka. Semua teks infografik datang daripada ayat ustaz.

| Babak | Masa | Infografik | SFX |
|---|---|---|---|
| 1 Hook | 0.1–9.3 | "Satu soalan" → kad "Siapa dah bekerja?" → "Setiap bulan, gaji masuk" → anak panah → "Hujung bulan, duit pergi mana ya?" (ikon ?) | pop pada kad awal dan "?", tick pada gaji |
| 2 Komen | 9.3–13.0 | Kad bual "Komen kalau pernah rasa macam ni" | whoosh, pop |
| 3 Banding | 13.0–20.8 | ✗ "Tak cukup pendapatan" (dipotong) → ✓ "Belum jumpa cara menyimpan yang sesuai dengan diri kita" | tick, pop |
| 4 Ubah | 20.8–24.6 | Ikon pusing + "Kalau selalu jadi macam ni" → "Cuba ubah *cara kita menyimpan*" | pop |
| 5 Tergoda | 24.6–30.8 | Bank → "Mudah tergoda nak berbelanja"; "Nampak barang menarik" → "Terus nak beli" | tick |
| 6 Gram demi gram | 30.8–40.3 | "Mula simpan emas", enam jongkong emas disusun satu demi satu (tanpa nombor), "Lagi banyak kumpul, lagi seronok", "Simpanan bertambah" ↑ | pop, tick per jongkong |
| 7 Langkah | 40.3–48.5 | ① "Asingkan duit simpanan terlebih dahulu" (tag SETIAP KALI GAJI) → "Kalau sesuai dengan" chip Matlamat + Kemampuan → ② "Tukarkan sebahagian kepada emas" | pop, tick pada tag dan chip |
| 8 Faedah emas | 48.5–56.4 | "EMAS" + ikon; ✓ Mempelbagaikan simpanan, ✓ Lebih berdisiplin, ✓ Tidak mudah boros | pop, tick |
| 9 Soalan | 56.4–62.7 | "Tuan puan" → "Kalau ada duit lebih" → kad Suka berbelanja ATAU Suka kumpul simpanan | tick, pop |
| 10 CTA | 62.7–67.0 | "Nak belajar cara menyimpan emas?" → butang "DM saya" → "InsyaAllah saya bantu sebaiknya" | pop |

## Audio
- Suara asal dari raw, bukan ubah laju, tiada potong tengah ayat. Jeda panjang diketatkan kepada 0.15s di lima tempat (12.7s, 24.2s, 40.1s, 55.9s, 62.3s): jumlah 1.4s dibuang, tempoh akhir 65.6s.
- VO dibersihkan (hiss ringan, kompresi lembut), ~ -14 LUFS, had puncak. Muzik ambient lembut jauh di bawah suara.
- Skrip: `scripts/build-simpan-emas-audio.py` (jana `public/audio/vo-full.wav`, `music-full.wav`).

## Sari kata
Gaya tetap: Poppins Bold putih, outline hitam, sorot kuning `#FFCE45`, tanpa latar. Infografik guna gaya kolaj kertas projek.

## Perintah
```
npm run studio
npx remotion render src/index.ts simpan-emas out/simpan-emas-pg-final.mp4
```

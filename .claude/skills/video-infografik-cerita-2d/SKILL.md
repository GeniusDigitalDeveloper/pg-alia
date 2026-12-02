---
name: video-infografik-cerita-2d
description: Edit video infografik 9:16 gaya cerita 2D bandingan (dua watak/pilihan, skrin belah, kad kiraan, lencana masa, carta bar, cross-dissolve, penutup berkilau + CTA) dalam Remotion, untuk apa-apa topik. Guna bila ustaz minta video infografik bandingan A vs B, "cerita dua watak", atau gaya edit infografik cerita 2D.
---

# Video infografik cerita 2D bandingan

Rujukan teknik edit: `docs/analisis-gaya-infografik-cerita-2d.md` (rentak, peralihan E1–E4, animasi E5–E14, teks, palet).
Ini gaya edit sahaja; isi datang dari topik dan skrip ustaz.
Kod: `src/cerita2d/` (komposisi `Cerita2D`). Satu video = satu fail data dalam `src/cerita2d/videos/`,
daftar dalam `src/cerita2d/videos/index.ts`. Contoh: `contoh-simpan.ts` (id `contoh-cerita-2d`).

## Jenis babak (`scene.type`)
| type | Guna |
|---|---|
| `hook` | Tajuk 2 baris (putih + kuning) + dua watak dalam bilik |
| `split` | Skrin belah pink/hijau, label setiap watak |
| `night` | Babak masalah malam + kad notis angka merah |
| `calc` | Kad kiraan bertingkat, baris `accent` disorot |
| `compare` | Lencana masa (cth. "Tahun 2") + dua lajur nilai |
| `chart` | Carta bar tumbuh + jumlah |
| `card` | Kad hitam lompat masa ("X BULAN / KEMUDIAN") |
| `quote` | Gelembung petikan watak |
| `end` | Penutup gelap berbintang + sorot kuning + butang CTA |

Setiap beat: `{ scene, subtitle?, duration }`. Dalam `subtitle`: `==frasa==` = kuning, `*word*` = Inggeris italic.

## Langkah
1. Tulis skrip 8–15 beat (40–90 s): hook → dua pilihan → masalah → kiraan → masa berlalu → bukti → pengajaran → CTA; tunjuk jadual kepada ustaz. Jangan reka fakta, hukum atau angka.
2. Tulis data, `npm run typecheck`.
3. Preview frame kunci: `npx remotion still src/index.ts <id> out/f.png --frame=<n> --scale=0.5` + storyboard.
4. Render penuh hanya bila ustaz sebut "render": `npx remotion render src/index.ts <id> out/<id>.mp4`.

## Peraturan gaya
- Subtitle ucapan ikut skill `video-subtitle-style` (Poppins Bold putih, outline hitam).
- Warna watak kekal sepanjang video (kiri pink/merah = pilihan kurang baik, kanan hijau = pilihan baik).
- Merah untuk rugi/masalah, hijau untuk penyelesaian, kuning untuk sorot.
- Watak ilustrasi lebih cantik: jana imej dengan Higgsfield (sahkan kos kredit) dan guna `<Img>` dalam babak.

## Peralihan
Beat bertindih 15 frame (cross-dissolve, E1). Jangan tambah wipe/spin; kekalkan edit tenang.

---
name: video-subtitle-style
description: WAJIB untuk SEMUA video yang user edit/cipta (Hyperframes, Remotion, infografik, ffmpeg, apa-apa). Tetapan tetap gaya subtitle (teks yang user cakap): Poppins Bold putih dengan outline hitam tebal tanpa latar, sorot kuning, perkataan Inggeris italic, teks Arab Traditional Arabic (tak bold, tak italic).
---

# Gaya subtitle tetap pg-alia (jangan tukar kecuali ustaz minta)

Diambil dari video rujukan ustaz (infografik cerita 2D, Dis 2026; lihat `docs/analisis-gaya-infografik-cerita-2d.md`).
Terpakai pada **subtitle/kapsyen ucapan sahaja**. Font infografik, tajuk dan grafik lain ikut gaya sendiri.

| Perkara | Tetapan |
|---|---|
| Font | **Poppins Bold** (weight 700) |
| Warna teks | **Putih** `#FFFFFF` |
| Outline | **Hitam tebal** `#111111`, ~10 px pada 1080 lebar (paint-order stroke di luar huruf) + bayang bawah nipis |
| Latar | **Tiada** (tiada pil/kotak) |
| Saiz / susunan | ~62 px pada 1080x1920, huruf rapat (letter-spacing -1.5 px), line-height 1.15, tengah, 1–3 baris, lebar maks ~940 px |
| Kedudukan | ~72–75% tinggi skrin (top ≈ 1380 px pada 1920) |
| Sorot | Frasa penting warna **kuning** `#FFCE45` (tulis `==frasa==`) |
| Perkataan Inggeris | **Italic** (Poppins Bold Italic), contoh *actually* (tulis `*actually*`) |
| **Bahasa Arab** | **Traditional Arabic** (regular 400, bukan bold/italic), warna sama putih, RTL; fallback Amiri |

## Peraturan
1. Berlaku untuk setiap jenis video yang ada ucapan.
2. Tandakan setiap perkataan Inggeris (italic). Jangan italic-kan perkataan Melayu atau nama khas.
3. Sorot kuning hanya 1 frasa kunci setiap beberapa ayat; jangan berlebihan.
4. Bahasa Arab: huruf Arab sebenar dengan harakat jika ada.
5. Satu ayat pendek setiap paparan (maks 3 baris); ikut masa suara.

## Remotion
- Projek pg-alia: `CaptionPill` / `SubtitleText` / `subtitleStyle` dalam `src/components/Text.tsx`, pemalar `subtitle` dalam `src/theme.ts`.
- Template berasingan: `templates/video/remotion/Subtitle.tsx` + `theme.ts` (per perkataan).

## ASS (ffmpeg)
`Style: Sub,Poppins,62,&H00FFFFFF,&H00FFFFFF,&H00111111,&H64000000,-1,0,0,0,100,100,-1.5,0,1,5,1,2,60,60,500,1`
(Bold=-1, Outline=5, tiada kotak). Inggeris: `{\i1}actually{\i0}`. Sorot: `{\c&H0045CEFF&}frasa{\c&H00FFFFFF&}` (`#FFCE45` dalam BGR).
Arab: `Style: Arab,Traditional Arabic,72,&H00FFFFFF,&H00FFFFFF,&H00111111,&H64000000,0,0,0,0,100,100,0,0,1,5,1,2,60,60,500,1`.

**Nota font Arab:** Traditional Arabic tiada pada mesin Linux/cloud; fallback Amiri digunakan dan beritahu ustaz.

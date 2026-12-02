---
name: alia-video
description: Kunci induk video pg-alia. Guna bila ustaz taip "alia.pg" (kunci utama), "ALIA-VIDEO" atau "/alia-video", atau letak kunci itu dalam permintaan jana video. Ia gabungkan semua skill video + infografik dalam repo ini dan pilih yang sesuai secara automatik.
---

# alia.pg (kunci induk semua skill video)

Bila mesej ustaz ada **`alia.pg`** (atau nama lama `ALIA-VIDEO`), guna aliran ini untuk sebarang video.

## 1. Kenal pasti jenis video, pilih skill
| Permintaan | Skill utama |
|---|---|
| Infografik cerita/bandingan dua watak atau pilihan A vs B (apa-apa topik) | `video-infografik-cerita-2d` |
| Infografik awareness gaya kolaj kertas (hukum, hibah, faraid) | `video-infografik` |
| Motion graphic gaya @brandlogistics | `video-ai` |
| Kinetic text, glass UI, timeline, portfolio | `motion-pro` |
| Infografik 2D umum / explainer | `video-2d-infographic-style` |
| Komposisi Remotion baru / rujukan teknikal | `remotion-best-practices` (+ `remotion-*`), `video-remotion-builder` |

Sokongan (guna ikut keperluan): `video-script-bm`, `short-form-video-script`, `voiceover-script`,
`video-hook-library`, `video-storyboard`, `shot-list`, `video-sound-and-captions`, `video-thumbnail-title`,
`video-content-calendar`, `video-auto-pipeline` (Higgsfield/HyperFrames/Remotion).

## 2. Gaya tetap (wajib)
- **Subtitle ucapan:** skill `video-subtitle-style` — Poppins Bold 700 putih, outline hitam tebal, tanpa latar,
  `==frasa==` kuning `#FFCE45`, Inggeris italic, Arab Traditional Arabic.
- Tajuk hook: Poppins ExtraBold huruf besar, putih + kuning, outline hitam.
- Bahasa Melayu, panggil pengguna "ustaz".

## 3. Aliran
1. Skrip + jadual beat → tunjuk ustaz.
2. Bina data/komposisi → `npm install` (sesi baru) → `npm run typecheck`.
3. **Preview** frame kunci + **storyboard** (masa, babak, teknik, teks, audio). Jangan render penuh.
4. **Render penuh hanya bila ustaz sebut "render".** MP4 ke `out/`.
5. Post melalui template "MCP" (5 platform Metricool) bila ustaz minta.
6. Higgsfield: sentiasa beritahu kos kredit sebelum jana.

Format ringkas untuk ustaz:
```
alia.pg
Topik : 
Jenis : (cerita 2D / kolaj kertas / motion / auto)
Tempoh : (contoh 60 saat)
Suara : (suara ustaz / ElevenLabs / tiada)
CTA : 
```

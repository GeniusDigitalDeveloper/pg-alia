---
name: alia-pg
description: Kunci "alia.pg" (juga "alia pg", "/alia-pg"). Guna bila ustaz letak kunci ini dalam permintaan jana video. Ia guna skill terkini pg-alia: gaya edit infografik cerita 2D bandingan (dari video rujukan ustaz, Dis 2026) dengan subtitle Poppins Bold putih outline hitam. Untuk set skill video asal, guna kunci ALIA-VIDEO (skill alia-video).
---

# alia.pg (gaya edit infografik cerita 2D terkini)

Bila mesej ustaz ada **`alia.pg`**, bina video dengan gaya edit terkini:

- Skill utama: `video-infografik-cerita-2d` (komposisi Remotion `src/cerita2d/`).
- Teknik edit: `docs/analisis-gaya-infografik-cerita-2d.md` (rentak satu ayat = satu beat, cross-dissolve,
  E1–E14). Ambil teknik edit sahaja; isi datang dari topik dan skrip ustaz.
- Subtitle: skill `video-subtitle-style` (Poppins Bold putih, outline hitam tebal, tanpa latar, `==frasa==` kuning).
- Tajuk hook: Poppins ExtraBold huruf besar, putih + kuning, outline hitam.
- Sokongan bila perlu: `video-script-bm`, `video-hook-library`, `voiceover-script`, `video-sound-and-captions`,
  `video-thumbnail-title`, `remotion-best-practices` (+ `remotion-*`), Higgsfield untuk watak ilustrasi (sahkan kos kredit dulu).

## Aliran
1. Skrip 8–15 beat: hook → dua pilihan → masalah → kiraan → masa berlalu → bukti → pengajaran → CTA. Tunjuk jadual kepada ustaz.
2. Tulis data dalam `src/cerita2d/videos/<slug>.ts`, daftar dalam `index.ts`, `npm install` (sesi baru), `npm run typecheck`.
3. **Preview** frame kunci + **storyboard** (masa, babak, teknik E#, teks, audio). Jangan render penuh.
4. **Render penuh hanya bila ustaz sebut "render".** MP4 ke `out/`.
5. Post melalui template "MCP" bila ustaz minta.

Format ringkas untuk ustaz:
```
alia.pg
Topik : 
Pilihan A vs B : 
Tempoh : (contoh 60 saat)
Suara : (suara ustaz / ElevenLabs / tiada)
CTA : 
```

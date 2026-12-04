# Project guidance

This repo carries the shared Pekaya skill set in `.claude/skills/` (index: `.claude/skills/INDEX.md`):
18 prompt skills (research, summary, ideas, strategy, marketing, content, social, YouTube script, email,
code, debug, website, presentation, learning plan, automation, personas, competitors, custom workflow)
plus video skills (`video-2d-infographic-style`, `video-storyboard`, `shot-list`, `short-form-video-script`, `voiceover-script`, `video-thumbnail-title`, `video-content-calendar`) with templates in `.claude/templates/video/`.
Extra BM video skills: `video-script-bm`, `video-hook-library`, `video-remotion-builder`, `video-sound-and-captions`, with Remotion components in `templates/video/remotion/`.

Video tools have **no default**: auto-pick per task between **Higgsfield MCP** (`.mcp.json`, guide `docs/higgsfield-mcp.md`; AI images, video, voice, upscale, ads), **Hyperframes**, **Remotion** and Canva/Figma, combining them as needed. Use `video-auto-pipeline`; always confirm Higgsfield credit cost before generating.

- Use the matching skill whenever the user's request fits; adapt it to context rather than copying it rigidly.
- Reply in the user's language (Bahasa Melayu / English).
- When creating a NEW repo, run `.claude/scripts/sync-skills.sh <new-repo-path>` to copy these skills into it.

Also included: 52 marketing skills from marketingskills (start with `product-marketing`; upstream `marketing-plan` is `marketing-plan-corey`) and `free-llm-apis`. Sources: `.claude/skills/SOURCES.md`.

Also included: Anthropic cloud skills (`docs`, `docx`, `pdf`, `pptx`, `xlsx`, `google-workspace`, `import-memory`, `morning`, `setup-writing-style`, `skill-creator`, `session-start-hook`).

## New repos (important)
Every NEW repo must get these skills: run `.claude/scripts/sync-skills.sh <new-repo-path>` right after creating/cloning it (it only adds missing skills, never overwrites) and commit the result. For an existing repo with a different skill set, run it again to top up.

## Gaya subtitle tetap (semua video)
Setiap video yang ada suara user bercakap (Hyperframes, Remotion, infografik, ffmpeg, apa-apa): subtitle ucapan = **Poppins Bold (700) putih** dengan **outline hitam tebal, tanpa latar** (ikut video rujukan infografik cerita 2D), frasa penting **kuning `#FFCE45`**, **perkataan Inggeris (contoh *actually*) dalam italic**, dan **teks Bahasa Arab dalam font Traditional Arabic (regular, tanpa bold/italic, warna sama putih)**. Ini hanya untuk subtitle ucapan, bukan font infografik. Butiran: skill `video-subtitle-style`, komponen `templates/video/remotion/Subtitle.tsx`.

Skill tambahan dari repo lain: `customer-persona`, `humanizer`, `motion-pro`, `template-mcp`, `video-ai` (Video-Claude / pekayapahang) dan `video-infografik` (Video-Infografik).

<!-- claude-kit:mula (diurus oleh Video-Claude/scripts/sync-claude-skills.sh, edit di sana) -->
## Panggilan pengguna

Sentiasa panggil pengguna **"ustaz"** dalam setiap balasan, dalam setiap sesi.
## Gaya teks video (tetap)

Semua teks dalam video ustaz guna **Poppins Bold** dan warna **biru air cerah** sahaja (cadangan
`#4FC3F7`, lebih cerah/aqua pun boleh, kekalkan satu keluarga biru air). Ini termasuk kapsyen,
tajuk, teks bergerak dan teks latar yang watak cakap.

Pengecualian: teks **dalam infografik** (label, angka, carta) ikut gaya infografik sendiri.
Jika teks latar watak sedang bercakap, ia kekal Poppins Bold + biru air cerah.
Terpakai untuk HyperFrames, Remotion dan FFmpeg, dalam semua repo.
<!-- claude-kit:tamat -->

## Keutamaan gaya subtitle ucapan (pg-alia)

Untuk **subtitle/kapsyen ucapan**, peraturan "Gaya subtitle tetap" di atas **mengatasi** blok "Gaya teks
video (tetap)": Poppins **Bold (700)** putih, outline hitam tebal tanpa latar, sorot kuning `#FFCE45`, perkataan Inggeris italic, Arab dalam
Traditional Arabic. Blok "Gaya teks video" (Poppins Bold `#4FC3F7`) kekal untuk teks video lain
(tajuk, teks bergerak) selain subtitle ucapan. Skill `video-subtitle-style` ialah rujukan tetap.

## Kunci video (dua kunci)

| Kunci | Skill | Isi |
|---|---|---|
| **`ALIA-VIDEO`** ("alia video", `/alia-video`) | `.claude/skills/alia-video` | Set skill video asal: infografik kolaj kertas, video AI, motion pro, infografik 2D umum, Remotion |
| **`alia.pg`** ("alia pg", `/alia-pg`) | `.claude/skills/alia-pg` | Skill terkini: gaya edit infografik cerita 2D bandingan (`video-infografik-cerita-2d`) |

Kedua-dua guna gaya subtitle tetap dan aliran preview dulu, render bila ustaz sebut "render".

## Remotion (projek dalam repo ini)

Projek Remotion infografik 9:16 (dari Video-Infografik) ada di akar repo: `src/`, `scripts/`,
`public/`, `remotion.config.ts`. Satu video = satu fail data dalam `src/videos/`.

- Pasang: `npm install` (node_modules tak di-commit). Preview: `npm run studio`.
  Still: `npx remotion still src/index.ts <id> out/x.png --frame=60`. Render: `npm run render`.
- Sari kata ucapan (`CaptionPill` dalam `src/components/Text.tsx`) ikut skill `video-subtitle-style`.
  Tulis `*actually*` untuk Inggeris italic, `==frasa==` untuk sorot kuning; teks Arab dikesan automatik.
- Gaya **cerita 2D bandingan** (dua watak, kad kiraan, carta, CTA): `src/cerita2d/`, skill
  `video-infografik-cerita-2d`, analisis `docs/analisis-gaya-infografik-cerita-2d.md`.
- Skill rasmi Remotion (`remotion-dev/skills`): `remotion-best-practices` (mula di sini),
  `remotion-create`, `remotion-markup`, `remotion-captions`, `remotion-render`, `remotion-studio`,
  `remotion-docs` dan lain-lain dalam `.claude/skills/remotion-*`.
- Komponen template tambahan: `templates/video/remotion/` (Subtitle, KineticText, Counter, dll).
- Ikut aliran preview dulu, render penuh hanya bila ustaz sebut "render". MP4 ke `out/`, tak di-commit.

## Gaya video AI (@brandlogistics) — tambahan

Rujukan gaya video motion graphic yang dianalisis dari 9 video TikTok @brandlogistics:
`docs/analisis-gaya-video-brandlogistics.md`. Ia mengandungi bank teknik T1–T14, bila
sesuai dan bila jangan guna ikut jenis video ustaz, dan cara bina.

Bila ustaz taip **"VIDEO AI"**, "template video AI" atau `/video-ai`, guna skill
`.claude/skills/video-ai`: beri template 5 perkara, kemudian bina video dengan
HyperFrames ikut dokumen itu.

Ini tambahan sahaja. Jangan ubah skill, framework atau tools yang sedia ada dalam repo
ini kerananya, kecuali ustaz minta.

## Gaya motion designer pro (kinetic text, glass UI, timeline, portfolio grid) — tambahan

Rujukan gaya dianalisis dari video "AI Motion Masterclass": `docs/analisis-gaya-motion-portfolio.md`
(teknik M1–M14: kinetic text, glass UI, timeline app 3D, portfolio grid, orbit, kursor klik, peraturan
smooth dan peta guna). Bila ustaz taip **"MOTION PRO"**, `/motion-pro`, atau minta teks bergerak, glass UI,
timeline atau grid portfolio yang smooth, guna skill `.claude/skills/motion-pro`.

Ini tambahan sahaja. Jangan ubah skill, framework atau tools sedia ada kerananya, kecuali ustaz minta.

## Aliran kerja jimat kredit: preview dulu, render lepas ustaz setuju — tambahan

Untuk setiap video (HyperFrames, Remotion, FFmpeg) ikut urutan ini, **tanpa pengecualian**:

1. **Preview sahaja dulu.** Bina draf murah: preview/lint/snapshot sahaja, resolusi rendah atau
   beberapa frame kunci. **Jangan render penuh** pada peringkat ini.
2. **Hantar storyboard edit bersama setiap preview.** Setiap kali tunjuk preview, sertakan
   storyboard dalam mesej yang sama: jadual ringkas (masa, babak, teknik, teks/visual, klip sumber,
   audio/SFX) supaya ustaz nampak apa yang akan dirender.
3. **Render penuh hanya bila ustaz sebut "render"** (atau arahan jelas yang sama maksud). Kalau
   ustaz minta ubah suai, ubah storyboard + preview semula, **jangan render lagi**.
4. Selepas render, beritahu lokasi fail dan tunggu arahan seterusnya (post melalui template "MCP").

Tools yang dipasang: **FFmpeg** (potong + mix video), **HyperFrames** (caption + grafik, guna
`npx --yes hyperframes@0.8.201`), **yt-dlp** (simpan reels, `pip install yt-dlp` kalau tiada
dalam sesi baru). Semak dengan `command -v ffmpeg yt-dlp` sebelum mula.

## Template post (panggilan "MCP")

Bila pengguna taip **"MCP"**, "template MCP" atau `/template-mcp`, guna skill
`.claude/skills/template-mcp` dan beri template 5 perkara ini (dalam code block):

```
1. Video Link : 
2. Caption : 
3. Tajuk YouTube : 
4. Tarikh & masa (waktu Malaysia) : 
5. Draft atau Terbit : 
```

Bila nombor 4 ialah "masa terbaik" atau "yang sesuai", ambil waktu terbaik dari
Metricool (`getBestTimeToPostByNetwork`) dan pilih satu masa untuk semua platform.

### Memilih masa post (realtime)

- Sentiasa semak masa sekarang dulu (`TZ=Asia/Kuala_Lumpur date`). Pilih slot
  terbaik yang **masih tinggal hari ini** (sekurang-kurangnya 30 minit dari sekarang),
  bukan 10 pagi esok secara automatik. Pindah ke esok hanya bila baki hari ini lemah.
- **Satu video sehari.** Lebih dari satu video = post berasingan pada hari
  berturut-turut: video 1 slot terbaik yang tinggal hari ini, video 2 slot terbaik
  esok (biasanya 10:00), dan seterusnya. Setiap satu ke kelima-lima platform.
- Langkah penuh ada dalam `.claude/skills/template-mcp/SKILL.md`. Analisis audiens
  dan jadual slot ada dalam `docs/laporan-analisis-medsos.md`.

Slot rujukan (skor gabungan FB+IG+TikTok+YouTube dari Metricool, Okt 2026):

| Hari | Slot terbaik (ikut urutan) |
|---|---|
| Isnin–Khamis | 10:00 → 12:00 → 18:00 → 16:00 → 17:00 |
| Jumaat | 10:00 → 16:00 → 18:00 (elak 12:00–14:30, solat Jumaat) |
| Sabtu–Ahad | 10:00 → 12:00 → 18:00 (semua lebih rendah ~50%) |
| Selepas 15:00 | 16:00 (YouTube/FB) dan 18:00 (TikTok/IG) |
| Selepas 19:00 | 19:00 masih boleh; selepas 21:00 lemah, pindah ke 10:00 esok |

## Metricool posting rules

Every time a post is scheduled through the Metricool MCP
(`createScheduledPost` / `createScheduledPostForReview`), it MUST go to **all**
connected platforms in one post — never just one or a few.

- Brand: `ustazizzul` — `blogId`: `7535342`
- Timezone: `Asia/Kuala_Lumpur` (use it in `publicationDate`)
- Required `providers` (all five, every time):

```json
[
  {"network": "facebook"},
  {"network": "instagram"},
  {"network": "threads"},
  {"network": "tiktok"},
  {"network": "youtube"}
]
```

Include the `networkData` for each of them:

- `facebookData`: `{"type": "REEL"}` for video
- `instagramData`: `{"type": "REEL"}` for video
- `threadsData`: `{}`
- `tiktokData`: `{"privacyOption": "PUBLIC_TO_EVERYONE"}`
- `youtubeData`: `{"title": "...", "type": "short" or "video", "privacy": "public", "madeForKids": false}`

Because YouTube, TikTok and Instagram are included, every post needs a **video**
in `media` and a **YouTube title**. If either is missing, ask the user before
scheduling instead of dropping a platform.

This rule is enforced by the PreToolUse hook in
`.claude/hooks/metricool_all_platforms.py`, which blocks any Metricool post that
is missing one of the platforms. If a platform is connected or disconnected in
Metricool, update `REQUIRED` in that hook and the list above.


## Deploy automatik (arahan tetap ustaz)

Setiap kali selesai buat apa-apa kerja dalam repo ini, **terus deploy tanpa tanya ustaz**:

1. Commit di branch kerja sesi dan push.
2. Buka PR ke `main` (`gh api repos/GeniusDigitalDeveloper/pg-alia/pulls`) dan **terus merge**
   (`gh api -X PUT repos/GeniusDigitalDeveloper/pg-alia/pulls/<n>/merge -f merge_method=merge`).
3. Kalau nanti repo ini ada sasaran deploy (contoh Vercel/website), deploy juga selepas merge.
4. Lepas siap, beritahu ustaz pautan PR dan apa yang masuk ke `main`.

Pengecualian: render video penuh tetap ikut aliran "preview dulu, render bila ustaz sebut render",
dan post ke media sosial tetap ikut template "MCP".


## Karakter utama (KUNCI, jangan ubah tanpa arahan ustaz)

**Versi semasa: v2** (foto ustaz tudung merah jambu + purdah + blazer coklat): komponen `src/karakter/KarakterBlazer.tsx`
(`KarakterBlazer`), spesifikasi `docs/karakter/spesifikasi.md`, skill `.claude/skills/karakter-utama`,
helaian rujukan komposisi `karakter-sheet-v2`. v1 (niqab penuh meroon/abaya, `Karakter.tsx`) disimpan sebagai arkib sahaja.

- **Mata dan dahi kelihatan**; hidung, pipi dan mulut sentiasa tertutup purdah hitam (panjang ke dada).
- Tudung merah jambu dusty (`#C98FA0`), blazer coklat gelap (`#3B2F2C`), kulit cerah, mata coklat besar comel.
- Reka bentuk sama setiap video; sentiasa guna komponen `KarakterBlazer` (pose idle/wave/point/hold), jangan lukis semula.
- Jangan ubah warna pakaian, bentuk purdah atau penampilan tanpa arahan ustaz.
- Watak ini untuk video pendidikan simpanan emas Public Gold (boleh pegang jongkong `GoldBar3D`).

---
name: karakter-utama
description: Karakter kartun 3D (watak utama v2) berpurdah, tudung merah jambu dan blazer coklat, mata dan dahi kelihatan, untuk video pendidikan simpanan emas Public Gold. Guna bila ustaz minta watak/karakter dalam video. Reka bentuk DIKUNCI: jangan ubah warna, purdah atau rupa tanpa arahan ustaz.
---

# Karakter utama v2 (dikunci)

Guna komponen `src/karakter/KarakterBlazer.tsx` (`<KarakterBlazer pose="idle|wave|point|hold" height={...} />`) dalam komposisi Remotion.
Spesifikasi dan peraturan: `docs/karakter/spesifikasi.md`. Rujukan visual: komposisi `karakter-sheet-v2`.
v1 (`Karakter.tsx`, niqab penuh meroon) hanya arkib, jangan guna kecuali ustaz minta.

Peraturan:
- Jangan lukis semula atau jana versi lain; sentiasa guna komponen yang sama supaya karakter konsisten.
- **Mata dan dahi kelihatan** (mata besar comel + kening, kelip berkala); purdah hitam menutup hidung, pipi dan mulut.
- Pakaian tetap: tudung merah jambu, purdah hitam, blazer coklat gelap. Jangan ubah tanpa arahan ustaz.
- Boleh pegang jongkong Public Gold 3D (`GoldBar3D`) melalui prop `hold`.
- Teks sari kata ikut `video-subtitle-style`; aliran kerja: preview dulu, render bila ustaz sebut "render".

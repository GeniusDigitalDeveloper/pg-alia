---
name: karakter-utama
description: Karakter kartun 3D berniqab (watak utama) untuk video pendidikan simpanan emas Public Gold. Guna bila ustaz minta watak/karakter dalam video. Reka bentuk DIKUNCI: jangan ubah warna, niqab atau rupa tanpa arahan ustaz; tiada ciri muka.
---

# Karakter utama (dikunci)

Guna komponen `src/karakter/Karakter.tsx` (`<Karakter pose="idle|wave|point|hold" height={...} />`) dalam komposisi Remotion.
Spesifikasi dan peraturan: `docs/karakter/spesifikasi.md`. Rujukan visual: komposisi `karakter-sheet`.

Peraturan:
- Jangan lukis semula atau jana versi lain; sentiasa guna komponen yang sama supaya karakter konsisten.
- Niqab hitam menutup seluruh muka: **tiada mata/mulut/ciri muka**. Ekspresi melalui pose dan gerakan sahaja.
- Pakaian tetap: abaya hitam, tudung meroon, niqab hitam, kolar lengan khaki-zaitun. Jangan ubah tanpa arahan ustaz.
- Boleh pegang jongkong Public Gold 3D (`GoldBar3D`) melalui prop `hold`.
- Teks sari kata ikut `video-subtitle-style`; aliran kerja: preview dulu, render bila ustaz sebut "render".

# Teknik edit video: infografik cerita 2D bandingan

Sumber: video rujukan ustaz (9:16, 30 fps, ~84 s). Dokumen ini simpan **teknik edit sahaja**,
bukan isi atau topik video rujukan. Isi setiap video ustaz datang dari skrip ustaz sendiri.

## Rentak dan struktur edit
- Satu ayat suara = satu beat visual (2–4 s). Visual berubah ikut ayat, bukan ikut masa tetap.
- Struktur cerita: **hook → kenal dua pilihan → masalah → kiraan → masa berlalu → bukti (carta) → pengajaran → CTA**.
- Dua watak/pilihan bandingan dari awal hingga akhir; warna setiap pilihan kekal (kiri merah/pink, kanan hijau).

## Peralihan (transition)
| Teknik | Cara | Tempoh |
|---|---|---|
| E1 **Cross-dissolve** | Babak lama pudar ke babak baru (bertindih), satu-satunya peralihan utama | ~0.5 s (15 frame) |
| E2 **Dip ke gelap** | Tukar suasana (siang → malam / masalah): latar dimalapkan + cahaya lampu | ~0.5 s |
| E3 **Kad hitam lompat masa** | Skrin hitam, teks besar 2 baris (putih + kuning) untuk "X kemudian" | 1–1.5 s |
| E4 **Blur + zoom masuk penutup** | Babak akhir kabur dan gelap, objek utama muncul di tengah | ~0.7 s |
Elak wipe/spin/glitch; video ini tenang dan bersih.

## Animasi dalam babak
| Teknik | Cara |
|---|---|
| E5 **Tajuk hook wipe** | Tajuk huruf besar masuk baris demi baris (putih, kemudian kuning), keluar dengan slide ke kiri |
| E6 **Prop jatuh/pop ikut ayat** | Objek muncul tepat bila disebut dalam suara (spring kecil, sedikit lantun) |
| E7 **Grid kepingan** | Banyak item kecil muncul berperingkat; item ditanda/dibuang satu set setiap beat |
| E8 **Kad bertingkat** | Baris kad muncul satu demi satu (stagger ~0.5 s); baris akhir disorot warna lain |
| E9 **Nilai dikemas kini** | Lencana masa (pil merah) bertukar, nombor dua lajur berubah tanpa tukar babak |
| E10 **Carta bar tumbuh** | Bar naik satu demi satu dengan label atas bar, kemudian jumlah besar muncul |
| E11 **Kad notis condong** | Kad putih sedikit condong, angka besar merah, pop masuk |
| E12 **Gelembung petikan** | Gelembung putih teks hijau, pop dari arah watak |
| E13 **Ekspresi watak** | Watak tukar muka (gembira/sedih/risau) ikut cerita; gerak halus (nafas/lantun) sentiasa |
| E14 **Penutup berkilau** | Latar gelap berbintang berkelip, sinar di belakang objek, teks putih + sorot kuning, butang CTA pil keemasan berdenyut |

## Teks
- **Subtitle ucapan:** Poppins Bold putih, outline hitam tebal, tanpa latar, satu ayat sepaparan, ikut masa suara (skill `video-subtitle-style`).
- **Tajuk hook:** Poppins ExtraBold huruf besar, putih + kuning `#FFCE45`, outline hitam.
- **Tajuk babak:** Poppins ExtraBold hijau gelap `#1F6B47`, tanpa outline.
- **Angka:** merah `#D9443A` = rugi/masalah, hijau `#2E8B57` = penyelesaian.

## Palet
Bilik siang `#FCE3C8` + lantai `#C89A63`; belah pink `#F9DDE3` / hijau `#DCEFE3`; malam `#2E3460`;
latar kiraan hijau pudar `#D7ECE4`; latar masa krim `#FBF1DC`; penutup gelap `#0E1530`.

## Audio
Suara latar jelas di depan; muzik latar lembut diperlahankan bawah suara; SFX pop kecil bila prop/kad muncul.

## Cara bina dalam pg-alia
Komposisi Remotion `src/cerita2d/` (skill `video-infografik-cerita-2d`).

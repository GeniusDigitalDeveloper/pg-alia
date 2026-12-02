# Analisis gaya: infografik cerita 2D bandingan (video rujukan ustaz, Dis 2026)

Sumber: video "Salin skill" (Google Drive ustaz), 9:16, 576x1024, 30 fps, 84 saat.
Topik rujukan: dua watak bertudung (Mira dan Aina) simpan emas 50 g dengan cara berbeza, pajak di Ar-Rahnu,
dan bandingkan upah serta tempoh tebus. Penutup: produk emas + CTA komen.

## Struktur cerita (8 lapis)
1. **Hook** (0–3 s): tajuk 2 baris huruf besar atas bilik, baris 1 putih, baris 2 kuning. Dua watak berdiri sebelah-menyebelah dengan prop.
2. **Kenalkan perbezaan**: skrin belah dua (kiri pink `#F9DDE3`, kanan hijau pudar `#DCEFE3`), label bawah setiap watak (merah kiri, hijau kanan).
3. **Masalah**: babak malam (biru gelap `#2E3460`), kad notis putih condong dengan angka merah besar ("Perlu segera RM20,000"), watak sedih.
4. **Kiraan**: latar hijau pudar, tajuk hijau tebal ("Kiraan sama"), kad putih bulat bucu muncul satu demi satu (label kiri, nilai kanan), baris akhir disorot krim dengan nilai merah.
5. **Proses**: kad dokumen / surat (satu besar lawan banyak kecil), "...50 surat".
6. **Masa berlalu**: lencana pil merah ("Bulan 2/4/7/10"), dua lajur nilai (merah lawan hijau) yang berubah setiap bulan; kad hitam "10 BULAN / KEMUDIAN" (putih + kuning).
7. **Bukti**: carta bar hijau menurun dengan nilai atas bar, jumlah besar "Total RM1,100".
8. **Pengajaran + CTA**: gelembung petikan ("Pecahkan kecil-kecil..."), kemudian latar gelap berbintang, teks putih + sorot kuning, objek produk berkilau, butang pil emas "Komen "EMAS"".

## Gaya teks
| Jenis | Gaya |
|---|---|
| **Subtitle ucapan** | Poppins **Bold 700**, **putih**, **outline hitam tebal**, huruf rapat (letter-spacing negatif), tengah, ~72–75% tinggi skrin, 1–3 baris, **tanpa latar** |
| Tajuk hook | Poppins ExtraBold 800 huruf besar, baris 1 putih, baris 2 kuning `#FFCE45`, outline hitam |
| Tajuk babak | Poppins ExtraBold, hijau gelap `#1F6B47`, tanpa outline |
| Angka penting | Merah `#D9443A` (rugi/masalah), hijau `#2E8B57` (untung/penyelesaian) |
| Teks penutup | Putih + baris sorot kuning, atas latar gelap |

## Teknik (C1–C10)
- C1 Tajuk hook 2 warna (putih/kuning) dengan outline.
- C2 Dua watak bandingan, warna baju berbeza (pink vs hijau) yang kekal sepanjang video.
- C3 Skrin belah dua latar pastel.
- C4 Babak malam untuk masalah/tekanan.
- C5 Kad kiraan bertingkat (stagger ~0.6 s), baris akhir disorot.
- C6 Lencana masa (Bulan N) + lajur nilai yang dikemas kini.
- C7 Kad hitam lompat masa ("X BULAN KEMUDIAN").
- C8 Carta bar tumbuh satu demi satu + jumlah.
- C9 Gelembung petikan watak (teks hijau atas kad putih).
- C10 Penutup gelap berbintang + objek berkilau + butang CTA pil emas berdenyut.
Peralihan: pudar silang (cross-fade) lembut antara babak; tiada peralihan berlebihan.

## Cara bina dalam pg-alia
Komposisi Remotion `src/cerita2d/` (skill `video-infografik-cerita-2d`). Watak guna komponen `Character`
sedia ada (versi ringkas); untuk watak ilustrasi penuh seperti rujukan, jana dengan Higgsfield (sahkan kos kredit dulu)
dan letak sebagai imej dalam `public/`.

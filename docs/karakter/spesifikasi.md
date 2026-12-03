# Karakter utama: spesifikasi (KUNCI)

Watak utama video pendidikan dan perkongsian ilmu simpanan emas Public Gold. Kartun 3D comel (nisbah chibi),
dibina daripada gambar rujukan ustaz (`rujukan-ustaz.jpg`). Kod: `src/karakter/Karakter.tsx`.
Helaian rujukan: komposisi `karakter-sheet` (`npx remotion still src/index.ts karakter-sheet out/karakter-sheet.png --frame=0`).

## Peraturan tetap (jangan langgar tanpa arahan ustaz)
1. Identiti dan siluet ikut gambar rujukan: niqab hitam penuh, tudung meroon panjang bersudut ke bawah, abaya hitam.
2. **Tiada bahagian muka dipaparkan**: tiada mata, mulut, kening atau hidung. Niqab menutup seluruh muka. Ekspresi hanya melalui pose, goyangan kepala dan tangan.
3. Tidak ubah warna pakaian, bentuk niqab atau penampilan tanpa arahan ustaz.
4. Reka bentuk sama setiap video: guna komponen `Karakter` (jangan lukis semula atau jana versi baharu).
5. Hanya tangan yang berkulit (dan kolar lengan khaki-zaitun di pergelangan).

## Palet (nilai dalam `KARAKTER`)
| Bahagian | Warna |
|---|---|
| Tudung meroon | cerah `#B23A55`, tengah `#7E2238`, gelap `#4B1424`, dalam `#33101A` |
| Abaya, lengan, niqab | `#34353F` (kilau) / `#16171D` (asas) / `#0A0A0E` (bayang) |
| Kolar lengan | `#A08F66` / `#6B5E42` |
| Tangan | `#F2C3A7` / `#D9967A` |

## Nisbah
Kanvas 600x900. Kepala besar (separuh tinggi), badan kecil, tudung membentuk kepala bulat dan jubah bersudut di dada,
tangan comel bentuk mitten, kasut kecil. Gaya 3D: kecerunan, kilauan, bayang ambien, cahaya tepi sejuk di kanan.

## Pose
`idle` (berdiri), `wave` (lambai, tangan kanan), `point` (angkat tangan kiri), `hold` (pegang objek, contoh jongkong Public Gold 3D).
Animasi ringan: bernafas dan goyang halus (matikan dengan `animate={false}`).

## Cara guna
```tsx
<Karakter height={720} pose="hold" hold={<GoldBar3D scale={0.5} rx={-3} ry={-12} spin={0} />} />
```

# Karakter utama v2: spesifikasi (KUNCI)

Watak utama video pendidikan dan perkongsian ilmu simpanan emas Public Gold. Kartun 3D comel (nisbah chibi),
dibina daripada foto ustaz (`rujukan-ustaz-v2.jpg`). Kod: `src/karakter/KarakterBlazer.tsx`.
Helaian rujukan: `npx remotion still src/index.ts karakter-sheet-v2 out/karakter-sheet-v2.png --frame=0`.

v1 (niqab penuh meroon, abaya, `Karakter.tsx`, `rujukan-ustaz.jpg`) kekal sebagai arkib; digantikan v2 atas arahan ustaz.

## Peraturan tetap (jangan langgar tanpa arahan ustaz)
1. Identiti dan siluet ikut foto: tudung merah jambu dusty, purdah hitam, blazer coklat gelap bertepi lapel.
2. **Mata dan dahi kelihatan** (mata coklat besar, kening, kelip berkala). Hidung, pipi dan mulut tertutup purdah; tiada mulut dilukis.
3. Purdah bermula tepat di bawah mata dan memanjang ke dada.
4. Tidak ubah warna pakaian, bentuk purdah atau penampilan tanpa arahan ustaz.
5. Reka bentuk sama setiap video: guna komponen `KarakterBlazer` (jangan lukis semula).
6. Hanya dahi, mata dan tangan yang berkulit.

## Palet (nilai dalam `KARAKTER_V2`)
| Bahagian | Warna |
|---|---|
| Tudung | cerah `#E6B9C6`, tengah `#C98FA0`, gelap `#A56A7E`, dalam `#80485C` |
| Purdah | `#34353F` (kilau) / `#16171D` (asas) / `#0A0A0E` (bayang) |
| Blazer, skirt | `#5B4842` / `#3B2F2C` / `#2A201E` / `#1A1312` |
| Kulit | `#F8D2BA` / `#E2A98E` |
| Iris | `#4A2A1E` |

## Pose
`idle`, `wave` (tangan kanan), `point` (angkat tangan kiri), `hold` (pegang objek, contoh jongkong Public Gold 3D).
Animasi ringan: bernafas, goyang halus, kelip mata (matikan dengan `animate={false}`).

## Cara guna
```tsx
<KarakterBlazer height={720} pose="hold" hold={<GoldBar3D scale={0.5} rx={-3} ry={-12} spin={0} />} />
```

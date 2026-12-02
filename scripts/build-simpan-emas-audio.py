#!/usr/bin/env python3
"""Bina audio video "Cara Simpan Emas PG" dari raw: VO asal sahaja (tiada visual raw dipakai).

- Jeda panjang (>0.3s) antara ayat diketatkan kepada 0.15s. Tiada potongan tengah ayat, tiada ubah kelajuan.
- Bersihkan suara (hiss ringan, kompresi lembut, seragam ~ -14 LUFS), had puncak.
- Muzik ambient lembut dijana dengan ffmpeg (sentiasa jauh di bawah suara).
Output: public/audio/vo-full.wav, public/audio/music-full.wav dan CUTS (untuk src/simpan-emas/data.ts).
Guna: python3 -I scripts/build-simpan-emas-audio.py
"""
import json, re, subprocess, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "public/raw/simpan-emas-pg.mp4")
OUT = os.path.join(ROOT, "public/audio")
END = 67.0  # buang senyap hujung

def sh(*a, **k):
    return subprocess.run(a, capture_output=True, text=True, **k)

# 1) Cari jeda
log = sh("ffmpeg", "-v", "info", "-i", RAW, "-af", "silencedetect=noise=-33dB:d=0.12", "-f", "null", "-").stderr
st = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", log)]
en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
iv = [(max(a, 0.0), b) for a, b in zip(st, en)]
# gabung jeda yang bersebelahan (<0.05s)
merged = []
for a, b in iv:
    if merged and a - merged[-1][1] < 0.05:
        merged[-1] = (merged[-1][0], b)
    else:
        merged.append((a, b))

KEEP = 0.15
cuts = []
for a, b in merged:
    if b - a > 0.3 and a > 0.3 and b < END:
        pad = KEEP / 2
        cuts.append((round(a + pad, 3), round(b - pad, 3)))
print("CUTS =", cuts)

# 2) Segmen yang dikekalkan
segs, cur = [], 0.0
for a, b in cuts:
    segs.append((cur, a))
    cur = b
segs.append((cur, END))

parts, labels = [], []
for i, (a, b) in enumerate(segs):
    d = b - a
    parts.append(
        f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={max(d-0.012,0):.3f}:d=0.012[s{i}]"
    )
    labels.append(f"[s{i}]")
fc = ";".join(parts) + ";" + "".join(labels) + f"concat=n={len(segs)}:v=0:a=1,aformat=sample_rates=44100:channel_layouts=mono[o]"
tmp = os.path.join(OUT, "_vo_tmp.wav")
sh("ffmpeg", "-y", "-v", "error", "-i", RAW, "-filter_complex", fc, "-map", "[o]", tmp)

# 3) Bersihkan + seragamkan
clean = os.path.join(OUT, "_vo_clean.wav")
sh("ffmpeg", "-y", "-v", "error", "-i", tmp, "-af",
   "highpass=f=80,afftdn=nr=8:nf=-45,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120", clean)
m = sh("ffmpeg", "-v", "info", "-i", clean, "-af", "ebur128=peak=true", "-f", "null", "-").stderr
lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m)[-1])
gain = -14.0 - lufs
print(f"LUFS sebelum {lufs}, gain {gain:+.1f} dB")
sh("ffmpeg", "-y", "-v", "error", "-i", clean, "-af",
   f"volume={gain}dB,alimiter=limit=0.8:level=disabled", os.path.join(OUT, "vo-full.wav"))
for f in (tmp, clean):
    os.remove(f)
dur = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(OUT, "vo-full.wav")).stdout)
print("Tempoh VO baharu:", dur)

# 4) Muzik ambient lembut (panjang cukup)
L = 75
srcs = []
for f in (130.81, 196.0, 261.63, 329.63, 392.0):
    srcs += ["-f", "lavfi", "-i", f"sine=f={f}:d={L}"]
sh("ffmpeg", "-y", "-v", "error", *srcs, "-filter_complex",
   f"[0][1][2][3][4]amix=inputs=5:normalize=0,tremolo=f=0.18:d=0.35,lowpass=f=1100,"
   f"aecho=0.8:0.7:380|620:0.35|0.25,volume=0.5,afade=t=in:d=2,afade=t=out:st={L-3}:d=3,"
   f"aformat=sample_rates=44100:channel_layouts=mono",
   os.path.join(OUT, "music-full.wav"))
json.dump({"cuts": cuts, "duration": dur}, open(os.path.join(OUT, "timeline.json"), "w"))

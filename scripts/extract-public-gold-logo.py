#!/usr/bin/env python3
"""Ekstrak wordmark Public Gold (huruf timbul) dari foto jongkong ustaz menjadi topeng alfa PNG.
Huruf timbul lebih cerah daripada panel; kita ambil beza dengan latar kabur (high-pass) -> alfa.
Guna: python3 -I scripts/extract-public-gold-logo.py
Input : docs/simpan-emas-pg/ref/public-gold-100g-bar.jpg   Output: public/img/public-gold-logo.png (putih + alfa)
"""
import os
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "docs/simpan-emas-pg/ref/public-gold-100g-bar.jpg")
OUT = os.path.join(ROOT, "public/img/public-gold-logo.png")
BOX = (440, 518, 600, 618)  # kawasan logo dalam foto (di dalam panel, di atas "100g")
UP = 5

im = Image.open(SRC).convert("L").crop(BOX)
up = im.resize((im.width * UP, im.height * UP), Image.LANCZOS)
a = np.asarray(up, dtype=np.float32)
bg = np.asarray(up.filter(ImageFilter.GaussianBlur(16)), dtype=np.float32)
diff = a - bg
t0, t1 = 3.0, 16.0
alpha = np.clip((diff - t0) / (t1 - t0), 0, 1)
# lembutkan sedikit supaya tepi bersih
al = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
al = np.asarray(al, dtype=np.float32) / 255.0
al = np.clip((al - 0.18) / 0.5, 0, 1)
# buang bintik kecil: label komponen (BFS) pada ambang, simpan hanya yang cukup besar
H, W = al.shape
binary = al > 0.35
seen = np.zeros_like(binary, dtype=bool)
keep = np.zeros_like(binary, dtype=bool)
for y0 in range(H):
    for x0 in range(W):
        if binary[y0, x0] and not seen[y0, x0]:
            stack, comp = [(y0, x0)], []
            seen[y0, x0] = True
            while stack:
                y, x = stack.pop()
                comp.append((y, x))
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        ny, nx = y + dy, x + dx
                        if 0 <= ny < H and 0 <= nx < W and binary[ny, nx] and not seen[ny, nx]:
                            seen[ny, nx] = True
                            stack.append((ny, nx))
            if len(comp) >= 160:
                for y, x in comp:
                    keep[y, x] = True
keepimg = Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2))
al = al * (np.asarray(keepimg, dtype=np.float32) / 255.0 > 0.2)
out = np.zeros((al.shape[0], al.shape[1], 4), dtype=np.uint8)
out[..., :3] = 255
out[..., 3] = (al * 255).astype(np.uint8)
Image.fromarray(out, "RGBA").save(OUT)
print("OK", out.shape, "-> ", OUT)

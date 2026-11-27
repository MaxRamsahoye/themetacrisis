#!/usr/bin/env python3
"""Turn the loading animation's GIF (Penrose Triangle.gif) into the sprite the
loading screen plays: every frame side by side in one strip, the lines in
white on black, so that the page can draw them in its own colours (the ink
while loading, the accent once the page is ready, light lines in the dark
theme) by using the strip as a luminance mask. It is kept opaque so that it
can be compressed lossily: about a fifth of the GIF's size.

Usage (from the repository root): python3 tools/make-loader-sprite.py
Writes assets/loader-tribar.webp and prints the frame count and timing the
loading screen uses (FRAMES and FRAME_MS in index.html).
"""
import os
from PIL import Image, ImageSequence

SRC = 'Penrose Triangle.gif'
OUT = 'assets/loader-tribar.webp'
SIZE = 200          # each frame, square (the loader is drawn at 150px)
QUALITY = 70
PAPER = 235         # lighter than this is paper, and clears
INK = 40            # darker than this is full line

gif = Image.open(SRC)
frames, durations = [], []
for fr in ImageSequence.Iterator(gif):
    durations.append(fr.info.get('duration', 30))
    frames.append(fr.convert('L'))

# one crop for every frame, so that the drawing does not shift: the bounds of
# the ink across all of them, made square, with a little margin
box = None
for g in frames:
    b = g.point(lambda v: 255 if v < 200 else 0).getbbox()
    if b:
        box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
x0, y0, x1, y1 = box
side = max(x1 - x0, y1 - y0) + 12
cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
crop = (round(cx - side / 2), round(cy - side / 2), round(cx + side / 2), round(cy + side / 2))

# the line's darkness, as brightness: paper black, full line white
lut = [0 if v >= PAPER else min(255, round((PAPER - v) / (PAPER - INK) * 255)) for v in range(256)]
strip = Image.new('L', (SIZE * len(frames), SIZE), 0)
for i, g in enumerate(frames):
    paper = Image.new('L', (g.width + side, g.height + side), 255)
    paper.paste(g, (side // 2, side // 2))
    tile = paper.crop(tuple(c + side // 2 for c in crop)).point(lut).resize((SIZE, SIZE), Image.LANCZOS)
    strip.paste(tile, (i * SIZE, 0))

strip.convert('RGB').save(OUT, 'WEBP', quality=QUALITY, method=6)
print('Wrote %s: %d frames of %dpx, %d ms each (%d bytes)' % (OUT, len(frames), SIZE, round(sum(durations) / len(durations)), os.path.getsize(OUT)))

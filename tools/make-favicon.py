#!/usr/bin/env python3
# Draws the site's favicons (and the link preview): a Penrose triangle in the
# accent crimson. It is built as on paper: an isometric path of cubes along
# x, then y, then z, which in projection returns to where it began; the
# first cube is painted again over the last, so the join is impossible.
# Each face direction has its own tint, so the cubes merge into three bars.
# Run from the repository root: python3 tools/make-favicon.py
import math
from PIL import Image, ImageDraw

N = 4  # cubes along each side, after the corner cube

def hexrgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

X, Y, Z = (math.sqrt(3) / 2, 0.5), (-math.sqrt(3) / 2, 0.5), (0.0, -1.0)
def proj(p):
    sx = p[0] * X[0] + p[1] * Y[0] + p[2] * Z[0]
    sy = p[0] * X[1] + p[1] * Y[1] + p[2] * Z[1]
    return (sy, -sx)  # turned a quarter, so that the triangle stands on its base

def faces(c):
    x, y, z = c
    return {
        'top': [(x, y, z + 1), (x + 1, y, z + 1), (x + 1, y + 1, z + 1), (x, y + 1, z + 1)],
        'x': [(x + 1, y, z), (x + 1, y + 1, z), (x + 1, y + 1, z + 1), (x + 1, y, z + 1)],
        'y': [(x, y + 1, z), (x + 1, y + 1, z), (x + 1, y + 1, z + 1), (x, y + 1, z + 1)],
    }

path = [(i, 0, 0) for i in range(N + 1)] + [(N, j, 0) for j in range(1, N + 1)] + [(N, N, k) for k in range(1, N)]
# the polygons in painting order: back to front, then the first cube's
# top and y faces once more, over the end of the last bar
polys = []
for c in sorted(path, key=lambda c: sum(c)):
    f = faces(c)
    polys += [('top', f['top']), ('x', f['x']), ('y', f['y'])]
f0 = faces(path[0])
polys += [('top', f0['top']), ('y', f0['y'])]
polys = [(k, [proj(p) for p in pts]) for k, pts in polys]

xs = [p[0] for _, pts in polys for p in pts]
ys = [p[1] for _, pts in polys for p in pts]
minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)

def draw(size, tints, bg=None, pad=0.04):
    S = size * 8
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0) if bg is None else hexrgb(bg) + (255,))
    d = ImageDraw.Draw(im)
    scale = S * (1 - 2 * pad) / max(maxx - minx, maxy - miny)
    ox = S / 2 - (minx + maxx) / 2 * scale
    oy = S / 2 - (miny + maxy) / 2 * scale
    for k, pts in polys:
        q = [(ox + px * scale, oy + py * scale) for px, py in pts]
        d.polygon(q, fill=hexrgb(tints[k]) + (255,), outline=hexrgb(tints[k]) + (255,))
    return im.resize((size, size), Image.LANCZOS)

LIGHT = {'top': '#f0647e', 'x': '#dc143c', 'y': '#8a0c25'}   # the accent crimson
DARK = {'top': '#ffc4ce', 'x': '#ff8a9e', 'y': '#d2385a'}    # its tint on black
for mode, tints, bg in [('light', LIGHT, '#ffffff'), ('dark', DARK, '#000000')]:
    draw(32, tints, pad=0.02).save('favicon/favicon-32-%s.png' % mode)
    draw(192, tints).save('favicon/favicon-192-%s.png' % mode)
    draw(180, tints, bg, pad=0.14).convert('RGB').save('favicon/apple-touch-icon-%s.png' % mode)
    draw(256, tints, pad=0.02).save('favicon/favicon-%s.ico' % mode, sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

# the link preview: the triangle on the crimson band
W, H = 1200, 630
prev = Image.new('RGB', (W, H), hexrgb('#a50e2d'))
mark = draw(400, {'top': '#ffd6dd', 'x': '#fbf6ec', 'y': '#e8a5b0'})
prev.paste(mark, ((W - 400) // 2, (H - 400) // 2), mark)
prev.save('preview.png')
print('ok')

#!/usr/bin/env python3
"""Generate simple PWA icons — run once after cloning."""
import struct, zlib, math

def make_png(size):
    r, g, b = 0x25, 0x63, 0xEB  # #2563eb — accent blue
    fr, fg, fb = 0xFF, 0xFF, 0xFF

    def write_chunk(name, data):
        c = zlib.crc32(name + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + name + data + struct.pack(">I", c)

    sig = b"\x89PNG\r\n\x1a\n"
    ihdr = write_chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0))

    rows = []
    cx, cy, rad = size // 2, size // 2, int(size * 0.38)
    for y in range(size):
        row = b"\x00"
        for x in range(size):
            # Round rect background
            pad = size // 8
            in_rect = pad <= x < size - pad and pad <= y < size - pad
            corner = size // 5
            dx = min(abs(x - pad), abs(x - (size - pad - 1)))
            dy = min(abs(y - pad), abs(y - (size - pad - 1)))
            corner_zone = x < pad + corner or x >= size - pad - corner
            corner_zone = corner_zone and (y < pad + corner or y >= size - pad - corner)
            if corner_zone and in_rect:
                cx2 = pad + corner if x < size // 2 else size - pad - corner - 1
                cy2 = pad + corner if y < size // 2 else size - pad - corner - 1
                in_rect = math.hypot(x - cx2, y - cy2) <= corner
            if in_rect:
                row += bytes([r, g, b])
            else:
                row += bytes([0xFF, 0xFF, 0xFF])
        rows.append(row)

    raw = b"".join(rows)
    idat = write_chunk(b"IDAT", zlib.compress(raw, 9))
    iend = write_chunk(b"IEND", b"")
    return sig + ihdr + idat + iend

import os
out = os.path.join(os.path.dirname(__file__), "..", "public")
for size in (192, 512):
    path = os.path.join(out, f"icon-{size}.png")
    with open(path, "wb") as f:
        f.write(make_png(size))
    print(f"Created {path}")

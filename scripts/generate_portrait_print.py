import os
from PIL import Image, ImageDraw

SRC = "assets/akash-profile.jpg"
OUT = "assets/akash-portrait-print.webp"

SIZE = 340
INNER = 280
PAD = (SIZE - INNER) // 2
CHAMFER = 22
GRID = 14  # 20x20 pixel blocks of 14px each


def chamfer_polygon(x0, y0, x1, y1, c):
    return [
        (x0 + c, y0),
        (x1 - c, y0),
        (x1, y0 + c),
        (x1, y1 - c),
        (x1 - c, y1),
        (x0 + c, y1),
        (x0, y1 - c),
        (x0, y0 + c),
    ]


def build_mask():
    mask = Image.new("L", (SIZE, SIZE), 0)
    draw = ImageDraw.Draw(mask)
    draw.polygon(chamfer_polygon(PAD, PAD, PAD + INNER, PAD + INNER, CHAMFER), fill=255)
    return mask


def draw_frame_chrome(img: Image.Image):
    draw = ImageDraw.Draw(img)
    x0, y0, x1, y1 = PAD - 4, PAD - 4, PAD + INNER + 4, PAD + INNER + 4
    poly = chamfer_polygon(x0, y0, x1, y1, CHAMFER + 2)
    draw.polygon(poly, outline=(52, 52, 54))

    # Champagne metallic corner accents (#B99A63)
    gold = (185, 154, 99)
    c = CHAMFER + 2
    arm = 24
    # Top-left
    draw.line([(x0, y0 + c + arm), (x0, y0 + c), (x0 + c, y0), (x0 + c + arm, y0)], fill=gold, width=2)
    # Top-right
    draw.line([(x1 - c - arm, y0), (x1 - c, y0), (x1, y0 + c), (x1, y0 + c + arm)], fill=gold, width=2)
    # Bottom-right
    draw.line([(x1, y1 - c - arm), (x1, y1 - c), (x1 - c, y1), (x1 - c - arm, y1)], fill=gold, width=2)
    # Bottom-left
    draw.line([(x0 + c + arm, y1), (x0 + c, y1), (x0, y1 - c), (x0, y1 - c - arm)], fill=gold, width=2)


def main():
    orig = Image.open(SRC).convert("RGB").resize((INNER, INNER), Image.Resampling.LANCZOS)
    # Low-res mosaic version for printing transition (purely transitional before revealing exact photo)
    mosaic_small = orig.resize((GRID, GRID), Image.Resampling.BILINEAR)
    mosaic = mosaic_small.resize((INNER, INNER), Image.Resampling.NEAREST)

    mask = build_mask()
    base_bg = Image.new("RGB", (SIZE, SIZE), (3, 3, 3))

    # Paste exact original photo onto chamfered canvas
    final_canvas = base_bg.copy()
    photo_layer = base_bg.copy()
    photo_layer.paste(orig, (PAD, PAD))
    final_canvas = Image.composite(photo_layer, base_bg, mask)
    draw_frame_chrome(final_canvas)

    frames = []
    durations = []

    # Step 0: Initial dark grid (delay ~2.0s before printing completes)
    init_canvas = base_bg.copy()
    d_init = ImageDraw.Draw(init_canvas)
    cell = INNER // GRID
    for r in range(GRID):
        for c in range(GRID):
            bx0 = PAD + c * cell + 1
            by0 = PAD + r * cell + 1
            tone = 12 if (r + c) % 2 == 0 else 18
            d_init.rectangle([bx0, by0, bx0 + cell - 2, by0 + cell - 2], fill=(tone, tone, tone))
    init_canvas = Image.composite(init_canvas, base_bg, mask)
    draw_frame_chrome(init_canvas)
    frames.append(init_canvas)
    durations.append(700)

    # Pixel-printing sweep: 22 steps over ~2.2 seconds
    total_steps = GRID + 4
    for step in range(total_steps):
        frame = base_bg.copy()
        work = Image.new("RGB", (INNER, INNER), (8, 8, 8))
        dw = ImageDraw.Draw(work)

        for r in range(GRID):
            for c in range(GRID):
                # Staggered column wave so it prints like a high-tech pixel matrix
                threshold = r + (c % 3) * 0.6
                bx0 = c * cell
                by0 = r * cell
                box = (bx0, by0, bx0 + cell, by0 + cell)

                if step >= threshold + 2.2:
                    # Exact original untouched photo pixels
                    work.paste(orig.crop(box), box)
                elif step >= threshold + 0.8:
                    # Transitional mosaic pixel block
                    work.paste(mosaic.crop(box), box)
                    dw.rectangle([bx0, by0, bx0 + cell - 1, by0 + cell - 1], outline=(36, 36, 36))
                elif step >= threshold:
                    # Active print-head glow block
                    dw.rectangle([bx0 + 1, by0 + 1, bx0 + cell - 2, by0 + cell - 2], fill=(185, 154, 99))
                else:
                    tone = 10 if (r + c) % 2 == 0 else 16
                    dw.rectangle([bx0 + 1, by0 + 1, bx0 + cell - 2, by0 + cell - 2], fill=(tone, tone, tone))

        # Horizontal champagne laser print-head bar
        head_y = min(INNER - 2, int((step / total_steps) * INNER))
        dw.line([(0, head_y), (INNER, head_y)], fill=(185, 154, 99), width=2)

        layer = base_bg.copy()
        layer.paste(work, (PAD, PAD))
        comp = Image.composite(layer, base_bg, mask)
        draw_frame_chrome(comp)
        frames.append(comp)
        durations.append(105)

    # Final untouched original photograph held cleanly for 7 seconds
    frames.append(final_canvas)
    durations.append(7000)

    frames[0].save(
        OUT,
        save_all=True,
        append_images=frames[1:],
        duration=durations,
        loop=0,
        lossless=False,
        quality=88,
        method=4,
    )
    print(f"Saved {OUT}: {os.path.getsize(OUT)} bytes, {len(frames)} frames")


if __name__ == "__main__":
    main()

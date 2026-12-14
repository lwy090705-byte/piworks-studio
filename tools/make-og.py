"""Build the two social-share cards for the studio deployments.

og-piworks.jpg  -> PIWORKS STUDIO (Pi face: the waving robot hero + π ecosystem wording)
og-appworks.jpg -> APPWORKS STUDIO (store-facing face: no robot, no π reference)
Run from the repo root: python3 tools/make-og.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
FONT = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"

GOLD_LIGHT = (255, 240, 207)
GOLD = (240, 194, 134)
GOLD_DEEP = (201, 138, 46)
INK = (244, 240, 250)
INK_SOFT = (214, 205, 230)
MUTED = (162, 150, 185)


def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT, size)


def fit(draw: ImageDraw.ImageDraw, text: str, max_width: int, start: int, floor: int = 36):
    size = start
    while size > floor:
        f = font(size)
        if draw.textlength(text, font=f) <= max_width:
            return f
        size -= 2
    return font(floor)


def tracked(draw, xy, text, f, fill, tracking):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + tracking
    return x


def backdrop() -> Image.Image:
    # Deep vertical gradient.
    img = Image.new("RGB", (W, H), (7, 6, 13))
    top, bottom = (11, 8, 22), (7, 6, 13)
    px = img.load()
    for y in range(H):
        t = y / (H - 1)
        px_row = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
        for x in range(W):
            px[x, y] = px_row

    # Purple nebula glow (behind the robot, upper right) and a warm glow (lower left).
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    g.ellipse((640, -260, 1380, 480), fill=(58, 38, 104, 120))
    g.ellipse((760, 120, 1240, 600), fill=(38, 22, 78, 90))
    g.ellipse((-260, 300, 520, 900), fill=(92, 58, 18, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(110))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")

    # Fine grid, echoing the hero's star lattice.
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for x in range(0, W, 48):
        gd.line([(x, 0), (x, H)], fill=(150, 130, 210, 12))
    for y in range(0, H, 48):
        gd.line([(0, y), (W, y)], fill=(150, 130, 210, 12))
    return Image.alpha_composite(img.convert("RGBA"), grid).convert("RGB")


def robot_layer() -> Image.Image:
    """The hero robot, scaled so head and body fill the right edge of the card."""
    src = Image.open(PUB / "images" / "pi-hero-robot.png").convert("RGBA")
    height = 940
    width = round(src.width * height / src.height)
    art = src.resize((width, height), Image.LANCZOS)

    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    x = W - width + 120
    y = -215
    canvas.alpha_composite(art, (x, y))

    # Fade the art's left edge into the background so the copy stays legible.
    fade = Image.new("L", (W, H), 0)
    fd = ImageDraw.Draw(fade)
    for i in range(740):
        fd.line([(i + 340, 0), (i + 340, H)], fill=int(255 * (i / 740) ** 2.2))
    fd.rectangle((1080, 0, W, H), fill=255)
    alpha = canvas.split()[3]
    canvas.putalpha(Image.composite(alpha, Image.new("L", (W, H), 0), fade))
    return canvas


def vignette(img: Image.Image) -> Image.Image:
    v = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    vd = ImageDraw.Draw(v)
    vd.rectangle((0, 0, W, H), fill=(0, 0, 0, 40))
    vd.ellipse((-200, -260, W + 200, H + 200), fill=(0, 0, 0, 0))
    v = v.filter(ImageFilter.GaussianBlur(80))
    return Image.alpha_composite(img.convert("RGBA"), v).convert("RGB")


def card_piworks() -> Image.Image:
    img = backdrop()
    img = Image.alpha_composite(img.convert("RGBA"), robot_layer()).convert("RGB")
    img = vignette(img)
    d = ImageDraw.Draw(img)

    x = 84
    tracked(d, (x, 118), "PI ECOSYSTEM  ·  APP STUDIO", font(24), GOLD, 5.5)

    title = "PIWORKS STUDIO"
    f = fit(d, title, 575, 92)
    d.text((x, 158), title, font=f, fill=(255, 248, 234), stroke_width=1, stroke_fill=(255, 248, 234))

    d.line([(x, 292), (x + 132, 292)], fill=GOLD_DEEP, width=4)

    f2 = font(33)
    d.text((x, 328), "홈페이지 · 웹앱 · 플레이스토어 앱", font=f2, fill=INK_SOFT)
    f3 = font(28)
    d.text((x, 384), "π 결제 · 12개국어 · 24시간 접수", font=f3, fill=MUTED)

    # Bottom chips.
    chips = ["아이디어 → 출시까지", "직접 만든 앱 4종", "코딩 없이 OK"]
    cx, cy = x, 476
    f4 = font(22)
    for text in chips:
        tw = d.textlength(text, font=f4)
        d.rounded_rectangle((cx, cy, cx + tw + 40, cy + 48), radius=24, fill=(22, 18, 38),
                            outline=(78, 64, 110), width=1)
        d.text((cx + 20, cy + 11), text, font=f4, fill=(236, 222, 248))
        cx += tw + 56

    d.text((x, 556), "apppiworksstudio0106.pinet.com", font=font(22), fill=(140, 128, 168))
    return img


def ring(draw, box, color, width):
    draw.ellipse(box, outline=color, width=width)


def card_appworks() -> Image.Image:
    img = backdrop()
    d0 = ImageDraw.Draw(img, "RGBA")

    # Orbit rings + gold "A" monogram, the web face's own mark (no robot, no π).
    ring(d0, (700, 40, 1330, 670), (214, 174, 96, 46), 2)
    ring(d0, (800, 120, 1250, 570), (214, 174, 96, 34), 2)
    ring(d0, (880, 190, 1180, 480), (214, 174, 96, 26), 2)

    badge = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(badge)
    bd.rounded_rectangle((884, 205, 1164, 485), radius=44, fill=(255, 234, 196, 255))
    glow = badge.filter(ImageFilter.GaussianBlur(34))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    img = Image.alpha_composite(img.convert("RGBA"), badge).convert("RGB")
    d = ImageDraw.Draw(img)

    fa = font(190)
    aw = d.textlength("A", font=fa)
    d.text((1024 - aw / 2, 240), "A", font=fa, fill=(32, 22, 8))

    x = 84
    tracked(d, (x, 118), "WEB  ·  APP STUDIO", font(24), GOLD, 5.5)

    title = "APPWORKS STUDIO"
    f = fit(d, title, 660, 96)
    d.text((x, 158), title, font=f, fill=(255, 248, 234), stroke_width=1, stroke_fill=(255, 248, 234))

    d.line([(x, 292), (x + 132, 292)], fill=GOLD_DEEP, width=4)

    d.text((x, 328), "홈페이지 · 예약·문의 웹앱", font=font(33), fill=INK_SOFT)
    d.text((x, 384), "기획 · 디자인 · 12개국어 · 결제 연동", font=font(28), fill=MUTED)

    chips = ["24시간 견적 접수", "직접 만든 앱 4종", "코딩 없이 OK"]
    cx, cy = x, 476
    f4 = font(22)
    for text in chips:
        tw = d.textlength(text, font=f4)
        d.rounded_rectangle((cx, cy, cx + tw + 40, cy + 48), radius=24, fill=(22, 18, 38),
                            outline=(78, 64, 110), width=1)
        d.text((cx + 20, cy + 11), text, font=f4, fill=(236, 222, 248))
        cx += tw + 56

    d.text((x, 556), "appworks-studio.vercel.app", font=font(22), fill=(140, 128, 168))
    return img


def main() -> None:
    card_piworks().save(PUB / "og-piworks.jpg", quality=90, optimize=True, progressive=True)
    card_appworks().save(PUB / "og-appworks.jpg", quality=90, optimize=True, progressive=True)
    for name in ("og-piworks.jpg", "og-appworks.jpg"):
        p = PUB / name
        print(name, p.stat().st_size, "bytes")


if __name__ == "__main__":
    main()

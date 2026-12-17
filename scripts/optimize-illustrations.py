"""Rebuild the portfolio's responsive AVIF candidates (requires Pillow with AVIF support)."""
from pathlib import Path

from PIL import Image

ASSETS = Path(__file__).resolve().parents[1] / "assets"
WIDTHS = {
    "portrait-pencil": (432, 768, 1080, 1536),
    "work-pencil": (720, 1080, 1536),
    "chapters": (720, 1080, 1536),
    "story-pencil": (1080, 1774),
    "friends": (1080, 1448),
    "camera-roll": (432, 864, 1774),
    "contact-pencil": (432, 864, 1220),
}
OUTPUT = ASSETS / "art"
OUTPUT.mkdir(exist_ok=True)
for name, widths in WIDTHS.items():
    with Image.open(ASSETS / f"{name}.webp") as source:
        image = source.convert("RGB")
        for width in widths:
            height = round(image.height * width / image.width)
            scaled = image.resize((width, height), Image.Resampling.LANCZOS)
            scaled.save(
                OUTPUT / f"{name}-{width}.avif",
                quality=65,
                speed=5,
                subsampling="4:4:4",
            )

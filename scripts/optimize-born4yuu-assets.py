#!/usr/bin/env python3
"""
Batch-optimize raw Born4Yuu assets into lightweight web-ready media files.

Reads raw PNGs and Born4Yuu Character Showcase.pdf from:
    src/projects/born4yuu/assets/
Writes optimized WebP/PNG/JPG outputs into:
    public/projects/born4yuu/media/

Requirements:
    pip install pillow pymupdf
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import pymupdf
from PIL import Image, ImageOps

# 14 active cast sprites (source filename -> lowercase slug)
SPRITE_MAP: dict[str, str] = {
    "yuura_main_netral.png": "yuura",
    "pria_main_netral.png": "pria-misterius",
    "josua_main_netral.png": "josua",
    "ibe_main_netral.png": "ibe",
    "taro_main_netral.png": "taro",
    "haruto_main_netral.png": "haruto",
    "shark_main_netral.png": "shark",
    "rian_main_netral.png": "rian",
    "seiya_main_netral.png": "seiya",
    "dawam_main_angry.png": "dawam",
    "aergia_main_neutral.png": "aergia",
    "akasyah_main_netral.png": "akasyah",
    "dityo_main_angry.png": "dityo",
    "axia_main_love.png": "axiaregis",
}

# 1-indexed PDF page -> lowercase character slug (from Born4Yuu Character Showcase.pdf)
SHEET_PDF_PAGES: dict[int, str] = {
    3: "aergia",
    4: "akasyah",
    5: "axiaregis",
    6: "dawam",
    7: "dityo",
    8: "rian",
    9: "seiya",
    10: "shark",
    11: "yuura",
    12: "pria-misterius",
    13: "haruto",
    14: "taro",
}

OST_COVERS: list[tuple[str, str]] = [
    ("1.png", "cover-1"),
    ("2.png", "cover-2"),
    ("3.png", "cover-3"),
    ("4.png", "cover-4"),
]

# 15 curated CGs (excludes cg_* files), ordered for the gallery
CG_MAP: list[tuple[str, str]] = [
    ("Yuura's_desk.png", "yuuras-desk"),
    ("onsen_scene.png", "onsen-scene"),
    ("Yuura_cry.png", "yuura-cry"),
    ("Mysterious_guy.png", "mysterious-guy"),
    ("Aergia_anger.png", "aergia-anger"),
    ("Aergia_skill.png", "aergia-skill"),
    ("Aergia_awakening.png", "aergia-awakening"),
    ("Axia_vs_Rian.png", "axia-vs-rian"),
    ("Seiya_vs_Akasyah.png", "seiya-vs-akasyah"),
    ("Shark_rescue.png", "shark-rescue"),
    ("Yuura_choked.png", "yuura-choked"),
    ("Yoyu_resolve.png", "yoyu-resolve"),
    ("Yuura_mediate.png", "yuura-mediate"),
    ("hug_scene.png", "hug-scene"),
    ("resolution.png", "resolution"),
]

DECOR_FILES: list[str] = [
    "gear1.png",
    "gear2.png",
    "petal1.png",
    "petal2.png",
    "sakura1.png",
    "sakura2.png",
]


def resize_max_width(im: Image.Image, max_w: int) -> Image.Image:
    if im.width <= max_w:
        return im
    ratio = max_w / im.width
    new_h = max(1, round(im.height * ratio))
    return im.resize((max_w, new_h), Image.Resampling.LANCZOS)


def normalize_sprite(src_path: Path, canvas_size: int = 640) -> Image.Image:
    """Center sprite horizontally on its opaque bounds and anchor flush to bottom."""
    im = Image.open(src_path).convert("RGBA")
    bbox = im.getbbox()
    if not bbox:
        return im.resize((canvas_size, canvas_size), Image.Resampling.LANCZOS)

    left, top, right, bottom = bbox
    crop = im.crop((left, top, right, bottom))

    # Leave ~6% headroom above the head and keep width comfortably inside the square
    max_h = int(canvas_size * 0.94)
    max_w = int(canvas_size * 0.96)
    scale = min(max_h / crop.height, max_w / crop.width)
    new_w = max(1, round(crop.width * scale))
    new_h = max(1, round(crop.height * scale))
    resized = crop.resize((new_w, new_h), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
    ox = (canvas_size - new_w) // 2
    oy = canvas_size - new_h
    canvas.alpha_composite(resized, (ox, oy))
    return canvas


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Optimize Born4Yuu media assets.")
    parser.add_argument(
        "--src",
        type=Path,
        default=repo_root / "src" / "projects" / "born4yuu" / "assets",
        help="Directory containing raw Born4Yuu assets.",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=repo_root / "public" / "projects" / "born4yuu" / "media",
        help="Destination directory for web-ready media.",
    )
    args = parser.parse_args()

    src_dir: Path = args.src
    out_dir: Path = args.out
    for sub in ("", "decor", "sprites", "sheets", "ost", "cg/thumb", "cg/full"):
        (out_dir / sub).mkdir(parents=True, exist_ok=True)

    # 1. Hero CG (1920px WebP) + Open Graph preview (1200x630 JPG)
    hero_src = src_dir / "hero.png"
    with Image.open(hero_src) as hero_im:
        hero_rgb = hero_im.convert("RGB")
        hero_web = resize_max_width(hero_rgb, 1920)
        hero_web.save(out_dir / "hero.webp", format="WEBP", quality=82, method=6)

        og_im = ImageOps.fit(
            hero_rgb,
            (1200, 630),
            method=Image.Resampling.LANCZOS,
            centering=(0.65, 0.42),
        )
        og_im.save(out_dir / "og-preview.jpg", format="JPEG", quality=84, optimize=True)

    # 2. Project logo (game_icon.png) + square 64x64 favicon
    icon_src = src_dir / "game_icon.png"
    with Image.open(icon_src) as icon_im:
        icon_rgba = icon_im.convert("RGBA")
        icon_rgba.save(out_dir / "game-icon.webp", format="WEBP", quality=88, method=6)

        fav = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
        scaled = icon_rgba.copy()
        scaled.thumbnail((60, 60), Image.Resampling.LANCZOS)
        fav.alpha_composite(scaled, ((64 - scaled.width) // 2, (64 - scaled.height) // 2))
        fav.save(out_dir / "favicon.png", format="PNG", optimize=True)

    # 3. Decor PNGs -> lightweight transparent WebPs
    for fn in DECOR_FILES:
        p = src_dir / "decor" / fn
        with Image.open(p) as d_im:
            d_rgba = d_im.convert("RGBA")
            if max(d_rgba.width, d_rgba.height) > 360:
                d_rgba.thumbnail((360, 360), Image.Resampling.LANCZOS)
            slug = Path(fn).stem.lower()
            d_rgba.save(out_dir / "decor" / f"{slug}.webp", format="WEBP", quality=84, method=6)

    # 4. Character sprites -> normalized 640x640 transparent WebPs
    for src_name, slug in SPRITE_MAP.items():
        sp_im = normalize_sprite(src_dir / "sprite" / src_name, canvas_size=640)
        sp_im.save(out_dir / "sprites" / f"{slug}.webp", format="WEBP", quality=82, method=6)

    # 5. Character showcase sheets extracted from PDF (1440x810 WebPs)
    pdf_path = src_dir / "Born4Yuu Character Showcase.pdf"
    doc = pymupdf.open(pdf_path)
    try:
        for page_num, slug in SHEET_PDF_PAGES.items():
            page = doc[page_num - 1]
            # Native page size is 1440x810 pt -> matrix 1.0 renders exact 1440x810 px
            pix = page.get_pixmap(matrix=pymupdf.Matrix(1.0, 1.0), alpha=False)
            im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            im.save(out_dir / "sheets" / f"{slug}.webp", format="WEBP", quality=84, method=6)
    finally:
        doc.close()

    # 6. Square OST covers (640x640 WebP)
    ost_src_dir = src_dir / "OST thumbnails"
    if ost_src_dir.is_dir():
        for src_name, slug in OST_COVERS:
            p = ost_src_dir / src_name
            if p.is_file():
                with Image.open(p) as ost_im:
                    cover_rgb = ImageOps.fit(
                        ost_im.convert("RGB"),
                        (640, 640),
                        method=Image.Resampling.LANCZOS,
                    )
                    cover_rgb.save(out_dir / "ost" / f"{slug}.webp", format="WEBP", quality=84, method=6)

    # 7. 15 CGs -> ~480px thumb WebP + ~1920px full WebP
    cg_dims: dict[str, dict[str, int]] = {}
    for src_name, slug in CG_MAP:
        with Image.open(src_dir / "cg" / src_name) as cg_im:
            cg_rgb = cg_im.convert("RGB")
            full_im = resize_max_width(cg_rgb, 1920)
            thumb_im = resize_max_width(cg_rgb, 480)
            full_im.save(out_dir / "cg" / "full" / f"{slug}.webp", format="WEBP", quality=82, method=6)
            thumb_im.save(out_dir / "cg" / "thumb" / f"{slug}.webp", format="WEBP", quality=78, method=6)
            cg_dims[slug] = {"width": full_im.width, "height": full_im.height}

    total_bytes = sum(p.stat().st_size for p in out_dir.rglob("*") if p.is_file())
    print(f"Optimized media written to {out_dir}")
    print(f"Total size: {total_bytes / (1024 * 1024):.2f} MB")
    print("CG dimensions:", json.dumps(cg_dims, indent=2))


if __name__ == "__main__":
    main()

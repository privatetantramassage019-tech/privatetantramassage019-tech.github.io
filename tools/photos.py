"""Makes the web copies of the gallery photos.

Every JPEG, PNG, WebP or HEIC photo (an iPhone's own format) in the gallery/ folder becomes, in
file-name order:

- assets/img/gallery/<name>.jpg, at most 1600 px on its long side, for the photo viewer
- assets/img/gallery/thumbs/<name>.jpg, just big enough for a tile of the gallery grid

Both are saved without the camera's data (date, camera, location). The list of photos with their sizes
goes to _data/gallery.json, which the pages read when Jekyll builds them. A file that is not a photo
it can read is skipped with a message, so one bad upload does not stop the site from being published.

Run it before `jekyll build`; it needs Pillow, and pillow-heif for HEIC photos
(`pip install pillow pillow-heif`). Without pillow-heif, HEIC photos are skipped with a message. The
GitHub workflow in .github/workflows/pages.yml does both.
"""

import json
import re
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageOps

try:
    from pillow_heif import register_heif_opener
except ImportError:
    register_heif_opener = None

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "gallery"
OUT = ROOT / "assets" / "img" / "gallery"
LIST = ROOT / "_data" / "gallery.json"

FULL = 1600  # long side of the copy the photo viewer shows
TILE = (720, 960)  # the thumbnail covers a grid tile (3:4) at twice its size
TYPES = {".jpg", ".jpeg", ".png", ".webp"}
HEIF = {".heic", ".heif"}  # iPhone photos; Pillow opens them through pillow-heif

if register_heif_opener:
    register_heif_opener()
    TYPES |= HEIF


def natural(path):
    """Sort key: 2-photo before 10-photo, upper and lower case alike."""
    return [int(part) if part.isdigit() else part for part in re.split(r"(\d+)", path.name.lower())]


def web_name(path, taken):
    """A file name that is safe in a web address: lower case letters, digits and hyphens."""
    stem = re.sub(r"[^a-z0-9]+", "-", path.stem.lower()).strip("-") or "photo"
    name, n = stem, 2
    while name in taken:
        name, n = f"{stem}-{n}", n + 1
    taken.add(name)
    return name + ".jpg"


def save(image, path, quality, icc):
    # Only the colour profile is kept, so the colours stay right; no EXIF, so no location either
    image.save(path, "JPEG", quality=quality, optimize=True, progressive=True, icc_profile=icc)


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "thumbs").mkdir(parents=True)
    photos = []
    taken = set()
    for path in sorted(SOURCE.iterdir(), key=natural):
        if path.name.startswith(".") or not path.is_file():
            continue
        if path.suffix.lower() not in TYPES:
            if path.suffix.lower() in HEIF:
                reason = "HEIC photos need pillow-heif (pip install pillow-heif)"
            else:
                reason = "only JPEG, PNG, WebP and HEIC photos are shown"
            print(f"skipped {path.name}: {reason}", file=sys.stderr)
            continue
        try:
            with Image.open(path) as original:
                icc = original.info.get("icc_profile")
                image = ImageOps.exif_transpose(original).convert("RGB")
        except OSError as error:
            print(f"skipped {path.name}: {error}", file=sys.stderr)
            continue
        name = web_name(path, taken)

        full = image.copy()
        full.thumbnail((FULL, FULL), Image.LANCZOS)
        save(full, OUT / name, 82, icc)

        scale = min(1, max(TILE[0] / image.width, TILE[1] / image.height))
        size = (round(image.width * scale), round(image.height * scale))
        thumb = image.resize(size, Image.LANCZOS)
        save(thumb, OUT / "thumbs" / name, 78, icc)

        photos.append({
            "source": path.name,
            "file": name,
            "width": full.width,
            "height": full.height,
            "thumb_width": thumb.width,
            "thumb_height": thumb.height,
        })
    LIST.write_text(json.dumps(photos, indent=2) + "\n", encoding="utf-8")
    print(f"{len(photos)} photos in the gallery")


if __name__ == "__main__":
    main()

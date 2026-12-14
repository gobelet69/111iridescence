"""Export WebP variants and responsive image dimensions from the native captures."""
from pathlib import Path
import json
import struct
import subprocess
import sys

capture = Path(sys.argv[1])
root = Path(__file__).resolve().parents[2]
catalog = {
    "reader": ("iridescence-pdf-reader", "workspace single search palette scan ocr annotations library"),
    "quickpad": ("quickpad", "json main markdown csv yaml xml toml html find"),
}
metadata = {}
for group, (slug, shots) in catalog.items():
    directory = root / "public" / "apps" / slug / "product"
    directory.mkdir(exist_ok=True)
    metadata[slug] = {}
    for shot in shots.split():
        sizes = []
        for theme in ("light", "dark"):
            source = capture / group / f"{shot}-{theme}.png"
            with source.open("rb") as image:
                assert image.read(8) == b"\x89PNG\r\n\x1a\n", source
                image.read(8)
                width, height = struct.unpack(">II", image.read(8))
            full_width = min(width, 1800)
            sizes.append([full_width, round(height * full_width / width)])
            for suffix, target_width in (("", full_width), ("-small", min(width, 760))):
                subprocess.run([
                    "cwebp", "-quiet", "-q", "84", "-resize", str(target_width), "0",
                    str(source), "-o", str(directory / f"{shot}-{theme}{suffix}.webp"),
                ], check=True)
        assert sizes[0] == sizes[1], (shot, sizes)
        metadata[slug][shot] = sizes[0]

data = "import type { AppSlug } from './apps';\n\n"
data += "export const productShots: Record<AppSlug, Record<string, [number, number]>> = "
data += json.dumps(metadata, indent=2) + ";\n"
(root / "src/data/product-shots.ts").write_text(data)

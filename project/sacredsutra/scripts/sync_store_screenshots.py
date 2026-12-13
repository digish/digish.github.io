#!/usr/bin/env python3
"""Pull live App Store screenshot URLs (iTunes Lookup API) → landing WebPs.

Play Store listing HTML often omits phone screenshots (lazy-loaded); App Store
order matches current store carousel. Re-run after each store screenshot update.
"""

from __future__ import annotations

import json
import re
import subprocess
import tempfile
import urllib.request
from pathlib import Path

ITUNES_LOOKUP = "https://itunes.apple.com/lookup?id=6798266974"
# App Store carousel indices → landing filenames (skip older Oct slots 6–8).
INDICES = [0, 1, 2, 3, 4, 5, 9]
NAMES = [
    "01-hub.webp",
    "02-teachings.webp",
    "03-verse.webp",
    "04-search.webp",
    "06-feature-b.webp",
    "08-feature-d.webp",
    "05-feature-a.webp",
]


def hi_res(url: str) -> str:
    return re.sub(r"/\d+x\d+bb\.(jpg|png)", "/1284x2778bb.jpg", url)


def main() -> None:
    out = Path(__file__).resolve().parents[1] / "screenshots"
    out.mkdir(parents=True, exist_ok=True)

    with urllib.request.urlopen(ITUNES_LOOKUP, timeout=60) as resp:
        data = json.load(resp)
    urls = data["results"][0]["screenshotUrls"]
    if len(urls) <= max(INDICES):
        raise SystemExit(f"Expected ≥{max(INDICES) + 1} App Store screenshots, got {len(urls)}")

    with tempfile.TemporaryDirectory() as tmp:
        tdir = Path(tmp)
        for idx, name in zip(INDICES, NAMES):
            hr = hi_res(urls[idx])
            raw = tdir / f"store_{idx}.jpg"
            urllib.request.urlretrieve(hr, raw)
            dest = out / name
            subprocess.run(
                ["cwebp", "-q", "84", "-resize", "828", "0", str(raw), "-o", str(dest)],
                check=True,
            )
            print(f"{name} <- App Store #{idx}")


if __name__ == "__main__":
    main()
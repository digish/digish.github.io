#!/usr/bin/env python3
"""Refresh data/play-reviews.json from Google Play (public listing)."""

from __future__ import annotations

import json
from pathlib import Path

from google_play_scraper import Sort, reviews

APP_ID = "org.komal.sacredsutra"
OUT = Path(__file__).resolve().parents[1] / "data" / "play-reviews.json"


def main() -> None:
    revs, _ = reviews(APP_ID, lang="en", country="us", sort=Sort.NEWEST, count=8)
    payload = [
        {
            "userName": r["userName"],
            "score": int(r["score"]),
            "content": r["content"],
        }
        for r in revs
        if r.get("content")
    ]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {len(payload)} reviews → {OUT}")


if __name__ == "__main__":
    main()
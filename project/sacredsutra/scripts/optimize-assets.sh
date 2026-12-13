#!/usr/bin/env bash
# Regenerate WebP / demo video for the Sacred Sutra GitHub Pages site.
# Set SACRED_SUTRA_REPO to the Flutter app root if it differs.
set -euo pipefail

SS="${SACRED_SUTRA_REPO:-/Users/Shared/workspace/apps/secredtexts/sacredsutra}"
OUT="$(cd "$(dirname "$0")/.." && pwd)"

command -v cwebp >/dev/null || { echo "cwebp required"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg required"; exit 1; }

mkdir -p "$OUT/media" "$OUT/screenshots"

cwebp -q 85 "$SS/backup_assets/store_presense/play/feature_graphic_1024x500.png" -o "$OUT/og.webp"
# Product header art (upload master) — not bg_header_3840x1646_preview_safe.png (safe-area overlay for ASC only).
cwebp -q 82 -resize 1600 0 "$SS/tool/branding/app_store/output/bg_header_3840x1646.png" -o "$OUT/hero.webp"
cwebp -q 80 -resize 1920 0 "$SS/tool/branding/app_store/output/bg_search_results_3840x2560.png" -o "$OUT/media/bg-discovery.webp"

cwebp -q 84 -resize 828 0 "$SS/backup_assets/marketing/IMG_8417.PNG" -o "$OUT/screenshots/listen-8417.webp"
cwebp -q 84 -resize 828 0 "$SS/backup_assets/marketing/IMG_8730.PNG" -o "$OUT/screenshots/listen-8730.webp"
cwebp -q 84 -resize 828 0 "$SS/backup_assets/marketing/IMG_8422.jpg" -o "$OUT/screenshots/listen-8422.webp"

MOV="$(ls "$SS/backup_assets/marketing/"ScreenRecording*.mov 2>/dev/null | head -1 || true)"
if [[ -n "$MOV" ]]; then
  ffmpeg -y -i "$MOV" -vf "scale='min(720,iw)':-2" -c:v libx264 -crf 28 -preset medium -c:a aac -b:a 128k -movflags +faststart "$OUT/media/listen-demo.mp4"
  ffmpeg -y -i "$MOV" -vframes 1 -vf "scale='min(720,iw)':-2" "$OUT/media/listen-demo-poster.png"
  cwebp -q 82 "$OUT/media/listen-demo-poster.png" -o "$OUT/media/listen-demo-poster.webp"
fi

python3 "$(dirname "$0")/sync_store_screenshots.py" "$SS"

echo "Done → $OUT"
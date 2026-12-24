#!/usr/bin/env bash
# Regenerate WebP / PNG assets for the Hands-free Japa GitHub Pages site.
# Set JAAP_AUTO_REPO to the Flutter app root if it differs.
set -euo pipefail

JAAP="${JAAP_AUTO_REPO:-/Users/Shared/workspace/apps/jaap_auto}"
OUT="$(cd "$(dirname "$0")/.." && pwd)"
HUB="$(cd "$OUT/../hub-assets/handsfreejapa" && pwd)"
PROJECT="$(cd "$OUT/.." && pwd)"

command -v cwebp >/dev/null || { echo "cwebp required"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg required"; exit 1; }
command -v sips >/dev/null || { echo "sips required"; exit 1; }

mkdir -p "$OUT/screenshots" "$OUT/lifestyle" "$HUB/screenshots"

ICON="$JAAP/assets/icon/app_icon_1024.png"
HEADER="$JAAP/marketing/store/header-3840x1646.png"
LOAD="$JAAP/marketing/loading-art/generated"
SHOTS="$JAAP/marketing/screenshots"

# Landing OG / hero from the current App Store product-page header
cwebp -q 84 -resize 1200 0 "$HEADER" -o "$OUT/og.webp"
cwebp -q 82 -resize 1600 0 "$HEADER" -o "$OUT/hero.webp"

# Favicons and root redirect icon
sips -z 32 32 "$ICON" --out "$OUT/favicon.png" >/dev/null
sips -z 192 192 "$ICON" --out "$OUT/icon-192.png" >/dev/null
sips -z 180 180 "$ICON" --out "$OUT/apple-touch-icon.png" >/dev/null
sips -z 512 512 "$ICON" --out "$PROJECT/handsfreejapa.png" >/dev/null
sips -z 512 512 "$ICON" --out "$HUB/icon-512.png" >/dev/null

# Lifestyle plates (skip lockcheck / prior / step intermediates)
cwebp -q 80 -resize 720 0 "$LOAD/JAAP-LOAD-01.png" -o "$OUT/lifestyle/ghat-dawn-walk.webp"
cwebp -q 80 -resize 720 0 "$LOAD/JAAP-LOAD-08.png" -o "$OUT/lifestyle/temple-courtyard.webp"
cwebp -q 80 -resize 720 0 "$LOAD/JAAP-LOAD-11.png" -o "$OUT/lifestyle/home-mandir.webp"
cwebp -q 80 -resize 720 0 "$LOAD/JAAP-LOAD-12.png" -o "$OUT/lifestyle/sankalpa-karaoke.webp"
cwebp -q 80 -resize 720 0 "$LOAD/JAAP-LOAD-13.png" -o "$OUT/lifestyle/hands-free-floor.webp"

# Current store screenshots
cwebp -q 82 -resize 828 0 "$SHOTS/Store Front 1.png" -o "$OUT/screenshots/01-store-front.webp"
cwebp -q 82 -resize 828 0 "$SHOTS/home1.png" -o "$OUT/screenshots/02-home.webp"
cwebp -q 82 -resize 828 0 "$SHOTS/sankalpa.png" -o "$OUT/screenshots/03-sankalpa.webp"
cwebp -q 82 -resize 828 0 "$SHOTS/om namah shivay.png" -o "$OUT/screenshots/04-om-namah-shivaya.webp"
cwebp -q 82 -resize 828 0 "$SHOTS/radhe radhe.png" -o "$OUT/screenshots/05-radhe-radhe.webp"
cwebp -q 82 -resize 828 0 "$SHOTS/hanuman chalisa.png" -o "$OUT/screenshots/06-hanuman-chalisa.webp"
cwebp -q 82 -resize 828 0 "$SHOTS/Store front 2.png" -o "$OUT/screenshots/07-store-front-2.webp"
cwebp -q 82 -resize 828 0 "$SHOTS/storefront-JAAP-LOAD-19-1206x2622.png" -o "$OUT/screenshots/08-multilipi.webp"

# Drop superseded landing screenshots
rm -f \
  "$OUT/screenshots/01-home.webp" \
  "$OUT/screenshots/02-om-namah-shivaya.webp" \
  "$OUT/screenshots/03-radhe-radhe.webp" \
  "$OUT/screenshots/04-hanuman-chalisa.webp" \
  "$OUT/screenshots/05-lalita-sahasranama.webp" \
  "$OUT/screenshots/06-vasudevaya.webp" \
  "$OUT/screenshots/07-home-2.webp" \
  "$OUT/screenshots/08-sankalpa.webp"

# Hub kit: 2:1 hero from the 3840×1646 header, plus three current phone shots
ffmpeg -y -i "$HEADER" -vf "crop=3292:1646:274:0,scale=1200:600" -frames:v 1 "$HUB/hero-src.png"
cwebp -q 86 "$HUB/hero-src.png" -o "$HUB/hero.webp"
rm -f "$HUB/hero-src.png"

cwebp -q 82 -resize 540 0 "$SHOTS/home1.png" -o "$HUB/screenshots/01.webp"
cwebp -q 82 -resize 540 0 "$SHOTS/om namah shivay.png" -o "$HUB/screenshots/02.webp"
cwebp -q 82 -resize 540 0 "$SHOTS/hanuman chalisa.png" -o "$HUB/screenshots/03.webp"

echo "Hands-free Japa assets → $OUT and $HUB"

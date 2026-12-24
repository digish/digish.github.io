#!/usr/bin/env bash
# Build project/hub-assets/* (2:1 hero.webp, icon-512.png) from app sources.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
HUB="$ROOT/hub-assets"
SS="${SACRED_SUTRA_REPO:-/Users/Shared/workspace/apps/secredtexts/sacredsutra}"
SWARM="${SWARMETER_REPO:-/Users/Shared/workspace/apps/swarmeter_flutter}"
GITA="${GITA_REPO:-/Users/Shared/workspace/apps/bhagvad_gita_flutter}"
HABIT="${HABIT_REPO:-/Users/Shared/workspace/apps/habit_ninja}"
JAAP="${JAAP_AUTO_REPO:-/Users/Shared/workspace/apps/jaap_auto}"

command -v cwebp >/dev/null || { echo "cwebp required"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg required"; exit 1; }

mkdir -p "$HUB"/{sacredsutra,bhagavad-gita,campfirehabits,swarmeter,handsfreejapa}/screenshots

# --- Sacred Sutra ---
cp "$ROOT/sacredsutra.png" "$HUB/sacredsutra/icon-512.png"
HEADER="$SS/tool/branding/app_store/output/bg_header_3840x1646.png"
# 2:1 center crop (width = 2 × height), then scale to 1200×600
ffmpeg -y -frames:v 1 -i "$HEADER" -vf "crop=3292:1646:274:0,scale=1200:600" "$HUB/sacredsutra/hero-src.png"
cwebp -q 84 "$HUB/sacredsutra/hero-src.png" -o "$HUB/sacredsutra/hero.webp"
rm -f "$HUB/sacredsutra/hero-src.png"

# --- Swar Meter ---
cp "$SWARM/web/icons/Icon-512.png" "$HUB/swarmeter/icon-512.png"
SWARM_HERO="$HUB/swarmeter/app-store-search-results.jpg"
if [[ -f "$SWARM_HERO" ]]; then
  ffmpeg -y -i "$SWARM_HERO" -vf "crop=1024:512:0:85,scale=1200:600" -frames:v 1 "$HUB/swarmeter/hero-src.png"
else
  ffmpeg -y -i "$ROOT/images/swarmeter.png" -vf "crop=iw:iw/2:0:0,scale=1200:600" -frames:v 1 "$HUB/swarmeter/hero-src.png"
fi
cwebp -q 86 "$HUB/swarmeter/hero-src.png" -o "$HUB/swarmeter/hero.webp"
rm -f "$HUB/swarmeter/hero-src.png"

# --- Bhagavad Gita ---
sips -z 512 512 "$GITA/assets/icon/icon_square.png" --out "$HUB/bhagavad-gita/icon-512.png" >/dev/null
GITA_HERO="$HUB/bhagavad-gita/appstore-header-1920x1080.png"
if [[ -f "$GITA_HERO" ]]; then
  GW=$(sips -g pixelWidth "$GITA_HERO" | awk '/pixelWidth/{print $2}')
  GH=$(sips -g pixelHeight "$GITA_HERO" | awk '/pixelHeight/{print $2}')
  GC=$((GW / 2))
  GY=$(((GH - GC) / 2))
  ffmpeg -y -i "$GITA_HERO" -vf "crop=${GW}:${GC}:0:${GY},scale=1200:600" -frames:v 1 "$HUB/bhagavad-gita/hero-src.png"
else
  ffmpeg -y -i "$ROOT/images/gita.png" -vf "crop=iw:iw/2:0:0,scale=1200:600" -frames:v 1 "$HUB/bhagavad-gita/hero-src.png"
fi
cwebp -q 86 "$HUB/bhagavad-gita/hero-src.png" -o "$HUB/bhagavad-gita/hero.webp"
rm -f "$HUB/bhagavad-gita/hero-src.png"

# --- Campfire Habits ---
CAMPFIRE_ICON="$HUB/campfirehabits/icon-1024.webp"
if [[ -f "$CAMPFIRE_ICON" ]]; then
  ffmpeg -y -i "$CAMPFIRE_ICON" -frames:v 1 "$HUB/campfirehabits/icon-512.png"
else
  cp "$HABIT/web/icons/Icon-512.png" "$HUB/campfirehabits/icon-512.png"
fi
# Hub hero: throw-log header. feature_graphic_1024x500.png is for campfirehabits/ landing only.
CAMPFIRE_HERO="$HUB/campfirehabits/header-throw-log.jpg"
if [[ -f "$CAMPFIRE_HERO" ]]; then
  ffmpeg -y -i "$CAMPFIRE_HERO" -vf "crop=1024:512:0:32,scale=1200:600" -frames:v 1 "$HUB/campfirehabits/hero-src.png"
elif [[ -f "$HUB/campfirehabits/feature_graphic_1024x500.png" ]]; then
  ffmpeg -y -i "$HUB/campfirehabits/feature_graphic_1024x500.png" -vf "scale=1200:600:force_original_aspect_ratio=increase,crop=1200:600" -frames:v 1 "$HUB/campfirehabits/hero-src.png"
elif [[ -f "$HABIT/assets/images/welcome_notification_campfire.webp" ]]; then
  ffmpeg -y -i "$HABIT/assets/images/welcome_notification_campfire.webp" -vf "scale=1200:600:force_original_aspect_ratio=increase,crop=1200:600" -frames:v 1 "$HUB/campfirehabits/hero-src.png"
else
  ffmpeg -y -i "$HUB/campfirehabits/icon-512.png" -vf "scale=1200:600:force_original_aspect_ratio=increase,crop=1200:600,boxblur=12" -frames:v 1 "$HUB/campfirehabits/hero-src.png"
fi
cwebp -q 86 "$HUB/campfirehabits/hero-src.png" -o "$HUB/campfirehabits/hero.webp"
rm -f "$HUB/campfirehabits/hero-src.png"

# --- Hands-free Japa ---
sips -z 512 512 "$JAAP/assets/icon/app_icon_1024.png" --out "$HUB/handsfreejapa/icon-512.png" >/dev/null
JAAP_HERO="$JAAP/marketing/store/header-3840x1646.png"
if [[ -f "$JAAP_HERO" ]]; then
  ffmpeg -y -i "$JAAP_HERO" -vf "crop=3292:1646:274:0,scale=1200:600" -frames:v 1 "$HUB/handsfreejapa/hero-src.png"
else
  ffmpeg -y -i "$HUB/handsfreejapa/icon-512.png" -vf "scale=1200:600:force_original_aspect_ratio=increase,crop=1200:600,boxblur=12" -frames:v 1 "$HUB/handsfreejapa/hero-src.png"
fi
cwebp -q 86 "$HUB/handsfreejapa/hero-src.png" -o "$HUB/handsfreejapa/hero.webp"
rm -f "$HUB/handsfreejapa/hero-src.png"

echo "Hub heroes and icons → $HUB"
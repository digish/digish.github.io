# Portfolio hub asset kits

Each app has a folder with **hub tile** assets (always) and **Learn more** staging (screenshots, demo, reviews).

## Hub tile (required)

| File | Spec |
|------|------|
| `icon-512.png` | 512×512 app icon (Campfire: keep `icon-1024.webp` as source; script derives PNG) |
| `hero.webp` | **2:1** (1200×600) — header or feature art, not full portrait composites |
| `header-throw-log.jpg` | Campfire: **hub** hero source (2:1 crop) |
| `feature_graphic_1024x500.png` | Campfire: **landing page** banner only (`campfirehabits/images/`) |
| `app-store-search-results.jpg` | Swar Meter: **hub** hero source (2:1 crop) |
| `appstore-header-1920x1080.png` | Bhagavad Gita: **hub** hero source (2:1 crop) |
| `purpose.txt` | Problem-led copy (shown on hub card) |

Regenerate heroes and icons:

```bash
./scripts/build-hub-assets.sh
```

Edit `purpose.txt` by hand when copy changes.

## Learn more staging (per app)

| File | Spec |
|------|------|
| `screenshots/01..06.webp` | Current store phone captures |
| `demo.mp4` | 3–8s silent screen recording |
| `demo-poster.webp` | Video poster |
| `reviews.json` | `[{ "userName", "score", "content" }]` |

`manifest.json` lists app order, accent colors, and learn-more paths.

Sacred Sutra kit is the reference; replace interim Swar/Gita heroes with dedicated 2:1 exports from store header masters when ready.
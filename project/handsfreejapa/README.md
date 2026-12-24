# Hands-free Japa — GitHub Pages

Live base: `https://digish.github.io/project/handsfreejapa/`

| Page | URL |
|------|-----|
| Marketing | `/project/handsfreejapa/` (`index.html`) |
| Privacy | `/project/handsfreejapa/privacy-policy.html` |
| Store / download shortcut | `/project/handsfreejapa.html` |

## App configuration

In the Flutter app:

```text
SHARE_URL=https://digish.github.io/project/handsfreejapa.html
PRIVACY_POLICY_URL=https://digish.github.io/project/handsfreejapa/privacy-policy.html
EXPLORE_OTHER_APPS=https://digish.github.io/project/
SUPPORT_EMAIL=digish.pandya@gmail.com
```

## Store URLs

Edit **`js/handsfreejapa-store.js`**:

- `IOS_APP_ID` — `6850649405`
- `IOS_STORE_LIVE` — `true`
- `ANDROID_PACKAGE` — `com.jaapauto.jaap_auto`
- `ANDROID_PLAY_LIVE` — `true`

Public listings:

- App Store: `https://apps.apple.com/us/app/hands-free-japa/id6850649405`
- Google Play: `https://play.google.com/store/apps/details?id=com.jaapauto.jaap_auto`

Loaded by `handsfreejapa.html` and the landing page. Keep hub badges and `downloadUrl` in JSON-LD in sync if a listing URL changes.

## Assets

Regenerate WebP and icons from the Flutter repo’s current store header, screenshots, and loading plates:

```bash
./handsfreejapa/scripts/optimize-assets.sh
```

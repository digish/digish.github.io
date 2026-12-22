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

- `IOS_APP_ID` — App Store numeric ID
- `IOS_STORE_LIVE` — set `true` when the App Store listing is public
- `ANDROID_PACKAGE` — `com.jaapauto.jaap_auto`
- `ANDROID_PLAY_LIVE` — set `true` when Google Play is public

Until those flags are true, phones are sent to the marketing page.

Loaded by `handsfreejapa.html`. After listings go live, also add store badges on the hub card and landing page, and `downloadUrl` in JSON-LD.

## Assets

Regenerate WebP and icons from the Flutter repo:

```bash
./handsfreejapa/scripts/optimize-assets.sh
```

# CursorThemes (Vencord plugin)

Change Discord's mouse cursor. Supports normal images, animated `.ani` files and GIF/APNG.
Themes can live in this GitHub repo, so adding a theme here shows up for everybody who has the
plugin, **without rebuilding Vencord**.

## Install (you and your friends)

You need Vencord built from source (custom plugins are not available in the prebuilt installer).

```bash
cd Vencord/src/userplugins
git clone https://github.com/UserMohd/cursor-themes cursorThemes
cd ../..
pnpm build
pnpm inject
```

Restart Discord, then enable **CursorThemes** in Settings > Vencord > Plugins.

Update the plugin code later with `git pull` inside `src/userplugins/cursorThemes`, then `pnpm build`.
New themes do not need that, see below.

## Add a theme (no rebuild for anyone)

1. Upload your cursor file to the `cursors/` folder (`.png`, `.gif`, `.webp`, `.cur`, `.ani`, max 3 MB).
2. Add an entry to `themes.json`:

```json
{
  "id": "mytheme",
  "name": "My Theme",
  "normal": "cursors/my-normal.png",
  "pointer": "cursors/my-pointer.png",
  "normalHotspot": [0, 0],
  "pointerHotspot": [0, 0],
  "animated": false
}
```

| field | meaning |
| --- | --- |
| `id` | unique, letters / numbers / `-` / `_`, max 40 characters |
| `name` | what the dropdown shows |
| `normal` | normal cursor file (path inside the repo) |
| `pointer` | optional, cursor over buttons and links |
| `normalHotspot`, `pointerHotspot` | optional `[x, y]` click point. Not needed for `.ani`, the file carries its own |
| `animated` | `true` only for animated GIF / APNG / WebP. `.ani` is detected automatically |

3. Commit. Everybody gets the theme on their next Discord start, or within 30 minutes while Discord is open.
   Reopen the plugin settings to see it in the list. Online themes are marked `[online]`.

## Point the plugin at your repo

Edit `DEFAULT_MANIFEST_URL` at the top of `index.tsx`:

```ts
const DEFAULT_MANIFEST_URL = "https://raw.githubusercontent.com/UserMohd/cursor-themes/main/themes.json";
```

Each person can also paste a different link in the plugin settings (field "Online themes").

## Notes

- The repo must be public. Only `raw.githubusercontent.com`, `gist.githubusercontent.com` and `cdn.jsdelivr.net` are allowed.
- GitHub caches raw files for about 5 minutes after a push.
- Online themes need the Vencord desktop build or Vesktop. In the browser version only the built-in themes work.
- Animated cursors are drawn by the plugin (browsers can't animate a real cursor), so they lag the mouse slightly.
- Only add cursor images you made or have the right to share.

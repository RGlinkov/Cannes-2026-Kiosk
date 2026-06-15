# INSIGHTS CANNES 2026 — Kiosk Site

Standalone Vue 3 + Vite site for a self-service kiosk.

**Target device:** 1080 × 1920 portrait **or** 1920 × 1080 landscape touch panel.

## Orientation modes

The layout supports two panel orientations. Orientation is derived from the
viewport at runtime (`src/composables/useOrientation.ts`): landscape when the
viewport is at least as wide as it is tall, otherwise portrait. Mount the panel
either way — no build flag needed.

| Mode | Size | Menu layout |
|---|---|---|
| Portrait | 1080 × 1920 | header (1080×480) + 2×2 buttons (540×480) + footer (1080×480) |
| Landscape | 1920 × 1080 | header (1920×200) + a row of 4 square buttons (960×960) |

## Pages

| View | Content |
|---|---|
| Menu | See orientation table above — fills the panel exactly, no scrolling |
| Agenda | 3 day tabs → part filter → session list → full-screen session details (description, speakers, moderators, sponsors) |
| Speakers | 3-column speaker wall (85 speakers) |
| Sponsors | Partners grouped by tier, logo size decreasing per tier |
| Floor plan | Placeholder — drop the image in when it arrives (see below) |

Sub-pages have a sticky bar with a large **Menu** button. After **2 minutes**
of inactivity the kiosk returns to the menu automatically
(`IDLE_TIMEOUT_MS` in `src/App.vue`).

## Run

```bash
npm install
npm run dev        # development, http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

The build uses a relative base path, so `dist/` can be copied anywhere and
served by any static web server on the kiosk device.

## Images to drop in

The kiosk degrades gracefully while these are missing (initials instead of
photos, text instead of logos).

| What | Where | Filename rule | Example |
|---|---|---|---|
| Speaker photos | `src/assets/speakers/*.png` | full name without spaces/dots/dashes | `ByronSharp.png`, `BesteUsdikenDemir.png` |
| Sponsor logos | `src/assets/sponsors/*.png` | lowercase name without separators | `curveanalytics.png`, `quiltai.png`, `gmc2.png` |
| Floor plan | `src/assets/kiosk/floor-plan.png` | — | then uncomment the `<img>` in `App.vue` |

### Menu artwork

Portrait and landscape use separate menu images in `src/assets/img/`. The
landscape set was seeded with stretched copies of the portrait art as
placeholders — replace them with final artwork at the listed sizes.

| Mode | Header | Button icons (agenda / speakers / sponsors / floorplan) |
|---|---|---|
| Portrait | `kiosk-header.png` (1080×480) | `kiosk-btn-*.png` (540×480) |
| Landscape | `kiosk-header-landscape.png` (1920×200) | `kiosk-btn-*-landscape.png` (960×960) |

These are the same filename rules as the main site
(`getAvatarKey` / `getLogoKey`), so you can copy the folders
`assets/img/cannes-2026/speakers` and `assets/img/cannes-2026/sponsors`
from the main project as-is.

## Updating the agenda

All event data lives in one file: `src/data/cannes-2026.data.ts`
(extracted verbatim from the main site's `pages/cannes-2026.vue`).
Edit slots/speakers/partners there; nothing else needs to change.

## Kiosk deployment tips

- Run the browser in kiosk mode, e.g.
  `chromium --kiosk --noerrdialogs --disable-pinch --overscroll-history-navigation=0 http://localhost:8080`
- The viewport meta is pinned to `width=1080`; on a true 1080×1920 panel the
  layout maps 1:1 to physical pixels.
- Fonts: Poppins loads from Google Fonts when online; offline kiosks fall
  back to the system font stack. For a fully offline install, self-host the
  font and replace the `<link>` in `index.html`.

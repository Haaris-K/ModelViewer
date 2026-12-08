# Video Game Sword History Museum — Style Guide

A minimal, mid-fidelity prototype style guide for the 3D Sword Museum built with plain HTML, CSS, JavaScript, local JSON data, and Google's `<model-viewer>`.

---

## 1. Project Structure

```text
ModelViewer/
├── 3D/
│   ├── Buster Sword.glb
│   ├── Emergy Sword.glb
│   ├── Kingdom Key.glb
│   ├── Master Sword.glb
│   ├── Monado.glb
│   ├── Pedestal Modern.glb
│   └── Pedestal.glb
├── css/
│   └── style.css
├── data/
│   ├── clashes.json
│   ├── trivia.json
│   └── weapons.json
├── fonts/
│   ├── Audiowide-Regular.ttf
│   ├── GAME_glm.ttf
│   ├── GamersDemoBold.ttf
│   ├── GamersDemoBoldItalic.ttf
│   ├── GamersDemoItalic.ttf
│   ├── GamersDemoRegular.ttf
│   └── Michroma-Regular.ttf
├── images/
│   ├── background.png
│   └── panorama.png
├── js/
│   └── main.js
├── index.html
└── STYLE_GUIDE.md
```

---

## 2. Color Palette & Surfaces

The prototype keeps a neutral dark-over-photo color scheme so the 3D models and `images/panorama.png` remain the visual focus.

| Token / Usage | Value | Where Used |
| --- | --- | --- |
| Primary Text | `#ffffff` | Headings, active labels, button text |
| Body Copy | `#e2e2e2` / `#e5e5e5` | Weapon summary, clash reason |
| Secondary / List Copy | `#cccccc` / `#bbbbbb` | Weapon specs, game title, picker prompt |
| Section Micro-Label | `#aaaaaa` | `.section-label` (`MOST ICONIC USER`, `CLASH RESULT`) |
| Welcome Backdrop | `rgba(0, 0, 0, 0.65)` | `.welcome-screen` |
| Info Panel Surface | `rgba(0, 0, 0, 0.78)` | `.info-panel` |
| Clash Result Surface | `rgba(0, 0, 0, 0.82)` | `.clash-result` |
| Floating Button | `rgba(0, 0, 0, 0.75)` | `.back-btn` |
| Hover Name Label | `rgba(0, 0, 0, 0.55)` | `.exhibit-label` (pill, `border-radius: 999px`) |
| Subtle Card Inset | `rgba(255, 255, 255, 0.08)` | `.iconic-user-box` |
| Secondary Button Fill | `rgba(255, 255, 255, 0.14)` | `.compare-btn`, `.dismiss-clash-btn` |
| Button Hover Fill | `rgba(255, 255, 255, 0.25)` – `0.28` | `.compare-btn:hover`, `.dismiss-clash-btn:hover` |
| Hairline Borders | `rgba(255, 255, 255, 0.15)` – `0.35` | Card borders, section dividers, buttons |
| Hover Glow (3D Sword) | `rgba(255, 255, 255, 0.88)` + `rgba(160, 215, 255, 0.72)` | `.exhibit.is-hovered .weapon-viewer` |

---

## 3. Typography

### Font Families
- **Main Headers (`Audiowide`):** Loaded from `fonts/Audiowide-Regular.ttf` and applied to `.welcome-title`, `.weapon-name`, and `.level-label`.
- **Body & UI Text (`Michroma`):** Loaded from `fonts/Michroma-Regular.ttf`, set on `body` with system sans-serif fallbacks:
```css
font-family: "Michroma", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
```

### Type Scale

| Role | Class | Font | Size | Weight | Styling |
| --- | --- | --- | --- | --- | --- |
| Welcome Title | `.welcome-title` | `Audiowide` | `clamp(2rem, 4.5vw, 3.5rem)` | `400` | `line-height: 1.25`, `letter-spacing: 0.03em` |
| Weapon Name (Detail) | `.weapon-name` | `Audiowide` | `1.75rem` | `400` | `letter-spacing: 0.03em` |
| Level Label | `.level-label` | `Audiowide` | `1rem` | `400` | `letter-spacing: 0.03em` |
| Iconic User Name | `.weapon-user` | `Michroma` | `1rem` | `500` | — |
| Welcome Prompt | `.welcome-prompt` | `Michroma` | `1rem` | `400` | `letter-spacing: 0.04em` |
| Clash Result Title | `.clash-result-title` | `Michroma` | `1rem` | `600` | — |
| Summary Text | `.weapon-summary` | `Michroma` | `0.98rem` | `400` | `line-height: 1.6` |
| Hover Exhibit Label | `.exhibit-label` | `Michroma` | `0.95rem` | `400` | `letter-spacing: 0.02em` |
| Detail List & Reason | `.weapon-details li`, `.clash-result-reason` | `Michroma` | `0.9rem` | `400` | `line-height: 1.4` – `1.45` |
| Game / Origin Eyebrow | `.weapon-game` | `Michroma` | `0.85rem` | `400` | `uppercase`, `letter-spacing: 0.08em` |
| Section Micro-Label | `.section-label` | `Michroma` | `0.75rem` | `400` | `uppercase`, `letter-spacing: 0.08em` |
| Dismiss Button | `.dismiss-clash-btn` | `Michroma` | `0.78rem` | `400` | — |

---

## 4. Layout, Layering & Breakpoints

### Full-Screen Museum Stage
- `.museum` fills `100vw × 100vh` with `images/panorama.png` (`background-size: auto 100%`, `background-repeat: repeat-x`), scrolling horizontally in sync with the gallery (`bgOffsetX`), and `body` sets `overflow: hidden`.
- Each `.exhibit` is `clamp(280px, 38vh, 460px)` wide and anchored to `bottom: 0`.
  - `.weapon-viewer` is `72vh` tall with `margin-bottom: -14vh` so the weapon sits closely above the pedestal without clipping.
  - `.pedestal-viewer` (`3D/Pedestal Modern.glb`) is `42vh` tall, covering `100vh` total height from top to bottom.

### Z-Index Stack

| Layer | `z-index` | Element |
| --- | --- | --- |
| Pedestal Model | `1` | `.pedestal-viewer` |
| Weapon Model | `2` | `.weapon-viewer` |
| Hover Weapon Label | `5` | `.exhibit-label` |
| Active / Dueling Exhibits | `20` | `.exhibit.is-active`, `.exhibit.is-challenger` |
| Level & EXP HUD | `25` | `.level-hud` |
| Info Panel | `30` | `.info-panel` |
| Clash Result Box | `35` | `.clash-result` |
| Back Button | `40` | `.back-btn` |
| Trivia Modal | `60` | `.trivia-modal` |
| Welcome Overlay | `100` | `.welcome-screen` |

### Responsive Breakpoint (`max-width: 820px`)
- `.exhibit` narrows to `clamp(220px, 48vw, 320px)` with `.weapon-viewer` at `70vh` (`margin-bottom: -12vh`) and `.pedestal-viewer` at `42vh`.
- `.info-panel` anchors across the bottom (`left: 5%; right: 5%; bottom: 20px; width: auto;`).
- `.clash-result` sits above the info panel (`left: 5%; right: 5%; top: 46%; width: auto;`).
- In `js/main.js`, `getDetailPlacement()` centers zoomed swords horizontally (`50%` X, `30%` Y—or `25%` Y when a clash result is shown).

---

## 5. 3D `<model-viewer>` Standards

- **Shared Lighting & Rendering:** `tone-mapping="neutral"`, `exposure="0.85"` (weapons) / `0.9` (pedestals), `shadow-intensity="0.93"` (weapons) / `0.8` (pedestals), `interaction-prompt="none"`.
- **Framing & Bounds:**
  - Weapons default to `camera-orbit="0deg 75deg 110%"` and `field-of-view="auto"`.
  - `disable-zoom` is set on every `<model-viewer>` so users cannot zoom models out of visual bounds.
  - `camera-controls` is omitted in gallery view and only added after zooming into a weapon's detail view.
- **Pedestals:** Every `.pedestal-viewer` uses `3D/Pedestal Modern.glb` with `pointer-events: none` and fades out (`opacity: 0`) when `.exhibit.is-zoomed` is active.

---

## 6. UI Components & States

- **Welcome Screen (`.welcome-screen`):** Full-viewport click target hiding `.gallery` (`opacity: 0; pointer-events: none;`) until clicked. `.welcome-prompt` flashes continuously (`flashPrompt` `1.8s` between `opacity: 1` and `0.15`).
- **Info Panel (`.info-panel`):** Right-side card (`right: 6%; top: 50%; width: 40%; max-width: 460px; max-height: 85vh; border-radius: 10px; padding: 28px 32px;`).
- **Most Iconic User (`.iconic-user-box`):** Inset callout with a `3px` white left accent border inside `#info-panel`.
- **Clash Controls (`.clash-section`):** Full-width `.compare-btn` toggles `#clash-picker`, which presents the remaining 4 weapons in a 2-column `.clash-options` grid (`gap: 8px`).
- **Clash Result Box (`.clash-result`):** Bottom-left card (`left: 28%; bottom: 24px; width: 38%; max-width: 440px;`) positioned directly beneath the winning weapon, containing a header, `.dismiss-clash-btn`, winner title, and reason.
- **Level & EXP HUD (`.level-hud`):** Bottom-right card (`right: 24px; bottom: 24px; width: 240px;`) visible only on the scrolling gallery screen, displaying `.level-label`, `.exp-text`, `.exp-bar-fill` (`#4ade80` green when pending EXP > 0, `#ffffff` otherwise), and an `.exp-tooltip` shown on hover explaining the level system and trivia EXP.
- **Trivia Modal (`.trivia-modal`):** Centered overlay (`max-width: 480px`) with 4 multiple-choice `.trivia-option-btn` buttons (green `.is-correct` / red `.is-wrong` feedback states) and a `Continue` button.
- **Back Button (`.back-btn`):** Fixed top-left (`top: 24px; left: 24px; border-radius: 6px;`), visible only in detail view.

---

## 7. Motion & Interaction Rules

| Interaction | Behavior & Timing |
| --- | --- |
| **Passive Gallery Scroll** | All 5 exhibits drift left-to-right at `45 px/s` (`MOVE_SPEED`) and wrap seamlessly at both screen edges. |
| **Drag-to-Scroll** | Clicking and holding anywhere non-interactable (`.museum` outside `.weapon-viewer`, buttons, panels, HUD, and modals) switches cursor to `grabbing` and drags the conveyor forward or backward. |
| **Sword Hover** | Hovering a `.weapon-viewer` pauses scrolling, lifts the weapon `-6px`, fades in `.exhibit-label`, and applies a white/blue `drop-shadow` glow + `brightness(1.12)`. |
| **Select Weapon** | Spins the 3D sword `380deg` (`spinAndZoomWeapon`) simultaneously with a `0.7s ease-in-out` zoom and slide to the left (`28%` X, `50%` Y), fading out the pedestal and other exhibits. |
| **Sword Clash** | Places both swords side-by-side (`35%` and `65%` X) facing each other, plays `swingLeft` / `swingRight` (`0.95s ease-in-out`), fades out the loser, and zooms in on the winner (`40%` Y) with `#clash-result` below. |
| **Dismiss Clash Result** | Clicking `Dismiss`, starting another clash, or clicking `Back to Museum` hides `#clash-result`; manual dismiss also smoothly re-centers the active weapon (`50%` Y). |
| **Random Trivia Check** | Every `60s` spent on the scrolling screen, rolls `1–100`; `80+` shows an unanswered question for a random sword. Correct answers grant `1 EXP` (Lv1: 1, Lv2: 2, Lv3: 3, Lv4: Max) and never repeat; wrong answers can reappear. |

---

## 8. Data Conventions

- **`data/weapons.json`**: Array of weapon objects (`id`, `name`, `game`, `iconicUser`, `model`, `summary`, `details`).
- **`data/clashes.json`**: Object mapping sorted weapon ID pairs (`"id-a|id-b"`) to deterministic `{ "winner", "reason" }` outcomes.
- **`data/trivia.json`**: Array of 10 trivia objects (2 per weapon) with `id`, `weaponId`, `weaponName`, `question`, `options` (4 choices), and `correctIndex`.
- **Offline Fallback:** `js/main.js` embeds `fallbackWeapons`, `fallbackClashes`, and `fallbackTrivia` so the prototype works identically whether served over HTTP or opened directly via `file:///`.

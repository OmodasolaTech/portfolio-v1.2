# Tech_D_Girl — Brand Assets

**Creator brand:** Tech_D_Girl (TDG)
**Portfolio:** Dasola Adebowale

> **Building in public.**
> **One decision at a time.**

Documenting the journey from product designer to design engineer — sharing the decisions, systems, experiments and lessons learned while building products in public.

---

## Colour palette

The approved palette. Use these values exactly.

| Token | Hex | Role |
|---|---|---|
| **Rich Black** | `#0B0D12` | Primary background |
| **Charcoal** | `#171A21` | Surfaces, cards, footers |
| **Warm White** | `#F5F5F7` | Backgrounds, sections, light mode |
| **Stone** | `#D6D6DA` | Neutral, secondary surfaces |
| **Periwinkle** | `#8A8CFF` | Accents, links, CTAs, highlights |
| **Deep Purple** | `#6A5CFF` | Hover states, active elements |

**Usage:**
- Rich Black — primary text, headings, high-contrast elements
- Charcoal — surfaces, cards, navigation, footers
- Stone / Warm White — backgrounds, sections, light mode
- Periwinkle — accents, links, CTAs, highlights
- Deep Purple — hover states, active elements

The **D+G** letterforms use a **Periwinkle → Deep Purple** linear gradient (top-left to bottom-right). The **T crossbar** is **Stone** (`#D6D6DA`) — deliberately distinct. Solid-colour variants are provided for contexts where gradients are unsuitable (single-colour print, embroidery, very small sizes); in these, the T retains its neutral tone and the DG becomes a single accent colour.

---

## Typography

| Role | Typeface | Weights |
|---|---|---|
| Headings & statements | **Cormorant Garamond** | Regular · Medium · SemiBold |
| Body, UI, readability | **Inter** | Regular · Medium · SemiBold |

Cormorant Garamond is elegant, editorial and timeless. Inter is clean, neutral and highly legible.

---

## Logo usage

### The mark
An interlocking **T + D + G** monogram — the initials of **Tech_D_Girl**.

- The **T** is the horizontal crossbar at the top, rendered in **Stone**. The D's vertical stem doubles as the T's stem.
- The **D** and **G** interlock below it, rendered in the **Periwinkle → Deep Purple** gradient — a serif D whose bowl overlaps a G.

All three letters read as one continuous form. **The T is an essential part of the mark and must never be removed, hidden, or recoloured to match the DG.** Its distinct Stone colour is intentional — it separates the T from the DG while keeping the whole legible as a single monogram.

### Variants provided

| File | Use |
|---|---|
| `icon/icon.svg` | Primary mark, Periwinkle→Deep Purple gradient. Default. |
| `icon/icon-dark.svg` | Solid **Periwinkle** — for use **on dark backgrounds** |
| `icon/icon-light.svg` | Solid **Deep Purple** — for use **on light backgrounds** |
| `logo/logo.svg` | Horizontal lockup (mark + wordmark + tagline), dark text |
| `logo/logo-dark.svg` | Horizontal lockup **on Rich Black** |
| `logo/logo-light.svg` | Horizontal lockup **on Warm White** |
| `lockups/logo-horizontal.*` | Mark left, wordmark right |
| `lockups/logo-vertical.*` | Mark above, wordmark centred below |
| `lockups/logo-square.*` | Square-format lockup (social, avatars, tiles) |
| `wordmark/wordmark.svg` | Wordmark only, no mark |

### Minimum size

| Asset | Minimum |
|---|---|
| Mark (icon) alone | **24 px** tall (digital) · **8 mm** (print) |
| Horizontal lockup | **120 px** wide (digital) · **30 mm** (print) |
| Vertical lockup | **80 px** wide (digital) · **22 mm** (print) |

Below these sizes the monogram's overlapping strokes lose definition. Use the bare mark, never the lockup, at small sizes.

### Clear space

Maintain clear space around the logo equal to **the height of the D's bowl** (approximately 25% of the mark's total height) on all sides. Nothing — text, imagery, edges, or other marks — may enter this zone.

For the lockups, measure clear space from the outermost element (mark or wordmark, whichever extends further).

---

## Do's and Don'ts

### ✅ Do
- Use the logo with adequate clear space.
- Use approved colours only.
- Maintain high contrast between the mark and its background.
- Be intentional with typography.
- Keep layouts clean and consistent.
- Use the solid variants when a gradient will not reproduce well.

### ❌ Don't
- Don't stretch or distort the logo.
- Don't change the colours.
- Don't add effects or shadows.
- Don't rotate the logo.
- Don't overcrowd the layout.
- Don't recreate or redraw the mark — always use the provided files.
- **Don't remove or recolour the T crossbar.** It is part of the monogram (Tech_D_Girl), not a decorative element.
- Don't place the mark on a background that compromises its contrast.

---

## Export information

### Folder structure

```
brand/
├── logo/          logo.svg · logo-dark.svg · logo-light.svg
├── icon/          icon.svg · icon-dark.svg · icon-light.svg
├── favicon/       favicon.svg · favicon-32/48/64/128/256/512.png
├── apple/         apple-touch-icon.png (180×180)
├── android/       android-chrome-192.png · android-chrome-512.png
├── social/        social-avatar.png (2048×2048, transparent)
├── wordmark/      wordmark.svg · wordmark-dark.svg · wordmark.png
└── lockups/       logo-horizontal · logo-vertical · logo-square (.svg + .png)
```

### Formats

- **SVG** — true vector paths. No embedded rasters. Scalable to any size. Use these wherever possible (web, print, large format).
- **PNG** — transparent backgrounds where appropriate (social avatar, wordmark, lockups). Favicons and app icons use the Rich Black rounded tile.

### Favicon / app icon
Favicons and app icons place the gradient mark on a **Rich Black rounded tile** — this guarantees contrast and legibility against any browser chrome, home screen, or wallpaper.

### Social avatar
`social-avatar.png` is **2048×2048 with a transparent background**, containing the bare gradient mark. Add your own background if the platform requires one.

---

## Technical notes

- SVGs use `fill-rule="evenodd"` so the monogram's counters (the enclosed spaces inside the D and G) render correctly. Do not remove this attribute.
- The mark is built as **two path groups**: the **T** (Stone) and the **D+G** (gradient). They share one coordinate space and align exactly. Keep both groups — removing the first drops the T.
- The gradient is defined as a `<linearGradient id="tdg">`. If you inline multiple SVGs into one page, ensure the gradient IDs remain unique to avoid collisions.
- Wordmark SVGs reference **Cormorant Garamond** and **Inter** by name, with serif/sans fallbacks. For contexts where those fonts may not be available, use the provided PNG, or convert the text to outlines.

---

© 2025 Tech_D_Girl · Building in public. One decision at a time.

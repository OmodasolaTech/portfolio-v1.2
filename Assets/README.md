# Approved Portfolio Media Assets

Exported exactly as approved. **Nothing was regenerated, redesigned, or reinterpreted.** All videos, posters, and product screenshots are the original approved files.

---

## Structure

```
Assets/
├── hero/
├── profile/
├── sitelytics/
│   ├── videos/
│   ├── posters/
│   └── images/
└── prinstar/
    ├── videos/
    ├── posters/
    └── images/
```

---

## hero/

| File | Size | Use |
|---|---|---|
| `hero-portrait.jpg` | 657 × 1422 | Hero section, full-bleed. Apply grade in CSS: `grayscale(45%) contrast(1.05) brightness(0.62)` + gradient overlay. **Do not bake the grade into the file.** Object-position ~`60% 22%`. |

> ⚠️ **Known limitation:** 657 × 1422 is adequate for a portrait placement but may soften across a full-bleed desktop hero. If a higher-resolution original exists, substitute it under the same filename. Do **not** upscale artificially or replace with a different photograph.

## profile/

| File | Size | Use |
|---|---|---|
| `about-portrait.jpg` | 657 × 1422 | About section. Lighter grade (`grayscale(20%)`). Spec calls for a *wider environmental crop* than the hero — crop via CSS `object-position`, or supply a purpose-cut wider export under the same filename. |

---

## sitelytics/

### videos/ — *both approved, per MEDIA_SPEC.md v3*

| File | Dimensions | Duration | Size | Placement |
|---|---|---|---|---|
| `sitelytics-launch.mp4` | 1920 × 1080 (16:9) | 14.5s | 2.7 MB | **Case study hero** — `/work/sitelytics`. Native 16:9, never cropped to portrait. |
| `sitelytics-card.mp4` | 1080 × 1350 (4:5) | 14.5s | 2.2 MB | **Homepage gallery card** — Sitelytics `ProjectPoster` only. Captions retained. |

Both: H.264 / yuv420p / `+faststart` / **no audio track**.

### posters/

| File | Dimensions | Pairs with |
|---|---|---|
| `sitelytics-launch-poster.jpg` | 1920 × 1080 | `sitelytics-launch.mp4` |
| `sitelytics-card-poster.jpg` | 1080 × 1350 | `sitelytics-card.mp4` |

### images/ — real product screens

| File | Dimensions | Content |
|---|---|---|
| `sitelytics-home.png` | 1284 × 2778 | URL entry / "Improve your website with a quick scan" |
| `sitelytics-scan-failed.png` | 1284 × 2778 | "Oops! URL Didn't Load" — the failure + recovery state |
| `sitelytics-scanning.png` | 1284 × 2778 | Mid-scan — wave loader partial, steps in progress |
| `sitelytics-scan-complete.png` | 1284 × 2778 | Scan complete — loader full, all steps checked |
| `sitelytics-scan-result-76.png` | 1284 × 2778 | **76/100 Website Score** — the strongest product frame |
| `sitelytics-scan-result.png` | 2000 × 2548 | Scan result (earlier export) — gallery poster fallback |
| `sitelytics-scan-1.png` | 2000 × 2000 | Scan screen reference |
| `sitelytics-scan-2.png` | 2000 × 2000 | Scan screen reference |
| `sitelytics-landing.jpg` | 900 × 410 | Landing / marketing screen |

---

## prinstar/

### videos/ — *both approved, per MEDIA_SPEC.md v3*

| File | Dimensions | Duration | Size | Placement |
|---|---|---|---|---|
| `prinstar-launch.mp4` | 1920 × 1080 (16:9) | 14.0s | 2.6 MB | **Case study hero** — `/work/prinstars`. Native 16:9, never cropped to portrait. |
| `prinstar-card.mp4` | 1080 × 1350 (4:5) | 14.0s | 2.5 MB | **Homepage gallery card** — Prinstar `ProjectPoster` only. Captions dropped (card supplies its own copy). |

Both: H.264 / yuv420p / `+faststart` / **no audio track**.

### posters/

| File | Dimensions | Pairs with |
|---|---|---|
| `prinstar-launch-poster.jpg` | 1920 × 1080 | `prinstar-launch.mp4` |
| `prinstar-card-poster.jpg` | 1080 × 1350 | `prinstar-card.mp4` |

### images/ — real product screens

| File | Dimensions | Content |
|---|---|---|
| `prinstar-splash.png` | 1560 × 3376 | Prinstar splash / logo screen |
| `prinstars-vendor-home.jpg` | 1560 × 5532 | Vendor dashboard |
| `prinstars-view-accept.jpg` | 1560 × 4192 | View & accept order |
| `prinstars-begin-production.jpg` | 1560 × 3592 | Pre-commit "Begin production" screen |
| `prinstars-timer.jpg` | 1560 × 3376 | Production timer — **green** state |
| `prinstars-timer-state-2.jpg` | 1560 × 3376 | Production timer — **amber** state |
| `prinstars-timer-state-3.jpg` | 1560 × 4328 | Production timer — **red** state |

---

## Placement rules (from MEDIA_SPEC.md v3)

| Asset | Appears ONLY here |
|---|---|
| `prinstar-card.mp4` | Prinstar card, homepage gallery |
| `prinstar-launch.mp4` | Hero of `/work/prinstars` |
| `sitelytics-card.mp4` | Sitelytics card, homepage gallery |
| `sitelytics-launch.mp4` | Hero of `/work/sitelytics` |

- **Never swap a landscape cut into a card, or a portrait cut into a case-study hero.**
- **Never place one project's video on the other project's surface.**
- **Do not build per-breakpoint video variants.** One 4:5 file covers all three card breakpoints (3:4 desktop → ~4:5 tablet → ~4:5/1:1.2 mobile) with only a sliver of crop.

---

## Constraints

- **Do not regenerate, re-render, or recreate any of these files.**
- **Do not re-edit, re-cut, re-time, or colour-grade the videos.** Re-compression for file size (CRF/bitrate only, picture unchanged) is the sole permitted operation.
- **Do not substitute placeholders, stock imagery, or generated mockups** for any missing asset. If something is missing, stop and request it.
- All product imagery is **real product screenshots**. Never replace with mockups.

---

## Naming note

Project files use both `prinstar-` (videos, splash) and `prinstars-` (screenshots) prefixes, reflecting how each was originally exported. The **product name is Prinstar** (singular), per the logo. Filenames were preserved exactly rather than renamed, per the instruction to keep filenames intact. Rename only if you also update `MEDIA_SPEC.md` and all code references.

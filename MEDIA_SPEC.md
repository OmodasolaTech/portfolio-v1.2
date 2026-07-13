# MEDIA_SPEC.md
### v3 — supersedes v2

Implementation specification for the **Prinstar** and **Sitelytics** launch films inside the portfolio.
Implementation only — no creative decisions, no redesign.

> **What changed from v2:** v2 covered Prinstar only (two cuts). v3 adds the **Sitelytics** launch film, also in two cuts (landscape + portrait), following the identical pattern. **Four approved video assets total.** All are final and approved.

> **Why two cuts per project:** a 16:9 film cropped into a portrait gallery card loses roughly the outer 44% of its width, destroying on-screen captions. Each project therefore ships a landscape cut (case-study hero) and a portrait 4:5 cut (gallery card). A 4:5 source sits in the middle of the card's breakpoint range (3:4 desktop → ~4:5 tablet → ~4:5/1:1.2 mobile), so `object-fit: cover` crops only a sliver at any size. **One portrait file serves all three breakpoints — do not build per-breakpoint variants.**

---

# Video Assets

## Asset 1 — Case study hero (landscape)

| Field | Value |
|---|---|
| **Filename** | `prinstar-launch.mp4` |
| **Dimensions** | 1920 × 1080 (16:9) |
| **Duration** | 14.0s |
| **Encoding** | H.264 / yuv420p / `+faststart` / **no audio track** · ~2.6 MB |
| **Path** | `public/assets/video/prinstar-launch.mp4` |
| **Referenced as** | `/assets/video/prinstar-launch.mp4` |
| **Purpose** | The full launch film. Includes on-screen editorial captions and the green→amber→red state bar. |
| **Section** | **Prinstar case study page** (`/work/prinstars`) |
| **Placement** | Full-width hero at the top of the case study, above `CaseHero`. Plays at native 16:9 — **never cropped to portrait.** |
| **Priority** | Above-the-fold on that route. May use `preload="metadata"`. Not the LCP element (its poster is). |
| **Poster image** | `prinstar-launch-poster.jpg` → `public/assets/images/prinstar-launch-poster.jpg` |
| **Fallback image** | `prinstars-timer.jpg` (existing approved real screenshot) |

## Asset 2 — Homepage gallery card (portrait)

| Field | Value |
|---|---|
| **Filename** | `prinstar-card.mp4` |
| **Dimensions** | 1080 × 1350 (4:5) |
| **Duration** | 14.0s |
| **Encoding** | H.264 / yuv420p / `+faststart` / **no audio track** · ~2.5 MB |
| **Path** | `public/assets/video/prinstar-card.mp4` |
| **Referenced as** | `/assets/video/prinstar-card.mp4` |
| **Purpose** | Portrait recut of the same film for the gallery card. Same 14s, same beats, same real screens, same atmosphere. **On-screen captions removed** — the card supplies its own copy (project name, role sentence, hover insight), so video captions would be redundant and unreadable at card size. Retains the opening hook, the state bar, and the closing lockup. |
| **Section** | Selected Work gallery (homepage) |
| **Placement** | Inside the **Prinstar** `ProjectPoster` card only — occupies the poster's image area, replacing the static poster image as the card's visual. |
| **Priority** | Below-the-fold. **Lazy.** Never preloaded. Never the LCP element. |
| **Poster image** | `prinstar-card-poster.jpg` → `public/assets/images/prinstar-card-poster.jpg` |
| **Fallback image** | `prinstars-timer.jpg` (existing approved real screenshot) |

## Asset 3 — Sitelytics case study hero (landscape)

| Field | Value |
|---|---|
| **Filename** | `sitelytics-launch.mp4` |
| **Dimensions** | 1920 × 1080 (16:9) |
| **Duration** | 14.5s |
| **Encoding** | H.264 / yuv420p / `+faststart` / **no audio track** · ~2.7 MB |
| **Path** | `public/assets/video/sitelytics-launch.mp4` |
| **Referenced as** | `/assets/video/sitelytics-launch.mp4` |
| **Purpose** | The Sitelytics launch film. Communicates website intelligence: URL entry → scan failure → graceful recovery → live analysis → the 76/100 result. Set in a **deep blueprint environment** (draughtsman grid, wireframe site specimens, measurement callouts, inspection network, scanning beam) — deliberately distinct from Prinstar's world. Includes on-screen editorial captions. |
| **Section** | **Sitelytics case study page** (`/work/sitelytics`) |
| **Placement** | Full-width hero at the top of the case study, above `CaseHero`. Native 16:9 — **never cropped to portrait.** |
| **Priority** | Above-the-fold on that route. May use `preload="metadata"`. Not the LCP element (its poster is). |
| **Poster image** | `sitelytics-launch-poster.jpg` → `public/assets/images/sitelytics-launch-poster.jpg` |
| **Fallback image** | `sitelytics-scan-result.png` (existing approved real screenshot) |

## Asset 4 — Sitelytics gallery card (portrait)

| Field | Value |
|---|---|
| **Filename** | `sitelytics-card.mp4` |
| **Dimensions** | 1080 × 1350 (4:5) |
| **Duration** | 14.5s |
| **Encoding** | H.264 / yuv420p / `+faststart` / **no audio track** · ~2.2 MB |
| **Path** | `public/assets/video/sitelytics-card.mp4` |
| **Referenced as** | `/assets/video/sitelytics-card.mp4` |
| **Purpose** | Portrait recut for the gallery card. Same 14.5s, same beats, same real screens, same blueprint environment. **Captions are RETAINED** (unlike the Prinstar card cut) — they were authored short and set large (52px headline / 22px sub), stacked above the device, so they remain readable at card size on mobile. |
| **Section** | Selected Work gallery (homepage) |
| **Placement** | Inside the **Sitelytics** `ProjectPoster` card only — occupies the poster's image area, replacing the static poster image. |
| **Priority** | Below-the-fold. **Lazy.** Never preloaded. Never the LCP element. |
| **Poster image** | `sitelytics-card-poster.jpg` → `public/assets/images/sitelytics-card-poster.jpg` |
| **Fallback image** | `sitelytics-scan-result.png` (existing approved real screenshot) |

---

### Why one 4:5 file covers every breakpoint

The Prinstar poster card's aspect ratio is **3:4** (desktop), **~4:5** (tablet), **~4:5 / 1:1.2** (mobile) per the approved gallery spec. All three are portrait and close in shape. A 4:5 source sits in the middle of that range, so `object-fit: cover` crops only a **sliver** at any breakpoint — not a destructive crop. **One portrait file serves all three breakpoints.** Do not create per-breakpoint video variants.

---

# Placement Rules

| Asset | Appears ONLY here |
|---|---|
| `prinstar-card.mp4` | Prinstar card, homepage Selected Work gallery |
| `prinstar-launch.mp4` | Hero of `/work/prinstars` |
| `sitelytics-card.mp4` | Sitelytics card, homepage Selected Work gallery |
| `sitelytics-launch.mp4` | Hero of `/work/sitelytics` |

- No video appears in the Hero, Name Beat, How I Think, Lab, About, Contact, or Footer.
- **Never swap a landscape cut into a card, or a portrait cut into a case-study hero.** They are cut for their containers and are **not interchangeable**.
- **Never place one project's video on the other project's card or page.**
- Each case study also contains its interactive showpiece (`ProductionTimerShowpiece` on Prinstar, `ScanShowpiece` on Sitelytics). The hero video and the showpiece **coexist** on each page — the video opens; the showpiece is the interactive proof. Do not remove either.
- Exactly one `<video>` element per asset exists in the DOM (four total across the site; two on the homepage, one on each case-study route).

Any additional placement requires written approval and an update to this document.

---

# Playback Behaviour

Applies to **both** assets unless noted.

| Behaviour | Setting |
|---|---|
| **Autoplay** | Programmatic only — triggered when the element enters the viewport. Do **not** use the declarative `autoplay` attribute. |
| **Muted** | Yes, always. Required for autoplay permission. |
| **Loop** | Yes. |
| **Plays inline** | Yes. `playsinline` + `webkit-playsinline` — prevents iOS fullscreen takeover. |
| **Controls** | None. No `controls` attribute. No play/pause UI, scrubber, or fullscreen affordance in any state. |
| **Sound** | None. Neither asset has an audio track. Never unmute; never add an unmute control. |
| **Start condition** | Playback begins only after the poster is rendered and the element is in the viewport. Never start against a blank/black frame. |
| **Fade into playback** | On `canplay` / `loadeddata`, the video layer fades in over the poster: `opacity 0 → 1`, **400ms**, `cubic-bezier(0.22, 1, 0.36, 1)` (`duration-base` + `ease-smooth`). The poster remains beneath in the DOM so there is never a gap. |

Tie the fade to the `canplay`/`loadeddata` event — not a fixed timeout.

---

# Viewport Behaviour

One Intersection Observer per video element.

| Rule | Behaviour |
|---|---|
| **Lazy load** | Source is not fetched on page load. Start with `preload="none"` and no `src`; attach the source only when the element approaches the viewport. (The case-study hero may use `preload="metadata"` since it is above the fold on its route.) |
| **Play on enter** | Entering viewport (threshold `0.35`) → `.play()`. |
| **Pause on exit** | Leaving viewport → `.pause()`. |
| **Resume on re-enter** | Becoming visible again → `.play()`, resuming from the paused position. |
| **Do not restart** | Never reset `currentTime` on re-entry. Restart happens **only** on full page reload. |
| **Observer config** | threshold `0.35`, `rootMargin: '0px 0px -5% 0px'` |

`loop` is enabled; pause/resume must not disturb the loop.

---

# Performance

- **Format:** MP4, H.264, `yuv420p`, `+faststart`. Both delivered assets are already encoded correctly.
- **Compression:** delivered at CRF 20–23, ~2.2–2.7 MB each. This meets target. **Do not re-encode unless file size must be reduced** — and then adjust CRF/bitrate only, never re-edit the picture.
- **No 4K master is shipped**, by design. The card renders at roughly half the width of a 1440px container; the case-study hero at full container width. 1080-class source is more than sufficient.
- **Responsive loading:** one file per placement. No per-breakpoint variants.
- **Poster loads first:** the poster image is the only media fetched on initial load — a normal lazy `next/image`. Video is fetched afterward, on viewport approach.
- **Prevent layout shift:** the container declares a fixed `aspect-ratio` in CSS **before** any media loads. Poster, video, and fallback occupy the identical box. **CLS contribution must be 0.**
- **Lighthouse:** must not regress. Neither video may be the LCP element, block the main thread on load, or trigger an above-the-fold network request on the homepage.

---

# Responsive Behaviour

## Homepage cards — `prinstar-card.mp4` and `sitelytics-card.mp4` (both 4:5)

Both cards behave identically.

| Breakpoint | Card layout | Video container |
|---|---|---|
| **Desktop** (>1024px) | One of two equal gallery columns, 28px gap | Poster box **3:4**. Video fills via `object-fit: cover`. Minor vertical crop from the 4:5 source. |
| **Tablet** (640–1024px) | 2 columns → single column below ~768px | Poster box **~4:5** — near-exact match to the source. Effectively no crop. |
| **Mobile** (<640px) | Single column, full-width card | Poster box **~4:5 / 1:1.2**. Minimal crop. |

## Case study heroes — `prinstar-launch.mp4` and `sitelytics-launch.mp4` (both 16:9)

Both heroes behave identically.

| Breakpoint | Container |
|---|---|
| **Desktop** | Full container width, **16:9** box. Native ratio — no crop. |
| **Tablet** | Full width, **16:9** retained. |
| **Mobile** | Full width, **16:9** retained. Do **not** crop it to portrait on small screens, and do **not** substitute the card cut. |

Rules holding at every breakpoint, both assets:

- Container aspect ratio declared in CSS (`aspect-ratio`) so the box is reserved before load.
- Video, poster, and fallback absolutely positioned `inset: 0`, each `width: 100%; height: 100%`.
- `object-fit: cover` on all three. **Never `contain`** (which would letterbox).
- **No black bars, ever.**
- `object-position: center center` for both assets. Each asset is cut to match its container's shape family, so no special tuning is required — but verify in QA that no critical product UI is lost.

---

# Accessibility

- **Decorative media.** Both videos convey nothing not otherwise available in text (card copy, case study prose). Mark each `<video>` `aria-hidden="true"`. No alt-equivalent narration.
- The **card** carries its own accessible name (the existing `ProjectPoster` `aria-label`). The video neither adds to nor interferes with it.
- Videos must **not** be focusable. No `tabindex`; no controls.
- **Reduced motion** (`prefers-reduced-motion: reduce`):
  - **Do not load the video at all.** Do not attach `src`; do not fetch the file.
  - Display **only the poster image**, statically.
  - Do not run the fade transition.
  - Hard requirement — reduced-motion users must never receive an autoplaying loop, and should not pay the bandwidth cost.
- No captions or transcript are required: all four assets are muted, decorative, and have no audio track. **Note:** `prinstar-launch.mp4`, `sitelytics-launch.mp4`, and `sitelytics-card.mp4` contain on-screen editorial captions burned into the picture. Their content is duplicated in the case study / card copy, so no separate text alternative is required — but **do not treat burned-in video text as an accessible substitute for real page copy.**

---

# Visual Behaviour

- **No borders** on the video itself. The `ProjectPoster` card's existing border and `border-radius: 20px` (`overflow: hidden`) clip the card video. The case-study hero uses the page's own container treatment.
- **No browser controls** in any state, including hover, tap, or long-press. Also set `controlsList="nodownload nofullscreen noremoteplayback"` and `disablePictureInPicture`.
- **No black bars.** Guaranteed by `object-fit: cover`.
- **No abrupt looping.** Both cuts open on a fade-up and close on a fade-to-black, so the loop reads as a natural pulse rather than a hard cut. This is intended. **Do not "fix" the loop by trimming, re-timing, or cross-fading the asset** — that would modify an approved video.
- **No flashy transitions.** The only transition is the poster→video crossfade (400ms, `ease-smooth`). No zoom, slide, wipe, or scale-on-load.
- **Existing card hover behaviour is preserved.** The approved gallery spec scales the poster image to `1.035` on hover and crossfades in the insight overlay. The video occupies the image layer, so the same hover treatment applies to it. Add **no** video-specific hover behaviour (no play/pause on hover, no scrub-on-hover).

---

# Technical Notes

**HTML5 `<video>` attributes:**

- `muted` (required for autoplay)
- `loop`
- `playsinline`, `webkit-playsinline`
- **omit `autoplay`** — playback is triggered by the Intersection Observer, not declaratively
- `preload="none"` (card) / `preload="metadata"` (case-study hero)
- `poster="/assets/images/prinstar-card-poster.jpg"` or `.../prinstar-launch-poster.jpg`
- `aria-hidden="true"`
- `disablePictureInPicture`
- `controlsList="nodownload nofullscreen noremoteplayback"`
- **no** `controls`

**Preload sequence:**
1. Page load → `preload="none"`, no `src`. Only the poster is fetched (lazy `next/image`).
2. Intersection Observer fires on approach → attach `src` → browser begins fetching.
3. `canplay` / `loadeddata` → `.play()` → fade video in over poster (400ms).

**`poster` attribute:** always set. Prevents a blank box during load, and is permanently what reduced-motion users see.

**`object-fit`:** `cover` on video, poster, and fallback. Never `contain`.

**`object-position`:** `center center` for both assets.

**Loading priority:** the card video is always lazy — never `priority` / `fetchpriority="high"`, never preloaded. The homepage hero portrait remains the LCP element.

**Framework note (Next.js):** use a plain `<video>` element — `next/image` does not handle video. The poster **is** served via `next/image`, absolutely positioned in the same aspect-ratio box beneath the video.

**Optimization (already satisfied by the delivered assets — reference only):**
- H.264 / `yuv420p` / `+faststart`
- CRF 20–23, ≤2.7 MB each
- No audio track
- Posters exported as real frames from each approved cut, served via `next/image` as AVIF/WebP

---

# Developer Constraints

- **Do not replace any video with an image.** Only the reduced-motion and load-failure paths fall back to a still.
- **Do not regenerate these videos.** Do not recreate with AI, re-render, or rebuild from screenshots.
- **Do not modify these assets.** No re-editing, re-cutting, re-timing, colour-grading, adding text, or adding audio. Re-compression for file size (CRF/bitrate only, picture unchanged) is the sole permitted operation.
- **Do not swap assets between placements.** Each is cut for its container and its project.
- **Do not crop important UI.** Each asset matches its container's shape family, so crop is minimal. If QA reveals critical product UI being lost at any breakpoint, **stop and raise it with Dasola** — do not solve it by editing the video, and do not silently accept a bad crop.
- **Do not create additional per-breakpoint video variants.** One file per placement.
- **Use the approved videos exactly as provided.** If a file you have does not match the approved cut, stop and confirm before implementing.

# Lab Illustration System

11 SVG illustrations built as **one system**, not eleven drawings.

## Shared visual language

Every asset derives from a single spec (`system.py`), which is what makes them compose:

| Property | Value |
|---|---|
| **Artboard** | `1200 × 800` — identical viewBox on all 11, so any two can be layered 1:1 |
| **Grid** | 40px base unit. All geometry snaps to it. |
| **Stroke weights** | `1` (hairline) · `1.5` (line) · `2` (bold). Nothing else. |
| **Palette** | `currentColor` for all structure + `#6366F1` (indigo) accent + `#818CF8` (rare) |
| **Opacity ladder** | `0.10 / 0.20 / 0.38 / 0.62 / 0.90` — depth without extra colour |
| **Type** | monospace, uppercase, `0.06em` tracking, used sparingly as labels |

## Dark / light mode

All neutral structure uses **`currentColor`**. The illustrations inherit their colour from the parent element, so they work on dark and light backgrounds with **no separate files**:

```html
<div style="color: #E5E7EB">  <!-- dark mode -->
  <img src="01-system-grid.svg">
</div>
```

The indigo accent stays constant in both modes — it's the one fixed brand note.

## The 11

| # | Asset | Concept |
|---|---|---|
| 01 | `system-grid` | The substrate. A module isolated on the grid. Every other asset can sit on this. |
| 02 | `decision-tree` | Branching paths. One route chosen (accent, solid); the rest fade (dashed). |
| 03 | `wireframe-stack` | Screens layered in depth. The front frame gets the content and the accent. |
| 04 | `data-flow` | Nodes and links. The active path carries travelling packets. |
| 05 | `iteration-loop` | Build → Test → Learn → Revise, with an escape hatch: SHIP. |
| 06 | `component-anatomy` | An exploded component with measurement callouts. |
| 07 | `signal-noise` | Chaos on the left resolving into one clean line. Clarity as the gesture. |
| 08 | `timeline` | States along a spine. Filled = done, ring = ahead, large = now. |
| 09 | `constraint-box` | Pressure arrows pushing inward. The solution is what survives. |
| 10 | `scan-inspect` | A beam reading a surface. One row is being read. |
| 11 | `blueprint-mark` | The lab's emblem — a cube in the round. Composed from the system's own parts. |

## Files

```
svg/          the 11 source SVGs (no rasters, no embedded images)
png/dark/     rendered on #0B0D12
png/light/    rendered on #FFFFFF
```

## Rules

- SVGs contain **no embedded rasters** — true vector throughout.
- Do not add colours outside the palette.
- Do not introduce stroke weights outside `1 / 1.5 / 2`.
- Keep type sparse. The geometry carries the meaning; labels only anchor it.

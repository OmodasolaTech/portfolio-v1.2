# IMPLEMENTATION_RULES.md

**The engineering contract for the Dasola Adebowale portfolio.**
Every coding agent working on this project is bound by this document. Read it in full before touching a file.

This document contains rules, not code. It does not design, implement, or specify components — those live in the source-of-truth documents below.

---

## 0. Documentation status — READ FIRST

### Sources of truth (authoritative, in precedence order)

| # | Document | Status | Governs |
|---|---|---|---|
| 1 | `docs/developer-handoff.md` | ✅ Exists | Master design + implementation specification (all 9 sections, global motion system, tokens) |
| 2 | `design-system.json` | ✅ Exists | Design tokens — colours, type, spacing, grid, layout, radius, borders, shadows, opacity, blur, motion, transitions, breakpoints, zIndex, icons, images, accessibility |
| 3 | `CONTENT_SOURCE.md` | ✅ Exists | Every approved string of copy. Verbatim. |
| 4 | `MEDIA_SPEC.md` (v3) | ✅ Exists | The four approved video assets, their placements, playback, and constraints |
| 5 | `assets/` folder | ✅ Exists | All approved real images and videos |
| — | Implementation Package (9 docs: `README`, `IMPLEMENTATION_PLAN`, `COMPONENT_TREE`, `CONTENT`, `DATA_STRUCTURE`, `ANIMATIONS`, `ROUTES`, `CHECKLIST`, `ASSETS`) | ✅ Exists | Task sequencing, component hierarchy, data shapes, routing, acceptance criteria |

### ⚠️ Declared gap — do not guess

**`PRD.md` does not exist in this project.** It is named as a source of truth in the project brief, but was never produced. Do **not** invent one, do **not** infer requirements to fill its place, and do **not** treat any other document as a substitute PRD.

If a task appears to require product requirements not covered by the documents above → **STOP and ask.**

### Filename note

The design token file is `design-system.json` (lowercase, hyphenated) — not `DESIGN_SYSTEM.json`. Use the real filename.

---

## 1. Conflict protocol — non-negotiable

If any two documents disagree, or a document is silent on something you need:

1. **STOP.** Do not proceed with the affected work.
2. **REPORT** the conflict precisely: name both documents, quote both statements, state what you were trying to do.
3. **WAIT** for a human decision.
4. **NEVER GUESS.** Never split the difference. Never pick "the one that seems more recent." Never resolve it silently.

Precedence, when it is genuinely ambiguous rather than contradictory:
`MEDIA_SPEC.md` (media) > `CONTENT_SOURCE.md` (copy) > `design-system.json` (tokens) > `developer-handoff.md` (everything else) > Implementation Package (sequencing).

Precedence is a tiebreaker for *ambiguity*, not a licence to override a *contradiction*. Contradictions always stop the work.

---

## 2. General rules

- **Read all documentation before writing anything.** Not the section you think you need — all of it.
- **Never redesign approved work.** The design, layout, typography, hierarchy, motion, and copy are approved and final. If something looks suboptimal, flag it. Do not silently improve it.
- **Never invent features.** If it is not in the documentation, it does not exist.
- **Never create placeholder content.** No Lorem Ipsum, no dummy text, no stand-in copy, no invented dates, metrics, or project details.
- **Never substitute assets.** No stock photography, no AI-generated imagery, no fabricated mockups, no icon swaps.
- **Never fabricate project information.** Every claim about Sitelytics and Prinstar must trace to `CONTENT_SOURCE.md` or the approved case-study source documents. Do not embellish outcomes, invent metrics, or add technologies.

---

## 3. Milestone workflow — mandatory

Work proceeds one milestone at a time, following the numbered tasks in `IMPLEMENTATION_PLAN.md`.

For **every** milestone:

1. **Read** the relevant documentation.
2. **Plan** the implementation. State the plan before executing it.
3. **Implement only the current milestone.** Nothing from the next one.
4. **Verify compilation.** The build must succeed.
5. **Run locally.** Confirm it actually renders.
6. **Check for errors.** Console, TypeScript, lint — all clean.
7. **STOP.**
8. **Wait for approval** before starting the next milestone.

Do not batch milestones. Do not "get ahead." Do not begin milestone N+1 because milestone N is "basically done."

---

## 4. Scope discipline

- **Never modify unrelated files.** If a task is about the Lab section, do not touch the Hero.
- **Never refactor completed milestones** unless explicitly asked. An approved milestone is frozen.
- **Never opportunistically "clean up"** code, naming, or structure outside the current task.
- If completing the current milestone genuinely requires changing an earlier one → **STOP and ask.**

---

## 5. Assets

- **Never substitute assets.** Use exactly the files delivered in `assets/`.
- **Never duplicate assets.** One canonical file per asset; reference it, do not copy it.
- **Never regenerate approved media.** Do not recreate, re-render, re-cut, or AI-generate any image or video.
- **Never crop, edit, re-time, colour-grade, or add text/audio to approved media.** The sole permitted operation is re-compression for file size (CRF/bitrate only, picture unchanged).
- **All product imagery is real.** Every Sitelytics and Prinstar screen is an actual product screenshot. If an asset appears to be missing, **STOP and ask** — never fill the gap.
- If an asset genuinely cannot be found, list it explicitly. Never silently proceed without it.

---

## 6. Video

**Follow `MEDIA_SPEC.md` (v3) exactly.** It is the sole authority on the four approved video assets.

Binding rules restated (the spec is still authoritative):

- Four assets, four placements. Landscape cuts are for case-study heroes; portrait 4:5 cuts are for gallery cards.
- **Never swap a landscape cut into a card, or a portrait cut into a hero.**
- **Never place one project's video on the other project's card or page.**
- One 4:5 file serves all three card breakpoints. **Do not build per-breakpoint video variants.**
- Playback: muted, looping, `playsinline`, no controls, no audio, programmatic autoplay on viewport entry only.
- Reduced motion: **do not load the video at all** — poster image only.

---

## 7. Design

- **Implement exactly as documented.** Layout, spacing, typography, colour, radius, and motion come from `design-system.json` and `developer-handoff.md`.
- **Never hardcode a token value.** Reference the token. If a value you need is not in the design system → **STOP and ask.**
- **Never hardcode a duration or easing curve.** All motion constants live in `lib/motion.js` and are imported.
- **Global design rule — no metadata labels.** No small uppercase eyebrows, overlines, or category labels above any heading, anywhere. Every section opens with its heading. This is permanent and non-negotiable.
- **Never introduce animation not specified in the documentation.** Every motion instance must have a documented storytelling reason.

---

## 8. Content

- **Never rewrite approved copy.** Not to "improve" it, shorten it, modernise it, or fix perceived grammar.
- **All copy comes from `CONTENT_SOURCE.md`, authored into `data/*.js`.** Never hardcode strings into components.
- **Never paraphrase.** Character-for-character.
- Where `CONTENT_SOURCE.md` marks a section `[NOT PRESENT IN CONVERSATION]` or `[from Master Case Study V1.0]`, that copy has **not been approved for implementation**. → **STOP and ask.** Do not write it yourself.

---

## 9. Performance

- **Lazy-load media.** All below-the-fold images and all card videos.
- **Prevent layout shift.** Every media container declares its aspect ratio in CSS before any media loads. CLS contribution must be **0**.
- **Respect reduced motion.** `prefers-reduced-motion: reduce` must: force all reveal elements to their final state, disable the Hero load sequence, disable showpiece autoplay, and prevent video files from loading at all.
- The Hero portrait is the LCP element. It is preloaded. **Nothing else may compete for LCP.**
- Serve images via `next/image`. Videos via plain `<video>` (next/image does not handle video).

---

## 10. Accessibility

- **Semantic HTML.** Real headings, real lists, real buttons, real links, real landmarks. Never a `<div>` doing a `<button>`'s job.
- **Keyboard navigation.** Every interactive element reachable and operable by keyboard. DOM order matches visual order.
- **Visible focus states.** Never remove focus indication without replacing it with something equally visible.
- One `<h1>` per page. Heading levels sequential.
- Meaningful `alt` text on content images; `aria-hidden="true"` on decorative video.
- Live regions (`aria-live="polite"`) for the showpieces' state changes, throttled so screen reader users are informed but not overwhelmed.
- WCAG 2.1 AA contrast minimums — verify, do not assume.
- Touch targets ≥ 44px.

---

## 11. QA — definition of a passing milestone

All must be true before a milestone is submitted for review:

- [ ] Build passes.
- [ ] No console errors.
- [ ] No TypeScript errors.
- [ ] No lint errors.
- [ ] Responsive — verified at mobile (<640px), tablet (640–1024px), desktop (>1024px).
- [ ] Accessible — keyboard, focus, semantics, contrast verified.
- [ ] Matches documentation exactly.
- [ ] Reduced-motion behaviour verified.

A milestone with a passing build but failing QA is **not done.**

---

## 12. Git

- **Commit after every approved milestone** — not before approval, not mid-milestone.
- One milestone, one commit (or one clean, coherent series).
- Commit messages reference the milestone number and name from `IMPLEMENTATION_PLAN.md`.
- Never commit commented-out code, debug logging, or placeholder assets.

---

## 13. Communication

**If uncertain, STOP and ask.**

Stop and ask when:
- Documents conflict.
- Documentation is silent on something you need.
- An asset is missing.
- Copy is marked as not-yet-approved.
- A token or motion value you need is not in the design system.
- Completing the current task would require changing an earlier, approved one.
- Something looks like a mistake in the approved design.

Do **not**:
- Guess.
- Fill the gap with a plausible default.
- Silently choose an interpretation and proceed.
- Flag it in a code comment and carry on.

A question costs minutes. A wrong assumption costs a rebuild.

---

## 14. Definition of Done

A milestone is done when **all** of the following are true:

1. **Documentation matches** — the implementation is exactly what the source-of-truth documents specify. No additions, no omissions, no interpretations.
2. **Build succeeds** — clean production build.
3. **QA passes** — every box in §11.
4. **Review completed** — a human has reviewed the work.
5. **Approval received** — explicit approval to proceed.

Until all five are true, the milestone is not done, and the next milestone does not begin.

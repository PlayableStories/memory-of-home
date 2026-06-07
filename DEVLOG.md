# Development Log — Memory of Home

A running journal of how this prototype was built: what we decided, why, and what we
verified. Newest entries are at the bottom. For the design itself see
[GDD.md](./GDD.md); for how to run it see [README.md](./README.md).

---

## 2026-06-07 — Planning & design decisions

Started from a written GDD for a memory-pairing game whose twist is **partial matching**:
two cards match if they share the same *object* **or** the same *colour*. The goal of the
prototype is to test whether that mechanic can carry storytelling.

Key decisions made before writing code:

- **Stack: Vite + React + TypeScript on Node 24.** The machine's system Node was v14 (too
  old for modern tooling); `nvm` had v24 LTS available, so we pinned it via `.nvmrc`. React
  fits the small state machine (preview → playing → story → end); SVG icons drop in as
  components. No runtime deps beyond React.
- **Matched cards are removed** from play (vs. staying face up) — the player's choice.
- **Visuals: simple inline SVG icons** on coloured cards. No asset files.
- **Story text: per-object fragments for object-matches, per-colour fragments for
  colour-matches** — the richest option the GDD supports.
- **Graceful dead-end ending.** A mechanic risk was spotted during planning: since a match
  needs only object *or* colour, the player can strand two non-matching cards and block the
  "all matched" win condition. Instead of restricting the player, we detect when no valid
  pair remains and end the game gracefully. This fits the GDD's no-fail philosophy — the
  leftover cards are the memories that wouldn't reconcile.
- **Empty slots for removed cards** so card positions never reshuffle mid-game.

## 2026-06-07 — Core build

Built the project structure manually (more reliable than the interactive `create-vite`):

- `src/game/` — `types.ts`, `deck.ts` (the 12-card deck, each object ×2, each colour ×3,
  plus a muted colour palette), `stories.ts` (10 draft fragments), `logic.ts`
  (`shuffle`, `evaluate`, `hasValidPair`, `allMatched`).
- `src/App.tsx` — the state machine and all transitions, with an `inputLocked` flag and
  timed reveals (700 ms on a match, 1050 ms on a miss).
- `src/components/` — `Board`, `CardView` (CSS `rotateY` 3D flip), `StoryOverlay`
  (dismiss on click / Space / Enter), `EndScreen`, `Hud`.
- `src/icons/` — six minimal inline SVG silhouettes.
- `src/styles.css` — dark neutral theme, flip + fade animations, and a responsive grid
  (4×3 desktop / 3×4 portrait) with safe-area insets and `prefers-reduced-motion`.

## 2026-06-07 — Verification

- `npm run build` — passes (TypeScript type-check + Vite production bundle).
- **Logic smoke test** (via `tsx`) confirmed the core rules: object match → `'object'`,
  colour match → `'colour'`, unrelated → `null`, same card → `null`, and the dead-end
  detector (`hasValidPair`) correctly returns `false` when two non-matching cards are
  stranded and `true` when a matchable pair remains.
- **Browser run** — drove the app with headless Chromium (Playwright) and captured the
  preview, the face-down board, a forced match showing a story fragment, and a
  mobile-portrait view. No console errors.

## 2026-06-07 — GitHub setup

- Pushed to **`PlayableStories/memory-of-home`** (private).
- Cleanup before the first commit: removed **Playwright** from `package.json` (it was only
  used locally for screenshots, not part of the app) and updated the lockfile; expanded
  `.gitignore` to exclude `node_modules`, `dist`, `*.tsbuildinfo`, `screenshots/`,
  `.DS_Store`, and editor folders. The committed tree is source only.

## 2026-06-07 — Fix: board overflowing the viewport (PR #1)

Playtesting surfaced a layout bug: on short-landscape windows **and even a standard
1280×800 laptop**, the board was tall enough to push the "Start remembering" button (and
the bottom card row) off-screen.

- **Cause:** the board width was capped at `min(94vw, 82vh, 720px)`, making it roughly
  square (4×3 of 3:4 cards) and too tall once the HUD and CTA were stacked around it.
  Measured overflow: +74 px (laptop) to +100 px (small landscape); the button was never
  fully visible.
- **Fix:** size each card to the largest 3:4 tile that fits **both** the available width
  and the available height, reserving vertical room for the HUD + CTA via a `--reserve`
  variable; switch to `svh` units for mobile browser chrome; add an `overflow-y` safety
  net. After the fix, overflow is 0 px and the button is fully visible at all tested sizes.
- **Process:** done on a short-lived branch `fix/responsive-board-fit`, opened as PR #1,
  reviewed/playtested, and merged to `main`. (Workflow going forward: code changes go on a
  short-lived branch + PR; documentation changes commit straight to `main`.)

## 2026-06-07 — Documentation

Added project documentation: rewrote `README.md` (idea, design-at-a-glance, how to play,
install/run, structure), split the full design out into `GDD.md`, and started this
`DEVLOG.md`. Added preview + story screenshots to the README. Made the repo public.

## 2026-06-07 — Forking reference (Level 1 + Level 2)

Mirrored `boardroom-game`'s two-tier forking model so others can borrow the partial-matching
mechanic. Done as two branches, one per level.

- **Level 1 — Re-skin (branch `forking/level-1-reskin`).** Consolidated all player-facing
  text + the deck into a single editable `src/content.ts`, and all visuals (palette, card
  colours as `--colour-<id>`, fonts) into `src/theme.css`. Refactored `types`/`deck`/`stories`,
  the components, `App.tsx` and `main.tsx` to read from those files — behaviour unchanged
  (verified by screenshot + no console errors). `ObjectType`/`ColourType` are now derived from
  `content.ts`. The mechanic (`logic.ts`, the state machine, timings) was left untouched.
  Added `scripts/validate-content.ts` (`npm run validate`) and `scripts/test-logic.ts`
  (`npm run test`) — `tsx` is now a devDependency. Wrote `FORKING.md` (the re-skin guide) and
  added a README "Fork it" section.
- **Level 2 — Rebuild with AI (branch `forking/level-2-reference-prompt`).** Added
  `REFERENCE_PROMPT.md`: a self-contained, paste-into-any-AI-builder prompt to recreate the
  game on any stack, with required mechanics, the two-file architecture, starter content, a
  done definition, a confirmation step, and a platform-notes table.

---

## Decision log

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Vite + React + TypeScript | Fits the state machine; SVG-as-component; no build pain on Node 24 |
| Node version | 24 (via nvm, `.nvmrc`) | System Node v14 too old for modern tooling |
| Matched cards | Removed from play | User preference; classic memory feel |
| Card art | Inline SVG silhouettes | Zero asset files; instantly readable |
| Story text | Per-object + per-colour fragments | Richest variety the GDD supports |
| Dead-end handling | Graceful end, no restriction | Matches no-fail philosophy; on-theme |
| Removed-card slots | Kept empty (no reflow) | Stable positions aid memory |
| Fork architecture | Consolidated `content.ts` + `theme.css` | Re-skin without engine code; lighter than a markdown parser |
| Icons in a fork | Keep SVG, document swapping | Preserves the line-art aesthetic; emoji shown as an easy alternative |

## Open items / ideas to revisit

- **Dog icon** reads less clearly than the others — candidate for a tweak.
- **Card-back contrast** is intentionally understated; could be made more present.
- Several **GDD design questions** are still open for playtesting (e.g. whether matched
  cards should stay visible, how many fragments feel right, whether 12 cards is the right
  size).
- Out of scope for now but on the roadmap: final narrative, detailed-to-abstract visual
  transformation, world map, multiple levels, save/load.

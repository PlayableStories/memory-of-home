# Forking Memory of Home

Memory of Home is a small memory-pairing game with one twist: two cards match if they share **either** the same *object* **or** the same *colour*, and each match reveals a fragment of memory. This document is for **forkers who want to re-skin it** — keep the mechanic, swap the theme.

Almost everything player-facing lives in **two files**:

| File | What's in it | Who edits it |
|---|---|---|
| **`src/content.ts`** | All text: title, tagline, objects, colours, the deck, story fragments, UI strings | Writers, designers |
| **`src/theme.css`** | All visuals: page palette, card colours, fonts | Designers, themers |

A third file, **`src/icons/index.tsx`**, holds one small SVG per object — see [Swapping icons](#swapping-icons).

Both `content.ts` and `theme.css` are plain text. The dev server hot-reloads on save.

If you instead want to **rebuild from scratch with AI assistance** using this repo as a structural reference, that's a separate path (Level 2) — see [REFERENCE_PROMPT.md](./REFERENCE_PROMPT.md).

## Workflow

```bash
git clone <your fork>
cd memory-of-home-game
nvm use              # Node 24 (see .nvmrc)
npm install
npm run dev          # localhost:5173, hot-reload
# Edit src/content.ts and/or src/theme.css
npm run build        # production build sanity check
npm run validate     # checks content stays internally consistent
npm run test         # checks the matching mechanics still pass
```

---

## `src/content.ts` — the text

One file, one exported `content` object. Edit the values in place, save, hot-reload.

### Title, tagline, captions

```ts
title: 'Memory of Home',                              // game title + browser tab
tagline: 'a game of partial memory',                 // subtitle on the opening screen
previewCaption: 'This is everything, while you still hold it.',  // under the deck in preview
startButton: 'Start remembering',                     // the start button
```

### Objects

The "things" on the cards. Each object appears **twice** in the deck.

```ts
objects: [
  { id: 'house', label: 'House',
    story: "I remember the house.\nI don't remember how it felt to be inside." },
  // ...
]
```

- `id` — internal slug, referenced by `deck` and the icon map. **Leave it alone** unless you do the full rename (see [Known friction](#known-friction)).
- `label` — the player-visible name.
- `story` — shown when two cards match on this **object**. `\n` is a line break.

### Colours

The emotional tones. Each colour appears **three times** in the deck.

```ts
colours: [
  { id: 'yellow', label: 'Yellow', meaning: 'warmth / family / comfort',
    story: "I remember the warmth.\nI've lost the room it filled." },
  // ...
]
```

- `id` — internal slug; its hex lives in `theme.css` as `--colour-<id>`.
- `label` — the player-visible name.
- `meaning` — a design note (not shown to the player).
- `story` — shown when two cards match on this **colour**.

### The deck

One `[objectId, colourId]` pair per card. The reference deck has each object twice and each colour three times, so both object-matches and colour-matches are always possible.

```ts
deck: [
  ['house', 'yellow'], ['house', 'blue'],
  // ...12 total
]
```

Keep the count even. Every id used here must exist in `objects` / `colours` (the validator checks this).

### UI strings

```ts
ui: {
  remembered: 'remembered',
  turnSingular: 'turn', turnPlural: 'turns',
  storyContinueHint: 'tap, or press space, to continue',
  endTitle: 'You remembered what you could.',
  endComplete: 'Every fragment found its pair.',
  endPartial: "{remembered} of {total} fragments remembered. The rest wouldn't connect.",
  playAgain: 'Remember again',
  boardLabel: 'Memory board', faceDownLabel: 'Face-down card',
}
```

`{remembered}` and `{total}` are filled in at runtime — keep both placeholders in `endPartial`.

---

## `src/theme.css` — the visuals

CSS custom properties only. Edit the hex values in place.

```css
:root {
  /* Page palette */
  --bg: #15151a; --bg-glow: #20202a; --bg-soft: #1e1e25;
  --ink: #ece9e2; --ink-dim: #9a978f;
  --card-back: #2a2a33; --card-back-edge: #3a3a45;

  /* Card colours — one --colour-<id> per colour in content.ts */
  --colour-yellow: #d9a441;
  --colour-blue:   #4a6c8c;
  --colour-red:    #a4514f;
  --colour-grey:   #7a7a82;

  /* Fonts */
  --font-serif: 'Georgia', 'Iowan Old Style', 'Times New Roman', serif;
}
```

### Coupling to content.ts

| Pattern | Drives | Must match |
|---|---|---|
| `--colour-<colour-id>` | The card front colour | A colour `id` in `content.ts` |

If you add a colour to `content.ts`, add `--colour-<its-id>: #hex;` here. `npm run validate` flags any colour without a matching variable.

### Fonts

Memory of Home uses a system serif (`Georgia`), so no font files are downloaded. To use a web font:

1. Replace `--font-serif` in `theme.css`.
2. Add the font's `<link>` tags to `index.html` so the browser downloads it.

---

## Swapping icons

Each object has a small line-art SVG in `src/icons/index.tsx`. To change one, edit the `<path>` data inside its component (e.g. `House()`), keeping the `0 0 100 100` viewBox and `stroke="currentColor"` so it inherits the card's ink colour.

Prefer no SVG editing? Replace a component's body with an emoji:

```tsx
function House() {
  return <span style={{ fontSize: '2.4rem', lineHeight: 1 }}>🏠</span>
}
```

The icon map at the bottom of the file is keyed by object `id` — if you add or rename an object id in `content.ts`, add or rename the matching entry here.

---

## What you can change freely

- Title, tagline, captions, all UI strings
- Every object/colour label, `meaning`, and story fragment
- Card colours (`--colour-<id>`), page palette, fonts
- Object icons (SVG or emoji)
- Which `[object, colour]` pairs make up the deck (keep it even and matchable)

## What to leave alone (these are the mechanic — Level 2 territory)

- The matching rule itself (object OR colour) — `src/game/logic.ts`
- The reveal timings and game-flow state machine — `src/App.tsx`
- Object/colour `id`s, unless you do the full rename cascade below

---

## Validation

Run these before committing your re-skin:

```bash
npm run build        # production build still works (type-check + bundle)
npm run validate     # content.ts is well-formed; deck + theme cross-refs resolve
npm run test         # matching mechanics still pass
```

The validator catches:
- Empty title / tagline / UI strings, or `endPartial` missing its `{remembered}` / `{total}` placeholders
- Objects/colours missing a label, meaning, or story; duplicate ids
- Deck entries referencing an unknown object or colour id; an odd deck size
- **Orphan cards** — a card that can never match anything else
- A starting deck with no matchable pair (unplayable)
- A colour with no matching `--colour-<id>` in `theme.css`

---

## Known friction

1. **Renaming an `id` is a cascade.** The object/colour `id`s are slugs referenced in several places: the `objects`/`colours` entries and the `deck` in `content.ts`, the `--colour-<id>` in `theme.css`, and the icon map in `src/icons/index.tsx`. Safe approach: change the `label` (player-visible) and leave the `id` alone; or, if you must rename an id, find-and-replace it across those three files and run `npm run validate`.
2. **Icons aren't in `content.ts`.** They live in `src/icons/index.tsx` (see above).
3. **`index.html` has the initial tab title.** The tab updates to `content.title` at runtime, but the static `<title>` in `index.html` shows briefly on first paint — change it there too for a perfect match.

---

## Re-skin checklist

A copy-paste checklist for your fork's PR description.

### Text (`src/content.ts`)
- [ ] Title + tagline + preview caption + start button
- [ ] Object labels + story fragments (leave ids alone unless doing the rename cascade)
- [ ] Colour labels + meanings + story fragments
- [ ] The deck composition
- [ ] UI strings (end screen, play-again, hints)

### Visuals (`src/theme.css`)
- [ ] Page palette (`--bg`, `--ink`, etc.)
- [ ] One card colour per colour (`--colour-<id>`)
- [ ] (Optional) Fonts — update `--font-serif` AND the `<link>`s in `index.html`

### Icons (`src/icons/index.tsx`)
- [ ] One icon (SVG or emoji) per object

### Other
- [ ] (Optional) `<title>` in `index.html`
- [ ] (Optional) `name` in `package.json`
- [ ] `npm run build && npm run validate && npm run test` all green

---

A short worked example: to turn the yellow "House" into a warm "Kitchen", change that object's `label` to `'Kitchen'` and its `story`, swap the `House()` icon for a 🍳, and (if you like) nudge `--colour-yellow` warmer. Run `npm run validate` — done.

Issues and PRs welcome at the upstream repo: <https://github.com/PlayableStories/memory-of-home>.

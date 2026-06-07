# Memory of Home

A short memory-pairing game prototype exploring whether a **memory mechanic can be a way
of storytelling**.

> A memory can be true without being complete.

Unlike a classic memory game, two cards match if they share **either** the same *object*
**or** the same *colour* — they don't have to be identical. Each match reveals a fragmented
memory of a place once called home.

![The preview board: twelve cards face up, each an object on a coloured background](./docs/preview.png)

---

## The idea

In a normal memory game, matching means remembering *correctly*. In **Memory of Home**,
matching means remembering *partially*. You might recall the physical form of something, or
the feeling attached to it — but not necessarily both. That gap is the point: the mechanic
itself expresses how memory fades unevenly.

- **Object match** (same object, different colour) → *you remember the form, not the feeling.*
- **Colour match** (same colour, different object) → *you remember the feeling, not where it belonged.*

Each match surfaces a short fragment — the storytelling payoff of remembering only one part:

![A story fragment after a match: "I remember packing. I don't remember deciding."](./docs/story.png)

This prototype exists to test the core mechanic, pacing, and emotional payoff of partial
matching — not to ship the final narrative. See **[GDD.md](./GDD.md)** for the full design
document and **[DEVLOG.md](./DEVLOG.md)** for the development journal.

## Game design at a glance

- **12 cards** = **6 objects** (house, trees, pet dog, dining table, suitcase, photobook)
  × **4 colours** (yellow, blue, red, grey).
- Each object appears twice; each colour appears three times — so both kinds of match are
  always possible at the start.
- Colours carry emotional tone: **yellow** warmth/family, **blue** distance/sadness,
  **red** love/conflict, **grey** forgetting/absence.
- No score, timer, or fail state. *The game is about remembering, not winning.*

See the [GDD](./GDD.md) for the full card list, story fragments, and design questions.

## How to play

1. **Preview** — the game opens with all 12 cards face up. Take as long as you like; this
   is everything, while you still hold it.
2. Click **Start remembering** — the cards turn face down.
3. **Pick two cards.** They match if they share the **same object** *or* the **same colour**
   — they don't have to be identical.
4. On a match, a short **memory fragment** appears (tap, or press **Space / Enter**, to
   continue), and the pair is removed.
5. On a miss, the cards flip back over.
6. The game ends when everything is matched — or gracefully, if the remaining cards can no
   longer connect: *"You remembered what you could."* Then you can **Remember again**.

**Controls:** mouse / touch first; **Space** or **Enter** also dismiss a story screen.

## Tech

- **Vite + React + TypeScript.** No runtime dependencies beyond React.
- Responsive layout: 4×3 grid on desktop/landscape, 3×4 in portrait; cards scale to fit
  the viewport, with touch-friendly targets and safe-area support.

## How to install & run

Requires **Node 24** (pinned in [`.nvmrc`](./.nvmrc)).

```bash
nvm use            # switches to Node 24 per .nvmrc
npm install        # install dependencies
```

### Develop

```bash
npm run dev              # start the dev server, then open the printed localhost URL
npm run dev -- --host    # also expose on your local network (e.g. to test on a phone)
```

### Build

```bash
npm run build      # type-check + production bundle into dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  content.ts           # 📝 all player text + the deck live here
  theme.css            # 🎨 all visuals (palette, card colours, fonts) live here
  App.tsx              # game state machine: preview -> playing -> story -> end
  game/
    types.ts           # Card, Phase, MatchKind, MatchInfo (ids derived from content)
    deck.ts            # builds the deck + labels from content.ts
    stories.ts         # picks the story fragment for a match from content.ts
    logic.ts           # shuffle, match evaluation, dead-end detection (the mechanic)
  components/          # Board, CardView, StoryOverlay, EndScreen, Hud
  icons/               # 6 inline SVG object icons
  styles.css           # layout, flip/fade animations, responsive rules
scripts/
  validate-content.ts  # checks content.ts is consistent + playable
  test-logic.ts        # matching-mechanic smoke tests
```

## Fork it

Memory of Home isn't just a game — it's a template for **memory-as-storytelling**. The
partial-matching mechanic (match on shared object *or* colour, reveal a fragment) can carry
all kinds of stories: a childhood street, a relationship, a lost language. Two paths to make
it yours:

### Level 1 — Re-skin (text and visuals)
Keep the mechanic, swap the theme. Edit two files: **`src/content.ts`** for all text and the
deck, **`src/theme.css`** for all visuals (plus the object icons in `src/icons/index.tsx`).
No game-engine code. A `npm run validate` script checks your re-skin stays consistent.

→ See **[FORKING.md](./FORKING.md)** for the full re-skin guide.

### Level 2 — Rebuild from scratch with AI
Recreate the game on a different stack — Next.js, Vue, Svelte, native mobile, whatever —
using an AI code builder (Replit Agent, Bolt.new, Lovable, v0.app, Cursor, Claude Code). The
reference prompt is self-contained and asks the AI to confirm the theme and mechanics with
you before writing code.

→ See **[REFERENCE_PROMPT.md](./REFERENCE_PROMPT.md)** for the prompt and platform notes.

## Validation

```bash
npm run validate     # content.ts schema + deck/theme cross-refs
npm run test         # matching-mechanic smoke tests
```

## Scope

This is a prototype. It intentionally excludes the final narrative, the
detailed-to-abstract visual transformation, the world map, multiple levels, and save/load.
Those belong to later phases — see the [GDD](./GDD.md).

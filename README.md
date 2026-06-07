# Memory of Home

A short memory-pairing game prototype exploring whether a memory mechanic can be a
way of **storytelling**.

Unlike a classic memory game, two cards match if they share **either** the same
*object* **or** the same *colour* — they don't have to be identical. Each match reveals
a fragmented memory of a place once called home, encoding the core idea:

> A memory can be true without being complete.

## The mechanic

- 12 cards: 6 objects (house, trees, dog, dining table, suitcase, photobook) ×
  4 colours (yellow, blue, red, grey).
- **Object match** → "I remember the form, not the feeling."
- **Colour match** → "I remember the feeling, not where it belonged."
- The game opens with all cards face up (the moment before memory fades), then you
  start remembering and they turn face down.
- Matched pairs are removed and a short story fragment appears.
- It ends when everything is matched — or gracefully, if the last cards can no longer
  connect: *"You remembered what you could."*

## Tech

Vite + React + TypeScript. No runtime dependencies beyond React.

## Running locally

Requires Node 24 (see `.nvmrc`).

```bash
nvm use            # picks up .nvmrc -> Node 24
npm install
npm run dev        # open the printed localhost URL
npm run dev -- --host   # also expose on your local network (e.g. to test on a phone)
```

```bash
npm run build      # type-check + production bundle into dist/
npm run preview    # preview the production build
```

## Scope

This is a prototype to test the core mechanic, pacing, and emotional payoff of partial
matching. It intentionally excludes the final narrative, visual abstraction system,
world map, levels, and save/load — see the GDD for details.

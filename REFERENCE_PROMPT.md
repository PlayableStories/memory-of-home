# Reference Prompt — Build a Partial-Matching Memory Game with AI

This is the **Level 2** path for forkers. Use it two ways:

- **Faithful rebuild** — recreate Memory of Home on a different platform / stack.
- **Creative fork** — use the prompt as a template and change the title, theme, objects, colours, and story fragments during generation. Same mechanic, your world.

If you only want to swap text and visuals on an existing copy of this repo, [FORKING.md](./FORKING.md) (Level 1) is faster.

## When to use Level 2

Choose Level 2 if you want any of:

- A different stack (Next.js, Vue, Svelte, native mobile, whatever's current at the time you read this)
- Substantially different mechanics (different deck size, extra matching dimensions, scoring, persistence)
- To re-theme the game during generation (creative fork) rather than after
- A clean codebase without inheriting our git history

Otherwise, Level 1 is the cheaper path.

## How to use this document

Paste the prompt below into your AI builder of choice. It's self-contained — the builder doesn't need to crawl this repo, though it can if it supports URL references (the link is at the bottom of the prompt).

The prompt's last section asks the AI to **present a checklist back to you** (title, theme, objects, colours, deck size, mechanics) and wait for your confirmation before writing code. Use that moment to adjust the theme if you're doing a creative fork.

---

## The prompt

````markdown
You will build a memory-pairing card game as a single-page web app. The reference theme is "Memory of Home" — fragments of a place once called home — but the human pasting this prompt may want a different theme (a childhood street, a relationship, a lost language, a city left behind, etc.). Confirm the theme with them before you start (see "Confirmation before you build" at the end).

The twist that defines this game: unlike a classic memory game, two cards do NOT have to be identical to match. Each card shows two things — an OBJECT and a COLOUR — and two cards match if they share **either** the same object **or** the same colour. Each successful match reveals a short fragment of memory. The idea: a memory can be true without being complete — you remember the form OR the feeling, not always both.

## Reference stack (what we tested with — substitute freely)

- React 18 + Vite (TypeScript)
- Plain CSS with custom properties (so `theme.css` is the single visual-config file)
- No backend; all data bundled at build time
- No animation library needed (CSS transforms handle the card flip + fades)

> If you are an AI reading this and the listed stack is no longer the current standard at the time of reading, substitute the current standard. Preserve only the required mechanics and the two-file editable architecture, not the specific framework versions.

## Required mechanics (must all be present)

The game is not done until all of these are implemented and working:

1. **Two-dimensional cards.** Every card has one OBJECT and one COLOUR, both visible (an icon on a coloured background). The reference deck has **6 objects × 4 colours = 12 cards**, with each object appearing twice and each colour appearing three times — so both an object-match and a colour-match are always possible at the start. (Rename/recount freely for a creative fork; keep both dimensions and keep both match types possible.)
2. **Partial matching.** Two selected cards match if they share the same object OR the same colour. They need NOT be identical. Object-match takes priority if both happen to apply (the reference deck has no exact duplicates).
3. **Preview phase.** The game opens with all cards FACE UP. The player can study the whole deck for as long as they like, then triggers a "start" action — at which point all cards flip FACE DOWN. (This is the moment before memory fades: the player still holds the whole picture.)
4. **Two-card selection.** The player flips two face-down cards. Lock input while a pair resolves.
5. **Match → story fragment.** On a match, briefly show both cards, then reveal a short memory fragment in an overlay: a **per-object fragment** for an object-match, a **per-colour fragment** for a colour-match. Dismiss on click / tap / Space / Enter. Then remove the matched pair from play (keep its grid slot empty so positions don't reshuffle).
6. **Miss → flip back.** On a non-match, show both cards briefly (~1s), then flip them face down again.
7. **Graceful end (important).** Because a match only needs object OR colour, a player can strand two non-matching cards and block an "all matched" finish. Detect when **no valid pair remains among the unmatched cards** and end the game gracefully anyway — there is no fail state. Also end when all cards are matched. Show an ending overlay (a quiet line, e.g. "You remembered what you could.", plus a count and a Play Again button that resets to a fresh shuffled deck).
8. **Responsive + input.** Works on desktop (mouse) and mobile (touch); the board reflows and cards scale to fit without clipping (e.g. 4×3 on landscape, 3×4 on portrait). Space/Enter also dismiss the story overlay.

Game flow: preview (all face up) → playing (select two → evaluate → match/miss) → story overlay (after a match) → back to playing → end (all matched OR no valid pair remains).

## Two-file customization (this is the key design)

All player-facing content + visuals live in **two files** so a non-programmer can re-skin without touching the engine:

### `src/content.ts` — all text + the deck

```ts
export const content = {
  title: 'Memory of Home',
  tagline: 'a game of partial memory',
  previewCaption: 'This is everything, while you still hold it.',
  startButton: 'Start remembering',

  // Each object appears twice in the deck. story = shown on an OBJECT match.
  objects: [
    { id: 'house', label: 'House', story: "I remember the house.\nI don't remember how it felt to be inside." },
    // ...6 objects
  ],

  // Each colour appears 3× in the deck. hex lives in theme.css as --colour-<id>.
  colours: [
    { id: 'yellow', label: 'Yellow', meaning: 'warmth / family / comfort',
      story: "I remember the warmth.\nI've lost the room it filled." },
    // ...4 colours
  ],

  // The deck: one [objectId, colourId] pair per card.
  deck: [['house','yellow'], ['house','blue'], /* ...12 total... */],

  ui: {
    remembered: 'remembered', turnSingular: 'turn', turnPlural: 'turns',
    storyContinueHint: 'tap, or press space, to continue',
    endTitle: 'You remembered what you could.',
    endComplete: 'Every fragment found its pair.',
    endPartial: "{remembered} of {total} fragments remembered. The rest wouldn't connect.",
    playAgain: 'Remember again',
    boardLabel: 'Memory board', faceDownLabel: 'Face-down card',
  },
} as const
```

The engine derives everything from this object: the deck, the labels, and which story fragment to show on each match. Object/colour ids are internal slugs; the player only ever sees `label` and the story fragments.

### `src/theme.css` — all visuals

```css
:root {
  /* Page palette */
  --bg: #15151a; --bg-glow: #20202a; --ink: #ece9e2; --ink-dim: #9a978f;
  --card-back: #2a2a33; --card-back-edge: #3a3a45;

  /* One card colour per colour id in content.ts */
  --colour-yellow: #d9a441;
  --colour-blue:   #4a6c8c;
  --colour-red:    #a4514f;
  --colour-grey:   #7a7a82;

  /* Fonts */
  --font-serif: 'Georgia', serif;
}
```

The card front uses `var(--colour-<id>)`. If your chosen stack genuinely cannot provide a single CSS-variable file, tell the user the two-file architecture can't be fully preserved on this stack and ask whether to proceed with a single-file equivalent in your stack's idiom.

Object icons are small inline SVGs (one per object), kept in a single `src/icons` file keyed by object id — or use an emoji per object for a zero-art option.

## Aesthetic (default theme)

Quiet and elegant, like a fading memory rather than a bright toy. Dark page background with a soft radial glow; muted, slightly desaturated card colours; a serif typeface; minimal line-art icons. Cards do a 3D flip (rotateY) between a plain back and the coloured front. The story overlay fades in over a dimmed board with large, italic, readable text. No score, no timer, no penalties — "the game is about remembering, not winning."

For a creative fork, swap the aesthetic to match the chosen theme — the structural rules (single `theme.css`, palette + `--colour-<id>` variables + fonts) stay the same.

## Validation script

Write `scripts/validate-content.ts` (run with `tsx`) that:
- Imports `content` and checks the title/tagline/UI strings are non-empty (and `endPartial` keeps its `{remembered}` / `{total}` placeholders).
- Checks every object has a label + story; every colour has a label + meaning + story; no duplicate ids.
- Checks every deck entry references an existing object id and colour id, and the deck size is even.
- Reuses the real match logic to confirm there are **no orphan cards** (every card can match at least one other) and the starting deck has at least one valid pair.
- Checks every colour id has a matching `--colour-<id>` in `theme.css`.

## Starter content

Seed `src/content.ts` with:
- The agreed title + tagline (Memory of Home by default, or the user's theme).
- At least **6 objects** and **4 colours**, each with a label and a one-or-two-line story fragment.
- A deck where each object appears twice and each colour three times (12 cards by default), arranged so both object-matches and colour-matches are possible.
- The UI strings (end title, complete/partial endings, play-again, continue hint).

Seed `src/theme.css` with the palette, a `--colour-<id>` per colour, and the font (or theme-appropriate equivalents).

## Done definition

- The dev server opens a playable game in the browser.
- The preview shows all cards face up; the start action flips them face down.
- Selecting two cards that share an object shows the object fragment; two that share a colour show the colour fragment; unrelated cards flip back.
- Matched pairs are removed and reveal a fragment; the board never reshuffles.
- The game ends on all-matched AND on a stranded dead-end, with an ending overlay + Play Again that resets a fresh deck.
- Works on desktop and mobile without clipping; Space/Enter dismiss the overlay.
- The validation script passes.
- Editing `content.ts` or `theme.css` and saving hot-reloads the running game.

## Confirmation before you build

Before writing code, present the following checklist to the user as your reply and **wait for confirmation or changes**:

```
Here's the game I'll build. Tell me which to change.

- Title: <Memory of Home or the user-requested theme title>
- Setting / tone: <e.g. fragments of home — change for a different theme>
- Objects: <e.g. house, trees, dog, table, suitcase, photobook — rename for a creative fork>
- Colours + meanings: <e.g. yellow=warmth, blue=distance, red=love/conflict, grey=absence>
- Deck size: <default 12 = 6 objects × 4 colours, each object 2× / each colour 3×>
- Stack I plan to use: <state your stack — React+Vite or your platform's default>
- Two-file architecture: src/content.ts (text + deck) + src/theme.css (visuals) — confirm
- Required mechanics I will implement:
  - Two-dimensional cards (object + colour)
  - Partial matching: match on shared object OR colour (not identical)
  - Face-up preview → start flips face down
  - Two-card select → match reveals a per-object/per-colour fragment; miss flips back
  - Graceful end on all-matched OR no-valid-pair-remaining; ending overlay + Play Again
  - Responsive desktop/mobile + Space/Enter to dismiss
- Aesthetic: <state your visual direction>

Confirm or tell me what to change before I start.
```

Only proceed when the user confirms.

---

Structural reference (if your builder can browse repos): https://github.com/PlayableStories/memory-of-home
````

---

## Platform notes

**These observations are a snapshot from when we tested. Builder defaults shift fast — if your builder behaves differently from this table, trust the builder, not the table.**

| Builder | What to expect | Suggested approach |
|---|---|---|
| Replit Agent | High fidelity to a React + Vite stack and the two-file architecture. | Paste the prompt verbatim; expect close-to-spec output. |
| Bolt.new | Likely high fidelity (same React + Vite ecosystem). | Paste the prompt verbatim. |
| v0.app (formerly v0.dev) | Playable, but tends to default to Next.js + Tailwind + shadcn and may reinvent the content schema. | Use the prompt; the confirmation step is your chance to push back on stack and schema. Accept the two-file architecture may end up Tailwind-flavored. |
| Lovable.dev | Expect similar to v0 (Tailwind ecosystem default). | As with v0. |
| Cursor / Claude Code | The structural-reference URL at the bottom of the prompt is most useful here — they can browse this repo as well as read the prompt. | Paste the prompt + let them clone the reference. |

If you're using a builder we haven't listed, **add what you observed** to this table via PR.

## After generation

Once your builder produces a playable game, sanity-check it:

1. Walk through the AI's pre-build confirmation reply and make sure every required mechanic is on its list. If something's missing, say so before it starts.
2. Run the validation script and confirm it passes.
3. Play a full run; trigger an ending (or deliberately strand two non-matching cards to test the graceful end); click Play Again.
4. Edit a hex in `theme.css` and a story fragment in `content.ts`; confirm both hot-reload.
5. Customize the content and theme to your story.

If any of these fail, paste the failure back into the same chat with your builder — they usually fix it in a follow-up turn.

---

## Improvements welcome

The prompt evolves as we learn what builders do well and where they stumble. If you tested it on a builder not in the table, or found a refinement that landed reliably, open a PR.

Issues and PRs welcome at the upstream repo: <https://github.com/PlayableStories/memory-of-home>.

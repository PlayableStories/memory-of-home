# Memory of Home — Prototype GDD

> This is the prototype Game Design Document. The README is the quick-start; this
> file is the fuller design reference. Where the build deliberately departs from this
> document, it is noted inline as **[Prototype note]**.

## 1. Project Summary

**Memory of Home** is a short memory-pairing game prototype about recalling fragments of
a place once called home.

The player is shown a set of cards. Each card contains two visible elements:

1. **Object** — a thing/place from home
2. **Colour** — an emotional tone or atmosphere

Unlike a traditional memory game, two cards do not need to be identical to form a match.
A match is valid if the two selected cards share either the same **object** or the same
**colour**.

Each successful match triggers a short story screen, revealing a fragmented memory. The
game ends when all cards have been matched.

This prototype focuses on testing the core mechanic, pacing, and emotional potential of
partial matching. It does not yet include the final narrative, visual abstraction system,
world map, or reference structure.

## 2. Core Concept

In a normal memory game, matching means remembering correctly.

In **Memory of Home**, matching means remembering partially.

The player may remember the physical form of something, or the feeling attached to it,
but not necessarily both. This creates a poetic tension:

> A memory can be true without being complete.

## 3. Prototype Scope

**Includes:** 12 playable cards · 6 object types · 4 colour types · face-up preview phase ·
player-controlled start · card flipping and pairing · object-based matching · colour-based
matching · short story screen after each match · end state when all cards are matched.

**Does not include:** final story · detailed-to-abstract visual transformation · world map ·
house entry sequence · NPC · reward system · multiple levels · procedural card generation ·
save/load system.

## 4. Game Setup

### Deck Size

The prototype uses **12 cards**.

### Objects (6)

| Object | Meaning |
|---|---|
| House | the place itself |
| Trees | the surroundings |
| Pet dog | companionship |
| Dining table | family / gathering |
| Suitcase | leaving / migration |
| Photobook | record / remembrance |

### Colours (4)

| Colour | Emotional tone |
|---|---|
| Yellow | warmth / family / comfort |
| Blue | distance / sadness / migration |
| Red | love / conflict / urgency |
| Grey | forgetting / dust / absence |

### Card Identity

Each card is defined by **one object** and **one colour** (e.g. Yellow House, Blue Trees,
Red Suitcase, Grey Photobook).

For this prototype, cards are simple icons on flat colours. The aim is to test the
mechanic, not finalise the art style.

## 5. The 12-Card Deck

Each **object appears exactly twice**; each **colour appears three times**. This guarantees
both object-matches and colour-matches are always possible at the start.

| # | Card | | # | Card |
|---|---|---|---|---|
| 1 | Yellow House | | 7 | Red Dining table |
| 2 | Blue House | | 8 | Grey Dining table |
| 3 | Blue Trees | | 9 | Blue Suitcase |
| 4 | Red Trees | | 10 | Yellow Suitcase |
| 5 | Yellow Pet dog | | 11 | Grey Photobook |
| 6 | Grey Pet dog | | 12 | Red Photobook |

## 6. Game Flow

1. **Opening state** — all 12 cards shown **face up**. The player can study the full deck
   for as long as they like (the moment before memory starts to fade), then chooses
   **Start remembering**.
2. **Start** — all cards turn face down.
3. **Select** — the player flips two face-down cards face up.
4. **Check match** — valid if the two cards share the same **object** OR the same **colour**
   (they need not be identical).
5. **Matched** — the pair is removed from play **[Prototype note: removed, not kept face
   up]**, a short story screen appears, then play returns to the board.
6. **Non-match** — the two cards stay visible briefly, then flip face down again.
7. **End** — the game ends when all 12 cards have been matched.

   **[Prototype note — graceful dead-end ending]** Because a match needs only object *or*
   colour, the player can remove pairs in an order that strands two non-matching cards,
   which would block the all-matched condition. Rather than restrict the player, the build
   detects when **no valid pair remains among the unmatched cards** and ends the game
   gracefully. The leftover cards become the memories that wouldn't reconcile — which fits
   the no-fail philosophy ("about remembering, not winning").

   Ending screen: *"You remembered what you could."*

## 7. Matching Logic

- **Object match** — same object → a *physical* memory match
  (e.g. Yellow House + Blue House → "You remember the house, but not how it felt.").
- **Colour match** — same colour → an *emotional* memory match
  (e.g. Blue House + Blue Trees → "You remember the feeling, but not where it belonged.").
- **Both** — exact duplicates are intentionally absent from the deck. If used later, they
  could be a rare "complete memory." **[Prototype note: object match takes priority in
  code, but the deck has no exact duplicates.]**

## 8. Story Screen

After every successful match a short story screen appears — one or two short lines, a fade,
a pause. The purpose is not to tell the full story yet, but to test how fragmented memory
can be delivered through the game's rhythm.

**[Prototype note]** The build uses **per-object** fragments for object-matches and
**per-colour** fragments for colour-matches (draft placeholder text, freely editable in
`src/game/stories.ts`):

| Match | Fragment |
|---|---|
| House (object) | "I remember the house. I don't remember how it felt to be inside." |
| Trees (object) | "I remember the trees. I've forgotten what season it was." |
| Pet dog (object) | "I remember the dog. I can't recall its name anymore." |
| Dining table (object) | "I remember the dining table. The voices around it are missing." |
| Suitcase (object) | "I remember packing. I don't remember deciding." |
| Photobook (object) | "I remember the photobook. The faces have gone soft." |
| Yellow (colour) | "I remember the warmth. I've lost the room it filled." |
| Blue (colour) | "I remember the blue of that day. I don't remember where it belonged." |
| Red (colour) | "I remember it mattered. I can't tell now if it was love or fear." |
| Grey (colour) | "I remember the dust. Everything beneath it is gone." |

## 9. Visual Direction

Simple placeholder visuals. Each card clearly shows an **object icon** over a **colour**
background, so the player instantly reads both dimensions. No detailed illustration is
needed for the prototype. **[Prototype note: icons are minimal inline SVG silhouettes.]**

## 10. Interaction

Mouse-first: click a card to flip it, click **Start remembering** to begin, click to
continue after a story screen. Keyboard: **Space / Enter** also dismiss the story overlay.
**[Prototype note: arrow-key card navigation is out of scope for this pass.]**

## 11. Interface Elements

Title **Memory of Home** · 12-card grid (4×3 on desktop/landscape, 3×4 in portrait) ·
start button · optional move + matched-pair counters · story screen overlay · ending
screen. Centred on a neutral dark background, with large readable text for fragments.

## 12. Win Condition

The game is complete when all cards have been matched. There is no score, fail state,
timer, or penalty. *The game is about remembering, not winning.*

## 13. Design Questions to Test

1. Is matching by object or colour immediately understandable?
2. Does the player enjoy looking at the full deck before starting?
3. Does the preview phase create emotional tension?
4. Do story fragments feel rewarding or disruptive?
5. Should matched cards stay visible or disappear? **[Current build: disappear.]**
6. How many story fragments feel right before the game ends?
7. Is 12 cards the right size?
8. Does the mechanic already express partial memory without needing extra explanation?

## 14. Development Priorities

1. **Core interaction** — deck, preview, start flip, two-card selection, match detection.
2. **Story screen** — overlay after a match, placeholder text by match type, dismiss.
3. **Game end** — track matched cards, detect completion, ending screen.
4. **Polish** — flip animation, fade into story screen, subtle styling/sound.
5. **Responsive adaptation** — desktop + mobile layouts, touch targets, safe areas.

## 15. One-Sentence Description

**Memory of Home** is a 12-card memory-pairing prototype where cards match by object or
colour, revealing fragmented memories of home each time the player remembers only one part
of a larger whole.

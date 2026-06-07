/**
 * ============================================================================
 *  Memory of Home — CONTENT
 * ============================================================================
 *
 *  This is the single source of truth for ALL player-facing TEXT and the DECK.
 *  Re-skinning the game (Level 1 fork) is mostly editing the values in here,
 *  plus the colours/fonts in `src/theme.css` and the icons in
 *  `src/icons/index.tsx`. You do not need to touch the game engine.
 *
 *  See FORKING.md for the full re-skin guide. Run `npm run validate` after
 *  editing to check everything still lines up.
 *
 *  The mechanic to preserve: two cards match if they share the same OBJECT or
 *  the same COLOUR. Each match reveals a short fragment.
 * ============================================================================
 */

export const content = {
  /** Shown as the game title (top of screen and the browser tab). */
  title: 'Memory of Home',
  /** Small subtitle under the title on the opening screen. */
  tagline: 'a game of partial memory',
  /** Line shown beneath the deck during the face-up preview phase. */
  previewCaption: 'This is everything, while you still hold it.',
  /** Label on the button that starts the game. */
  startButton: 'Start remembering',

  /**
   * OBJECTS — the "things" on the cards. Each object appears twice in the deck.
   *  - id:    internal slug, referenced by `deck` and the icon map. Leave it
   *           alone unless you do a full rename (see FORKING.md "known friction").
   *  - label: the player-visible name.
   *  - story: shown when two cards match on this OBJECT ("\n" is a line break).
   */
  objects: [
    {
      id: 'house',
      label: 'House',
      story: "I remember the house.\nI don't remember how it felt to be inside.",
    },
    {
      id: 'trees',
      label: 'Trees',
      story: "I remember the trees.\nI've forgotten what season it was.",
    },
    {
      id: 'dog',
      label: 'Pet dog',
      story: "I remember the dog.\nI can't recall its name anymore.",
    },
    {
      id: 'table',
      label: 'Dining table',
      story: 'I remember the dining table.\nThe voices around it are missing.',
    },
    {
      id: 'suitcase',
      label: 'Suitcase',
      story: "I remember packing.\nI don't remember deciding.",
    },
    {
      id: 'photobook',
      label: 'Photobook',
      story: 'I remember the photobook.\nThe faces have gone soft.',
    },
  ],

  /**
   * COLOURS — the emotional tones on the cards. Each colour appears three times.
   *  - id:      internal slug; its hex lives in `theme.css` as `--colour-<id>`.
   *  - label:   the player-visible name.
   *  - meaning: design note about the tone (not shown to the player).
   *  - story:   shown when two cards match on this COLOUR.
   */
  colours: [
    {
      id: 'yellow',
      label: 'Yellow',
      meaning: 'warmth / family / comfort',
      story: "I remember the warmth.\nI've lost the room it filled.",
    },
    {
      id: 'blue',
      label: 'Blue',
      meaning: 'distance / sadness / migration',
      story:
        "I remember the blue of that day.\nI don't remember where it belonged.",
    },
    {
      id: 'red',
      label: 'Red',
      meaning: 'love / conflict / urgency',
      story: "I remember it mattered.\nI can't tell now if it was love or fear.",
    },
    {
      id: 'grey',
      label: 'Grey',
      meaning: 'forgetting / dust / absence',
      story: 'I remember the dust.\nEverything beneath it is gone.',
    },
  ],

  /**
   * THE DECK — one [objectId, colourId] pair per card. The reference deck has
   * each object twice and each colour three times, so both object-matches and
   * colour-matches are always possible. Keep the count even.
   */
  deck: [
    ['house', 'yellow'],
    ['house', 'blue'],
    ['trees', 'blue'],
    ['trees', 'red'],
    ['dog', 'yellow'],
    ['dog', 'grey'],
    ['table', 'red'],
    ['table', 'grey'],
    ['suitcase', 'blue'],
    ['suitcase', 'yellow'],
    ['photobook', 'grey'],
    ['photobook', 'red'],
  ],

  /** Miscellaneous UI strings. `{remembered}` / `{total}` are filled in at runtime. */
  ui: {
    remembered: 'remembered',
    turnSingular: 'turn',
    turnPlural: 'turns',
    storyContinueHint: 'tap, or press space, to continue',
    endTitle: 'You remembered what you could.',
    endComplete: 'Every fragment found its pair.',
    endPartial:
      "{remembered} of {total} fragments remembered. The rest wouldn't connect.",
    playAgain: 'Remember again',
    boardLabel: 'Memory board',
    faceDownLabel: 'Face-down card',
  },
} as const

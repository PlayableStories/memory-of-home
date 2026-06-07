import type { Card, ColourType, ObjectType } from './types'

/** Human-readable labels for objects (used for accessibility / debugging). */
export const OBJECT_LABELS: Record<ObjectType, string> = {
  house: 'House',
  trees: 'Trees',
  dog: 'Pet dog',
  table: 'Dining table',
  suitcase: 'Suitcase',
  photobook: 'Photobook',
}

/** Human-readable labels for colours. */
export const COLOUR_LABELS: Record<ColourType, string> = {
  yellow: 'Yellow',
  blue: 'Blue',
  red: 'Red',
  grey: 'Grey',
}

/**
 * Card background colours. Muted, slightly desaturated tones so the board reads
 * as a faded memory rather than a bright toy.
 */
export const COLOUR_HEX: Record<ColourType, string> = {
  yellow: '#d9a441', // warmth / family / comfort
  blue: '#4a6c8c', // distance / sadness / migration
  red: '#a4514f', // love / conflict / urgency
  grey: '#7a7a82', // forgetting / dust / absence
}

/**
 * The GDD §5 deck. Each object appears exactly twice; each colour appears three
 * times. This guarantees both object-matches and colour-matches are possible.
 */
const DECK_DEFINITION: ReadonlyArray<[ObjectType, ColourType]> = [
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
]

/** Builds a fresh deck of face-down cards (caller decides the initial state). */
export function createDeck(): Card[] {
  return DECK_DEFINITION.map(([object, colour], index) => ({
    id: `${object}-${colour}-${index}`,
    object,
    colour,
    state: 'facedown',
  }))
}

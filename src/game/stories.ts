import type { ColourType, MatchInfo, ObjectType } from './types'

/**
 * Object-match fragments — the player remembers the form, not the feeling.
 * Draft placeholder text per the GDD; freely editable.
 */
const OBJECT_FRAGMENTS: Record<ObjectType, string> = {
  house: "I remember the house.\nI don't remember how it felt to be inside.",
  trees: "I remember the trees.\nI've forgotten what season it was.",
  dog: "I remember the dog.\nI can't recall its name anymore.",
  table: 'I remember the dining table.\nThe voices around it are missing.',
  suitcase: "I remember packing.\nI don't remember deciding.",
  photobook: 'I remember the photobook.\nThe faces have gone soft.',
}

/**
 * Colour-match fragments — the player remembers the feeling, not where it
 * belonged. Draft placeholder text per the GDD; freely editable.
 */
const COLOUR_FRAGMENTS: Record<ColourType, string> = {
  yellow: "I remember the warmth.\nI've lost the room it filled.",
  blue: "I remember the blue of that day.\nI don't remember where it belonged.",
  red: "I remember it mattered.\nI can't tell now if it was love or fear.",
  grey: 'I remember the dust.\nEverything beneath it is gone.',
}

/** Returns the story fragment for a completed match. */
export function storyFor(match: MatchInfo): string {
  return match.kind === 'object'
    ? OBJECT_FRAGMENTS[match.object]
    : COLOUR_FRAGMENTS[match.colour]
}

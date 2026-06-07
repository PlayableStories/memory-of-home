/**
 * Content validator for Memory of Home.
 *
 * Checks that `src/content.ts` is internally consistent and that a re-skin
 * stays playable, and that `src/theme.css` provides a colour for every colour
 * id. Run with: `npm run validate`
 *
 * Exits non-zero (and prints every problem) if anything is wrong.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { content } from '../src/content'
import { createDeck } from '../src/game/deck'
import { evaluate, hasValidPair } from '../src/game/logic'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const errors: string[] = []
const err = (m: string) => errors.push(m)

// --- top-level strings -------------------------------------------------------
if (!content.title?.trim()) err('content.title is empty')
if (!content.tagline?.trim()) err('content.tagline is empty')
if (!content.previewCaption?.trim()) err('content.previewCaption is empty')
if (!content.startButton?.trim()) err('content.startButton is empty')

for (const [key, value] of Object.entries(content.ui)) {
  if (!String(value ?? '').trim()) err(`content.ui.${key} is empty`)
}
if (!content.ui.endPartial.includes('{remembered}'))
  err('content.ui.endPartial must include the {remembered} placeholder')
if (!content.ui.endPartial.includes('{total}'))
  err('content.ui.endPartial must include the {total} placeholder')

// --- objects -----------------------------------------------------------------
const objectIds = new Set<string>()
content.objects.forEach((o, i) => {
  if (!o.id?.trim()) err(`objects[${i}] has an empty id`)
  if (objectIds.has(o.id)) err(`duplicate object id: "${o.id}"`)
  objectIds.add(o.id)
  if (!o.label?.trim()) err(`object "${o.id}" has an empty label`)
  if (!o.story?.trim()) err(`object "${o.id}" has an empty story`)
})

// --- colours -----------------------------------------------------------------
const colourIds = new Set<string>()
content.colours.forEach((c, i) => {
  if (!c.id?.trim()) err(`colours[${i}] has an empty id`)
  if (colourIds.has(c.id)) err(`duplicate colour id: "${c.id}"`)
  colourIds.add(c.id)
  if (!c.label?.trim()) err(`colour "${c.id}" has an empty label`)
  if (!c.meaning?.trim()) err(`colour "${c.id}" has an empty meaning`)
  if (!c.story?.trim()) err(`colour "${c.id}" has an empty story`)
})

// --- deck --------------------------------------------------------------------
if (content.deck.length === 0) err('deck is empty')
if (content.deck.length % 2 !== 0)
  err(`deck has an odd number of cards (${content.deck.length}); use pairs`)

content.deck.forEach(([objectId, colourId], i) => {
  if (!objectIds.has(objectId))
    err(`deck[${i}] references unknown object id "${objectId}"`)
  if (!colourIds.has(colourId))
    err(`deck[${i}] references unknown colour id "${colourId}"`)
})

// --- playability (reuse the real game logic) ---------------------------------
// Only run these if the deck references resolved, so we don't crash on bad ids.
if (errors.length === 0) {
  const deck = createDeck()

  // No orphan cards: every card must share an object or colour with another.
  deck.forEach((card) => {
    const hasPartner = deck.some((other) => evaluate(card, other) !== null)
    if (!hasPartner)
      err(
        `card "${card.object}/${card.colour}" has no possible match — ` +
          'every card needs another sharing its object or colour',
      )
  })

  // The starting deck must have at least one valid pair (the run is playable).
  if (!hasValidPair(deck))
    err('the starting deck has no matchable pair — the game is unplayable')
}

// --- theme.css coupling ------------------------------------------------------
let themeCss = ''
try {
  themeCss = readFileSync(join(root, 'src', 'theme.css'), 'utf8')
} catch {
  err('could not read src/theme.css')
}
for (const c of content.colours) {
  if (!new RegExp(`--colour-${c.id}\\s*:`).test(themeCss))
    err(`theme.css is missing a "--colour-${c.id}" variable for colour "${c.id}"`)
}

// --- report ------------------------------------------------------------------
if (errors.length > 0) {
  console.error(`\n✗ content validation failed (${errors.length}):\n`)
  for (const e of errors) console.error(`  • ${e}`)
  console.error('')
  process.exit(1)
}

console.log(
  `✓ content is valid — ${content.objects.length} objects, ` +
    `${content.colours.length} colours, ${content.deck.length} cards ` +
    `(${content.deck.length / 2} pairs).`,
)

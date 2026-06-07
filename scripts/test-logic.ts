/**
 * Smoke tests for the core matching mechanics. Run with: `npm run test`
 *
 * These cover the rules a fork must not break: object-match, colour-match,
 * non-match, same-card, and the graceful dead-end detection.
 */
import { createDeck } from '../src/game/deck'
import { allMatched, evaluate, hasValidPair } from '../src/game/logic'
import type { Card } from '../src/game/types'

let failures = 0
function check(name: string, actual: unknown, expected: unknown) {
  const pass = actual === expected
  if (!pass) failures++
  console.log(
    `${pass ? '✓' : '✗'} ${name}` +
      (pass ? '' : ` — expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`),
  )
}

const deck = createDeck()
const by = (object: string, colour: string): Card =>
  deck.find((c) => c.object === object && c.colour === colour)!

// Use the reference deck's known cards. (If a fork changes the deck, adjust.)
const a = deck[0]
const sameObject = deck.find((c) => c.object === a.object && c.id !== a.id)
const sameColour = deck.find(
  (c) => c.colour === a.colour && c.object !== a.object,
)
const neither = deck.find(
  (c) => c.object !== a.object && c.colour !== a.colour,
)

check('object match → "object"', sameObject && evaluate(a, sameObject), 'object')
check('colour match → "colour"', sameColour && evaluate(a, sameColour), 'colour')
if (neither) check('no shared object/colour → null', evaluate(a, neither), null)
check('same card → null', evaluate(a, a), null)

// Dead-end detection: strand two cards that share neither dimension.
if (neither) {
  const stranded = deck.map((c) => ({ ...c, state: 'matched' as const }))
  stranded.find((c) => c.id === a.id)!.state = 'facedown'
  stranded.find((c) => c.id === neither.id)!.state = 'facedown'
  check('stranded non-matching pair → no valid pair', hasValidPair(stranded), false)
  check('stranded board → not all matched', allMatched(stranded), false)
}

// A remaining matchable pair is detected.
if (sameObject) {
  const ok = deck.map((c) => ({ ...c, state: 'matched' as const }))
  ok.find((c) => c.id === a.id)!.state = 'facedown'
  ok.find((c) => c.id === sameObject.id)!.state = 'facedown'
  check('matchable remaining pair → has valid pair', hasValidPair(ok), true)
}

// Touch `by` so the helper is available for fork authors writing more tests.
void by

if (failures > 0) {
  console.error(`\n✗ ${failures} test(s) failed`)
  process.exit(1)
}
console.log('\n✓ all logic tests passed')

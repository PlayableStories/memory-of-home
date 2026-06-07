import type { Phase } from '../game/types'

interface HudProps {
  phase: Phase
  moves: number
  matchedPairs: number
  totalPairs: number
}

export function Hud({ phase, moves, matchedPairs, totalPairs }: HudProps) {
  return (
    <header className="hud">
      <h1 className="hud__title">Memory of Home</h1>
      {phase === 'playing' || phase === 'story' ? (
        <p className="hud__stats">
          <span>{matchedPairs} / {totalPairs} remembered</span>
          <span className="hud__dot" aria-hidden="true">·</span>
          <span>{moves} {moves === 1 ? 'turn' : 'turns'}</span>
        </p>
      ) : (
        <p className="hud__subtitle">a game of partial memory</p>
      )}
    </header>
  )
}

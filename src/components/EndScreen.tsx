interface EndScreenProps {
  remembered: number
  total: number
  onRestart: () => void
}

export function EndScreen({ remembered, total, onRestart }: EndScreenProps) {
  const complete = remembered === total

  return (
    <div className="overlay end" role="dialog">
      <h2 className="end__line">You remembered what you could.</h2>
      <p className="end__count">
        {complete
          ? 'Every fragment found its pair.'
          : `${remembered} of ${total} fragments remembered. The rest wouldn't connect.`}
      </p>
      <button type="button" className="button" onClick={onRestart}>
        Remember again
      </button>
    </div>
  )
}

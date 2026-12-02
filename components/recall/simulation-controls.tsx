'use client'

import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useDemo } from '@/lib/demo-state'

export function SimulationControls() {
  const { resetDemo } = useDemo()
  const [message, setMessage] = useState('')

  return (
    <section aria-labelledby="controls-heading" className="aw-card">
      <h2 id="controls-heading" className="font-heading text-h3 font-bold text-ink">
        Simulation controls
      </h2>
      <p className="mt-1 text-small text-ink-soft">
        Restore the demonstration to its starting state. Your accessibility preferences are kept.
      </p>
      <button
        type="button"
        onClick={() => {
          resetDemo()
          setMessage('Demonstration reset.')
        }}
        className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line-strong bg-white px-4 text-small font-semibold text-ink transition-colors duration-120 hover:bg-surface-2"
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        Reset demonstration
      </button>
      <p className="mt-2 min-h-5 text-small font-medium text-ink">{message}</p>
    </section>
  )
}

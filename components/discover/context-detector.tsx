'use client'

import { CONTEXT_ROWS } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { StatusBadge } from '../status-badge'

export function ContextDetector() {
  const { state } = useDemo()
  return (
    <section aria-labelledby="context-heading" className="aw-card">
      <h2 id="context-heading" className="font-heading text-h3 font-bold text-ink">
        Missing context detected
      </h2>
      <p className="mt-1 text-small text-ink-soft">
        Four ways the original wording goes further than its evidence.
      </p>
      {state.evidenceVersion === 'V2.0' && (
        <p className="mt-3 rounded-md bg-surface-2 p-3 text-small text-ink">
          Subsequent evidence has further changed the interpretation. These context problems still
          describe how the claim was originally written.
        </p>
      )}
      <ul className="mt-4 divide-y divide-line">
        {CONTEXT_ROWS.map((row) => (
          <li key={row.id} className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:gap-4">
            <span className="font-mono text-label font-semibold text-cherry">{row.id}</span>
            <div className="flex-1">
              <h3 className="font-heading text-h4 font-semibold text-ink">{row.title}</h3>
              <p className="aw-readable mt-1 text-small text-ink">{row.explanation}</p>
            </div>
            <StatusBadge tone="context" label={row.status} className="self-start" />
          </li>
        ))}
      </ul>
    </section>
  )
}

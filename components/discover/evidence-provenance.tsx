'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { CLAIM_ID, CORRECTION, EVIDENCE } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { cn } from '@/lib/utils'
import { StatusBadge } from '../status-badge'

function RecordBlock({ version, current }: { version: 'V1.0' | 'V2.0'; current: boolean }) {
  const record = EVIDENCE[version]
  return (
    <li className={cn('rounded-md border p-4', current ? 'border-cherry bg-white' : 'border-line bg-surface-2')}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-heading text-h4 font-semibold text-ink">{record.recordLabel}</p>
        <span className="font-mono text-label font-semibold text-ink">{version}</span>
      </div>
      <p className="mt-2 text-small text-ink">{record.interpretation}</p>
      <p className="mt-2 font-mono text-meta text-ink-soft">
        Reviewed {record.lastReviewed}
      </p>
      {!current && <p className="mt-1 text-label font-medium text-ink-soft">Superseded · kept in history</p>}
    </li>
  )
}

export function EvidenceProvenance() {
  const { state } = useDemo()
  const [open, setOpen] = useState(false)
  const current = EVIDENCE[state.evidenceVersion]
  const corrected = state.evidenceVersion === 'V2.0'

  return (
    <section aria-labelledby="provenance-heading" className="aw-card">
      <h2 id="provenance-heading" className="font-heading text-h3 font-bold text-ink">
        Behind the claim
      </h2>
      <p className="mt-1 text-small text-ink-soft">Where this interpretation comes from.</p>

      <dl className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-md bg-surface-2 p-3">
          <dt className="text-label text-ink-soft">Claim ID</dt>
          <dd className="mt-1 font-mono text-small font-semibold text-ink">{CLAIM_ID}</dd>
        </div>
        <div className="rounded-md bg-surface-2 p-3">
          <dt className="text-label text-ink-soft">Current version</dt>
          <dd className="mt-1 font-mono text-small font-semibold text-ink">{current.version}</dd>
        </div>
        <div className="rounded-md bg-surface-2 p-3">
          <dt className="text-label text-ink-soft">Last reviewed</dt>
          <dd className="mt-1 font-mono text-small font-semibold text-ink">{current.lastReviewed}</dd>
        </div>
        <div className="rounded-md bg-surface-2 p-3">
          <dt className="text-label text-ink-soft">Next review</dt>
          <dd className="mt-1 font-mono text-small font-semibold text-ink">{current.nextReview}</dd>
        </div>
      </dl>

      <div className="mt-3">
        {state.reviewExpired ? (
          <StatusBadge tone="awaiting" label="Awaiting review" />
        ) : (
          <StatusBadge tone={corrected ? 'correction' : 'current'} label={corrected ? 'Correction issued' : 'Within review cycle'} />
        )}
      </div>

      <ul className="mt-4 flex flex-col gap-3">
        <RecordBlock version={state.evidenceVersion} current />
        {corrected && <RecordBlock version="V1.0" current={false} />}
      </ul>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="evidence-details"
        onClick={() => setOpen((o) => !o)}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-md border border-line px-4 text-small font-semibold text-ink transition-colors duration-120 hover:bg-surface-2"
      >
        {open ? 'Hide evidence details' : 'View evidence details'}
        <ChevronDown
          className={cn('size-4 transition-transform duration-180', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id="evidence-details" className="aw-enter mt-4 flex flex-col gap-4 text-small text-ink">
          <dl className="flex flex-col gap-3">
            <div>
              <dt className="font-semibold">Population</dt>
              <dd className="mt-0.5 text-ink-soft">{current.population}</dd>
            </div>
            <div>
              <dt className="font-semibold">Limitations</dt>
              <dd className="mt-1">
                <ul className="list-disc space-y-1 pl-5 text-ink-soft">
                  {current.limitations.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Review schedule</dt>
              <dd className="mt-0.5 font-mono text-label text-ink-soft">
                Reviewed {current.lastReviewed} · Next review {current.nextReview}
              </dd>
            </div>
          </dl>
          {corrected && (
            <div className="rounded-md border border-cherry/30 bg-blush p-3">
              <p className="font-semibold text-cherry-deep">Correction history</p>
              <p className="mt-1 text-cherry-deep">
                V1.0 → V2.0: {CORRECTION.reason}
              </p>
            </div>
          )}
          <p className="text-label text-ink-soft">
            All research records shown are fictional and exist only for this demonstration.
          </p>
        </div>
      )}
    </section>
  )
}

'use client'

import { forwardRef } from 'react'
import { Hourglass } from 'lucide-react'
import { CLAIM_ID, DEMO_CLAIM, EVIDENCE } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { StatusBadge } from '../status-badge'

export const VerificationResult = forwardRef<HTMLElement>(function VerificationResult(_, ref) {
  const { state } = useDemo()
  const record = EVIDENCE[state.evidenceVersion]
  const corrected = state.evidenceVersion === 'V2.0'

  return (
    <section
      ref={ref}
      id="verification-result"
      tabIndex={-1}
      aria-labelledby="verification-heading"
      className="aw-card aw-enter scroll-mt-24 outline-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="aw-eyebrow text-ink-soft">Verification result</p>
        <p className="font-mono text-label text-ink-soft">
          Current version <span className="font-semibold text-ink">{record.version}</span> · Claim ID{' '}
          <span className="font-semibold text-ink">{CLAIM_ID}</span>
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h2 id="verification-heading" className="font-heading text-h2 font-bold text-ink text-balance">
          {record.resultHeading}
        </h2>
        <StatusBadge tone={corrected ? 'correction' : 'context'} label={record.statusLabel} />
      </div>
      <p className="aw-readable mt-2 text-body text-ink">{record.resultExplanation}</p>

      {state.reviewExpired && (
        <div
          role="note"
          className="mt-4 flex gap-3 rounded-md border border-line-strong bg-surface-2 p-4"
        >
          <Hourglass className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden="true" />
          <div>
            <p className="text-body font-semibold text-ink">Awaiting review</p>
            <p className="mt-1 text-small text-ink">
              This evidence has passed its scheduled review date. It should not be treated as
              current until it has been reviewed again.
            </p>
          </div>
        </div>
      )}

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="rounded-md border border-cherry/30 bg-blush p-4">
          <p className="aw-eyebrow text-cherry-deep">What the claim says</p>
          <blockquote className="mt-2 text-body font-medium text-ink">{`“${DEMO_CLAIM}”`}</blockquote>
          <p className="mt-2 text-label text-ink-soft">Original wording, preserved for reference.</p>
        </div>
        <div className="rounded-md border border-ink/15 bg-mist p-4">
          <p className="aw-eyebrow text-ink">What evidence supports</p>
          <p className="mt-2 text-body text-ink">{record.supports}</p>
          {corrected && (
            <div className="mt-3 border-t border-ink/15 pt-3">
              <p className="text-label font-semibold text-ink">Earlier interpretation (V1.0)</p>
              <p className="mt-1 text-small text-ink">{EVIDENCE['V1.0'].interpretation}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
})

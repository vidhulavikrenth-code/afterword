'use client'

import { CalendarClock } from 'lucide-react'
import { EVIDENCE } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { StatusBadge } from '../status-badge'

export function EvidenceReviewCard() {
  const { state, simulateExpiry } = useDemo()
  const record = EVIDENCE[state.evidenceVersion]
  const expired = state.reviewExpired

  return (
    <section aria-labelledby="review-heading" className="aw-card">
      <div className="flex items-center gap-2">
        <CalendarClock className="size-5 text-cherry" aria-hidden="true" />
        <h2 id="review-heading" className="font-heading text-h3 font-bold text-ink">
          Evidence review
        </h2>
      </div>
      <p className="mt-1 text-small text-ink-soft">
        Evidence that is not reviewed on schedule stops being presented as current.
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-small sm:grid-cols-3">
        <div className="rounded-md bg-surface-2 p-3">
          <dt className="text-label text-ink-soft">Evidence version</dt>
          <dd className="mt-1 font-mono font-semibold text-ink">{record.version}</dd>
        </div>
        <div className="rounded-md bg-surface-2 p-3">
          <dt className="text-label text-ink-soft">Last reviewed</dt>
          <dd className="mt-1 font-mono font-semibold text-ink">{record.lastReviewed}</dd>
        </div>
        <div className="rounded-md bg-surface-2 p-3">
          <dt className="text-label text-ink-soft">Next review</dt>
          <dd className="mt-1 font-mono font-semibold text-ink">{record.nextReview}</dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <StatusBadge
            tone={expired ? 'awaiting' : 'current'}
            label={expired ? 'Awaiting review' : 'Current'}
            className="self-start"
          />
          <p className="text-label text-ink-soft">
            {expired ? 'Review deadline passed' : 'Active review cycle'}
          </p>
        </div>
        <button
          type="button"
          onClick={simulateExpiry}
          disabled={expired}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-cherry bg-white px-4 text-small font-semibold text-cherry transition-colors duration-120 hover:bg-blush disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-2 disabled:text-ink-soft"
        >
          {expired ? 'Review expiry simulated' : 'Simulate review expiry'}
        </button>
      </div>
    </section>
  )
}

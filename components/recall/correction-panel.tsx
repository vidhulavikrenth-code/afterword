'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CLAIM_ID, CORRECTION, EVIDENCE } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { StatusBadge } from '../status-badge'

export function CorrectionPanel() {
  const { state, loadDemoClaim } = useDemo()
  const corrected = state.evidenceVersion === 'V2.0'

  return (
    <section aria-labelledby="correction-heading" className="aw-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="correction-heading" className="font-heading text-h3 font-bold text-ink">
          Correction
        </h2>
        <span className="font-mono text-label text-ink-soft">{CLAIM_ID}</span>
      </div>

      {corrected ? (
        <div className="aw-enter mt-4 flex flex-col gap-4">
          <StatusBadge tone="correction" label="Correction issued · V1.0 → V2.0" />
          <div className="rounded-md border border-line bg-surface-2 p-3">
            <p className="text-label font-semibold text-ink-soft">Previous interpretation · V1.0</p>
            <p className="mt-1 text-small text-ink">{EVIDENCE['V1.0'].interpretation}</p>
          </div>
          <div className="rounded-md border border-ink/15 bg-mist p-3">
            <p className="text-label font-semibold text-ink">Revised interpretation · V2.0</p>
            <p className="mt-1 text-small text-ink">{EVIDENCE['V2.0'].interpretation}</p>
          </div>
          <dl className="flex flex-col gap-3 text-small">
            <div>
              <dt className="font-semibold text-ink">Reason for correction</dt>
              <dd className="mt-0.5 text-ink">{CORRECTION.reason}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">What this means</dt>
              <dd className="mt-0.5 text-ink">{CORRECTION.meaning}</dd>
            </div>
          </dl>
          <Link
            href={`/?claim=${CLAIM_ID}#verification-result`}
            onClick={loadDemoClaim}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-cherry bg-white px-4 text-small font-semibold text-cherry transition-colors duration-120 hover:bg-blush"
          >
            Read updated explanation
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          <StatusBadge tone="original" label="No correction issued" />
          <p className="text-small text-ink">
            The claim record is on version V1.0. When the evidence changes, the correction and its
            reason will appear here.
          </p>
          <div className="rounded-md border border-line bg-surface-2 p-3">
            <p className="text-label font-semibold text-ink-soft">Current interpretation · V1.0</p>
            <p className="mt-1 text-small text-ink">{EVIDENCE['V1.0'].interpretation}</p>
          </div>
        </div>
      )}
    </section>
  )
}

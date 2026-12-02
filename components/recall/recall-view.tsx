'use client'

import { Loader2, RefreshCcw, Check } from 'lucide-react'
import { CHANNELS, TOTAL_RECIPIENTS, formatCount } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { PageHero } from '../page-hero'
import { ChannelDetails } from './channel-details'
import { CorrectionPanel } from './correction-panel'
import { DistributionNetwork } from './distribution-network'
import { EvidenceReviewCard } from './evidence-review-card'
import { EvidenceTimeline } from './evidence-timeline'
import { SimulationControls } from './simulation-controls'

function Stat({ label, value, detail, children }: { label: string; value: string; detail?: string; children?: React.ReactNode }) {
  return (
    <div className="aw-card">
      <p className="text-label font-semibold text-ink-soft">{label}</p>
      <p className="mt-2 font-heading text-stat font-extrabold text-ink tabular-nums">{value}</p>
      {detail && <p className="mt-1 text-label text-ink-soft">{detail}</p>}
      {children}
    </div>
  )
}

export function RecallView() {
  const { state, deliveredRecipients, simulateUpdate } = useDemo()
  const status = state.recallStatus
  const percent = Math.round((deliveredRecipients / TOTAL_RECIPIENTS) * 100)

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <PageHero
        eyebrow="Recall Network"
        title="When evidence changes, information should too."
        description="Watch how a correction travels from one evidence record to every connected channel that shared the original claim."
        action={
          <button
            type="button"
            onClick={simulateUpdate}
            disabled={status !== 'idle'}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-cherry px-6 text-body font-semibold text-white transition-colors duration-120 hover:bg-cherry-dark disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-ink disabled:border disabled:border-line-strong sm:w-auto"
          >
            {status === 'idle' && (
              <>
                <RefreshCcw className="size-4" aria-hidden="true" />
                Simulate evidence update
              </>
            )}
            {status === 'propagating' && (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Sending correction…
              </>
            )}
            {status === 'complete' && (
              <>
                <Check className="size-4" aria-hidden="true" />
                Evidence update simulated
              </>
            )}
          </button>
        }
      />

      <section aria-label="Recall statistics" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Connected channels" value={String(CHANNELS.length)} detail="Participating, simulated" />
        <Stat label="Simulated recipients" value={formatCount(TOTAL_RECIPIENTS)} detail="Across all channels" />
        <Stat label="Corrections delivered" value={formatCount(deliveredRecipients)} detail={`of ${formatCount(TOTAL_RECIPIENTS)} recipients`} />
        <Stat label="Recall progress" value={`${percent}%`}>
          <div
            role="progressbar"
            aria-label="Recall progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2 ring-1 ring-line"
          >
            <div
              className="h-full rounded-full bg-cherry transition-[width] duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </Stat>
      </section>

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <DistributionNetwork />
        </div>
        <div className="aw-stack flex flex-col gap-6 xl:col-span-4">
          <CorrectionPanel />
          <ChannelDetails />
        </div>
      </div>

      <EvidenceTimeline />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <EvidenceReviewCard />
        </div>
        <div className="lg:col-span-4">
          <SimulationControls />
        </div>
      </div>
    </div>
  )
}

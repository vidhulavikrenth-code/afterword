'use client'

import { Check, Circle, Loader } from 'lucide-react'
import { CHANNELS, TIMELINE_STAGES } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { cn } from '@/lib/utils'

type StageStatus = 'completed' | 'in-progress' | 'pending'

const STATUS_LABEL: Record<StageStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  pending: 'Pending',
}

export function EvidenceTimeline() {
  const { state } = useDemo()
  const updated = state.evidenceVersion === 'V2.0'
  const delivered = state.deliveredChannelIds.length
  const allDelivered = delivered === CHANNELS.length

  const statuses: StageStatus[] = [
    'completed',
    'completed',
    updated ? 'completed' : 'pending',
    updated && (delivered > 0 || state.recallStatus === 'complete') ? 'completed' : updated ? 'in-progress' : 'pending',
    allDelivered ? 'completed' : state.recallStatus === 'propagating' ? 'in-progress' : 'pending',
  ]

  return (
    <section aria-labelledby="timeline-heading" className="aw-card">
      <h2 id="timeline-heading" className="font-heading text-h3 font-bold text-ink">
        Evidence timeline
      </h2>
      <ol className="mt-5 grid gap-0 md:grid-cols-5 md:gap-4">
        {TIMELINE_STAGES.map((stage, i) => {
          const status = statuses[i]
          return (
            <li key={stage.id} className="relative flex gap-4 pb-6 last:pb-0 md:flex-col md:gap-3 md:pb-0">
              {i < TIMELINE_STAGES.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-4 top-9 bottom-0 w-0.5 md:left-9 md:right-[-1rem] md:top-4 md:bottom-auto md:h-0.5 md:w-auto',
                    statuses[i + 1] === 'completed' ? 'bg-cherry' : 'bg-line',
                  )}
                />
              )}
              <span
                className={cn(
                  'relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2',
                  status === 'completed' && 'border-cherry bg-cherry text-white',
                  status === 'in-progress' && 'border-cherry bg-blush text-cherry-deep',
                  status === 'pending' && 'border-line-strong bg-white text-ink-soft',
                )}
                aria-hidden="true"
              >
                {status === 'completed' ? (
                  <Check className="size-4" strokeWidth={2.5} />
                ) : status === 'in-progress' ? (
                  <Loader className="size-4" />
                ) : (
                  <Circle className="size-2.5 fill-current" />
                )}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-meta font-semibold text-ink-soft">
                  {stage.id} · {stage.version}
                </p>
                <h3 className="mt-0.5 font-heading text-h4 font-semibold text-ink">{stage.title}</h3>
                <p className="mt-1 text-small text-ink-soft">{stage.description}</p>
                <p
                  className={cn(
                    'mt-2 text-label font-semibold',
                    status === 'pending' ? 'text-ink-soft' : 'text-cherry-deep',
                  )}
                >
                  {STATUS_LABEL[status]}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

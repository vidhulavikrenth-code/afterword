'use client'

import { CHANNELS, SCREENSHOT_NODE, formatCount } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { StatusBadge } from '../status-badge'
import { NODE_ICONS, getNodeInfo } from './distribution-node'

export function ChannelDetails() {
  const { state, session } = useDemo()
  const id = session.selectedNodeId

  if (!id) {
    return (
      <section aria-labelledby="details-heading" className="aw-card">
        <h2 id="details-heading" className="font-heading text-h3 font-bold text-ink">
          Channel details
        </h2>
        <p className="mt-2 text-small text-ink-soft">
          Select a node in the distribution network to see how it receives corrections.
        </p>
      </section>
    )
  }

  const info = getNodeInfo(id, state)
  const Icon = NODE_ICONS[id]
  const channel = CHANNELS.find((c) => c.id === id)

  const participates =
    id === 'screenshot' ? 'No' : id === 'evidence' ? 'Source of corrections' : 'Yes (simulated)'
  const integration =
    id === 'screenshot'
      ? SCREENSHOT_NODE.integration
      : id === 'evidence'
        ? 'The evidence registry holds the persistent claim record. Every correction starts here.'
        : channel!.integration

  return (
    <section aria-labelledby="details-heading" aria-live="polite" className="aw-card">
      <h2 id="details-heading" className="font-heading text-h3 font-bold text-ink">
        Channel details
      </h2>
      <div key={id} className="aw-enter mt-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-10 items-center justify-center rounded-md border border-line bg-surface-2 text-cherry">
            <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
          </span>
          <p className="font-heading text-h4 font-semibold text-ink">{info.name}</p>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-small">
          <div className="rounded-md bg-surface-2 p-3">
            <dt className="text-label text-ink-soft">Simulated recipients</dt>
            <dd className="mt-1 font-mono font-semibold text-ink">
              {info.recipients ? formatCount(info.recipients) : '—'}
            </dd>
          </div>
          <div className="rounded-md bg-surface-2 p-3">
            <dt className="text-label text-ink-soft">Version shown</dt>
            <dd className="mt-1 font-mono font-semibold text-ink">{info.version}</dd>
          </div>
          <div className="col-span-2 rounded-md bg-surface-2 p-3">
            <dt className="text-label text-ink-soft">Participates in recall</dt>
            <dd className="mt-1 font-semibold text-ink">{participates}</dd>
          </div>
        </dl>
        <div className="mt-3">
          <StatusBadge tone={info.tone} label={info.statusLabel} />
        </div>
        {id === 'screenshot' && <p className="mt-3 text-small text-ink">{SCREENSHOT_NODE.explanation}</p>}
        <p className="mt-3 text-small text-ink-soft">
          <span className="font-semibold text-ink">Integration requirement. </span>
          {integration}
        </p>
      </div>
    </section>
  )
}

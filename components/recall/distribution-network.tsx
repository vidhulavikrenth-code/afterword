'use client'

import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { CHANNELS, formatCount, type ChannelId, type NodeId } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { cn } from '@/lib/utils'
import { DistributionNode, getNodeInfo } from './distribution-node'

type Point = { x: number; y: number }

const GRID_POSITIONS: Record<NodeId, string> = {
  website: 'col-start-1 row-start-1',
  social: 'col-start-3 row-start-1',
  evidence: 'col-start-2 row-start-2',
  messaging: 'col-start-1 row-start-3',
  screenshot: 'col-start-2 row-start-3',
  ai: 'col-start-3 row-start-3',
}

const ORDER: NodeId[] = ['website', 'social', 'evidence', 'messaging', 'screenshot', 'ai']

function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-label text-ink" aria-label="Network legend">
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="h-0.5 w-6 bg-line-strong" />
        Original evidence
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="w-6 border-t-2 border-dashed border-cherry" />
        Update pending
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="h-1 w-6 rounded bg-cherry" />
        Correction received
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="w-6 border-t-2 border-dotted border-line-strong" />
        Not connected
      </li>
    </ul>
  )
}

export function DistributionNetwork() {
  const { state, session, selectNode, motionReduced } = useDemo()
  const container = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Partial<Record<NodeId, HTMLDivElement | null>>>({})
  const [points, setPoints] = useState<Partial<Record<NodeId, Point>>>({})
  const [size, setSize] = useState({ w: 0, h: 0 })

  const measure = useCallback(() => {
    const root = container.current
    if (!root) return
    const box = root.getBoundingClientRect()
    const next: Partial<Record<NodeId, Point>> = {}
    for (const id of ORDER) {
      const el = nodeRefs.current[id]
      if (!el) continue
      const r = el.getBoundingClientRect()
      next[id] = { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }
    }
    setPoints(next)
    setSize({ w: box.width, h: box.height })
  }, [])

  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (container.current) ro.observe(container.current)
    return () => ro.disconnect()
  }, [measure])

  const infos = ORDER.map((id) => getNodeInfo(id, state))
  const center = points.evidence

  const channelPath = (id: ChannelId) => {
    const p = points[id]
    if (!center || !p) return ''
    const mx = (center.x + p.x) / 2
    return `M ${center.x} ${center.y} C ${mx} ${center.y}, ${mx} ${p.y}, ${p.x} ${p.y}`
  }

  const deliveredCount = state.deliveredChannelIds.length

  return (
    <section aria-labelledby="network-heading" className="aw-card">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 id="network-heading" className="font-heading text-h3 font-bold text-ink">
            Distribution network
          </h2>
          <p className="mt-1 text-small text-ink-soft">
            Select any node to see its details.
          </p>
        </div>
        <p className="font-mono text-label text-ink-soft">
          {deliveredCount}/{CHANNELS.length} channels corrected
        </p>
      </div>

      {/* Desktop and tablet: connected diagram */}
      <div ref={container} className="relative mt-6 hidden sm:block">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
        >
          {CHANNELS.map((channel) => {
            const d = channelPath(channel.id)
            if (!d) return null
            const info = getNodeInfo(channel.id, state)
            return (
              <g key={channel.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={info.channelState === 'original' ? 'var(--aw-line-strong)' : 'var(--aw-cherry)'}
                  strokeWidth={info.channelState === 'delivered' ? 3 : 1.5}
                  strokeDasharray={info.channelState === 'pending' ? '6 6' : undefined}
                  strokeOpacity={info.channelState === 'pending' ? 0.6 : 1}
                  className="transition-[stroke,stroke-width] duration-300"
                />
                {info.channelState === 'pending' && !motionReduced && (
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--aw-cherry)"
                    strokeWidth={4}
                    strokeLinecap="round"
                    pathLength={100}
                    className="aw-pulse"
                  />
                )}
              </g>
            )
          })}
          {center && points.screenshot && (
            <g>
              <line
                x1={center.x}
                y1={center.y}
                x2={points.screenshot.x}
                y2={points.screenshot.y}
                stroke="var(--aw-line-strong)"
                strokeWidth={1.5}
                strokeDasharray="2 6"
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>

        <div className="relative z-10 grid min-h-[440px] auto-rows-fr grid-cols-3 gap-x-6 gap-y-10">
          {infos.map((info) => (
            <div
              key={info.id}
              ref={(el) => {
                nodeRefs.current[info.id] = el
              }}
              className={cn(
                GRID_POSITIONS[info.id],
                'flex items-center justify-center self-center',
                info.id === 'screenshot' && 'self-end',
              )}
            >
              <DistributionNode
                info={info}
                selected={session.selectedNodeId === info.id}
                onSelect={() => selectNode(info.id)}
                className="max-w-[200px]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: vertical list */}
      <div className="mt-5 sm:hidden">
        <DistributionNode
          info={infos.find((i) => i.id === 'evidence')!}
          selected={session.selectedNodeId === 'evidence'}
          onSelect={() => selectNode('evidence')}
        />
        <ul className="ml-5 mt-0 border-l-2 border-line-strong pl-5">
          {infos
            .filter((i) => i.id !== 'evidence')
            .map((info) => (
              <li key={info.id} className="relative pt-4">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-5 top-1/2 w-5 border-t-2',
                    info.variant === 'disconnected'
                      ? 'border-dotted border-line-strong'
                      : info.channelState === 'delivered'
                        ? 'border-cherry'
                        : info.channelState === 'pending'
                          ? 'border-dashed border-cherry'
                          : 'border-line-strong',
                  )}
                />
                <DistributionNode
                  info={info}
                  selected={session.selectedNodeId === info.id}
                  onSelect={() => selectNode(info.id)}
                />
              </li>
            ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-4">
        <Legend />
        <details className="group">
          <summary className="inline-flex min-h-11 cursor-pointer items-center text-small font-semibold text-cherry hover:underline">
            Read the network as text
          </summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-small text-ink">
            {infos.map((info) => (
              <li key={info.id}>
                {info.name}: version {info.version}, {info.statusLabel.toLowerCase()}
                {info.recipients ? `, ${formatCount(info.recipients)} simulated recipients` : ''}.
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}

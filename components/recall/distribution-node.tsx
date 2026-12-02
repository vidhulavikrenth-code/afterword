'use client'

import { Bot, FileText, Globe, ImageOff, MessageSquare, Share2, type LucideIcon } from 'lucide-react'
import {
  CHANNELS,
  EVIDENCE,
  SCREENSHOT_NODE,
  formatCount,
  type ChannelId,
  type NodeId,
} from '@/lib/demo-data'
import type { DemoState } from '@/lib/demo-state'
import { cn } from '@/lib/utils'
import { StatusBadge, type StatusTone } from '../status-badge'

export const NODE_ICONS: Record<NodeId, LucideIcon> = {
  evidence: FileText,
  website: Globe,
  social: Share2,
  messaging: MessageSquare,
  ai: Bot,
  screenshot: ImageOff,
}

export type ChannelState = 'original' | 'pending' | 'delivered'

export function getChannelState(id: ChannelId, state: DemoState): ChannelState {
  if (state.deliveredChannelIds.includes(id)) return 'delivered'
  if (state.recallStatus === 'propagating') return 'pending'
  return 'original'
}

export interface NodeInfo {
  id: NodeId
  name: string
  version: string
  recipients?: number
  tone: StatusTone
  statusLabel: string
  variant: 'center' | 'channel' | 'disconnected'
  channelState?: ChannelState
}

export function getNodeInfo(id: NodeId, state: DemoState): NodeInfo {
  if (id === 'evidence') {
    const corrected = state.evidenceVersion === 'V2.0'
    return {
      id,
      name: 'Evidence record',
      version: state.evidenceVersion,
      tone: corrected ? 'correction' : 'original',
      statusLabel: corrected ? 'Correction issued' : EVIDENCE['V1.0'].recordLabel,
      variant: 'center',
    }
  }
  if (id === 'screenshot') {
    return {
      id,
      name: SCREENSHOT_NODE.name,
      version: SCREENSHOT_NODE.version,
      tone: 'disconnected',
      statusLabel: 'Cannot be updated',
      variant: 'disconnected',
    }
  }
  const channel = CHANNELS.find((c) => c.id === id)!
  const channelState = getChannelState(id, state)
  return {
    id,
    name: channel.name,
    recipients: channel.recipients,
    version: channelState === 'delivered' ? 'V2.0' : 'V1.0',
    tone: channelState === 'delivered' ? 'current' : channelState === 'pending' ? 'pending' : 'original',
    statusLabel:
      channelState === 'delivered'
        ? 'Correction received'
        : channelState === 'pending'
          ? 'Update pending'
          : 'Original evidence',
    variant: 'channel',
    channelState,
  }
}

export function DistributionNode({
  info,
  selected,
  onSelect,
  className,
}: {
  info: NodeInfo
  selected: boolean
  onSelect: () => void
  className?: string
}) {
  const Icon = NODE_ICONS[info.id]
  const corrected = info.variant === 'center' && info.version === 'V2.0'

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`${info.name}. Version ${info.version}. ${info.statusLabel}.${
        info.recipients ? ` ${formatCount(info.recipients)} simulated recipients.` : ''
      } Show details.`}
      className={cn(
        'relative z-10 flex w-full flex-col gap-2 rounded-lg border bg-white p-3 text-left transition-[background-color,border-color,box-shadow] duration-180 hover:shadow-[0_4px_16px_rgba(26,28,27,0.08)]',
        info.variant === 'center' && 'border-2 border-cherry p-4',
        corrected && 'bg-blush',
        info.variant === 'disconnected' && 'border-dashed border-line-strong bg-surface-2',
        info.channelState === 'pending' && 'border-dashed border-cherry',
        info.channelState === 'delivered' && 'border-ink/25 bg-mist',
        info.channelState === 'original' && 'border-line',
        selected && 'ring-2 ring-cherry ring-offset-2',
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <span
          className={cn(
            'inline-flex size-8 shrink-0 items-center justify-center rounded-md',
            info.variant === 'center' ? 'bg-cherry text-white' : 'bg-white text-cherry border border-line',
          )}
        >
          <Icon className="size-4" aria-hidden="true" strokeWidth={1.75} />
        </span>
        <span className="text-small font-semibold leading-tight text-ink">{info.name}</span>
      </span>
      <span className="flex flex-wrap items-center gap-x-2 font-mono text-meta text-ink-soft">
        <span className="font-semibold text-ink">{info.version}</span>
        {info.recipients !== undefined && <span>{formatCount(info.recipients)} recipients</span>}
      </span>
      <StatusBadge tone={info.tone} label={info.statusLabel} className="self-start" />
    </button>
  )
}

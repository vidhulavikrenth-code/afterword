import {
  CircleAlert,
  CircleCheck,
  Clock,
  FileText,
  Hourglass,
  RefreshCcw,
  Unlink,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export type StatusTone =
  | 'context'
  | 'correction'
  | 'current'
  | 'pending'
  | 'awaiting'
  | 'disconnected'
  | 'original'

const TONES: Record<StatusTone, { icon: LucideIcon; className: string }> = {
  context: { icon: CircleAlert, className: 'bg-blush text-cherry-deep border-cherry/40' },
  correction: { icon: RefreshCcw, className: 'bg-blush text-cherry-deep border-cherry' },
  current: { icon: CircleCheck, className: 'bg-mist text-ink border-ink/25' },
  pending: { icon: Clock, className: 'bg-white text-cherry-deep border-cherry border-dashed' },
  awaiting: { icon: Hourglass, className: 'bg-surface-2 text-ink border-line-strong' },
  disconnected: {
    icon: Unlink,
    className: 'bg-surface-2 text-ink-soft border-line-strong border-dashed',
  },
  original: { icon: FileText, className: 'bg-white text-ink border-line-strong' },
}

export function StatusBadge({
  tone,
  label,
  className,
}: {
  tone: StatusTone
  label: string
  className?: string
}) {
  const { icon: Icon, className: toneClass } = TONES[tone]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-label font-semibold whitespace-nowrap',
        toneClass,
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" strokeWidth={2} />
      {label}
    </span>
  )
}

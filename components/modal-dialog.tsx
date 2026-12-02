'use client'

import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ModalDialogProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  variant?: 'center' | 'side'
  children: ReactNode
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

export function ModalDialog({
  open,
  onClose,
  title,
  description,
  variant = 'center',
  children,
}: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const descId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement as HTMLElement | null
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleClose = () => {
    onClose()
    const target = returnFocus.current
    if (target && document.contains(target)) requestAnimationFrame(() => target.focus())
  }

  const trapFocus = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== 'Tab' || !ref.current) return
    const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE))
    if (items.length === 0) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={handleClose}
      onKeyDown={trapFocus}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
      className={cn(
        'bg-white p-0 text-ink backdrop:bg-ink/40',
        variant === 'center' &&
          'm-auto w-[min(34rem,calc(100vw-2rem))] rounded-lg border border-line',
        variant === 'side' &&
          'my-0 mr-0 ml-auto h-dvh max-h-dvh w-full max-w-sm border-l border-line',
      )}
    >
      {open && (
        <div className="aw-enter flex h-full flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <h2 id={titleId} className="font-heading text-h3 font-bold text-ink">
                {title}
              </h2>
              {description && (
                <p id={descId} className="mt-1 text-small text-ink-soft">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-ink-soft transition-colors duration-120 hover:bg-surface-2 hover:text-ink"
              aria-label="Close"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        </div>
      )}
    </dialog>
  )
}

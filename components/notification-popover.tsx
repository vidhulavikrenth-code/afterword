'use client'

import Link from 'next/link'
import { ArrowRight, Bell, BellDot } from 'lucide-react'
import { CLAIM_ID, CORRECTION } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { Popover } from './popover'
import { StatusBadge } from './status-badge'

export function NotificationPopover({ buttonClassName }: { buttonClassName: string }) {
  const { state, markNotificationRead, loadDemoClaim } = useDemo()
  const hasUpdate = state.followed && state.evidenceVersion === 'V2.0'
  const unread = state.notificationUnread

  return (
    <Popover
      label={unread ? 'Notifications, 1 unread evidence update' : 'Notifications'}
      buttonClassName={`${buttonClassName} relative`}
      onOpen={markNotificationRead}
      buttonContent={
        <>
          {unread ? (
            <BellDot className="size-4.5 text-cherry" aria-hidden="true" strokeWidth={1.75} />
          ) : (
            <Bell className="size-4.5" aria-hidden="true" strokeWidth={1.75} />
          )}
          {unread && (
            <span className="absolute -right-1 -top-1 rounded-full bg-cherry px-1.5 font-mono text-meta font-semibold text-white">
              1
            </span>
          )}
        </>
      }
    >
      {(close) =>
        hasUpdate ? (
          <div className="flex flex-col gap-3">
            <p className="font-heading text-h4 font-semibold">Evidence update available for {CLAIM_ID}.</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-label text-ink-soft">{CLAIM_ID}</span>
              <StatusBadge tone="correction" label="New version V2.0" />
            </div>
            <p className="text-small text-ink">{CORRECTION.reason} {CORRECTION.meaning}</p>
            <Link
              href={`/?claim=${CLAIM_ID}#verification-result`}
              onClick={() => {
                loadDemoClaim()
                close()
              }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-cherry px-4 text-small font-semibold text-white transition-colors duration-120 hover:bg-cherry-dark"
            >
              View updated claim
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <p className="font-heading text-h4 font-semibold">Notifications</p>
            <p className="text-small text-ink">No new evidence corrections yet.</p>
            {!state.followed && (
              <p className="text-small text-ink-soft">
                Follow claim {CLAIM_ID} on Discover &amp; Verify to see corrections here.
              </p>
            )}
          </div>
        )
      }
    </Popover>
  )
}

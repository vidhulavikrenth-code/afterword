'use client'

import { BellRing, BellOff, Check } from 'lucide-react'
import { CLAIM_ID } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'

export function FollowClaimCard() {
  const { state, setFollowed, announce } = useDemo()
  const followed = state.followed

  const toggle = () => {
    setFollowed(!followed)
    announce(
      followed
        ? `You are no longer following claim ${CLAIM_ID}.`
        : `Following claim ${CLAIM_ID}. You will be notified in this demonstration if the evidence changes.`,
    )
  }

  return (
    <section
      aria-labelledby="follow-heading"
      className="aw-card flex flex-col gap-4 border-cherry/30 bg-blush sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex gap-3">
        <BellRing className="mt-0.5 size-5 shrink-0 text-cherry-deep" aria-hidden="true" />
        <div>
          <h2 id="follow-heading" className="font-heading text-h4 font-bold text-cherry-deep">
            Follow claim {CLAIM_ID}
          </h2>
          <p className="aw-readable mt-1 text-small text-cherry-deep">
            {followed
              ? "You're following this claim. If the evidence changes, a correction will appear in your notifications."
              : 'Receive a notification in this demonstration if the evidence changes.'}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={followed}
        className={
          followed
            ? 'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-cherry bg-white px-4 text-small font-semibold text-cherry transition-colors duration-120 hover:bg-white/70'
            : 'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-cherry px-4 text-small font-semibold text-white transition-colors duration-120 hover:bg-cherry-dark'
        }
      >
        {followed ? (
          <>
            <Check className="size-4" aria-hidden="true" />
            Following
            <span className="sr-only">. Activate to unfollow.</span>
            <BellOff className="ml-1 size-4 opacity-70" aria-hidden="true" />
          </>
        ) : (
          'Follow updates'
        )}
      </button>
    </section>
  )
}

'use client'

import { forwardRef } from 'react'
import { SearchX } from 'lucide-react'
import { useDemo } from '@/lib/demo-state'

export const UnsupportedNotice = forwardRef<HTMLElement>(function UnsupportedNotice(_, ref) {
  const { loadDemoClaim, announce } = useDemo()
  return (
    <section
      ref={ref}
      id="verification-result"
      tabIndex={-1}
      aria-labelledby="unsupported-heading"
      className="aw-card aw-enter scroll-mt-24 outline-none"
    >
      <div className="flex gap-3">
        <SearchX className="mt-1 size-6 shrink-0 text-cherry" aria-hidden="true" />
        <div>
          <p className="aw-eyebrow text-ink-soft">Verification result</p>
          <h2 id="unsupported-heading" className="mt-2 font-heading text-h2 font-bold text-ink">
            {"This claim isn't in the current demonstration dataset."}
          </h2>
          <p className="aw-readable mt-2 text-body text-ink">
            Live verification is a proposed future capability. Try the demonstration claim to see
            how Afterword explains missing context and tracks evidence over time.
          </p>
          <button
            type="button"
            onClick={() => {
              loadDemoClaim()
              announce('Demonstration claim loaded. Verification result ready.')
            }}
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-cherry px-5 text-body font-semibold text-white transition-colors duration-120 hover:bg-cherry-dark"
          >
            Try the demonstration claim
          </button>
        </div>
      </div>
    </section>
  )
})

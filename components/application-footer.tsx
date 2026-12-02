'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Info } from 'lucide-react'
import { DemonstrationDialog } from './demonstration-dialog'

export function ApplicationFooter() {
  const [open, setOpen] = useState(false)
  return (
    <footer className="border-t border-line bg-surface-2">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-6 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="aw-readable max-w-2xl text-small text-ink-soft">
          Afterword helps you understand health information and its evidence. It does not diagnose
          conditions, prescribe treatment or replace qualified healthcare professionals.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-cherry hover:underline"
          >
            <Info className="size-4" aria-hidden="true" />
            About this demonstration
          </button>
          <Link href="/" className="inline-flex min-h-11 items-center text-small font-medium text-ink hover:text-cherry hover:underline">
            Discover &amp; Verify
          </Link>
          <Link href="/recall" className="inline-flex min-h-11 items-center text-small font-medium text-ink hover:text-cherry hover:underline">
            Recall Network
          </Link>
        </nav>
      </div>
      <DemonstrationDialog open={open} onClose={() => setOpen(false)} />
    </footer>
  )
}

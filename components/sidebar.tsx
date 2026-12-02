'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Accessibility } from 'lucide-react'
import { useDemo } from '@/lib/demo-state'
import { cn } from '@/lib/utils'
import { BrandLogo } from './brand-logo'
import { NAV_ITEMS, isActive } from './nav-items'

function Tooltip({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1.5 text-label font-medium text-white opacity-0 transition-opacity duration-120 group-hover:opacity-100 group-focus-visible:opacity-100 lg:hidden"
    >
      {label}
    </span>
  )
}

export function Sidebar() {
  const pathname = usePathname()
  const { setAccessibilityOpen } = useDemo()

  return (
    <aside
      aria-label="Application sidebar"
      className="aw-on-dark fixed inset-y-0 left-0 z-30 hidden w-[76px] flex-col bg-cherry-dark text-white md:flex lg:w-[224px]"
    >
      <div className="px-3 pt-4 pb-6 lg:px-5 lg:pt-5">
        <Link
          href="/"
          className="flex items-center justify-center rounded-lg bg-white p-1.5 lg:p-3"
          aria-label="afterword. home — Discover & Verify"
        >
          <BrandLogo size={44} className="size-11 lg:hidden" priority />
          <BrandLogo size={112} className="hidden h-28 w-auto lg:block" priority />
        </Link>
        <p className="mt-3 hidden text-center text-label font-medium text-blush lg:block">
          Living health information.
        </p>
      </div>

      <nav aria-label="Primary" className="flex flex-col gap-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'group relative flex min-h-11 items-center justify-center gap-3 rounded-md px-3 py-2.5 text-body font-medium transition-colors duration-120 lg:justify-start',
                active
                  ? 'bg-white font-semibold text-cherry-dark'
                  : 'text-blush hover:bg-white/10 hover:text-white',
              )}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-cherry"
                />
              )}
              <Icon className="size-5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
              <span className="sr-only lg:not-sr-only">{item.label}</span>
              <Tooltip label={item.label} />
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4 px-3 pb-5">
        <button
          type="button"
          onClick={() => setAccessibilityOpen(true)}
          className="group relative flex min-h-11 items-center justify-center gap-3 rounded-md border border-white/25 px-3 py-2.5 text-body font-medium text-white transition-colors duration-120 hover:bg-white/10 lg:justify-start"
        >
          <Accessibility className="size-5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
          <span className="sr-only lg:not-sr-only">Accessibility</span>
          <Tooltip label="Accessibility" />
        </button>
        <div className="hidden border-t border-white/20 px-2 pt-4 lg:block">
          <p className="text-label font-semibold text-white">PA × Ada Industry Project</p>
          <p className="mt-1 text-label text-blush">Interactive concept prototype · 2026</p>
        </div>
      </div>
    </aside>
  )
}

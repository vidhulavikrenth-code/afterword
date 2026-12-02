'use client'

import type { ReactNode } from 'react'
import { useDemo } from '@/lib/demo-state'
import { AccessibilityPanel } from './accessibility-panel'
import { ApplicationFooter } from './application-footer'
import { MobileNavigation } from './mobile-navigation'
import { Sidebar } from './sidebar'
import { TopHeader } from './top-header'

export function ApplicationShell({ children }: { children: ReactNode }) {
  const { announcement } = useDemo()

  return (
    <div className="min-h-dvh bg-white">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-cherry px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Sidebar />
      <div className="flex min-h-dvh flex-col pb-20 md:pb-0 md:pl-[76px] lg:pl-[224px]">
        <TopHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 outline-none md:px-6 lg:px-8 lg:py-8"
        >
          {children}
        </main>
        <ApplicationFooter />
      </div>
      <MobileNavigation />
      <AccessibilityPanel />
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </div>
  )
}

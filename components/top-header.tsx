'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Accessibility, Check, ChevronDown, Globe, Lock } from 'lucide-react'
import { useDemo } from '@/lib/demo-state'
import { BrandLogo } from './brand-logo'
import { NAV_ITEMS, isActive } from './nav-items'
import { NotificationPopover } from './notification-popover'
import { Popover } from './popover'

const iconButton =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-line bg-white px-2.5 text-small font-medium text-ink transition-colors duration-120 hover:border-line-strong hover:bg-surface-2'

function LanguageSelector() {
  return (
    <Popover
      label="Language"
      buttonClassName={iconButton}
      buttonContent={
        <>
          <Globe className="size-4.5" aria-hidden="true" strokeWidth={1.75} />
          <span className="hidden sm:inline">English</span>
          <ChevronDown className="hidden size-4 sm:block" aria-hidden="true" />
        </>
      }
    >
      {() => (
        <div>
          <p className="text-label font-semibold text-ink-soft">Interface language</p>
          <ul className="mt-3 flex flex-col gap-1">
            <li>
              <span className="flex min-h-11 items-center justify-between rounded-md bg-surface-2 px-3 text-body font-semibold text-ink">
                English
                <Check className="size-4 text-cherry" aria-hidden="true" />
                <span className="sr-only">(selected)</span>
              </span>
            </li>
            <li>
              <span
                aria-disabled="true"
                className="flex min-h-11 items-center justify-between rounded-md px-3 text-body text-ink-soft"
              >
                Cymraeg
                <span className="text-label font-medium">Unavailable</span>
              </span>
            </li>
          </ul>
          <p className="mt-3 text-small text-ink-soft">
            Welsh language support is planned for a future version.
          </p>
        </div>
      )}
    </Popover>
  )
}

function PrivacyIndicator() {
  return (
    <Popover
      label="Private browsing"
      buttonClassName={iconButton}
      buttonContent={
        <>
          <Lock className="size-4.5 text-cherry" aria-hidden="true" strokeWidth={1.75} />
          <span className="hidden xl:inline">Private browsing</span>
        </>
      }
    >
      {() => (
        <div className="flex flex-col gap-2">
          <p className="font-heading text-h4 font-semibold">Private browsing</p>
          <p className="text-small text-ink">
            {"You're browsing privately. No account or medical history is required for this demonstration."}
          </p>
          <p className="text-small text-ink-soft">
            {
              "This describes afterword's account-free demonstration mode, not your browser's incognito setting. Only demonstration progress and accessibility preferences are saved, on this device."
            }
          </p>
        </div>
      )}
    </Popover>
  )
}

export function TopHeader() {
  const pathname = usePathname()
  const current = NAV_ITEMS.find((item) => isActive(pathname, item.href)) ?? NAV_ITEMS[0]
  const { setAccessibilityOpen } = useDemo()

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 md:h-[72px] md:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="shrink-0 md:hidden" aria-label="afterword. home">
            <BrandLogo size={40} className="size-10" />
          </Link>
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="hidden md:block">
              <ol className="flex items-center gap-1.5 text-label text-ink-soft">
                <li>
                  <Link href="/" className="hover:text-cherry hover:underline">
                    Afterword
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-ink">
                  {current.label}
                </li>
              </ol>
            </nav>
            <p className="truncate font-heading text-h4 font-bold text-ink md:text-h3">
              {current.label}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSelector />
          <NotificationPopover buttonClassName={iconButton} />
          <PrivacyIndicator />
          <button
            type="button"
            onClick={() => setAccessibilityOpen(true)}
            className={`${iconButton} md:hidden`}
            aria-label="Accessibility settings"
          >
            <Accessibility className="size-4.5" aria-hidden="true" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  )
}

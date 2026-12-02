import type { ReactNode } from 'react'

export function PageHero({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <section
      aria-labelledby="page-title"
      className="flex flex-col gap-5 border-b border-line pb-6 md:pb-8 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="aw-readable max-w-3xl">
        <p className="aw-eyebrow text-cherry">{eyebrow}</p>
        <h1
          id="page-title"
          className="mt-3 font-heading text-h1m font-extrabold text-ink text-balance md:text-h1"
        >
          {title}
        </h1>
        <p className="mt-3 text-body text-ink-soft text-pretty md:text-h4 md:font-normal">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </section>
  )
}

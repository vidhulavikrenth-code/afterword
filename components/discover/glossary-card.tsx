import { BookOpen } from 'lucide-react'
import { GLOSSARY } from '@/lib/demo-data'

export function GlossaryCard() {
  return (
    <section aria-labelledby="glossary-heading" className="aw-card">
      <div className="flex items-center gap-2">
        <BookOpen className="size-5 text-cherry" aria-hidden="true" />
        <h2 id="glossary-heading" className="font-heading text-h3 font-bold text-ink">
          Key terms
        </h2>
      </div>
      <dl className="mt-4 flex flex-col divide-y divide-line">
        {GLOSSARY.map((item) => (
          <div key={item.term} className="py-3 first:pt-0 last:pb-0">
            <dt className="text-small font-semibold text-ink">{item.term}</dt>
            <dd className="mt-1 text-small text-ink-soft">{item.definition}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

'use client'

import { useId } from 'react'
import type { TextSize } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { cn } from '@/lib/utils'
import { ModalDialog } from './modal-dialog'

const TEXT_SIZES: { id: TextSize; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'large', label: 'Large' },
  { id: 'xl', label: 'XL' },
]

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-4 border-t border-line py-4">
      <div>
        <p id={`${id}-label`} className="text-body font-semibold text-ink">
          {label}
        </p>
        <p id={`${id}-desc`} className="mt-1 text-small text-ink-soft">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-desc`}
        onClick={() => onChange(!checked)}
        className="flex min-h-11 shrink-0 items-center gap-2"
      >
        <span
          aria-hidden="true"
          className={cn(
            'relative h-6 w-11 rounded-full border transition-colors duration-120',
            checked ? 'border-cherry bg-cherry' : 'border-line-strong bg-surface-2',
          )}
        >
          <span
            className={cn(
              'absolute top-0.5 size-4.5 rounded-full bg-white shadow-sm transition-transform duration-120',
              checked ? 'translate-x-5.5' : 'translate-x-0.5 border border-line-strong',
            )}
          />
        </span>
        <span className="w-6 text-label font-semibold text-ink">{checked ? 'On' : 'Off'}</span>
      </button>
    </div>
  )
}

export function AccessibilityPanel() {
  const { state, session, setAccessibilityOpen, setPreference, systemReducedMotion } = useDemo()

  return (
    <ModalDialog
      open={session.accessibilityOpen}
      onClose={() => setAccessibilityOpen(false)}
      title="Accessibility settings"
      description="Preferences are saved on this device only."
      variant="side"
    >
      <fieldset>
        <legend className="text-body font-semibold text-ink">Text size</legend>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {TEXT_SIZES.map((size) => {
            const selected = state.textSize === size.id
            return (
              <button
                key={size.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setPreference('textSize', size.id)}
                className={cn(
                  'min-h-11 rounded-md border px-3 text-body font-semibold transition-colors duration-120',
                  selected
                    ? 'border-cherry bg-cherry text-white'
                    : 'border-line bg-white text-ink hover:border-line-strong',
                )}
              >
                {size.label}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <Toggle
          label="High contrast"
          description="Strengthens text, borders, active controls and focus outlines."
          checked={state.highContrast}
          onChange={(v) => setPreference('highContrast', v)}
        />
        <Toggle
          label="Reduced motion"
          description={
            systemReducedMotion
              ? 'Your device already requests reduced motion, so animations are off.'
              : 'Turns off travelling network pulses and transitions. Updates apply immediately.'
          }
          checked={state.reducedMotion}
          onChange={(v) => setPreference('reducedMotion', v)}
        />
        <Toggle
          label="Reading assistance"
          description="Adds line and paragraph spacing, reduces visual density and keeps lines shorter."
          checked={state.readingAssistance}
          onChange={(v) => setPreference('readingAssistance', v)}
        />
      </div>

      <button
        type="button"
        onClick={() => setAccessibilityOpen(false)}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-cherry px-4 text-body font-semibold text-white transition-colors duration-120 hover:bg-cherry-dark"
      >
        Done
      </button>
    </ModalDialog>
  )
}

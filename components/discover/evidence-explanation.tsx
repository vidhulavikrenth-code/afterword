'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Copy, Share2, Square, Volume2 } from 'lucide-react'
import { CLAIM_ID, EVIDENCE, READING_LEVELS } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { cn } from '@/lib/utils'

const secondaryButton =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-cherry bg-white px-4 text-small font-semibold text-cherry transition-colors duration-120 hover:bg-blush'

export function EvidenceExplanation() {
  const { state, setReadingLevel } = useDemo()
  const [speechSupported, setSpeechSupported] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [fallbackText, setFallbackText] = useState<string | null>(null)
  const radios = useRef<(HTMLButtonElement | null)[]>([])
  const fallbackRef = useRef<HTMLTextAreaElement>(null)

  const text = EVIDENCE[state.evidenceVersion].explanations[state.readingLevel]
  const levelLabel = READING_LEVELS.find((l) => l.id === state.readingLevel)?.label ?? ''

  useEffect(() => {
    setSpeechSupported(typeof window !== 'undefined' && 'speechSynthesis' in window)
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [])

  useEffect(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [text])

  useEffect(() => {
    if (fallbackText !== null) fallbackRef.current?.select()
  }, [fallbackText])

  const toggleSpeech = () => {
    const synth = window.speechSynthesis
    if (speaking) {
      synth.cancel()
      setSpeaking(false)
      return
    }
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-GB'
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    synth.speak(utterance)
    setSpeaking(true)
  }

  const copy = async (value: string, message: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setFallbackText(null)
      setFeedback(message)
    } catch {
      setFallbackText(value)
      setFeedback('Copying is unavailable here. Select the text below to copy it manually.')
    }
  }

  const share = async () => {
    const shareText = `${CLAIM_ID} (${state.evidenceVersion}) — ${text}`
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (coarse && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: `afterword. ${CLAIM_ID}`, text: shareText })
        setFeedback('Explanation shared.')
        return
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
      }
    }
    copy(shareText, 'Shareable summary copied.')
  }

  const onRadioKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % READING_LEVELS.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
      next = (index - 1 + READING_LEVELS.length) % READING_LEVELS.length
    else return
    e.preventDefault()
    setReadingLevel(READING_LEVELS[next].id)
    radios.current[next]?.focus()
  }

  return (
    <section aria-labelledby="literacy-heading" className="aw-card">
      <h2 id="literacy-heading" className="font-heading text-h3 font-bold text-ink">
        Explain the evidence in plain language
      </h2>
      <p className="mt-1 text-small text-ink-soft">Choose the level of detail that suits you.</p>

      <div
        role="radiogroup"
        aria-label="Reading level"
        className="mt-4 inline-grid w-full grid-cols-3 rounded-md border border-line bg-surface-2 p-1 sm:w-auto"
      >
        {READING_LEVELS.map((level, i) => {
          const selected = state.readingLevel === level.id
          return (
            <button
              key={level.id}
              ref={(el) => {
                radios.current[i] = el
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setReadingLevel(level.id)}
              onKeyDown={(e) => onRadioKey(e, i)}
              className={cn(
                'min-h-10 rounded px-4 text-small font-semibold transition-colors duration-120',
                selected ? 'bg-cherry text-white' : 'text-ink hover:bg-white',
              )}
            >
              {level.label}
            </button>
          )
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-4 rounded-md border border-ink/15 bg-mist p-4 md:p-5"
      >
        <p className="text-label font-semibold text-ink">
          {levelLabel} explanation · {state.evidenceVersion}
        </p>
        <p key={text} className="aw-readable aw-enter mt-2 text-body text-ink md:text-h4 md:font-normal md:leading-relaxed">
          {text}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {speechSupported ? (
          <button type="button" onClick={toggleSpeech} aria-pressed={speaking} className={secondaryButton}>
            {speaking ? (
              <Square className="size-4" aria-hidden="true" />
            ) : (
              <Volume2 className="size-4" aria-hidden="true" />
            )}
            {speaking ? 'Stop' : 'Listen'}
          </button>
        ) : (
          <p className="inline-flex min-h-11 items-center text-small text-ink-soft">
            Listening is unavailable in this browser.
          </p>
        )}
        <button type="button" onClick={() => copy(text, 'Explanation copied.')} className={secondaryButton}>
          <Copy className="size-4" aria-hidden="true" />
          Copy
        </button>
        <button type="button" onClick={share} className={secondaryButton}>
          <Share2 className="size-4" aria-hidden="true" />
          Share
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-small font-medium text-ink">
        {feedback}
      </p>
      {fallbackText !== null && (
        <label className="mt-2 block">
          <span className="sr-only">Text to copy</span>
          <textarea
            ref={fallbackRef}
            readOnly
            value={fallbackText}
            rows={3}
            className="block w-full rounded-md border border-line bg-surface-2 p-3 text-small text-ink"
          />
        </label>
      )}
    </section>
  )
}

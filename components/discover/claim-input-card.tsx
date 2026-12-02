'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { ImageUp, Link2, Loader2, SearchCheck, TextCursorInput, Trash2 } from 'lucide-react'
import { CLAIM_MAX_LENGTH, isDemoClaim } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { cn } from '@/lib/utils'

type InputMode = 'text' | 'link' | 'screenshot'

const TABS: { id: InputMode; label: string; icon: typeof Link2 }[] = [
  { id: 'text', label: 'Paste text', icon: TextCursorInput },
  { id: 'link', label: 'Paste link', icon: Link2 },
  { id: 'screenshot', label: 'Upload screenshot', icon: ImageUp },
]

const ACCEPTED = ['image/png', 'image/jpeg', 'image/webp']
const MAX_BYTES = 5 * 1024 * 1024

function isValidUrl(value: string) {
  try {
    const url = new URL(value.trim())
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function ClaimInputCard({ onVerified }: { onVerified: () => void }) {
  const { session, setClaimText, setVerifyView, announce } = useDemo()
  const [mode, setMode] = useState<InputMode>('text')
  const [link, setLink] = useState('')
  const [linkTouched, setLinkTouched] = useState(false)
  const [file, setFile] = useState<{ name: string; url: string } | null>(null)
  const [fileError, setFileError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const objectUrl = useRef<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const fileInput = useRef<HTMLInputElement>(null)
  const baseId = useId()

  useEffect(
    () => () => {
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  const claim = session.claimText
  const linkValid = isValidUrl(link)
  const canVerify =
    !loading &&
    ((mode === 'text' && claim.trim().length > 0) ||
      (mode === 'link' && linkValid) ||
      (mode === 'screenshot' && file !== null))

  const acceptFile = (f: File | undefined) => {
    if (!f) return
    if (!ACCEPTED.includes(f.type)) {
      setFileError('Please choose a PNG, JPG or WebP image.')
      return
    }
    if (f.size > MAX_BYTES) {
      setFileError('This image is larger than 5 MB. Please choose a smaller file.')
      return
    }
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
    const url = URL.createObjectURL(f)
    objectUrl.current = url
    setFile({ name: f.name, url })
    setFileError('')
  }

  const removeFile = () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
    objectUrl.current = null
    setFile(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  const verify = () => {
    if (!canVerify) return
    setLoading(true)
    announce('Checking against the demonstration dataset.')
    timer.current = setTimeout(() => {
      const supported = mode === 'text' && isDemoClaim(claim)
      setVerifyView(supported ? 'result' : 'unsupported')
      setLoading(false)
      announce(
        supported
          ? 'Verification result ready: missing essential context.'
          : 'This claim is not in the current demonstration dataset.',
      )
      onVerified()
    }, 500)
  }

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % TABS.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = TABS.length - 1
    else return
    e.preventDefault()
    setMode(TABS[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section aria-labelledby={`${baseId}-title`} className="aw-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={`${baseId}-title`} className="font-heading text-h3 font-bold text-ink">
          Check a health claim
        </h2>
        <span className="rounded-full border border-ink/20 bg-mist px-2.5 py-1 text-label font-semibold text-ink">
          Demonstration dataset
        </span>
      </div>

      <div role="tablist" aria-label="Claim input method" className="mt-4 flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map((tab, i) => {
          const selected = mode === tab.id
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setMode(tab.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={cn(
                '-mb-px inline-flex min-h-11 shrink-0 items-center gap-2 border-b-2 px-3 text-small font-semibold transition-colors duration-120',
                selected
                  ? 'border-cherry text-cherry'
                  : 'border-transparent text-ink-soft hover:text-ink',
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-${mode}`}
        aria-labelledby={`${baseId}-tab-${mode}`}
        className="mt-4"
      >
        {mode === 'text' && (
          <div>
            <label htmlFor={`${baseId}-claim`} className="text-small font-semibold text-ink">
              Health claim
            </label>
            <textarea
              id={`${baseId}-claim`}
              value={claim}
              maxLength={CLAIM_MAX_LENGTH}
              onChange={(e) => setClaimText(e.target.value)}
              aria-describedby={`${baseId}-claim-hint`}
              rows={3}
              className="mt-2 block w-full resize-y rounded-md border border-line bg-white px-3.5 py-3 text-body text-ink placeholder:text-ink-soft focus-visible:border-cherry"
              placeholder="Paste a health claim you have seen online"
            />
            <div
              id={`${baseId}-claim-hint`}
              className="mt-2 flex flex-wrap justify-between gap-2 text-label text-ink-soft"
            >
              <span>Try the demonstration claim, or paste your own.</span>
              <span className="font-mono">
                {claim.length}/{CLAIM_MAX_LENGTH}
              </span>
            </div>
          </div>
        )}

        {mode === 'link' && (
          <div>
            <label htmlFor={`${baseId}-link`} className="text-small font-semibold text-ink">
              Link to a health claim
            </label>
            <input
              id={`${baseId}-link`}
              type="url"
              inputMode="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              onBlur={() => setLinkTouched(true)}
              placeholder="https://example.com/article"
              aria-invalid={linkTouched && link.length > 0 && !linkValid}
              aria-describedby={`${baseId}-link-hint`}
              className="mt-2 block min-h-11 w-full rounded-md border border-line bg-white px-3.5 text-body text-ink placeholder:text-ink-soft focus-visible:border-cherry"
            />
            <p
              id={`${baseId}-link-hint`}
              className={cn(
                'mt-2 text-label',
                linkTouched && link.length > 0 && !linkValid ? 'text-cherry' : 'text-ink-soft',
              )}
            >
              {linkTouched && link.length > 0 && !linkValid
                ? 'Enter a full web address starting with http:// or https://.'
                : 'Links are not opened or fetched. Live link analysis is a proposed future capability.'}
            </p>
          </div>
        )}

        {mode === 'screenshot' && (
          <div>
            {file ? (
              <div className="flex items-center gap-4 rounded-md border border-line bg-surface-2 p-3">
                <Image
                  src={file.url}
                  alt="Preview of the uploaded screenshot"
                  width={72}
                  height={72}
                  unoptimized
                  className="size-18 rounded-md border border-line object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-small font-semibold text-ink">{file.name}</p>
                  <p className="text-label text-ink-soft">Stays in this browser. Nothing is uploaded.</p>
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-small font-semibold text-cherry hover:bg-blush"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Remove
                </button>
              </div>
            ) : (
              <label
                htmlFor={`${baseId}-file`}
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragging(true)
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setDragging(false)
                  acceptFile(e.dataTransfer.files[0])
                }}
                className={cn(
                  'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed px-4 py-8 text-center transition-colors duration-120 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cherry',
                  dragging ? 'border-cherry bg-blush' : 'border-line-strong bg-surface-2 hover:border-cherry',
                )}
              >
                <ImageUp className="size-6 text-cherry" aria-hidden="true" />
                <span className="text-body font-semibold text-ink">
                  Drop a screenshot here or choose a file
                </span>
                <span className="text-label text-ink-soft">PNG, JPG or WebP, up to 5 MB</span>
                <input
                  ref={fileInput}
                  id={`${baseId}-file`}
                  type="file"
                  accept={ACCEPTED.join(',')}
                  onChange={(e) => acceptFile(e.target.files?.[0])}
                  className="sr-only"
                />
              </label>
            )}
            {fileError && (
              <p role="alert" className="mt-2 text-label font-medium text-cherry">
                {fileError}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-label text-ink-soft">
          Results are matched against fictional demonstration records only.
        </p>
        <button
          type="button"
          onClick={verify}
          disabled={!canVerify}
          aria-disabled={!canVerify}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-cherry px-5 text-body font-semibold text-white transition-colors duration-120 hover:bg-cherry-dark disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-ink-soft disabled:border disabled:border-line"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Checking against the demonstration dataset…
            </>
          ) : (
            <>
              <SearchCheck className="size-4" aria-hidden="true" />
              Verify claim
            </>
          )}
        </button>
      </div>
    </section>
  )
}

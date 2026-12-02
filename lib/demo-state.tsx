'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import {
  CHANNELS,
  DEMO_CLAIM,
  SIMULATION_COMPLETE_AT,
  TOTAL_RECIPIENTS,
  formatCount,
  type ChannelId,
  type EvidenceVersion,
  type NodeId,
  type ReadingLevel,
  type RecallStatus,
  type TextSize,
} from './demo-data'

const STORAGE_KEY = 'afterword-demo-v1'

export interface DemoState {
  evidenceVersion: EvidenceVersion
  recallStatus: RecallStatus
  followed: boolean
  notificationUnread: boolean
  reviewExpired: boolean
  deliveredChannelIds: ChannelId[]
  readingLevel: ReadingLevel
  textSize: TextSize
  highContrast: boolean
  reducedMotion: boolean
  readingAssistance: boolean
}

export type VerifyView = 'result' | 'unsupported'

interface SessionState {
  claimText: string
  verifyView: VerifyView
  selectedNodeId: NodeId | null
  accessibilityOpen: boolean
}

type Preferences = Pick<DemoState, 'textSize' | 'highContrast' | 'reducedMotion' | 'readingAssistance'>

const DEFAULT_STATE: DemoState = {
  evidenceVersion: 'V1.0',
  recallStatus: 'idle',
  followed: false,
  notificationUnread: false,
  reviewExpired: false,
  deliveredChannelIds: [],
  readingLevel: 'simple',
  textSize: 'default',
  highContrast: false,
  reducedMotion: false,
  readingAssistance: false,
}

const DEFAULT_SESSION: SessionState = {
  claimText: DEMO_CLAIM,
  verifyView: 'result',
  selectedNodeId: null,
  accessibilityOpen: false,
}

const ALL_CHANNEL_IDS = CHANNELS.map((c) => c.id)

function oneOf<T extends string>(value: unknown, options: readonly T[], fallback: T): T {
  return typeof value === 'string' && (options as readonly string[]).includes(value)
    ? (value as T)
    : fallback
}

function bool(value: unknown, fallback: boolean) {
  return typeof value === 'boolean' ? value : fallback
}

function parseStored(raw: string | null): DemoState {
  if (!raw) return DEFAULT_STATE
  try {
    const data = JSON.parse(raw) as Record<string, unknown>
    const delivered = Array.isArray(data.deliveredChannelIds)
      ? ALL_CHANNEL_IDS.filter((id) => (data.deliveredChannelIds as unknown[]).includes(id))
      : []
    const parsed: DemoState = {
      evidenceVersion: oneOf(data.evidenceVersion, ['V1.0', 'V2.0'] as const, 'V1.0'),
      recallStatus: oneOf(data.recallStatus, ['idle', 'propagating', 'complete'] as const, 'idle'),
      followed: bool(data.followed, false),
      notificationUnread: bool(data.notificationUnread, false),
      reviewExpired: bool(data.reviewExpired, false),
      deliveredChannelIds: delivered,
      readingLevel: oneOf(data.readingLevel, ['simple', 'standard', 'scientific'] as const, 'simple'),
      textSize: oneOf(data.textSize, ['default', 'large', 'xl'] as const, 'default'),
      highContrast: bool(data.highContrast, false),
      reducedMotion: bool(data.reducedMotion, false),
      readingAssistance: bool(data.readingAssistance, false),
    }
    // A reload mid-propagation restores a coherent, completed demonstration.
    if (parsed.recallStatus === 'propagating') {
      parsed.recallStatus = 'complete'
      parsed.deliveredChannelIds = ALL_CHANNEL_IDS
    }
    if (parsed.recallStatus === 'complete') {
      parsed.evidenceVersion = 'V2.0'
      parsed.deliveredChannelIds = ALL_CHANNEL_IDS
    }
    if (parsed.recallStatus === 'idle') {
      parsed.evidenceVersion = 'V1.0'
      parsed.deliveredChannelIds = []
      parsed.notificationUnread = false
    }
    return parsed
  } catch {
    return DEFAULT_STATE
  }
}

function subscribeMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

interface DemoContextValue {
  state: DemoState
  session: SessionState
  hydrated: boolean
  deliveredRecipients: number
  systemReducedMotion: boolean
  motionReduced: boolean
  announcement: string
  announce: (message: string) => void
  simulateUpdate: () => void
  simulateExpiry: () => void
  resetDemo: () => void
  setFollowed: (followed: boolean) => void
  markNotificationRead: () => void
  setReadingLevel: (level: ReadingLevel) => void
  setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void
  setClaimText: (text: string) => void
  setVerifyView: (view: VerifyView) => void
  loadDemoClaim: () => void
  selectNode: (id: NodeId | null) => void
  setAccessibilityOpen: (open: boolean) => void
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(DEFAULT_STATE)
  const [session, setSession] = useState<SessionState>(DEFAULT_SESSION)
  const [hydrated, setHydrated] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const running = useRef(false)

  const systemReducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )
  const motionReduced = state.reducedMotion || systemReducedMotion
  const motionRef = useRef(motionReduced)
  motionRef.current = motionReduced

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(STORAGE_KEY)
    } catch {
      stored = null
    }
    setState(parseStored(stored))
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage can be unavailable (private mode, quota); the demo still works in memory.
    }
  }, [state, hydrated])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('aw-text-large', state.textSize === 'large')
    root.classList.toggle('aw-text-xl', state.textSize === 'xl')
    root.classList.toggle('aw-contrast', state.highContrast)
    root.classList.toggle('aw-reduce-motion', state.reducedMotion)
    root.classList.toggle('aw-reading', state.readingAssistance)
  }, [state.textSize, state.highContrast, state.reducedMotion, state.readingAssistance])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const announce = useCallback((message: string) => {
    setAnnouncement('')
    requestAnimationFrame(() => setAnnouncement(message))
  }, [])

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  const simulateUpdate = useCallback(() => {
    if (running.current) return
    running.current = true
    clearTimers()

    setState((s) => {
      if (s.recallStatus !== 'idle') return s
      return {
        ...s,
        evidenceVersion: 'V2.0',
        recallStatus: motionRef.current ? 'complete' : 'propagating',
        deliveredChannelIds: motionRef.current ? ALL_CHANNEL_IDS : [],
        reviewExpired: false,
        notificationUnread: s.followed,
      }
    })

    if (motionRef.current) {
      announce(
        `Evidence updated to V2.0. Correction delivered to ${formatCount(TOTAL_RECIPIENTS)} of ${formatCount(TOTAL_RECIPIENTS)} simulated recipients.`,
      )
      return
    }

    announce('Evidence record updated to V2.0. Sending correction to participating channels.')
    let cumulative = 0
    CHANNELS.forEach((channel) => {
      cumulative += channel.recipients
      const reached = cumulative
      timers.current.push(
        setTimeout(() => {
          setState((s) =>
            s.deliveredChannelIds.includes(channel.id)
              ? s
              : { ...s, deliveredChannelIds: [...s.deliveredChannelIds, channel.id] },
          )
          announce(
            `Correction delivered to ${formatCount(reached)} of ${formatCount(TOTAL_RECIPIENTS)} simulated recipients.`,
          )
        }, channel.deliverAt),
      )
    })
    timers.current.push(
      setTimeout(() => {
        setState((s) => ({ ...s, recallStatus: 'complete', deliveredChannelIds: ALL_CHANNEL_IDS }))
      }, SIMULATION_COMPLETE_AT),
    )
  }, [announce, clearTimers])

  useEffect(() => {
    if (hydrated && state.recallStatus !== 'idle') running.current = true
  }, [hydrated, state.recallStatus])

  const simulateExpiry = useCallback(() => {
    setState((s) => ({ ...s, reviewExpired: true }))
    announce('Review deadline passed. This evidence is now awaiting review.')
  }, [announce])

  const resetDemo = useCallback(() => {
    clearTimers()
    running.current = false
    setState((s) => ({
      ...DEFAULT_STATE,
      textSize: s.textSize,
      highContrast: s.highContrast,
      reducedMotion: s.reducedMotion,
      readingAssistance: s.readingAssistance,
    }))
    setSession((s) => ({ ...DEFAULT_SESSION, accessibilityOpen: s.accessibilityOpen }))
    announce('Demonstration reset.')
  }, [announce, clearTimers])

  const setFollowed = useCallback((followed: boolean) => {
    setState((s) => ({ ...s, followed, notificationUnread: followed ? s.notificationUnread : false }))
  }, [])

  const markNotificationRead = useCallback(() => {
    setState((s) => (s.notificationUnread ? { ...s, notificationUnread: false } : s))
  }, [])

  const setReadingLevel = useCallback((readingLevel: ReadingLevel) => {
    setState((s) => ({ ...s, readingLevel }))
  }, [])

  const setPreference = useCallback(
    <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
      setState((s) => ({ ...s, [key]: value }))
    },
    [],
  )

  const setClaimText = useCallback((claimText: string) => {
    setSession((s) => ({ ...s, claimText }))
  }, [])

  const setVerifyView = useCallback((verifyView: VerifyView) => {
    setSession((s) => ({ ...s, verifyView }))
  }, [])

  const loadDemoClaim = useCallback(() => {
    setSession((s) => ({ ...s, claimText: DEMO_CLAIM, verifyView: 'result' }))
  }, [])

  const selectNode = useCallback((selectedNodeId: NodeId | null) => {
    setSession((s) => ({ ...s, selectedNodeId }))
  }, [])

  const setAccessibilityOpen = useCallback((accessibilityOpen: boolean) => {
    setSession((s) => ({ ...s, accessibilityOpen }))
  }, [])

  const deliveredRecipients = useMemo(
    () =>
      CHANNELS.filter((c) => state.deliveredChannelIds.includes(c.id)).reduce(
        (sum, c) => sum + c.recipients,
        0,
      ),
    [state.deliveredChannelIds],
  )

  const value: DemoContextValue = {
    state,
    session,
    hydrated,
    deliveredRecipients,
    systemReducedMotion,
    motionReduced,
    announcement,
    announce,
    simulateUpdate,
    simulateExpiry,
    resetDemo,
    setFollowed,
    markNotificationRead,
    setReadingLevel,
    setPreference,
    setClaimText,
    setVerifyView,
    loadDemoClaim,
    selectNode,
    setAccessibilityOpen,
  }

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider')
  return ctx
}

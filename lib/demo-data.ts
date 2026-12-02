export type EvidenceVersion = 'V1.0' | 'V2.0'
export type RecallStatus = 'idle' | 'propagating' | 'complete'
export type ReadingLevel = 'simple' | 'standard' | 'scientific'
export type TextSize = 'default' | 'large' | 'xl'
export type ChannelId = 'website' | 'social' | 'messaging' | 'ai'
export type NodeId = ChannelId | 'evidence' | 'screenshot'

export const CLAIM_ID = 'AW-000142'

export const DEMO_CLAIM =
  'Wellness Intervention A has been scientifically proven to improve sleep for everyone.'

export const CLAIM_MAX_LENGTH = 500

export const READING_LEVELS: { id: ReadingLevel; label: string }[] = [
  { id: 'simple', label: 'Simple' },
  { id: 'standard', label: 'Standard' },
  { id: 'scientific', label: 'Scientific' },
]

interface EvidenceRecord {
  version: EvidenceVersion
  statusLabel: string
  resultHeading: string
  resultExplanation: string
  supports: string
  interpretation: string
  recordLabel: string
  lastReviewed: string
  nextReview: string
  population: string
  limitations: string[]
  explanations: Record<ReadingLevel, string>
}

export const EVIDENCE: Record<EvidenceVersion, EvidenceRecord> = {
  'V1.0': {
    version: 'V1.0',
    statusLabel: 'Context required',
    resultHeading: 'Missing essential context',
    resultExplanation:
      'The claim overstates what the available demonstration evidence supports.',
    supports:
      'A fictional preliminary study reported a possible benefit in a small group of adults. The findings do not establish that the intervention works for everyone.',
    interpretation:
      'A fictional preliminary study reported a possible benefit in a small group of adults.',
    recordLabel: 'Original evidence record',
    lastReviewed: '2026-11-18',
    nextReview: '2027-05-18',
    population: 'Adults only, small fictional sample',
    limitations: [
      'Small sample',
      'Adult participants only',
      'Preliminary findings',
      'No established universal applicability',
      'Insufficient evidence to support the original wording',
    ],
    explanations: {
      simple:
        'Early research suggested a possible benefit for some adults. This does not mean it works for everyone. More research is needed.',
      standard:
        'A fictional preliminary study reported a possible benefit among a small group of adults. Its limited sample and preliminary findings mean the result cannot be confidently applied to everyone.',
      scientific:
        'The fictional preliminary evidence suggests a possible benefit within a limited adult sample. Restricted external validity and insufficient replication prevent a generalisable conclusion about effectiveness.',
    },
  },
  'V2.0': {
    version: 'V2.0',
    statusLabel: 'Correction issued',
    resultHeading: 'Evidence correction issued',
    resultExplanation:
      'The earlier interpretation is no longer supported by the updated demonstration evidence.',
    supports:
      'A fictional subsequent study did not reproduce the preliminary benefit. The earlier conclusion is no longer supported by the demonstration evidence.',
    interpretation:
      'A fictional subsequent study did not reproduce the preliminary benefit. The earlier conclusion is no longer supported by the demonstration evidence.',
    recordLabel: 'Updated evidence record',
    lastReviewed: '2026-12-02',
    nextReview: '2027-06-02',
    population: 'Adults only, fictional replication study',
    limitations: [
      'The preliminary finding was not independently replicated',
      'No evidence supports applying the claim to everyone',
      'Original wording remains unjustified',
    ],
    explanations: {
      simple:
        'A newer fictional study did not find the same benefit. The earlier result is no longer supported by the demonstration evidence.',
      standard:
        'A fictional subsequent study failed to reproduce the preliminary benefit. The original interpretation has therefore been revised and should not be presented as an established finding.',
      scientific:
        'The fictional subsequent study did not replicate the preliminary finding. The updated demonstration evidence does not support the earlier efficacy interpretation, and the original generalised claim remains unjustified.',
    },
  },
}

export const CORRECTION = {
  reason: 'The preliminary finding was not independently replicated.',
  meaning:
    'The original information should no longer be presented as an established benefit.',
}

export interface Channel {
  id: ChannelId
  name: string
  recipients: number
  deliverAt: number
  integration: string
}

export const CHANNELS: Channel[] = [
  {
    id: 'website',
    name: 'Health information website',
    recipients: 312,
    deliverAt: 650,
    integration:
      'A participating website would need to embed or retrieve the persistent claim record through an agreed integration.',
  },
  {
    id: 'social',
    name: 'Social media platform',
    recipients: 486,
    deliverAt: 1300,
    integration:
      'A participating social platform would need an integration that links published claims to the evidence registry and displays correction notices.',
  },
  {
    id: 'messaging',
    name: 'Messaging subscribers',
    recipients: 280,
    deliverAt: 1950,
    integration:
      'Subscribed recipients would need to receive correction messages through an authorised notification system.',
  },
  {
    id: 'ai',
    name: 'Connected AI assistant',
    recipients: 170,
    deliverAt: 2600,
    integration:
      'A participating AI system would need to retrieve updated evidence records and invalidate outdated cached interpretations.',
  },
]

export const SIMULATION_COMPLETE_AT = 3000

export const TOTAL_RECIPIENTS = CHANNELS.reduce((sum, c) => sum + c.recipients, 0)

export const SCREENSHOT_NODE = {
  name: 'Unlinked screenshot',
  version: 'V1.0' as EvidenceVersion,
  explanation:
    'An unlinked screenshot contains a static copy of the original information. Without a persistent claim identifier or participating platform integration, Afterword cannot automatically update it.',
  integration: 'An unlinked screenshot cannot be automatically corrected.',
}

export const CONTEXT_ROWS = [
  {
    id: '01',
    title: 'Population',
    explanation:
      'The original claim does not specify that the fictional study involved adults.',
    status: 'Missing',
  },
  {
    id: '02',
    title: 'Sample size',
    explanation:
      'The study involved a small sample, limiting how broadly its findings can be applied.',
    status: 'Missing',
  },
  {
    id: '03',
    title: 'Scientific certainty',
    explanation:
      'Preliminary evidence has been presented as an established scientific conclusion.',
    status: 'Overstated',
  },
  {
    id: '04',
    title: 'Applicability',
    explanation: 'The claim extends the findings to everyone without supporting evidence.',
    status: 'Overgeneralised',
  },
] as const

export const GLOSSARY = [
  {
    term: 'Claim identity',
    definition:
      'A persistent reference code, such as AW-000142, that links a claim to its latest evidence.',
  },
  {
    term: 'Replication',
    definition:
      'Repeating a study independently to check whether the original result holds true.',
  },
  {
    term: 'Information recall',
    definition:
      'Sending an update to connected channels when earlier health information becomes outdated.',
  },
]

export const TIMELINE_STAGES = [
  {
    id: '01',
    title: 'Original publication',
    version: 'V1.0',
    description: 'Preliminary demonstration evidence published.',
  },
  {
    id: '02',
    title: 'Information distributed',
    version: 'V1.0',
    description: 'The claim is shared through participating distribution channels.',
  },
  {
    id: '03',
    title: 'Evidence changes',
    version: 'V2.0',
    description: 'Subsequent demonstration evidence challenges the earlier interpretation.',
  },
  {
    id: '04',
    title: 'Correction issued',
    version: 'V2.0',
    description: 'The claim record is revised and a correction is generated.',
  },
  {
    id: '05',
    title: 'Correction distributed',
    version: 'V2.0',
    description:
      'Participating channels and subscribed recipients receive the revised information.',
  },
] as const

export function normaliseClaim(value: string) {
  return value
    .toLowerCase()
    .replace(/[\u2018\u2019\u201c\u201d"']/g, '')
    .replace(/\s+/g, ' ')
    .replace(/[.!?\s]+$/g, '')
    .trim()
}

export function isDemoClaim(value: string) {
  return normaliseClaim(value) === normaliseClaim(DEMO_CLAIM)
}

export const formatCount = (n: number) => n.toLocaleString('en-GB')

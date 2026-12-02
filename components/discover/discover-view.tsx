'use client'

import { useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { CLAIM_ID } from '@/lib/demo-data'
import { useDemo } from '@/lib/demo-state'
import { PageHero } from '../page-hero'
import { ClaimInputCard } from './claim-input-card'
import { ContextDetector } from './context-detector'
import { EvidenceExplanation } from './evidence-explanation'
import { EvidenceProvenance } from './evidence-provenance'
import { FollowClaimCard } from './follow-claim-card'
import { GlossaryCard } from './glossary-card'
import { UnsupportedNotice } from './unsupported-notice'
import { VerificationResult } from './verification-result'

export function DiscoverView() {
  const { session, loadDemoClaim } = useDemo()
  const params = useSearchParams()
  const resultRef = useRef<HTMLElement>(null)
  const claimParam = params.get('claim')

  const focusResult = () => {
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ block: 'start' })
      resultRef.current?.focus({ preventScroll: true })
    })
  }

  useEffect(() => {
    if (claimParam === CLAIM_ID) {
      loadDemoClaim()
      focusResult()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [claimParam])

  const unsupported = session.verifyView === 'unsupported'

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <PageHero
        eyebrow="Discover & Verify"
        title="Information shouldn't outlive its accuracy."
        description="Check a health claim, see what it leaves out, and understand the evidence behind it in language that suits you."
      />

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="aw-stack flex flex-col gap-6 xl:col-span-8">
          <ClaimInputCard onVerified={focusResult} />
          {unsupported ? (
            <UnsupportedNotice ref={resultRef} />
          ) : (
            <>
              <VerificationResult ref={resultRef} />
              <ContextDetector />
              <EvidenceExplanation />
              <FollowClaimCard />
            </>
          )}
        </div>
        <aside aria-label="Claim background" className="aw-stack flex flex-col gap-6 xl:col-span-4">
          {!unsupported && <EvidenceProvenance />}
          <GlossaryCard />
        </aside>
      </div>
    </div>
  )
}

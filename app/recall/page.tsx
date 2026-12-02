import type { Metadata } from 'next'
import { RecallView } from '@/components/recall/recall-view'

export const metadata: Metadata = {
  title: 'Recall Network — afterword.',
  description: 'See how an evidence correction travels to every connected channel.',
}

export default function RecallPage() {
  return <RecallView />
}

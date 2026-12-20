import { useRef } from 'react'
import { processPage } from '@/config/processPage'
import { getPage } from '@/config/site'
import { useEnquiry } from '@/hooks/useEnquiry'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import PageHero from '@/components/ui/PageHero'
import ProcessFaq from '@/components/process/ProcessFaq'
import ProcessReady from '@/components/process/ProcessReady'
import ProcessTimeline from '@/components/process/ProcessTimeline'

export default function Process() {
  usePageMeta(getPage('process'))
  const { open } = useEnquiry()
  const root = useRef(null)
  useScrollReveal(root)

  const { hero } = processPage
  return (
    <div ref={root}>
      <PageHero {...hero} cta={{ label: hero.cta, onClick: open }} />
      <ProcessTimeline />
      <ProcessReady />
      <ProcessFaq />
    </div>
  )
}

import { getPage } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import AboutHero from '@/components/about/AboutHero'
import StorySection from '@/components/about/StorySection'
import TeamSection from '@/components/about/TeamSection'
import MissionVision from '@/components/about/MissionVision'
import WhyChooseUs from '@/components/about/WhyChooseUs'
import CraftGallery from '@/components/about/CraftGallery'
import AboutCta from '@/components/about/AboutCta'

export default function About() {
  usePageMeta(getPage('about'))

  return (
    <>
      <AboutHero />
      <StorySection />
      <TeamSection />
      <MissionVision />
      <WhyChooseUs />
      <CraftGallery />
      <AboutCta />
    </>
  )
}

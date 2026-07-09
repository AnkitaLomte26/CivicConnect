import {
  CiscoSection,
  CTA,
  Features,
  Hero,
  HowItWorks,
  Workflow,
} from '@/components/landing-sections'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Workflow />
        <Features />
        <HowItWorks />
        <CiscoSection />
        <CTA />
      </main>
      <SiteFooter />
    </>
  )
}

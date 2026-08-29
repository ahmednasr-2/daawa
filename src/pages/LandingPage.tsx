import { useEffect } from 'react'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ExampleInvitation } from '@/components/marketing/ExampleInvitation'
import { FeatureSection } from '@/components/marketing/FeatureSection'
import { FinalCta } from '@/components/marketing/FinalCta'
import { Hero } from '@/components/marketing/Hero'
import { HowItWorks } from '@/components/marketing/HowItWorks'
import { Pricing } from '@/components/marketing/Pricing'
import { Showcase } from '@/components/marketing/Showcase'
import { useI18n } from '@/i18n/useI18n'

export function LandingPage() {
  const { t } = useI18n()

  useEffect(() => {
    document.title = `${t.brand.name} — ${t.hero.title}`
  }, [t])

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:inset-s-4 focus:top-4 focus:z-50 focus:rounded-xs focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar />

      <main id="main" className="flex-1">
        <Hero />
        <HowItWorks />
        <Showcase />
        <FeatureSection />
        <ExampleInvitation />
        <Pricing />
        <FinalCta />
      </main>

      <Footer />
    </div>
  )
}

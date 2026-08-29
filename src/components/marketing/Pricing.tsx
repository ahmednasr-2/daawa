import { Container } from '@/components/layout/Container'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { PricingCard } from './PricingCard'
import { PLANS } from '@/data/pricing'
import { useI18n } from '@/i18n/useI18n'

export function Pricing() {
  const { t } = useI18n()

  return (
    <section id="pricing" className="scroll-mt-20 border-t border-sand py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t.pricing.eyebrow}
          title={t.pricing.title}
          body={t.pricing.body}
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-3 lg:gap-8">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 80} className="flex">
              <PricingCard plan={plan} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

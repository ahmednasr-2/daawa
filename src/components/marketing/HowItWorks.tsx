import { Container } from '@/components/layout/Container'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { useI18n } from '@/i18n/useI18n'
import { formatPadded } from '@/lib/format'

/**
 * Numbered because this genuinely is a sequence — you cannot share a Daawa
 * before you have made one. The numerals are set in the reader's own script,
 * so Arabic gets ٠١ ٠٢ ٠٣.
 */
export function HowItWorks() {
  const { t, language } = useI18n()

  const steps = [t.how.steps.one, t.how.steps.two, t.how.steps.three]

  return (
    <section id="how-it-works" className="scroll-mt-20 border-t border-sand py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t.how.eyebrow}
          title={t.how.title}
          body={t.how.body}
        />

        <ol className="mt-14 grid gap-px border-t border-sand sm:mt-16 sm:grid-cols-3 sm:gap-8 sm:border-t-0">
          {steps.map((step, index) => (
            <Reveal
              key={step.title}
              as="li"
              delay={index * 90}
              className="flex flex-col gap-4 border-b border-sand py-8 sm:border-b-0 sm:border-t sm:pt-8 sm:pb-0"
            >
              <span className="font-invite text-[1.75rem] leading-none text-gold-ink tabular-nums">
                {formatPadded(index + 1, language)}
              </span>
              <h3 className="font-display text-[1.375rem] leading-snug text-ink">
                {step.title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}

import { Container } from '@/components/layout/Container'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { useI18n } from '@/i18n/useI18n'

/**
 * A specification sheet rather than a card grid: the two groups say something
 * true about the product — some of this is printed on the card, and the rest
 * is what the card can do once it is in someone's hand.
 */
export function FeatureSection() {
  const { t } = useI18n()

  const groups = [
    {
      name: t.features.groups.onTheCard,
      items: [
        t.features.items.personalised,
        t.features.items.countdown,
        t.features.items.venue,
        t.features.items.gallery,
        t.features.items.schedule,
        t.features.items.story,
      ],
    },
    {
      name: t.features.groups.aroundIt,
      items: [
        t.features.items.rsvp,
        t.features.items.link,
        t.features.items.bilingual,
        t.features.items.rtl,
      ],
    },
  ]

  return (
    <section className="border-t border-sand py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t.features.eyebrow}
          title={t.features.title}
          body={t.features.body}
        />

        <div className="mt-14 flex flex-col gap-14 sm:mt-16 sm:gap-16">
          {groups.map((group) => (
            <div
              key={group.name}
              className="grid gap-6 sm:grid-cols-[10rem_1fr] sm:gap-10"
            >
              {/* The group name sits in the margin, like a running head. */}
              <h3 className="eyebrow pt-1 text-gold-ink sm:sticky sm:top-24 sm:self-start">
                {group.name}
              </h3>

              <dl className="flex flex-col">
                {group.items.map((item, index) => (
                  <Reveal
                    key={item.title}
                    delay={index * 50}
                    className="group border-t border-sand py-5 last:border-b last:border-sand"
                  >
                    <dt className="font-display text-[1.1875rem] leading-snug text-ink">
                      {item.title}
                    </dt>
                    <dd className="mt-1.5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">
                      {item.body}
                    </dd>
                    <span
                      aria-hidden="true"
                      className="mt-4 block h-px w-0 bg-gold transition-[width] duration-500 ease-out group-hover:w-16"
                    />
                  </Reveal>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

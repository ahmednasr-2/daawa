import { Container } from '@/components/layout/Container'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { InvitationCard } from '@/components/invitation/InvitationCard'
import { DEMO_INVITATIONS } from '@/data/invitations'
import { TEMPLATE_ORDER } from '@/data/templates'
import { useI18n } from '@/i18n/useI18n'

/**
 * Every card is a live invitation cover on its own template tokens, and every
 * one links to the full invitation — so "preview" means the real page.
 */
export function Showcase() {
  const { t } = useI18n()

  const ordered = TEMPLATE_ORDER.map((id) =>
    DEMO_INVITATIONS.find((invitation) => invitation.templateId === id),
  ).filter((invitation) => invitation !== undefined)

  return (
    <section
      id="designs"
      className="scroll-mt-20 border-t border-sand bg-paper-warm py-20 sm:py-28"
    >
      <Container width="wide">
        <SectionHeading
          eyebrow={t.showcase.eyebrow}
          title={t.showcase.title}
          body={t.showcase.body}
        />

        {/* A horizontal rail on phones — the way a collection is actually
            browsed — and a grid once there is room for one. */}
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-16 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {ordered.map((invitation, index) => (
            <Reveal
              key={invitation.slug}
              delay={index * 70}
              className="w-[74vw] shrink-0 snap-start sm:w-auto"
            >
              <InvitationCard invitation={invitation} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

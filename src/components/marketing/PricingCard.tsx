import { Check } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n/useI18n'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Plan } from '@/data/pricing'

interface PricingCardProps {
  plan: Plan
}

export function PricingCard({ plan }: PricingCardProps) {
  const { t, language } = useI18n()
  const copy = t.pricing.plans[plan.id]
  const isFree = plan.price === 0

  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col gap-6 border p-7 sm:p-8',
        plan.featured
          ? 'border-ink bg-paper shadow-[0_16px_44px_-28px_rgba(28,26,23,0.5)]'
          : 'border-sand bg-transparent',
      )}
    >
      {plan.featured && (
        <span className="eyebrow absolute -top-2.5 inset-s-7 bg-paper px-2 text-gold-ink">
          {t.pricing.mostChosen}
        </span>
      )}

      <div className="flex flex-col gap-2">
        <h3 className="font-display text-[1.375rem] text-ink">{copy.name}</h3>
        <p className="min-h-11 text-[0.9375rem] leading-relaxed text-ink-soft">
          {copy.blurb}
        </p>
      </div>

      <p className="flex items-baseline gap-2 border-y border-sand py-5">
        <span className="font-invite text-[2.25rem] leading-none text-ink">
          {isFree ? t.pricing.free : formatCurrency(plan.price, language)}
        </span>
        {!isFree && (
          <span className="text-[0.8125rem] text-ink-muted">
            {t.pricing.perInvitation}
          </span>
        )}
      </p>

      <ul className="flex flex-1 flex-col gap-3">
        {copy.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check
              className="mt-0.5 size-4 shrink-0 text-gold-ink"
              aria-hidden="true"
            />
            <span className="text-[0.9375rem] leading-snug text-ink-soft">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Button
        asChild
        variant={plan.featured ? 'default' : 'outline'}
        size="lg"
        className="w-full"
      >
        <Link to="/create">
          {isFree ? t.pricing.startFree : `${t.pricing.choose} ${copy.name}`}
        </Link>
      </Button>
    </div>
  )
}

import { Link } from 'react-router'

import { LanguageSwitcher } from './LanguageSwitcher'
import { Seal } from '@/components/brand/Seal'
import { useI18n } from '@/i18n/useI18n'

export function Footer() {
  const { t, language } = useI18n()
  const year = new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', {
    year: 'numeric',
  }).format(new Date())

  const columns = [
    {
      heading: t.footer.product,
      links: [
        { label: t.footer.designs, href: '/#designs' },
        { label: t.footer.example, href: '/invite/ahmed-and-sara' },
        { label: t.footer.pricing, href: '/#pricing' },
      ],
    },
    {
      heading: t.footer.company,
      links: [
        { label: t.footer.about, href: '/#how-it-works' },
        { label: t.footer.contact, href: '/#how-it-works' },
        { label: t.footer.careers, href: '/#how-it-works' },
      ],
    },
    {
      heading: t.footer.legal,
      links: [
        { label: t.footer.privacy, href: '/#pricing' },
        { label: t.footer.terms, href: '/#pricing' },
      ],
    },
  ]

  return (
    <footer className="border-t border-sand bg-paper-warm">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)] md:gap-8">
        <div className="flex flex-col items-start gap-5">
          <Seal initials={language === 'ar' ? 'د' : 'D'} size={40} />
          <p className="max-w-xs text-[0.9375rem] leading-relaxed text-ink-soft">
            {t.footer.tagline}
          </p>
          <LanguageSwitcher />
        </div>

        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2 className="eyebrow mb-5 font-body text-ink-muted">
              {column.heading}
            </h2>
            <ul className="flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-[0.9375rem] text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-sand">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 text-[0.8125rem] text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {t.brand.name}. {t.footer.rights}
          </p>
          <p>{t.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  )
}

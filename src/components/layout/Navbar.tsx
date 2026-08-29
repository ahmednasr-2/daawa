import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router'

import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [lifted, setLifted] = useState(false)

  const links = [
    { href: '#how-it-works', label: t.nav.howItWorks },
    { href: '#designs', label: t.nav.designs },
    { href: '#example', label: t.nav.example },
    { href: '#pricing', label: t.nav.pricing },
  ]

  // The bar is transparent over the hero and gains its rule once you scroll.
  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-colors duration-300',
        lifted || open
          ? 'border-b border-sand bg-paper/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label={t.brand.name} className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[0.875rem] text-ink-soft transition-colors hover:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/create">{t.nav.create}</Link>
          </Button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="navbar-menu"
            className="-me-2 inline-flex size-11 items-center justify-center rounded-xs text-ink lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">
              {open ? t.nav.closeMenu : t.nav.openMenu}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="navbar-menu"
          className="animate-fade border-t border-sand bg-paper lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-2 sm:px-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-sand/70 py-4 font-display text-xl text-ink last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-3 py-5">
              <Button asChild className="flex-1">
                <Link to="/create" onClick={() => setOpen(false)}>
                  {t.nav.create}
                </Link>
              </Button>
              <LanguageSwitcher className="h-11 px-4" />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

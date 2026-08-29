/**
 * Renders every route in both languages without a browser, then audits the
 * markup for the mistakes that are easy to make and hard to see: missing alt
 * text, duplicate ids, unlabelled controls, more than one h1, and Arabic that
 * has quietly fallen back to English.
 *
 * Run with `npm run check:render`.
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router'

import { I18nProvider } from '@/i18n/I18nProvider'
import type { Language } from '@/i18n/types'
import { CreatePage } from '@/pages/CreatePage'
import { InvitePage } from '@/pages/InvitePage'
import { LandingPage } from '@/pages/LandingPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

const ROUTES = [
  '/',
  '/create',
  '/invite/ahmed-and-sara',
  '/invite/omar-and-layla',
  '/invite/youssef-and-nour',
  '/invite/karim-and-dana',
  '/invite/hassan-and-mariam',
  '/invite/nobody-here',
]

function audit(html: string): string[] {
  const problems: string[] = []

  const imgs = html.match(/<img\b[^>]*>/g) ?? []
  const noAlt = imgs.filter((tag) => !/\salt="/.test(tag))
  if (noAlt.length) problems.push(`${noAlt.length} img without alt`)
  const emptyAlt = imgs.filter((tag) => /\salt=""/.test(tag))
  if (emptyAlt.length) problems.push(`${emptyAlt.length} img with empty alt`)

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  const seen = new Set<string>()
  const dupes = new Set<string>()
  for (const id of ids) {
    if (seen.has(id)) dupes.add(id)
    seen.add(id)
  }
  if (dupes.size) problems.push(`duplicate ids: ${[...dupes].join(', ')}`)

  const labelled = new Set(
    [...html.matchAll(/<label\b[^>]*\sfor="([^"]+)"/g)].map((m) => m[1]),
  )
  const controls = html.match(/<(input|select|textarea)\b[^>]*>/g) ?? []
  const unlabelled = controls.filter((tag) => {
    if (/type="(hidden|radio)"/.test(tag)) return false
    if (/aria-hidden="true"/.test(tag)) return false
    if (/aria-label(ledby)?="/.test(tag)) return false
    const id = tag.match(/\sid="([^"]+)"/)?.[1]
    return !id || !labelled.has(id)
  })
  if (unlabelled.length) problems.push(`${unlabelled.length} control without a label`)

  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]))
  const h1s = headings.filter((level) => level === 1).length
  if (h1s !== 1) problems.push(`${h1s} h1 elements`)

  return problems
}

let failures = 0

for (const language of ['en', 'ar'] as Language[]) {
  for (const path of ROUTES) {
    let html: string
    try {
      html = renderToStaticMarkup(
        <I18nProvider initialLanguage={language}>
          <MemoryRouter initialEntries={[path]}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/create" element={<CreatePage />} />
              <Route path="/invite/:slug" element={<InvitePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </MemoryRouter>
        </I18nProvider>,
      )
    } catch (error) {
      failures += 1
      console.log(`CRASH ${language} ${path}  ${(error as Error).message}`)
      continue
    }

    const problems = audit(html)
    if (problems.length) {
      failures += 1
      console.log(`WARN  ${language} ${path}\n        ${problems.join('\n        ')}`)
    } else {
      console.log(`ok    ${language} ${path}`)
    }
  }
}

// Arabic must reach the page as Arabic, not as translated English.
const arabicInvite = renderToStaticMarkup(
  <I18nProvider initialLanguage="ar">
    <MemoryRouter initialEntries={['/invite/ahmed-and-sara']}>
      <Routes>
        <Route path="/invite/:slug" element={<InvitePage />} />
      </Routes>
    </MemoryRouter>
  </I18nProvider>,
)
const checks: Array<[string, boolean]> = [
  ['Arabic-Indic numerals in the date', /[٠-٩]/.test(arabicInvite)],
  ['Arabic month name', arabicInvite.includes('سبتمبر')],
  ['Arabic couple names', arabicInvite.includes('أحمد')],
  ['no Latin fallback for the venue', !arabicInvite.includes('The Grand Hall')],
]
for (const [label, pass] of checks) {
  if (!pass) failures += 1
  console.log(`${pass ? 'ok   ' : 'FAIL '} ${label}`)
}

console.log(failures === 0 ? '\nCLEAN' : `\n${failures} ISSUES`)


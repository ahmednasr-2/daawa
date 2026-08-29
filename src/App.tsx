import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'

import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { Toaster } from '@/components/ui/sonner'
import { I18nProvider } from '@/i18n/I18nProvider'

/**
 * Routes are split because they have different audiences. An invitation is
 * opened from WhatsApp on mobile data by someone who will never see the
 * builder — they should not download it.
 */
const LandingPage = lazy(() =>
  import('@/pages/LandingPage').then((m) => ({ default: m.LandingPage })),
)
const CreatePage = lazy(() =>
  import('@/pages/CreatePage').then((m) => ({ default: m.CreatePage })),
)
const InvitePage = lazy(() =>
  import('@/pages/InvitePage').then((m) => ({ default: m.InvitePage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

/** Paper, not a spinner — the page it becomes is paper too. */
function RouteFallback() {
  return <div className="min-h-dvh bg-paper" />
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/invite/:slug" element={<InvitePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <Toaster />
      </BrowserRouter>
    </I18nProvider>
  )
}

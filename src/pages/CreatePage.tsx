import { useEffect, useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { Link } from 'react-router'
import { toast } from 'sonner'

import { InvitationEditor } from '@/components/builder/InvitationEditor'
import { PublishDialog } from '@/components/builder/PublishDialog'
import { useInvitationDraft } from '@/components/builder/useInvitationDraft'
import { InvitationView } from '@/components/invitation/InvitationView'
import { PhonePreview } from '@/components/invitation/PhonePreview'
import { Logo } from '@/components/brand/Logo'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useI18n } from '@/i18n/useI18n'
import { useMediaQuery } from '@/lib/useMediaQuery'
import { prettyInviteUrl } from '@/lib/share'

export function CreatePage() {
  const { t, language } = useI18n()
  const {
    draft,
    preview,
    dispatch,
    canPublish,
    hasNames,
    publish,
    reset,
    publishedSlug,
    dismissPublished,
  } = useInvitationDraft(language)

  // The editor mounts once, either in the split layout or behind the tabs.
  const isWide = useMediaQuery('(min-width: 1024px)')
  const [tab, setTab] = useState<'edit' | 'preview'>('edit')

  useEffect(() => {
    document.title = `${t.builder.title} — ${t.brand.name}`
  }, [t])

  function handlePublish() {
    if (!hasNames) {
      toast.error(t.builder.validation.needNames)
      setTab('edit')
      return
    }
    if (!draft.date) {
      toast.error(t.builder.validation.needDate)
      setTab('edit')
      return
    }
    publish()
  }

  function handleReset() {
    if (!window.confirm(t.builder.resetConfirm)) return
    reset()
    toast.success(t.builder.resetDone)
  }

  const editor = <InvitationEditor draft={draft} dispatch={dispatch} />

  const previewPanel = (
    <div className="flex flex-col items-center gap-4">
      <PhonePreview label={t.builder.preview} deviceHeight={800}>
        <InvitationView invitation={preview} mode="builder" />
      </PhonePreview>
      <p dir="ltr" className="font-body text-[0.75rem] text-ink-muted">
        {prettyInviteUrl(preview.slug)}
      </p>
    </div>
  )

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="sticky top-0 z-40 border-b border-sand bg-paper/94 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[100rem] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-4">
            <Button asChild variant="ghost" size="icon-sm" className="shrink-0">
              <Link to="/">
                <ArrowLeft className="size-4 rtl:-scale-x-100" />
                <span className="sr-only">{t.builder.back}</span>
              </Link>
            </Button>
            <Logo size="sm" className="hidden sm:inline-flex" />
            <span className="hidden items-center gap-1.5 text-[0.75rem] text-ink-muted lg:flex">
              <Check className="size-3.5 text-gold-ink" aria-hidden="true" />
              {t.builder.savedHint}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="hidden sm:inline-flex"
            >
              {t.builder.reset}
            </Button>
            <LanguageSwitcher />
            <Button size="sm" onClick={handlePublish} disabled={!canPublish}>
              {t.builder.publish}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[100rem] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <h1 className="mb-6 font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.25rem)] leading-tight text-ink lg:mb-8">
          {t.builder.title}
        </h1>

        {isWide ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] xl:grid-cols-[minmax(0,1fr)_28rem]">
            <div className="min-w-0">{editor}</div>
            <aside className="sticky top-28 h-fit">{previewPanel}</aside>
          </div>
        ) : (
          <Tabs
            value={tab}
            onValueChange={(value) => setTab(value as 'edit' | 'preview')}
          >
            <TabsList className="w-full">
              <TabsTrigger value="edit">{t.builder.edit}</TabsTrigger>
              <TabsTrigger value="preview">{t.builder.preview}</TabsTrigger>
            </TabsList>

            <TabsContent value="edit" className="pt-4">
              {editor}
            </TabsContent>
            <TabsContent value="preview" className="pt-6">
              {previewPanel}
            </TabsContent>
          </Tabs>
        )}
      </main>

      <PublishDialog
        invitation={preview}
        open={publishedSlug !== null}
        onOpenChange={(open) => {
          if (!open) dismissPublished()
        }}
      />
    </div>
  )
}

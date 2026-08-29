import type { Dispatch } from 'react'
import { ImagePlus } from 'lucide-react'

import { EditorSection } from './EditorSection'
import { Field, ToggleField } from './Field'
import { PhotoLibraryDialog, PhotoSlot } from './PhotoPicker'
import { ScheduleEditor } from './ScheduleEditor'
import { TemplateSelector } from './TemplateSelector'
import { datePart, timePart, type DraftAction } from './draft'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { useI18n } from '@/i18n/useI18n'
import { formatNumber, interpolate } from '@/lib/format'
import { imageUrl } from '@/lib/image'
import type { Invitation } from '@/types/invitation'

interface InvitationEditorProps {
  draft: Invitation
  dispatch: Dispatch<DraftAction>
}

export function InvitationEditor({ draft, dispatch }: InvitationEditorProps) {
  const { t, language, localize } = useI18n()

  function setText(
    field: 'hosts' | 'message' | 'story' | 'dressCode' | 'partnerA' | 'partnerB',
    value: string,
  ) {
    dispatch({ type: 'setText', field, language, value })
  }

  function setVenue(field: 'name' | 'address' | 'city', value: string) {
    dispatch({ type: 'setVenueText', field, language, value })
  }

  return (
    <div className="flex flex-col">
      <p className="mb-8 border-s-2 border-gold ps-4 text-[0.8125rem] leading-relaxed text-ink-muted">
        <span className="block font-medium text-ink">{t.builder.language.title}</span>
        {interpolate(t.builder.language.body, { lang: t.meta.nativeLabel })}
      </p>

      <EditorSection
        step={1}
        title={t.builder.design.title}
        body={t.builder.design.body}
      >
        <TemplateSelector
          label={t.builder.design.title}
          value={draft.templateId}
          onChange={(templateId) => dispatch({ type: 'setTemplate', templateId })}
        />
      </EditorSection>

      <EditorSection
        step={2}
        title={t.builder.couple.title}
        body={t.builder.couple.body}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.builder.couple.partnerA}>
            {(id) => (
              <Input
                id={id}
                value={draft.couple.partnerA[language]}
                onChange={(e) => setText('partnerA', e.target.value)}
                placeholder={language === 'ar' ? 'أحمد' : 'Ahmed'}
                autoComplete="off"
              />
            )}
          </Field>
          <Field label={t.builder.couple.partnerB}>
            {(id) => (
              <Input
                id={id}
                value={draft.couple.partnerB[language]}
                onChange={(e) => setText('partnerB', e.target.value)}
                placeholder={language === 'ar' ? 'سارة' : 'Sara'}
                autoComplete="off"
              />
            )}
          </Field>
        </div>

        <Field label={t.builder.couple.hosts} hint={t.builder.couple.hostsHint}>
          {(id) => (
            <Input
              id={id}
              value={draft.hosts[language]}
              onChange={(e) => setText('hosts', e.target.value)}
            />
          )}
        </Field>

        <Field label={t.builder.couple.message} hint={t.builder.couple.messageHint}>
          {(id) => (
            <Textarea
              id={id}
              rows={2}
              value={draft.message[language]}
              onChange={(e) => setText('message', e.target.value)}
            />
          )}
        </Field>

        <Field label={t.builder.couple.story} hint={t.builder.couple.storyHint}>
          {(id) => (
            <Textarea
              id={id}
              rows={4}
              value={draft.story?.[language] ?? ''}
              onChange={(e) => setText('story', e.target.value)}
            />
          )}
        </Field>
      </EditorSection>

      <EditorSection step={3} title={t.builder.day.title} body={t.builder.day.body}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.builder.day.date}>
            {(id) => (
              <Input
                id={id}
                type="date"
                value={datePart(draft.date)}
                onChange={(e) => dispatch({ type: 'setDate', date: e.target.value })}
              />
            )}
          </Field>
          <Field label={t.builder.day.time}>
            {(id) => (
              <Input
                id={id}
                type="time"
                value={timePart(draft.date)}
                onChange={(e) => dispatch({ type: 'setTime', time: e.target.value })}
              />
            )}
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-body text-[0.8125rem] font-medium text-ink-soft">
            {t.builder.day.schedule}
          </span>
          <p className="-mt-2 text-[0.75rem] text-ink-muted">
            {t.builder.day.scheduleHint}
          </p>
          <ScheduleEditor
            events={draft.schedule}
            language={language}
            onAdd={() =>
              dispatch({
                type: 'addEvent',
                id: `event-${Date.now().toString(36)}`,
              })
            }
            onUpdate={(id, patch) => dispatch({ type: 'updateEvent', id, patch })}
            onRemove={(id) => dispatch({ type: 'removeEvent', id })}
          />
        </div>
      </EditorSection>

      <EditorSection
        step={4}
        title={t.builder.venue.title}
        body={t.builder.venue.body}
      >
        <Field label={t.builder.venue.name}>
          {(id) => (
            <Input
              id={id}
              value={draft.venue.name[language]}
              onChange={(e) => setVenue('name', e.target.value)}
              placeholder={language === 'ar' ? 'القاعة الكبرى' : 'The Grand Hall'}
            />
          )}
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.builder.venue.address}>
            {(id) => (
              <Input
                id={id}
                value={draft.venue.address[language]}
                onChange={(e) => setVenue('address', e.target.value)}
              />
            )}
          </Field>
          <Field label={t.builder.venue.city}>
            {(id) => (
              <Input
                id={id}
                value={draft.venue.city[language]}
                onChange={(e) => setVenue('city', e.target.value)}
              />
            )}
          </Field>
        </div>

        <Field label={t.builder.venue.maps} hint={t.builder.venue.mapsHint}>
          {(id) => (
            <Input
              id={id}
              type="url"
              inputMode="url"
              dir="ltr"
              value={draft.venue.mapsUrl ?? ''}
              onChange={(e) => dispatch({ type: 'setVenueMaps', url: e.target.value })}
              placeholder="https://maps.google.com/…"
            />
          )}
        </Field>

        <Field
          label={t.builder.venue.dressCode}
          hint={t.builder.venue.dressCodeHint}
        >
          {(id) => (
            <Input
              id={id}
              value={draft.dressCode?.[language] ?? ''}
              onChange={(e) => setText('dressCode', e.target.value)}
            />
          )}
        </Field>
      </EditorSection>

      <EditorSection
        step={5}
        title={t.builder.photos.title}
        body={t.builder.photos.body}
      >
        <div className="flex flex-col gap-3">
          <span className="font-body text-[0.8125rem] font-medium text-ink-soft">
            {t.builder.photos.cover}
          </span>
          <div className="flex items-start gap-4">
            <div className="h-28 w-36 shrink-0 overflow-hidden rounded-xs border border-sand">
              <img
                src={imageUrl(draft.cover.url, 320)}
                alt={localize(draft.cover.alt)}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <PhotoLibraryDialog
                onSelect={(photo) => dispatch({ type: 'setCover', photo })}
                trigger={
                  <Button variant="outline" size="sm">
                    <ImagePlus className="size-4" />
                    {t.builder.photos.library}
                  </Button>
                }
              />
              <p className="max-w-xs text-[0.75rem] leading-snug text-ink-muted">
                {t.builder.photos.coverHint}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-body text-[0.8125rem] font-medium text-ink-soft">
            {t.builder.photos.gallery}
          </span>
          <p className="-mt-2 text-[0.75rem] text-ink-muted">
            {t.builder.photos.galleryHint}
          </p>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {draft.gallery.map((photo, index) => (
              <PhotoSlot
                key={`${photo.url}-${index}`}
                photo={photo}
                onRemove={() => dispatch({ type: 'removePhoto', index })}
                removeLabel={t.builder.photos.removePhoto}
              />
            ))}
            {draft.gallery.length < 6 && (
              <PhotoSlot
                onSelect={(photo) => dispatch({ type: 'addPhoto', photo })}
                removeLabel={t.builder.photos.removePhoto}
              />
            )}
          </div>
        </div>
      </EditorSection>

      <EditorSection
        step={6}
        title={t.builder.rsvpSection.title}
        body={t.builder.rsvpSection.body}
      >
        <ToggleField
          label={t.builder.rsvpSection.enabled}
          hint={t.builder.rsvpSection.enabledHint}
        >
          {(labelId) => (
            <Switch
              aria-labelledby={labelId}
              checked={draft.rsvp.enabled}
              onCheckedChange={(enabled) =>
                dispatch({ type: 'setRsvp', patch: { enabled } })
              }
            />
          )}
        </ToggleField>

        {draft.rsvp.enabled && (
          <>
            <Field label={t.builder.rsvpSection.deadline}>
              {(id) => (
                <Input
                  id={id}
                  type="date"
                  value={draft.rsvp.deadline}
                  onChange={(e) =>
                    dispatch({
                      type: 'setRsvp',
                      patch: { deadline: e.target.value },
                    })
                  }
                />
              )}
            </Field>

            <ToggleField label={t.builder.rsvpSection.allowPlusOnes}>
              {(labelId) => (
                <Switch
                  aria-labelledby={labelId}
                  checked={draft.rsvp.allowPlusOnes}
                  onCheckedChange={(allowPlusOnes) =>
                    dispatch({ type: 'setRsvp', patch: { allowPlusOnes } })
                  }
                />
              )}
            </ToggleField>

            {draft.rsvp.allowPlusOnes && (
              <Field label={t.builder.rsvpSection.maxGuests}>
                {(id) => (
                  <Select
                    value={String(draft.rsvp.maxGuests)}
                    onValueChange={(value) =>
                      dispatch({
                        type: 'setRsvp',
                        patch: { maxGuests: Number(value) },
                      })
                    }
                  >
                    <SelectTrigger id={id}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[2, 3, 4, 5, 6, 8].map((count) => (
                        <SelectItem key={count} value={String(count)}>
                          {formatNumber(count, language)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </Field>
            )}

            <ToggleField label={t.builder.rsvpSection.askMeal}>
              {(labelId) => (
                <Switch
                  aria-labelledby={labelId}
                  checked={draft.rsvp.askMealPreference}
                  onCheckedChange={(askMealPreference) =>
                    dispatch({ type: 'setRsvp', patch: { askMealPreference } })
                  }
                />
              )}
            </ToggleField>

            <Field
              label={t.builder.rsvpSection.phone}
              hint={t.builder.rsvpSection.phoneHint}
            >
              {(id) => (
                <Input
                  id={id}
                  type="tel"
                  dir="ltr"
                  value={draft.rsvp.contactPhone ?? ''}
                  onChange={(e) =>
                    dispatch({
                      type: 'setRsvp',
                      patch: { contactPhone: e.target.value || undefined },
                    })
                  }
                />
              )}
            </Field>
          </>
        )}
      </EditorSection>
    </div>
  )
}

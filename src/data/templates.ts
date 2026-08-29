import type { InvitationTemplate, TemplateId } from '@/types/invitation'

/**
 * A template is a token bundle, not a component tree. Every invitation renders
 * through one renderer; swapping the template swaps custom properties.
 */
export const TEMPLATES: Record<TemplateId, InvitationTemplate> = {
  minimal: {
    id: 'minimal',
    name: { en: 'Bianco', ar: 'بيانكو' },
    note: {
      en: 'Wide margins, one hairline, nothing else.',
      ar: 'هوامش واسعة، وخطٌّ رفيع واحد، ولا شيء غيره.',
    },
    palette: {
      paper: '#FDFCFA',
      surface: '#F4F1EC',
      ink: '#1A1917',
      inkMuted: '#77716A',
      accent: '#8C8378',
      rule: '#DFD9D0',
    },
    cover: 'centered',
    ornament: 'rule',
    nameFace: 'invite',
    nameCaps: false,
    nameItalic: false,
    isDark: false,
  },

  romantic: {
    id: 'romantic',
    name: { en: 'Camellia', ar: 'كاميليا' },
    note: {
      en: 'Blush paper, an arched photograph, italic names.',
      ar: 'ورقٌ ورديّ، وصورة مقوّسة، وأسماء مائلة.',
    },
    palette: {
      paper: '#FBF3F0',
      surface: '#F5E7E2',
      ink: '#3A2A28',
      inkMuted: '#8A6F6A',
      accent: '#A96F5D',
      rule: '#E7D2CA',
    },
    cover: 'arch',
    ornament: 'sprig',
    nameFace: 'invite',
    nameCaps: false,
    nameItalic: true,
    isDark: false,
  },

  modern: {
    id: 'modern',
    name: { en: 'Kairo', ar: 'كايرو' },
    note: {
      en: 'A photograph on one side, the facts on the other.',
      ar: 'صورة على جانب، والتفاصيل على الجانب الآخر.',
    },
    palette: {
      paper: '#F5F4F1',
      surface: '#E9E7E2',
      ink: '#15171A',
      inkMuted: '#6B6E73',
      accent: '#15171A',
      rule: '#D5D3CE',
    },
    cover: 'split',
    ornament: 'none',
    nameFace: 'body',
    nameCaps: true,
    nameItalic: false,
    isDark: false,
  },

  andalus: {
    id: 'andalus',
    name: { en: 'Andalus', ar: 'الأندلس' },
    note: {
      en: 'A geometric border, deep green, gold rules.',
      ar: 'إطار هندسي، وأخضر غامق، وخطوط ذهبية.',
    },
    palette: {
      paper: '#F7F2E7',
      surface: '#EDE5D3',
      ink: '#1E3A2F',
      inkMuted: '#5E7367',
      accent: '#A8813C',
      rule: '#D8C9A6',
    },
    cover: 'framed',
    ornament: 'girih',
    nameFace: 'display',
    nameCaps: false,
    nameItalic: false,
    isDark: false,
  },

  luxe: {
    id: 'luxe',
    name: { en: 'Noir', ar: 'نوار' },
    note: {
      en: 'Ink-dark ground, gold small caps, evening light.',
      ar: 'أرضية حبريّة داكنة، وحروف ذهبية، وضوء المساء.',
    },
    palette: {
      paper: '#15130F',
      surface: '#1E1B16',
      ink: '#F1E8D7',
      inkMuted: '#A79C88',
      accent: '#C6A45C',
      rule: '#3A3429',
    },
    cover: 'centered',
    ornament: 'rule',
    nameFace: 'invite',
    nameCaps: true,
    nameItalic: false,
    isDark: true,
  },
}

export const TEMPLATE_ORDER: readonly TemplateId[] = [
  'andalus',
  'minimal',
  'romantic',
  'modern',
  'luxe',
]

export const TEMPLATE_LIST: readonly InvitationTemplate[] = TEMPLATE_ORDER.map(
  (id) => TEMPLATES[id],
)

export function getTemplate(id: TemplateId): InvitationTemplate {
  return TEMPLATES[id]
}

/** The custom properties an invitation surface reads from. */
export function templateStyle(
  template: InvitationTemplate,
): React.CSSProperties {
  return {
    '--iv-paper': template.palette.paper,
    '--iv-surface': template.palette.surface,
    '--iv-ink': template.palette.ink,
    '--iv-ink-muted': template.palette.inkMuted,
    '--iv-accent': template.palette.accent,
    '--iv-rule': template.palette.rule,
  } as React.CSSProperties
}

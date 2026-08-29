# Daawa · دعوة

Digital wedding invitations. Couples build an invitation and share it as a
single link — `daawa.app/ahmed-and-sara` — instead of printing cards.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
npm run lint
```

## Routes

| Route            | What it is                                                  |
| ---------------- | ----------------------------------------------------------- |
| `/`              | Marketing site                                               |
| `/invite/:slug`  | An invitation, as a guest sees it                            |
| `/create`        | The builder — editor beside a live preview                   |

Five finished invitations ship as data, one per design:
`ahmed-and-sara`, `omar-and-layla`, `youssef-and-nour`, `karim-and-dana`,
`hassan-and-mariam`. Every "preview" link on the landing page opens one of
them, so the showcase is the real renderer rather than screenshots.

## How it is put together

**Templates are token bundles, not component trees.** A design is a palette, a
pair of typefaces, a cover variant and one ornament — see
[`src/data/templates.ts`](src/data/templates.ts). `InvitationSurface` writes
those onto CSS custom properties (`--iv-paper`, `--iv-ink`, `--iv-accent`…) and
one `InvitationView` renders every design. Switching template in the builder is
a custom-property swap, which is why the preview changes without a flash.

**Arabic is structural.** Every guest-facing string is
`LocalizedText = { en, ar }`. Choosing Arabic swaps the typefaces (Amiri, Aref
Ruqaa, IBM Plex Sans Arabic), sets `dir="rtl"`, and moves dates and numerals to
`ar-EG` — so `25 September` becomes `٢٥ سبتمبر` through `Intl`, with no
translation table for numbers. Layouts use logical properties throughout;
only genuinely directional icons are mirrored.

**English is the source of truth for copy.** `Dictionary` is derived from
[`src/i18n/en.ts`](src/i18n/en.ts), so a missing or misspelt Arabic key is a
type error rather than a blank string in production.

**Routes are code-split** because their audiences differ — someone opening an
invitation from WhatsApp on mobile data never downloads the builder.

## Design

Paper, ink, and a single hairline of gold; no gradients and no second accent.
Fraunces and Instrument Sans for the marketing site, Bodoni Moda for the
invitations — engraved stationery is the reference. Tokens live in
[`src/index.css`](src/index.css), and shadcn/ui components read the same
variables, so they inherit the identity rather than being overridden.

The recurring mark is the **seal**: a circular hairline monogram carrying the
couple's initials in whichever script is active. It is the logo, the close of
every invitation, and the share affordance.

## State

No backend yet. The builder keeps its draft in `localStorage`, and Publish
writes the invitation under its slug so `/invite/:slug` resolves it — the full
journey works, on that device. The publish dialog says so rather than implying
the link is live for everyone.

## Stack

React 19 · TypeScript · Vite · Tailwind v4 · shadcn/ui · React Router · Lucide.
No i18n library (typed dictionaries) and no date library (`Intl`).
Photography is served from Unsplash, sized per breakpoint.

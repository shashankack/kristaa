# KRISTAA

Next.js App Router rebuild of the KRISTAA packaged drinking water site.

## Stack

- Next.js 16 (App Router)
- Framer Motion
- shadcn/ui
- Tailwind CSS v4

Visual styles are preserved from the original site in `src/app/kristaa.css`.

The previous static HTML lives in `legacy-static/` for reference.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Landing |
| `/shop` | Shop |
| `/quality` | Quality |
| `/moments` | Moments |
| `/faq` | FAQ |
| `/dealers` | Dealers / enquiry |

## Structure

- `src/components/layout` — header, footer, shell, floating enquire
- `src/components/shared` — pill button, page hero, CTA, form, FAQ accordion, reveal
- `src/components/sections` — landing-page sections
- `src/components/ui` — shadcn primitives
- `public/assets` — fonts, images, videos

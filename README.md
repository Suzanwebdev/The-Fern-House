# The Fern House

A production-ready static marketing site for a nonprofit pregnancy resource center and children's home. The experience is built to feel editorial and human: warm neutrals, forest green accents, serif headlines, generous whitespace, and motion that respects accessibility preferences.

## Prerequisites

- Node.js 20.x or newer (recommended for Next.js 16)

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser (or the port shown in the terminal).

Fonts load from Google Fonts via `<link>` tags (not `next/font`) so Turbopack does not hit internal `@vercel/turbopack-next` font resolution issues. If anything else fails under Turbopack, use Webpack instead:

```bash
npm run dev:webpack
```

## Production build (static export)

This project sets `output: "export"` in `next.config.js`, so `next build` generates a fully static site in the `out/` directory suitable for any static host (S3, Netlify, GitHub Pages with the right base path, etc.).

```bash
npm run build
```

After a successful build, upload the contents of `out/`.

## Quality checks

```bash
npm run lint
```

## Project structure

```
app/
  layout.tsx            Root layout, fonts, metadata, global chrome
  layout.module.css     Main landmark animation + layout helpers
  globals.css            Design tokens, reset, container, skip link
  page.tsx               Home
  about/page.tsx
  services/page.tsx
  contact/page.tsx
  not-found.tsx
  icon.svg               Generated app icon (served by Next.js)
components/              UI sections and interactive widgets
contexts/                Client providers (support modal)
hooks/                   Reusable hooks (reduced motion, counters, client guard)
public/
  images/                Place static image assets here when you replace placeholders
next.config.js           Next.js configuration (includes static export)
```

## External resources

- **Fonts:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Inter](https://fonts.google.com/specimen/Inter), loaded from Google Fonts in `app/layout.tsx` (avoids Turbopack issues with `next/font/google` on some setups).
- **Placeholder imagery:** [picsum.photos](https://picsum.photos) (remote images configured in `next.config.ts`; images are rendered with `next/image` using `unoptimized: true` for static export compatibility).
- **Hero video:** A sample CC0 clip served from MDN interactive examples (`flower.mp4`) to demonstrate a looping background video. Replace with your own compressed MP4 and poster for production.

## Configuration notes

- Update WhatsApp link targets in `components/WhatsAppButton/WhatsAppButton.tsx`.
- Wire the contact form in `components/ContactForm/ContactForm.tsx` to your email API or form backend before launch.
- Replace the OpenStreetMap iframe in `app/contact/page.tsx` if you prefer Google Maps embeds.
- Set `metadataBase` in `app/layout.tsx` to your real production domain for accurate Open Graph URLs.

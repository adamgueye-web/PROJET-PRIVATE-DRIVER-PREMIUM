# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Single-page marketing site (French copy) for a premium private-driver / airport-transfer service in Senegal, deployed on Vercel at `https://www.senegaldrive.com` (push to `main` = production, PRs = previews). Stack: Next.js 16.3 App Router (Turbopack), React 19, TypeScript, Tailwind CSS v4, `lucide-react` icons. No backend, no API routes, no test suite.

## Commands

- `npm run dev` — dev server on http://localhost:3000 (also configured in `.claude/launch.json` for the preview tool)
- `npm run build` — production build (the only real correctness check besides lint/types)
- `npm run lint` — ESLint (flat config, `eslint.config.mjs`)

## Architecture

- `src/app/page.tsx` — the entire landing page in one large `"use client"` component (`Home`). All sections (hero, services, fleet carousels, destinations scroller, CTAs, footer) live here. Key shared constants at the top:
  - `defaultWaLink` (from `src/lib/whatsapp.ts`) — every booking CTA is a `wa.me` link; change the number in that file only.
  - `vanImages`, `suvImages`, `minibusImages` — fleet carousel photos, statically imported from `src/images/` and auto-rotated every 2s by a single interval.
  - Hero uses `getImageProps` to serve separate desktop/mobile art-directed images via `<picture>`.
  - A floating mobile CTA appears once the hero CTA (`heroCtaRef`) scrolls out of view.
- `src/app/location-avec-chauffeur/page.tsx` and `src/app/transfert-aeroport/page.tsx` — ad-campaign landing pages (server components, no navigation, WhatsApp CTAs only), built from shared blocks in `src/components/landing.tsx`.
- `src/app/layout.tsx` — fonts (Inter, Instrument Serif via `next/font/google`; General Sans via `next/font/local` from `src/app/fonts/`), SEO `metadata` (`metadataBase` is the production domain) and `viewport`.
- `src/app/opengraph-image.tsx` generates the social card; `twitter-image.tsx` re-exports it. `icon.tsx` / `apple-icon.tsx` generate favicons in code.
- `src/app/globals.css` — Tailwind v4 `@theme` defines the brand palette (`ink`, `gold`, `terracotta`, `cream`, `sand`, `mist`, `stone`, `whatsapp`, …). Use these tokens (`bg-ink`, `text-gold`) rather than raw hex values. There is no `tailwind.config` file.
- Images belong in `src/images/` (static imports, optimized by `next/image`), not `public/`.

## Conventions

- All user-facing copy and code comments are in French.

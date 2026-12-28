# HELPER — Frontend Architecture Guide

A clean, DRY, API-ready Next.js 16 (App Router) Modular Monolith with Atomic Design layering.

## Folder Structure

```text
helper/
├── app/                     # Next.js App Router pages, layouts, metadata, OG & icons
├── components/              # Domain-agnostic reusable UI library
│   ├── atoms/               # Micro UI primitives (StatusPill, StatTile, PlatformBadge, ChannelLinkButton, PlayButtonBadge, ArrowCircleBadge, FounderAvatarBadge)
│   ├── cards/               # Reusable card primitives (MediaPosterCard, ChecklistCard, ImageOverlayTile)
│   ├── layout/              # header/ (SiteHeader, Nav, Actions, Toggles), footer/ (SiteFooter, Nav, Disclaimer, BottomBar), floating/ (BackToTop, WhatsAppFloat)
│   ├── motion/              # FadeIn, StaggerGroup, PageTransition, ScrollProgress
│   ├── shared/              # Section, SectionHeader, Container, PageBanner (banner/*), BdFlagBackdrop (bd-patterns/*), RelatedPagesStrip, QueryBoundary, AnalyticsSlot
│   ├── skeletons/           # PageLoadingShell & route/section skeleton loaders
│   └── ui/                  # Radix + Tailwind primitives (Button, Input, Dialog, Tabs, etc.)
├── modules/                 # Domain-driven feature modules (each with schema, repository, hooks, types, styles)
│   ├── marketing/           # home/, founder/, contact/, legal/ + actions, hooks, repository, schema
│   ├── services/            # Service catalog, detail views, pillars strip
│   ├── professions/         # Profession pathways & sector explorer
│   ├── destinations/        # Worldwide open-country guidance & destination grid
│   ├── media/               # Video showcase, featured stage, lazy-loaded detail modal
│   ├── documents/           # Persistent document tracker & scam red-flag checker
│   ├── cv-guide/            # Drag-and-drop ATS CV studio & readiness scorer
│   └── assessment/          # Bilingual free readiness assessment form & server action
├── data/                    # domains/ (services, professions, destinations, documents, videos, cv-guide) & pages/ (about-profile, legal, visual-pages, tools-comparison, journey, i18n)
├── styles/                  # Modular CSS layers (tokens.css, theme.css, base.css, typography.css, animations.css)
├── constants/               # Centralized image asset paths (APP_IMAGES) & route builders (APP_ROUTES)
├── config/                  # Site config, navigation, REST API endpoints (API_ENDPOINTS)
├── lib/                     # Axios API client, TanStack query keys, formatters, links, email notifications
├── hooks/                   # Shared React hooks (useMounted, useScrollPast, useCopyToClipboard)
├── providers/               # AppProviders (ThemeProvider, QueryProvider, LocaleProvider)
├── stores/                  # Zustand persisted client stores (preferences, CV studio)
├── types/                   # Central TypeScript interface barrel re-exporting all domain & UI types
└── tests/                   # Automated Node unit test suite (formatters, Zod schemas, config, assets)
```

## Key Engineering Conventions

1. **Strict Separation of Concerns**:
   - All TypeScript `interface` declarations live in `types.ts` files (re-exported via `types/index.ts`).
   - All CSS layers live in `styles/*.css`; all `cva` variants and style maps live in `styles.ts`.
   - All copy, catalogs, and bilingual labels live in `data/` (zero hardcoded data in components).
   - All image paths and route builders live in `constants/`.
2. **Backend / API Readiness**:
   - Set `NEXT_PUBLIC_API_URL` in `.env.local` to connect any REST backend matching `config/endpoints.ts`.
   - Set `BREVO_API_KEY` (and verified `BREVO_SENDER_EMAIL`) to deliver Contact & Assessment Server Action submissions via Brevo.
   - Set `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to enable privacy-friendly analytics.
3. **Quality Gates**:
   - `npm run verify` runs `tsc --noEmit && eslint && node --test tests/*.test.ts`.
   - `npm run check` runs `npm run verify && npm run build`.

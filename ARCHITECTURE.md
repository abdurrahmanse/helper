# HELPER — Architecture Guide

HELPER uses a **Root-Level Flat Modular Monolith** architecture on Next.js 16 App Router. Every folder has a single clear responsibility and exposes a clean barrel `index.ts`.

## Top-Level Directory Map

```text
helper/
├── app/                # Next.js App Router pages, layouts, route loading.tsx & SEO assets
├── modules/            # Self-contained domain modules (flat — no nested components/ folders)
│   ├── marketing/      # Home sections, Founder About sections, Free Tools, Legal vs Broker, Contact
│   ├── services/       # Services Bento gallery, detail views, repository & TanStack Query hooks
│   ├── professions/    # Profession tracks, sector switcher, repository & hooks
│   ├── destinations/   # Worldwide open-country guidance, regional gallery, repository & hooks
│   ├── media/          # YouTube/Facebook video studio, lazy detail modal, repository & hooks
│   ├── cv-guide/       # Drag-and-drop ATS CV studio (@dnd-kit)
│   ├── documents/      # Persistent 10-step Legal Document & BMET tracker (Zustand)
│   └── assessment/     # Bilingual readiness assessment form (React Hook Form + Zod)
├── components/         # Shared UI & layout primitives (all with barrel index.ts)
│   ├── ui/             # Shadcn / Radix UI primitives
│   ├── layout/         # SiteHeader, SiteFooter, MobileNavDrawer, ThemeToggle, LocaleToggle, WhatsAppFloat, BackToTop
│   ├── motion/         # FadeIn, PageTransition, ScrollProgress, StaggerGroup
│   ├── shared/         # BrandLogo, BdFlagBackdrop, PageBanner, PageCtaBanner, Section, Container, ActionButton, FilterPills, QueryBoundary
│   └── skeletons/      # Granular skeleton loaders for routes & queries
├── data/               # Single source of truth for all bilingual (BN/EN) content & domain datasets
├── stores/             # Zustand persisted stores (app preferences, CV studio)
├── hooks/              # Shared React hooks (useMounted, useScrollPast, usehooks-ts)
├── lib/                # Axios + Zod api-client, TanStack query keys, formatters, cn()
├── config/             # site.ts, navigation.ts, translations.ts
├── constants/          # Shared constants
├── types/              # Global TypeScript types
├── providers/          # AppProviders, QueryProvider, ThemeProvider, LocaleProvider
└── public/images/      # Founder portrait, photography & vector visuals
```

## Module Conventions

Each domain module inside `modules/<domain>/` follows a predictable flat contract:
- `index.ts` — Public exports
- `types.ts` — Domain TypeScript interfaces
- `schema.ts` — Zod runtime validation schemas
- `data.ts` — Re-export from `@/data`
- `repository.ts` — Data access (auto-switches to live REST API when `NEXT_PUBLIC_API_URL` is set)
- `hooks.ts` — TanStack Query (`useQuery`, `useMutation`, prefetching)
- `*.tsx` — Small, focused UI components

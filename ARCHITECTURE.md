# HELPER — Architecture Guide

This repository follows a **Root-Level Modular Monolith** architecture on **Next.js 16 (App Router)** designed for zero code duplication, strict domain boundaries, and instant backend/API plug-and-play.

## Top-Level Folder Map

| Folder | Responsibility |
| --- | --- |
| `app/` | **Thin Next.js Routing Layer** — pages, `layout.tsx`, `template.tsx` (page slide transitions), route-level `loading.tsx` skeletons, SEO (`icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`). Contains zero business logic. |
| `data/` | **Single Source of Truth Content & Seed Data** (`i18n.ts`, `services.ts`, `professions.ts`, `destinations.ts`, `videos.ts`, `portals.ts`, `testimonials.ts`, `documents.ts`, `cv-guide.ts`, `site-content.ts`) — zero hardcoded datasets inside UI components; ready for instant CMS/REST API replacement. |
| `modules/` | **Self-Contained Domain Modules** (`marketing`, `media`, `services`, `professions`, `destinations`, `documents`, `cv-guide`, `assessment`). Each module exposes a single public barrel (`index.ts`). |
| `components/ui/` | **22 Shadcn / Radix UI Primitives** — pure, domain-agnostic building blocks (`button`, `card`, `dialog`, `tabs`, `accordion`, `skeleton`, etc.). |
| `components/layout/` | **Global Chrome** — `site-header`, `site-footer`, `mobile-nav-drawer`, `nav-icon`, `theme-toggle`, `locale-toggle`, `whatsapp-float`, `back-to-top`. |
| `components/shared/` | **Cross-Domain Reusable Blocks** — `section`, `container`, `section-header`, `page-banner`, `visual-frame`, `icon-box`, `action-button`, `filter-pills`, `app-loader`, `form-field`, `query-boundary`, `error-state`, `social-links-bar`, `json-ld`. |
| `components/motion/` | **Animation Primitives** — `page-transition`, `fade-in`, `stagger-group`, `scroll-progress`, `corridor-marquee`. |
| `components/skeletons/` | **12 Granular Skeleton Loaders** — shared across route `loading.tsx`, `<Suspense>`, and `<QueryBoundary>` fallbacks. |
| `hooks/` | **Shared Custom Hooks** — `useMounted`, `useScrollPast`, and `usehooks-ts` utilities. |
| `types/` | **Shared Global TypeScript Types** — single barrel exporting domain & UI types. |
| `constants/` | **App-Wide Constants** — `ROUTES`, `STORAGE_KEYS`. |
| `lib/` | **Core Infrastructure** — `api-client.ts` (Axios + interceptors + Zod helpers), `query-keys.ts`, `utils.ts`, `formatters.ts`. |
| `config/` | **Site & Navigation Config** — `site.ts`, `navigation.ts`, `translations.ts` (re-exporting `data/i18n.ts`). |
| `providers/` | **Global React Providers** — `QueryProvider`, `ThemeProvider`, `LocaleProvider`, `AppProviders`. |

## Domain Module Contract (`modules/<domain>/`)

Every domain module stays flat (no nested `components/` or `data/` folders) with predictable file names:

- `index.ts` — Public API barrel (the only entry point `app/` pages import from)
- `types.ts` — Domain TypeScript interfaces
- `schema.ts` — Runtime Zod validation schemas
- `data.ts` — Local seed/fallback data
- `repository.ts` — Data-access adapter (`NEXT_PUBLIC_API_URL` remote API vs. validated local fallback)
- `hooks.ts` — TanStack Query (`useQuery`) & Mutation (`useMutation`) hooks
- `*.tsx` — Small, single-responsibility UI components

## Data Flow

```text
UI Component
  └─▶ Custom Hook (TanStack Query / Mutation)
        └─▶ Domain Repository (modules/<domain>/repository.ts)
              ├─▶ Remote REST API (lib/api-client.ts + Axios + Zod validation)
              └─▶ Local Validated Fallback / Next.js Server Action
```

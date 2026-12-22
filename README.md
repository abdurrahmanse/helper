# HELPER — Your Guide to Global Careers

> **Independent Global Career Guidance & Application Support Platform**  
> Helping doctors, nurses, engineers, IT specialists, and skilled professionals prepare international CVs, organize passports & attestations, apply directly to global employers, and navigate work visas & PR pathways—without unnecessary intermediaries.

---

## Transparency Notice

**HELPER** is an independent career guidance platform and educational creator hub (YouTube & Facebook). It is **not** a recruitment agency or government authority and never promises or guarantees job offers, work visas, or permanent residency.

---

## Highlights & Features

- **Bilingual Experience (`বাংলা | EN`)** — Defaults to **Bangla (`bn`)** with an instant segmented `বাংলা | EN` switcher persisted in `localStorage` and powered by a centralized type-safe dictionary (`config/translations.ts`).
- **Signature Animations & Full Theme Parity**
  - **Page Slide Transitions** via Next.js `app/template.tsx` + Framer Motion (`PageTransition`).
  - **Circular View Transition Theme Switch** (`document.startViewTransition`) smoothly expanding Light ↔ Dark mode across the entire website from the theme toggle button.
  - **100% Light & Dark Mode Parity** across every section, card, and banner.
- **YouTube & Facebook Creator Video Hub (`/videos`)** — Featured walkthroughs, interactive chapter & takeaway modals, live `youtube-nocookie.com` embed support, and platform filtering.
- **Interactive Proof-of-Work Components**
  - **Before vs. After Global ATS CV Showcase** comparing traditional biodata against recruiter-shortlisted international formats.
  - **Verified Official Direct-Apply Portals** (NHS Jobs & Trac, Make it in Germany, IRCC Express Entry, DHA Sheryan, EURES, SSW Japan).
  - **Interactive CV Studio (`/cv-guide`)** with drag-and-drop section ordering (`@dnd-kit`) and ATS readiness scoring.
  - **Document Readiness Tracker (`/documents`)** with persistent Zustand state and confetti milestones.
- **6-Device Responsive System & Fast Loading**
  - Tuned across 6 breakpoints (`<480px`, `xs 480px`, `sm 640px`, `md 768px`, `lg 1024px`, `xl 1280px`, `2xl 1536px+`).
  - Route-level `loading.tsx` skeleton loaders across every page + `next/dynamic` lazy code-splitting for Recharts visualizations.
- **Backend-Ready Data Layer (Zero UI Changes Required)**
  - Axios API Client with interceptors, normalized `ApiError`, runtime **Zod** schema validation, **Repository Pattern**, and **TanStack Query v5** (`useQuery` & `useMutation`) hooks.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack, Cache Components, Server Actions), React 19, TypeScript 5 |
| **Styling & UI** | Tailwind CSS v4, Radix UI Primitives (14 packages), `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react` |
| **Motion & Interactions** | `framer-motion`, `embla-carousel-react`, `embla-carousel-autoplay`, `vaul`, `sonner`, `canvas-confetti`, `@dnd-kit/*`, `input-otp` |
| **Data Flow & API** | `axios`, `@tanstack/react-query`, `@tanstack/react-query-devtools`, `zod`, `react-hook-form`, `@hookform/resolvers`, `zustand`, `usehooks-ts` |
| **Data Visualization & Utils** | `recharts`, `date-fns`, `next-themes`, `cmdk` |

---

## Project Architecture (Root-Level Modular Monolith)

Every domain module is self-contained with its own `types.ts`, `schema.ts`, `repository.ts`, `hooks.ts`, `data.ts`, UI components, and public barrel `index.ts`—with zero `src/` wrapper or deep nested subfolders.

```text
helper/
├── app/                      # Next.js App Router routes, metadata, SEO & loading.tsx skeletons
│   ├── page.tsx              # Home showcase
│   ├── videos/               # YouTube & Facebook Video Hub
│   ├── services/             # Services catalog + dynamic /services/[slug] detail pages
│   ├── professions/          # Sector-filtered career pathways
│   ├── destinations/         # Country guides & lazy-loaded Recharts salary chart
│   ├── about/                # Founder profile, mission & FAQ
│   ├── contact/              # Direct contact desk & WhatsApp handoff
│   ├── cv-guide/             # Interactive drag-and-drop CV Studio
│   └── documents/            # Persistent Document Readiness Tracker
├── components/
│   ├── ui/                   # 22 granular Shadcn/Radix UI primitives
│   ├── layout/               # Header, Footer, Mobile Drawer, ThemeToggle, LocaleToggle, WhatsAppFloat, BackToTop
│   ├── motion/               # PageTransition, FadeIn, StaggerGroup, ScrollProgress, CorridorMarquee
│   ├── shared/               # BrandLogo, Container, PageBanner, SectionHeader, VisualFrame, SocialLinksBar
│   └── skeletons/            # Reusable skeleton loader library
├── config/                   # site.ts, navigation.ts, translations.ts (BN + EN)
├── lib/                      # api-client.ts (Axios + Zod), query-keys.ts, utils.ts, formatters.ts
├── providers/                # AppProviders, QueryProvider, ThemeProvider, LocaleProvider
├── modules/                  # Flat Modular Monolith domain modules
│   ├── marketing/            # Landing sections, Contact repository, mutation & Server Action
│   ├── media/                # YouTube/Facebook videos, schema, repository & query hooks
│   ├── services/             # Services catalog, details view, schema, repository & hooks
│   ├── professions/          # Profession tracks, schema, repository & hooks
│   ├── destinations/         # Destination corridors, lazy Recharts chart, repository & hooks
│   ├── documents/            # Document checklist & Zustand persistent store
│   ├── cv-guide/             # @dnd-kit CV architecture studio
│   └── assessment/           # Zod + RHF readiness assessment form & Server Action
└── public/images/            # Editorial photography, founder portrait & vector visuals
```

---

## Getting Started

### Prerequisites
- Node.js `>= 20`
- npm `>= 10`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment template
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Next.js development server (Turbopack) |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint checks |
| `npx tsc --noEmit` | Runs strict TypeScript type-checking |

---

## Plug-and-Play Backend Integration

All UI components consume domain **TanStack Query / Mutation hooks** backed by **Repositories** and **Zod schemas**. To connect a live backend (NestJS, Express, Laravel, Django, FastAPI, Go, etc.) without changing any UI code, set one environment variable in `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/v1
```

Expected REST endpoints when `NEXT_PUBLIC_API_URL` is configured:
- `GET /services` & `GET /services/:slug`
- `GET /professions?sector=...`
- `GET /destinations`
- `GET /videos?platform=...`
- `POST /inquiries`

When `NEXT_PUBLIC_API_URL` is empty, all repositories automatically serve Zod-validated local data and Next.js Server Actions.

---

## Customization

- **Contact & Social Links**: Update `config/site.ts` (email, WhatsApp number, YouTube & Facebook URLs).
- **YouTube & Facebook Videos**: Add real video URLs and `youtubeEmbedId` values in `modules/media/data.ts`.
- **Bilingual Copy (`বাংলা` / `EN`)**: Edit `config/translations.ts`.

---

## Contact

- **Founder**: Abdur Rahman
- **Email**: [learn.abdurrahman@gmail.com](mailto:learn.abdurrahman@gmail.com)
- **WhatsApp**: [+880 1705-952160](https://wa.me/8801705952160)

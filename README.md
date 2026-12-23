# HELPER — Skilled Bangladeshi Manpower & Legal Global Careers

> **Independent Manpower & Global Career Guidance Platform**  
> Built by **Abdur Rahman** to help Bangladeshi doctors, nurses, engineers, IT specialists, and skilled workers find overseas jobs, prepare international CVs & legal documents, and apply directly abroad at minimal cost—**without brokers or agencies**—strengthening Bangladesh's economy through safe, ethical remittances.

---

## Core Mission & Transparency

- **100% Legal & Low-Cost**: Educating Bangladeshi applicants to follow official government and employer channels at published fees (`0 BDT` broker commission).
- **Worldwide Open Guidance**: No fixed country limit—step-by-step application and document workflows for **any country worldwide**.
- **Disclaimer**: **HELPER** is an independent career guidance platform and YouTube/Facebook educational hub. It is **not** a recruitment agency or government authority and never guarantees job offers or visas.

---

## Services & Platform Features

### Guidance Services (`/services` & `/services/[slug]`)
| Service | Focus |
| --- | --- |
| **International ATS CV** | Recruiter-ready ATS PDF/DOCX CVs & LinkedIn profiles for direct overseas applications |
| **e-Passport, PCC & BMET** | Self-apply legal guidance for Bangladeshi e-Passport, online Police Clearance & BMET clearance |
| **MOFA & Embassy Attestation** | Exact self-service sequence (Board → Ministry → MOFA → Target Embassy) without broker markups |
| **Doctors & Nurses Licensing** | BMDC/BNMC Good Standing, DataFlow PSV, OET/IELTS & direct hospital portal guidance |
| **Job Search & Direct Apply** | Finding genuine foreign vacancies, submitting directly & checking offer-letter authenticity |
| **Legal Work Visa Readiness** | Embassy visa checklists, BMET smart card & low-cost legal departure preparation |

### Website Pages & Free Interactive Tools
- **Home (`/`)**: Founder hero, core services showcase, featured videos, worldwide 4-step banner, founder profile teaser, and free interactive tools.
- **About (`/about`)**: Multi-image founder profile, 4 visual service pillars, 4-step workflow gallery, YouTube/Facebook creator spotlight, and interactive principles.
- **Services (`/services`)**: Asymmetric visual Bento gallery + **Broker Route vs. Legal Direct Route** comparison.
- **Professions (`/professions`)**: Editorial portrait gallery for Healthcare, Engineering, IT, Hospitality, and Skilled Trades.
- **Destinations (`/destinations`)**: Open-worldwide guidance banner, region-filtered destination gallery, and **"Any Country"** selector.
- **Videos (`/videos`)**: Cinematic YouTube & Facebook walkthrough studio with interactive chapter & takeaway modals.
- **Contact (`/contact`)**: Direct guidance inquiry form + instant WhatsApp & one-click copy desk.
- **Free Interactive Tools**:
  - **International CV Studio (`/cv-guide`)** — Drag-and-drop section ordering (`@dnd-kit`) + live ATS score.
  - **Legal Document & BMET Tracker (`/documents`)** — Persistent checklist (`Zustand`) with milestone progress.
  - **Global Readiness Check (`/assessment`)** — Quick personalized roadmap intake form.

---

## Design & Engineering Highlights

- **Bangladesh Flag Heritage Palette**: Solid, gradient-free editorial palette built on Bottle Green (`#006A4E`), Crimson Sun (`#D92638` / `#F42A41`), and Heritage Gold (`#C48B1C`) with full **Light & Dark Mode** parity and circular View Transition theme switching.
- **Bilingual (`বাংলা | EN`)**: Defaults to **Bangla (`bn`)** with instant switching persisted via Zustand (`useAppPreferencesStore`).
- **6-Device Responsive & High Performance**: Fluid layouts from `360px` mobile to `2xl` wide monitors, AVIF/WebP image optimization, package import tree-shaking, enterprise security headers, native 120Hz scrolling, and route-level `loading.tsx` skeletons.
- **Backend-Ready Data Layer**: Centralized `data/` directory, Axios + Zod validated `api-client.ts`, Repository pattern, and **TanStack Query v5** hooks.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js `16.5.3` (App Router, Turbopack, Cache Components), React `19.3`, TypeScript `5` |
| **UI & Styling** | Tailwind CSS `v4`, Radix UI Primitives, `lucide-react`, `framer-motion`, `vaul`, `sonner`, `next-themes` |
| **State & Data** | `@tanstack/react-query`, `axios`, `zod`, `zustand`, `react-hook-form`, `@hookform/resolvers`, `usehooks-ts` |
| **Interactive Tools** | `@dnd-kit/core`, `@dnd-kit/sortable`, `canvas-confetti`, `recharts`, `date-fns` |

---

## Architecture (Root-Level Modular Monolith)

```text
helper/
├── app/                # App Router pages, SEO (icon, OG image, sitemap, manifest) & loading.tsx
├── data/               # Single source of truth for all bilingual content & domain datasets
├── modules/            # Flat self-contained domain modules (types, schema, repository, hooks, UI)
│   ├── marketing/      # Hero, About, Founder sections, Free Tools, Legal vs Broker, Contact
│   ├── services/       # Services Bento catalog & dynamic /services/[slug] detail views
│   ├── professions/    # Profession tracks & sector filters
│   ├── destinations/   # Worldwide open-country guidance & regional gallery
│   ├── media/          # YouTube & Facebook video studio & detail modals
│   ├── cv-guide/       # Drag-and-drop ATS CV studio
│   ├── documents/      # Legal Document & BMET checklist tracker
│   └── assessment/     # Readiness assessment form
├── components/         # ui/ (Radix), layout/, motion/, shared/, skeletons/
├── stores/             # Zustand persisted stores (preferences, CV studio)
├── hooks/              # Shared React hooks (useMounted, useScrollPast, usehooks-ts)
├── lib/                # Axios + Zod API client, TanStack query keys, formatters, utils
├── config/             # site.ts, navigation.ts, translations.ts
├── providers/          # AppProviders, QueryProvider, ThemeProvider, LocaleProvider
└── public/images/      # Founder portrait, photography & bespoke vector visuals
```

---

## Getting Started

### Prerequisites
- Node.js `>= 20` & npm `>= 10`

### Local Development
```bash
npm install
cp .env.example .env.local   # Optional: configure NEXT_PUBLIC_API_URL
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Scripts
| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js Turbopack dev server |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Run production server |
| `npm run typecheck` | Run TypeScript (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm run verify` | Run `typecheck` + `lint` together |

---

## Connecting a Live Backend (Zero UI Changes)

Set one environment variable in `.env.local` to switch repositories from local Zod-validated data to your live REST API:

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/v1
```

---

## Contact

- **Founder**: Abdur Rahman
- **Email**: [learn.abdurrahman@gmail.com](mailto:learn.abdurrahman@gmail.com)
- **WhatsApp**: [+880 1705-952160](https://wa.me/8801705952160)

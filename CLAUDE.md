# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build (runs tsc + lint + page generation)
npm run lint     # ESLint
npx tsc --noEmit # type-check without emitting files
```

No test suite is configured yet (MVP phase).

## Stack

- **Next.js 16** (App Router, React 19, Turbopack)
- **Tailwind CSS v4** — config lives entirely in `app/globals.css` under `@theme inline`, not in a `tailwind.config.*` file
- **Supabase** (`@supabase/ssr`) for auth, database, and storage
- **Lucide React** for icons
- **`clsx` + `tailwind-merge`** via `lib/utils.ts` `cn()` helper

## Architecture

### Routing

All app pages live under the `app/(app)/` route group, which applies the shared shell layout (`app/(app)/layout.tsx`). The root `/` redirects to `/home`.

```
app/
  layout.tsx          — root: font variables, metadata
  page.tsx            — redirect → /home
  (app)/
    layout.tsx        — app shell: Sidebar + Topbar (desktop) + TabBar (mobile)
    home/page.tsx
    inbox/page.tsx
    tasks/page.tsx
    ideas/page.tsx
    reminders/page.tsx
    settings/page.tsx
    record/page.tsx   — full-screen overlay (z-50, fixed), dark-themed always
```

### Layout Shell

`(app)/layout.tsx` renders three layout components conditionally:
- `Sidebar` — `hidden md:flex`, 220 px, includes nav + tags + profile
- `Topbar` — `hidden md:block`, 60 px, search + capture button
- `TabBar` — `md:hidden`, fixed bottom, 5-tab pill with elevated center mic button

The `<main>` wrapper adds `pb-28 md:pb-0` to clear the mobile tab bar on all pages.

### Design System

All design tokens are CSS custom properties defined in `app/globals.css` under `@theme inline`. Never use hardcoded hex values in components — always reference tokens:

```
var(--color-primary)        /* #8FA968 sage green */
var(--color-background)     /* #ECE8DA cream */
var(--color-surface)        /* #F5EFE2 cream paper — cards */
var(--color-surface-raised) /* #FBF7EE — elevated surfaces, tab bar */
var(--color-surface-sunken) /* #E5DECB — inputs, sidebar bg */
var(--color-accent)         /* #E8773C warm orange */
var(--color-text-primary)   /* #2D1B0E deep cocoa */
var(--shadow-sm / --shadow-md / --shadow-lg)
var(--glow-primary / --glow-accent)
```

Font families: `var(--font-display)` = Sora (use class `font-display` for headings), `var(--font-ui)` = Inter (body default), `var(--font-serif)` = Fraunces (brand/italic moments), `var(--font-mono)` = JetBrains Mono (transcripts).

Animations defined as `@keyframes` in `globals.css`, exposed as utility classes: `animate-pulse-slow`, `animate-pulse-fast`, `animate-glow-breathe`, `animate-fade-up`, `animate-slide-up`.

### Shared Components

All reusable UI lives in `components/ui/`:

| Component | Purpose |
|---|---|
| `VoiceCard` | Primary content card — category emoji badge, title, body, tags, remind pill |
| `TagChip` | Colored pill tag — 8 preset `TagColor` values; `TAG_PALETTE` maps color → bg/fg |
| `Toggle` | On/off switch |
| `FilterPills` | Horizontal scrollable pill filter bar |
| `Segment` | Multi-option segmented control (e.g. Light / Dark / System) |
| `MurmurMark` | Brand SVG logo + wordmark |
| `Avatar` | Gradient initials circle |
| `MiniWaveform` | Seeded-random audio bar visualization |
| `EmptyState` | Centered icon + title + subtitle + optional CTA |
| `SettingsGroup` / `SettingsRow` | iOS-style settings list rows with toggles/chevrons |

### Supabase

Two client factories — use the right one per context:
- `lib/supabase/client.ts` — browser / Client Components
- `lib/supabase/server.ts` — Server Components and Route Handlers (async)

Database types: `types/database.ts`. Core tables: `items`, `tags`, `item_tags`, `profiles`. Item content is typed via `ItemCategory` (`"task" | "idea" | "reminder" | "inbox"`) and `TagColor`.

Required in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

### Key Patterns

- **Inline styles for brand tokens**: Tailwind utility classes handle layout/spacing; `style={{ ... }}` with CSS vars handles brand colors and shadows. This avoids Tailwind v4 arbitrary-value verbosity and keeps tokens as the single source of truth.
- **`"use client"` boundary**: pages with state or event handlers are Client Components. Static pages can remain Server Components.
- **No special Unicode in JSX string literals or attributes** — use plain ASCII or JSX expression containers `{'...'}` to avoid TypeScript JSX parser errors with curly quotes, arrows, and ellipses.
- **Record screen** (`/record`) is a `fixed inset-0 z-50` overlay that always renders with a dark forest-green background, independent of the app theme. It sits inside the `(app)` layout so the shell renders behind it.

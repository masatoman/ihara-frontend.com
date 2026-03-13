# CLAUDE.md

This file provides guidance for AI assistants working in this repository.

## Project Overview

**ihara-frontend.com** is a personal portfolio website for 井原誠斗 (Seito Ihara), a frontend engineer. The site's goal is direct client acquisition by showcasing development skills through realistic, fully-implemented portfolio demos.

- **Production URL**: https://ihara-frontend.com
- **Contact**: hello@ihara-frontend.com
- **Hosting**: Vercel (auto-deploys on push to main/master)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript (strict mode) |
| UI | React 19 |
| Styling | Tailwind CSS v3 |
| Fonts | Google Fonts – Inter |
| Deploy | Vercel |

No backend, no database, no authentication, no external APIs. All form submissions are mocked with `setTimeout`.

## Development Commands

```bash
npm run dev     # Start dev server (http://localhost:3000)
npm run build   # Production build
npm start       # Start production server
npm run lint    # Run ESLint
```

## Directory Structure

```
ihara-frontend.com/
├── docs/                        # Project planning docs (Japanese)
│   ├── overview.md
│   ├── site-structure.md
│   ├── tech-specs.md
│   └── progress.md
├── public/                      # Static assets
├── src/
│   └── app/                     # Next.js App Router
│       ├── layout.tsx            # Root layout (lang="ja", Inter font)
│       ├── page.tsx              # Home page
│       ├── globals.css           # Global styles + Tailwind directives
│       └── portfolio/
│           ├── page.tsx          # Portfolio index
│           ├── hair-salon-elegance/
│           │   ├── page.tsx
│           │   └── components/   # BookingForm, BeforeAfterGallery, ServicesList, ContactForm
│           ├── tech-solutions-inc/
│           │   ├── page.tsx
│           │   └── components/   # LanguageSwitcher, ServiceShowcase, CompanyInfo, ContactForm, NewsSection
│           └── task-manager-pro/
│               ├── page.tsx
│               └── components/   # Dashboard, TaskBoard, TaskCard, ProjectSelector, RealTimeIndicator
├── next.config.js                # reactStrictMode: true
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Routes

| Path | Description |
|---|---|
| `/` | Home — hero, services, contact CTA |
| `/portfolio` | Portfolio index listing all 3 projects |
| `/portfolio/hair-salon-elegance` | Beauty salon website demo |
| `/portfolio/tech-solutions-inc` | Corporate site with i18n (ja/en/zh) demo |
| `/portfolio/task-manager-pro` | Kanban task manager app demo |
| `/services` | Not yet implemented |
| `/contact` | Not yet implemented |

## Code Conventions

### File and Naming

- All pages: `src/app/<route>/page.tsx`
- All components: PascalCase filenames, e.g. `BookingForm.tsx`
- Components live in a `components/` subdirectory next to their parent `page.tsx`
- Import alias `@/*` maps to `./src/*`

### Components

- Use functional components only
- Add `'use client'` at the top for any component using hooks or browser APIs
- Server components (no directive) for static/layout-only pages
- TypeScript interfaces for all props and state objects

```typescript
// Typical client component pattern
'use client'

import { useState } from 'react'

interface MyProps {
  title: string
}

export default function MyComponent({ title }: MyProps) {
  const [value, setValue] = useState('')
  // ...
}
```

### State Management

- Local `useState` only — no Redux, Zustand, or Context API currently in use
- Form state is typed with an interface, initialized as a single state object
- Mock async operations with `await new Promise(resolve => setTimeout(resolve, 2000))`

### Styling

- Tailwind CSS utility classes only — no custom CSS except in `globals.css`
- Mobile-first responsive design: base styles for mobile, `md:` / `lg:` for larger screens
- Custom theme colors available globally:
  - `primary` → `#3B82F6` (blue)
  - `secondary` → `#10B981` (green)
- Hover/transition pattern: `hover:bg-blue-600 transition-colors`

### TypeScript

- `strict: true` is enabled — no implicit `any`
- All component props and state shapes must be typed with interfaces
- `isolatedModules: true` — avoid namespace imports

## Key Configuration Details

**`tsconfig.json`**
- Target: `es5`
- Module resolution: `bundler`
- Path alias: `@/*` → `./src/*`

**`tailwind.config.js`**
- Content scanned: `./src/**/*.{js,ts,jsx,tsx,mdx}`
- Extended colors: `primary`, `secondary`

**`next.config.js`**
- `reactStrictMode: true`

**`src/app/layout.tsx`**
- `lang="ja"` (Japanese)
- `suppressHydrationWarning={true}` on `<body>` (intentional, resolves hydration mismatch)

## Adding New Portfolio Projects

1. Create `src/app/portfolio/<project-slug>/page.tsx`
2. Create `src/app/portfolio/<project-slug>/components/` for sub-components
3. Add a card linking to the new project in `src/app/portfolio/page.tsx`

## What Does Not Exist (Do Not Assume)

- No testing framework (no Jest, Vitest, or Testing Library)
- No global state management library
- No backend or API routes
- No database
- No authentication
- No `.env` files needed (static site)
- No Storybook or component library
- No CSS Modules or styled-components

## Deployment

Vercel auto-deploys when code is pushed to the `main`/`master` branch on GitHub. No manual deploy steps needed.

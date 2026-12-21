# Md. Arafat Rahman — Professional Portfolio

A modern, premium, fully responsive personal portfolio website for **Md. Arafat Rahman**, a Diploma Engineer in Electronics Technology specializing in Industrial Automation and Embedded IoT Systems.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (subtle animations, reduced-motion aware)
- **Lucide React** (icons)
- **React Hook Form** (contact form validation)
- **PDFKit** (CV PDF generation script)

Frontend-only — no backend or database. The contact form opens the visitor's
default email app via a `mailto:` link (no fake submissions).

## Getting Started

Requirements: **Node.js 18.18+** (20+ recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script              | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the development server             |
| `npm run build`     | Production build                         |
| `npm run start`     | Serve the production build               |
| `npm run typecheck` | TypeScript type checking                 |
| `npm run generate:cv` | Regenerate `public/cv/arafat-rahman-cv.pdf` |

## Project Structure

```
app/
  layout.tsx          # Root layout: metadata, fonts, theme init, shell
  page.tsx            # Home page — composes all sections
  globals.css         # Tailwind base + design tokens/utilities
  not-found.tsx       # Professional 404 page
  icon.svg            # AR brand favicon
components/
  Navbar.tsx          # Sticky navbar + mobile drawer + active section
  Hero.tsx            # Hero section (intro, CTAs, profile frame)
  About.tsx           # About Me + highlight cards
  Highlights.tsx      # Professional highlights (dark section)
  Experience.tsx      # Vertical work-experience timeline
  Skills.tsx          # Technical expertise categories
  Projects.tsx        # Featured projects + details modal
  Education.tsx       # Academic cards
  Contact.tsx         # Contact info + validated form (mailto)
  Footer.tsx          # Footer
  ...                 # ThemeToggle, ScrollProgress, BackToTop, etc.
lib/
  data.ts             # Single source of truth for all CV content
public/
  cv/arafat-rahman-cv.pdf   # Downloadable CV
  images/projects/*.png     # Project technical illustrations
scripts/
  generate-cv.mjs     # Regenerates the CV PDF from lib data
```

## Profile Photograph

The hero renders the CV photograph from `public/images/profile.jpg`
(square, ≥ 800×800 recommended) when it exists. Until then it shows a
professional **AR monogram** placeholder — no synthetic portrait is ever
generated. To use the real photo:

```bash
cp /path/to/cv-photo.jpg public/images/profile.jpg
npm run build   # or restart the dev server
```

## Downloadable CV

The CV PDF at `public/cv/arafat-rahman-cv.pdf` is generated from the exact CV
information in the project brief. If any CV detail changes, edit
`scripts/generate-cv.mjs` and run `npm run generate:cv`.

## Deployment (Vercel)

**Option A — Git integration (recommended):**

1. Push this repository to GitHub.
2. In Vercel: *Add New Project* → import the repo.
3. Framework preset: **Next.js** — no custom build/output settings required.
4. Deploy. Every push to `main` redeploys automatically.

**Option B — Vercel CLI:**

```bash
npx vercel        # preview
npx vercel --prod # production
```

No environment variables are required.

## Features

- Sticky navbar with active-section indicator + mobile drawer
- Dark / light mode (persisted, system-aware)
- Scroll progress bar, back-to-top button, smooth scrolling
- Subtle Framer Motion animations (respect `prefers-reduced-motion`)
- Project details modal, responsive timeline & skill grids
- SEO metadata (Open Graph, Twitter), semantic HTML, accessible forms
- Professional 404 page, fully responsive from 320px up

---

© 2026 Md. Arafat Rahman. All Rights Reserved.

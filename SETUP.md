# SPACEGRID — Architecture & Technology Studio Website

A premium, bilingual (English + Bangla) Next.js 16 website for SPACEGRID, a multidisciplinary architecture & technology studio based in Dhaka, Bangladesh.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open http://localhost:3000
```

The site redirects `/` to `/en` (English, default). Switch to Bangla via the navbar language switcher (`EN | বাংলা`) or visit `/bn` directly.

## Production Build

```bash
npm run build    # builds with output: "standalone"
npm start        # serves the production build
```

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config)
- **next-intl** for bilingual EN/BN routing (`/en`, `/bn`)
- **framer-motion** for animations
- **lucide-react** for icons
- **react-hook-form** + **zod** for the contact form
- **Fonts:** Inter (English) + Hind Siliguri (Bangla) via `next/font/google`

## Brand Colors (extracted from the logo)

| Token | Value | Usage |
|---|---|---|
| Primary navy | `#001848` | Headings, dark sections, buttons |
| Secondary blue | `#4070B0` | Links, accents |
| Accent bright blue | `#5B9BD5` | Interactive states |
| Dark section bg | `#001233` | Hero, footer |
| Light tint | `#F7F9FC` | Section backgrounds |

## Project Structure

```
src/
  app/
    [locale]/          # EN + BN routes
      layout.tsx       # Root layout (fonts, navbar, footer, WhatsApp widget)
      page.tsx         # Home (15 sections)
      about/           # About page
      services/        # Services hub + 6 detail pages
      projects/        # Portfolio + dynamic [slug] pages
      products/        # Digital products + [slug] pages
      insights/        # Blog + [slug] pages
      contact/         # Contact form with conditional fields
    icon.png           # Favicon (auto-detected)
    globals.css        # Tailwind v4 design system
    sitemap.ts         # SEO sitemap
    robots.ts          # robots.txt
  components/
    layout/            # Navbar, Footer
    ui/                # Button, Card, Reveal, TiltCard, Magnetic, Marquee, etc.
    home/              # Hero, ServiceTicker, TestimonialsCarousel
    sections/          # InquiryCTA, ProcessSteps, PageHero
    cards/             # ServiceCard, ProjectCard, ProductCard, InsightCard
    explorers/         # ProjectsExplorer, ProductsExplorer, ContactForm
  data/                # Static typed data (projects, products, services, etc.)
  i18n/                # next-intl routing + request config
  messages/            # en.json + bn.json translation dictionaries
  lib/                 # Utils + motion helpers
  types/               # TypeScript interfaces
  middleware.ts        # Locale routing + root "/" rewrite to "/en"
```

## Pages

| Route | Description |
|---|---|
| `/en`, `/bn` | Home — hero, services, projects, products, process, stats, testimonials, insights, CTA |
| `/en/about`, `/bn/about` | Company story, vision, mission, values, team |
| `/en/services`, `/bn/services` | 6 services overview |
| `/en/services/[slug]` | Architecture, Interior, Exterior, Software, Web, Mobile |
| `/en/projects`, `/bn/projects` | Portfolio with filtering + search + lightbox |
| `/en/products`, `/bn/products` | Digital products with status badges |
| `/en/insights`, `/bn/insights` | Blog with categories + search |
| `/en/contact`, `/bn/contact` | Inquiry form with conditional fields per project type |

## Features

- **Bilingual:** Full English + Bangla translations (448 keys per language)
- **Animations:** Scroll progress bar, floating geometric shapes, word-by-word text reveals, magnetic buttons, 3D tilt cards, scrolling service ticker, WhatsApp chat widget
- **Responsive:** 320px to 1920px+, mobile hamburger menu
- **Accessible:** Semantic HTML, keyboard nav, focus states, `prefers-reduced-motion` respected
- **SEO:** Per-page metadata, Open Graph, sitemap with hreflang, robots.txt
- **Frontend-only:** No backend. Contact form simulates submission client-side. All data in static typed files.

## Customization

- **Projects/Products/Articles:** Edit `src/data/*.ts`
- **Translations:** Edit `src/messages/en.json` and `src/messages/bn.json`
- **Brand colors:** Edit `src/app/globals.css` (`@theme` block)
- **Logo:** Replace `public/spacegrid-logo.png` (original, for light backgrounds) and `public/spacegrid-logo-light.png` (light variant, for dark backgrounds)
- **WhatsApp number:** Edit `src/components/ui/WhatsAppWidget.tsx` (`WHATSAPP_NUMBER`)

## Deployment

The site is configured with `output: "standalone"` for easy deployment to any Node.js host (Vercel, ZCode Sites, Docker, etc.). See `next.config.ts`.

## Live Demo

The site is deployed at: https://spacegrid-cqtg.zai-ai.site

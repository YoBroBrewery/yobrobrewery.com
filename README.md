# Yo Bro Brewery Website

Official website for **Yo Bro Brewery**, an independent small-batch craft brewery based in Fountain Hills, Arizona, deployed at [www.yobrobrewery.com](https://www.yobrobrewery.com).

## Tech Stack

- **Runtime:** Node.js 24 LTS (pinned via `.nvmrc` and `package.json` `engines.node`)
- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with CSS-first `@theme inline` craft-brewery design tokens
- **Typography:** `Oswald` (display) & `Plus Jakarta Sans` (body) via `next/font/google`
- **Motion:** [Framer Motion](https://www.framer.com/motion/) wrapped in `<MotionConfig reducedMotion="user">`
- **Linting:** ESLint 9 Flat Config (`eslint.config.mjs`) with `eslint-config-next/core-web-vitals` & `eslint-config-next/typescript`
- **Images:** Optimized local `.webp` brewery photography served with Next.js Image Optimization (`AVIF` / `WebP`)

## Project Structure

```text
app/
  layout.tsx          # Root layout, fonts, SEO metadata, Brewery JSON-LD, skip link
  page.tsx            # Home page (split hero, featured brews, craft process, release updates)
  products/page.tsx   # Small-batch tap list & brewhouse gallery
  about/page.tsx      # Founding brewers (Server Component)
  not-found.tsx       # Custom 404 page
  globals.css         # Tailwind CSS v4 @theme tokens & craft surface utilities
  icon.svg            # Yo Bro Brewery brand mark
components/
  home/
    ReleaseUpdatesForm.tsx
  products/
    TapListExperience.tsx
  providers/
    MotionProvider.tsx
  ui/
    Navbar.tsx
    Footer.tsx
    StatusBadge.tsx
data/
  brewery.ts          # Centralized SITE_INFO, BEERS, GALLERY_PHOTOS, TEAM_MEMBERS, BREWING_PILLARS
public/               # Optimized .webp brewery & founder photography
```

## Local Development

Ensure you are running **Node.js 24+** (`nvm use`), then install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site locally.

## Quality Checks

```bash
npm run lint
npm run build
```

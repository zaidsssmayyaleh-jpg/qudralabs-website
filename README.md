# Qudra Labs · قدرة · capability

Marketing site for Qudra Labs — a founder-led AI consultancy based in Dallas, Texas, serving enterprise and government clients across the United States and the Arab world.

Live at: [qudralabs.ai](https://qudralabs.ai) · staging at [qudralabs-website.vercel.app](https://qudralabs-website.vercel.app)

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion + React View Transitions
- Deployed on Vercel

## Develop locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/                   Next.js App Router
  page.tsx             Home
  about/               About + founder
  services/            Practice pillars + engagement models
  contact/             Contact form
  privacy/, terms/     Legal
  layout.tsx           Root layout + nav/footer wrappers
  globals.css          Design tokens (OKLCH, Manrope, terracotta accent)

components/
  home/                Home page sections (hero, value-prop, services, artifact, cta)
  nav.tsx, footer.tsx  Persistent chrome
  reveal.tsx           Scroll-reveal animation primitives
  theme-*.tsx          Dark/light theme switching

lib/
  content.ts           All site copy as typed data (single source of truth)
  cn.ts                className utility
```

**Editing content**: the vast majority of changes happen in `lib/content.ts`. Components consume that data — they rarely need direct edits for copy changes.

## Deploy

Vercel auto-deploys on push to `main`. Preview deployments are auto-created for any feature branch.

# Nickel Monastic Education Centre Website

Bilingual website foundation built with Next.js App Router, TypeScript, Tailwind CSS, and `next-intl`.

## Requirements

- Node.js 22.12 or later
- npm

## Local development

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/my`; `/en` serves the English locale route.

Copy `.env.example` to `.env.local` when adding service configuration. Phase 1 does not require credentials. Keep `.env.local` out of version control.

## Checks

```powershell
npm run typecheck
npm run lint
npm run build
```

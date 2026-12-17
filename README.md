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

## Database

Set `DATABASE_URL` to Neon's pooled connection and `DATABASE_URL_UNPOOLED` to its direct connection. Runtime queries use the pooled URL; Prisma migrations use the direct URL.

The Prisma Client is generated during dependency installation; regenerate it with `npm run db:generate` after schema changes. Apply development migrations with `npm run db:migrate:dev`, deploy reviewed migrations with `npm run db:migrate:deploy`, and explicitly create the initial administrator with `npm run db:seed` after migrations.

The seed reads `INITIAL_ADMIN_EMAIL` and `INITIAL_ADMIN_PASSWORD` from `.env.local`. It requires a password of at least 12 characters, hashes it with Node.js scrypt, and creates an administrator only when that normalized email does not already exist; it never updates an existing account.

## Checks

```powershell
npm run typecheck
npm run lint
npm run build
```

# Repository Instructions

## Project and source of truth

- This repository specifies the Nickel Monastic Education Centre's bilingual public website and private admin panel. Read [`spec.md`](../spec.md) for product requirements, scope, data design, routes, acceptance criteria, and roadmap; do not restate or contradict it.
- The project is currently at the specification stage: there is no application source, package manifest, lockfile, or build/test configuration yet. Do not assume scripts or dependencies exist. Inspect the repository before implementation and use only commands supported by its actual files.
- Treat school-specific facts not supplied in `spec.md` as `TBD`. Do not invent addresses, contact details, history, translations, or other school content.
- `spec.html` is a visual companion to the specification, not an implementation source or requirements authority.

## Technical direction

- Follow the Next.js Starter Skill and current official documentation when implementing. Its package versions are a dated research snapshot, not permanent pins; verify stable releases, Node.js engines, and peer compatibility before setup or upgrades.
- Use Next.js App Router, TypeScript, PostgreSQL on Neon, Prisma, Tailwind CSS, `next-intl`, Auth.js, Cloudinary, Vercel, and GitHub as specified. Do not add a dependency or service without a concrete requirement.
- Use the current `create-next-app` defaults when creating the app. Keep TypeScript `strict` enabled. The full planned stack requires Node.js 22.12 or later; verify the current requirements before setup.
- Follow Next.js 16 conventions where applicable, including `proxy.ts` rather than older `middleware.ts` examples. Recheck the installed framework's conventions instead of copying outdated tutorials.
- Use Prisma 7 with aligned stable Prisma packages, its required driver adapter, and the current generated-client/ESM configuration. Use Neon's pooled URL for runtime queries and direct/unpooled URL for migrations.

## Architecture

- Default to React Server Components. Add Client Components only for browser APIs, local state, event handlers, or client-only UI. Keep client boundaries small and pass minimal serializable DTOs, never full Prisma records or secrets.
- Keep database reads and authorization-sensitive access in server-only modules. Fetch from the DAL directly in Server Components; do not call the app's own Route Handler just to reach its database.
- Use Server Actions for internal form mutations. Treat each action as a public network entry point: authenticate, authorize, validate on the server, perform the mutation, and revalidate affected paths or tags.
- Use Route Handlers for URL-based external integrations, webhooks, or endpoints such as Cloudinary upload authorization—not as a substitute for direct server-side data access.
- Use `next-intl` locale-prefixed routes with `my` as the default and `en` as the secondary locale. Keep UI dictionaries separate from database-backed school content. Preserve the current page and relevant query parameters when switching languages; set the document language correctly and keep Myanmar left-to-right.
- Myanmar content is required and English content optional. Fall back from missing English database content to Myanmar. Keep UI dictionary keys aligned and test parity; do not silently substitute English UI strings for missing Myanmar translations.
- Make public caching deliberate and revalidate after mutations. Never publicly cache personalized admin data. Check whether Cache Components are enabled and follow the installed Next.js version's caching model.
- Keep feature logic near its feature, shared infrastructure in `lib/`, and routes focused on composition. Avoid generic abstractions until repeated use justifies them.

## Coding and naming conventions

- Use strict TypeScript and explicit types at domain, form, and API boundaries. Avoid `any`, unsafe casts, and unvalidated external input.
- Use lowercase Next.js route directories and documented filenames such as `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, and `route.ts`.
- Use kebab-case for ordinary source filenames and folders, PascalCase for React components and types, and camelCase for functions, variables, and Prisma fields.
- Use singular PascalCase Prisma model names. Keep database constraints and indexes consistent with the requirements in `spec.md`.
- Follow the installed Tailwind version and generated project configuration; the current starter guidance uses Tailwind CSS v4. Add shadcn/ui components only as needed and keep generated code consistent with project conventions.
- Write accessible, responsive UI. Use semantic HTML, visible keyboard focus, labelled controls, useful validation and error states, and descriptive alt text for meaningful images. Verify Myanmar font licensing and rendering.
- Prefer small, focused changes that preserve existing conventions. Update directly related documentation when behavior or setup changes.

## Security and data handling

- Enforce authentication and authorization independently in every Server Action, protected Route Handler, and sensitive server-side data-access operation. A proxy, layout redirect, hidden link, or client-side check is never the sole security boundary.
- Use maintained Auth.js patterns, secure session cookies, password hashing, session expiry, generic login errors, and suitable rate limits. MVP has no public registration and starts with one administrator created by a secure, idempotent seed that never overwrites an existing account.
- Validate all input on the server, including lengths, enums, slugs, publication requirements, and media metadata. Sanitize or restrict rich text. Use transactions for related database mutations and surface failures explicitly.
- Keep database and Cloudinary modules server-only. Authorize and sign Cloudinary uploads on the server; validate file type and size; never expose `CLOUDINARY_API_SECRET` or commit credentials.
- Store Cloudinary public IDs with their database records. Define cleanup behavior for deleted images and albums; do not silently ignore failed cleanup. Do not log passwords, tokens, cookies, secrets, or sensitive database details.
- Keep `.env.local` out of version control. Document variable names with safe placeholders only; use `NEXT_PUBLIC_` solely for values intended to be visible to every browser user.

## Testing and validation

- Add focused tests for behavior introduced or fixed. Use Vitest for unit/component/server logic, React Testing Library for UI behavior, and Playwright for critical end-to-end flows when those tools are configured.
- Prioritize tests for locale switching and fallback, dictionary parity, publication filtering, server-side authorization, validation, unique slugs, category deletion constraints, upload restrictions, ordering, and cleanup.
- Before running commands, inspect the package manifest and existing scripts. Do not invent or report unconfigured commands as passing. Run the smallest relevant test/check first; run typecheck, lint, tests, and production build as applicable.
- In Next.js 16, lint is separate from `next build`; run the configured lint command independently. Report checks that could not be run and actual failures accurately.

## Development workflow

- Before editing, inspect relevant files, repository state, existing conventions, and applicable tests. Preserve unrelated work and never discard changes you did not make.
- Implement the requested scope only. Do not scaffold the application, install packages, create services/databases, or change configuration unless the task calls for it.
- For setup or dependency changes, verify current official documentation, stable package versions, Node.js requirements, and peer compatibility. Keep one package manager and its lockfile.
- Keep migrations controlled: use the direct Neon connection, review generated changes, and never run reset or destructive migration commands against production.
- Verify the exact requirement after editing, review the final diff, and summarize the files changed and checks run.

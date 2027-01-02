# Project Specification: Nickel Monastic Education Centre Website

**Document type:** Implementation-ready planning specification  
**Status:** MVP and future enhancements defined  
**Research date:** 2026-12-11  
**Primary architecture reference:** Next.js Starter Skill

---

## 1. Project Overview

### 1.1 Project Name

**Nickel Monastic Education Centre Website**

### 1.2 Project Purpose

Create a bilingual public website and protected administration system for a monastic education centre.

The public website will:

- Introduce the school.
- Present educational activities.
- Publish announcements and events.
- Showcase school photos.
- Provide contact information.
- Support Myanmar and English visitors.

The administration panel will allow authorized staff to manage content without editing source code.

### 1.3 Target Users

- Parents and guardians
- Current and prospective students
- Alumni
- Teachers and school staff
- General public
- School administrators

### 1.4 Supported Languages

- **Primary:** Myanmar
- **Secondary:** English
- Locale codes:
  - `my` — Myanmar
  - `en` — English

### 1.5 Language Strategy

- Use locale-prefixed routes:
  - `/my/...`
  - `/en/...`
- Myanmar is the default locale.
- `/` may redirect to `/my`.
- UI translations must exist in both dictionaries.
- Activity, category, album, and image content is stored as localized database fields.
- Myanmar content fields are required.
- English content fields are optional.
- Missing English content must fall back to Myanmar content.
- Missing UI dictionary keys must be detected by tests or a dictionary validation script.
- The route locale determines the active language.
- The language switcher must preserve the equivalent current route and relevant search parameters.

---

## 2. Goals and Scope

### 2.1 Goals

| Goal | Success Measure |
|---|---|
| Inform visitors | Public pages present complete, approved school information |
| Publish activities | Administrators can create, edit, publish, and remove activities |
| Display media | Published albums and activity images render reliably |
| Support bilingual use | Myanmar and English routes operate consistently |
| Secure administration | Unauthorized users cannot access protected operations |
| Improve discoverability | Pages include metadata, sitemap, robots configuration, and crawlable URLs |
| Reduce maintenance | Editors can manage content without source-code changes |

### 2.2 MVP Scope

- Public home, about, activities, gallery, and contact pages
- Activity detail and gallery album detail pages
- Admin login and logout
- Protected admin dashboard
- Activity management
- Category management
- Gallery album and image management
- Cloudinary image uploads
- Myanmar and English content fields
- Responsive and accessible layouts
- Localized metadata
- Vitest and Playwright testing
- Vercel production deployment

### 2.3 Future Enhancements

- Event calendar
- Admissions forms
- Search across website content
- Staff profiles
- Student or parent portal
- Alumni registration
- Newsletter or school notices
- Multiple administrator roles
- Audit logs
- Scheduled publishing
- Full-text search
- Email or push notifications

---

## 3. User Types and Permissions

### 3.1 Roles

| Role | Permissions |
|---|---|
| Visitor | View published content |
| Administrator | Manage activities, categories, galleries, and images |

MVP does not require public registration or additional administrator roles.

### 3.2 Permission Matrix

| Operation | Visitor | Administrator |
|---|---:|---:|
| View published activities | Yes | Yes |
| View drafts | No | Yes |
| Create activities | No | Yes |
| Edit activities | No | Yes |
| Publish activities | No | Yes |
| Delete activities | No | Yes |
| Manage categories | No | Yes |
| Manage galleries | No | Yes |
| Upload/delete images | No | Yes |
| Access admin dashboard | No | Yes |

### 3.3 Initial Administrator

- One initial administrator may be created through a secure seed process.
- The password must come from an environment variable or secure setup prompt.
- The password must never be committed to source control.
- The seed process must be idempotent.
- The seed must not overwrite an existing account.
- No public registration endpoint is permitted in MVP.

---

## 4. Functional Requirements

### 4.1 Public Website

#### FR-PUB-01: Home Page

Routes:

- `/my`
- `/en`

Requirements:

- School introduction and hero section
- Short school background
- Featured activities
- Latest published activities
- Gallery preview
- Contact call-to-action
- Localized footer
- Loading and error states
- Responsive homepage layout: on mobile, stack the About content and show one-column featured cards and a two-column gallery whose first image spans both columns; at 768–1023px, retain page gutters, stack the About image and copy, show two-column featured cards and a two-column gallery with the first image spanning the row, and keep footer columns fluid; from 1024px, use two-column About, three-column featured cards and gallery, with the existing wider spacing applied at larger desktop widths.

Acceptance criteria:

- Visitors see only published content.
- Missing English content falls back to Myanmar content.
- Public users cannot access drafts.
- Mobile, tablet, and desktop layouts remain usable.
- Images include dimensions and meaningful alternative text.

#### FR-PUB-02: About Page

Routes:

- `/my/about`
- `/en/about`

Requirements:

- School history and background
- Mission and vision
- Founder and Principal/Head-of-School section immediately after the mission and vision section
- Founder and Principal/Head-of-School profiles with localized names, role titles, and biographies
- Optional profile image for the founder and principal/head of school
- Educational approach
- School strengths and facilities

Acceptance criteria:

- The founder and Principal/Head-of-School section appears directly after mission and vision.
- Myanmar profile names, role titles, and biographies are supported.
- English profile names, role titles, and biographies are optional and fall back to Myanmar content.
- Missing founder or principal/head-of-school facts remain `TBD` and are not invented.
- Profile images, when provided, include dimensions and meaningful localized alternative text.

Unknown facts must be marked `TBD` in the content backlog and must not be invented.

#### FR-PUB-03: Activities Listing

Routes:

- `/my/activities`
- `/en/activities`

Requirements:

- Display published activities only.
- Filter by category.
- Optional search by title.
- Paginate with a maximum MVP page size of 12.
- Display cover image, localized title, category, and event date.
- Order by event date descending, with `createdAt` as a deterministic tie-breaker.

Acceptance criteria:

- Invalid page numbers produce a safe 404 or redirect.
- Category filters reference existing categories.
- Missing optional fields do not prevent the listing from rendering.

#### FR-PUB-04: Activity Detail

Routes:

- `/my/activities/[slug]`
- `/en/activities/[slug]`

Requirements:

- Localized title
- Category
- Event date
- Participants or grade level
- Detailed description
- Activity photos
- Related activities when appropriate

Acceptance criteria:

- Unpublished or nonexistent activities return 404.
- Missing English fields fall back to Myanmar.

#### FR-PUB-05: Gallery Listing

Routes:

- `/my/gallery`
- `/en/gallery`

Requirements:

- Display published albums only.
- Organize by event or category.
- Display cover image and localized title.
- Paginate large album collections.
- Use responsive image delivery.

#### FR-PUB-06: Gallery Album Detail

Route pattern:

- `/[locale]/gallery/[slug]`

Requirements:

- Album title and description
- Ordered image list
- Localized image captions
- Keyboard-accessible navigation
- Responsive image loading

#### FR-PUB-07: Contact Page

Routes:

- `/my/contact`
- `/en/contact`

Requirements:

- Address
- Phone number
- Email address, if available
- Google Maps link or embedded map
- Localized labels

Unknown contact information must remain `TBD`.

### 4.2 Admin Panel

#### FR-ADM-01: Authentication

Routes:

- `/my/admin/login`
- `/en/admin/login`

Requirements:

- Credential-based administrator login
- Logout
- Protected admin routes
- Session expiration
- Login throttling
- Generic authentication error messages
- No public account registration

Acceptance criteria:

- Invalid credentials do not reveal whether an account exists.
- Direct access to protected routes redirects or receives an authorization error.
- Logout invalidates authenticated server/session state.

#### FR-ADM-02: Dashboard

Routes:

- `/my/admin/dashboard`
- `/en/admin/dashboard`

Requirements:

- Published activity count
- Draft activity count
- Category count
- Gallery album count
- Total image count across activity and gallery images
- Shortcuts to create and manage content
- The five most recently created activities, with localized title, publication status, and creation date
- A localized empty state when there are no activities

Current implementation behavior:

- Counts include all categories, gallery albums, and image records regardless of active or publication status; activity counts are split by `PUBLISHED` and `DRAFT`.
- English recent-activity titles fall back to the Myanmar title when an English title is missing.
- Shortcuts link to activity creation and management, category management, and gallery management. Category and gallery destinations remain dependent on their respective management routes being implemented.

#### FR-ADM-03: Activity Management

Requirements:

- Create, edit, publish, unpublish, and delete activities
- Save drafts
- Assign categories
- Upload a cover image
- Upload multiple activity images
- Manage Myanmar and English fields
- Use plain-text descriptions with line and paragraph breaks only; no rich-text editor is included in the MVP.
- Set event date, participants, and grade level
- Mark activities as featured
- Generate and validate unique slugs
- Confirm destructive actions

Publication validation:

- Myanmar title is required.
- Myanmar description is required.
- Slug must be valid and unique.
- `eventDate` is optional for `DRAFT` activities and required for `PUBLISHED` activities.
- When provided, `eventDate` must be valid.
- A draft may contain incomplete optional fields.
- Activity image count is limited to 10 total, including the cover image.

#### FR-ADM-04: Category Management

Requirements:

- Create, edit, and delete categories
- Myanmar name is required
- English name is optional
- Slug is unique
- Prevent deletion when activities use the category

If deletion is prohibited, return a clear error and the number of dependent activities.

#### FR-ADM-05: Gallery Management

Requirements:

- Create, edit, publish, unpublish, and delete albums
- Upload multiple images
- Edit localized captions
- Reorder images
- Set cover image
- Use plain-text descriptions with line and paragraph breaks only; no rich-text editor is included in the MVP.
- Remove images
- Confirm destructive actions

Acceptance criteria:

- Myanmar album title is required.
- Unpublished albums are not public.
- Each album may contain at most 40 images.
- Deleting an album defines and executes media cleanup behavior.

---

## 5. Non-Functional Requirements

### 5.1 Security

- HTTPS-only production traffic
- Secure, HttpOnly, SameSite session cookies
- Least-privilege database credentials
- Server-side authorization at every sensitive boundary
- Server-side input validation
- Password hashing
- CSRF protection or framework-compatible protection
- Login and upload rate limiting
- Secret environment variables
- No secrets in browser JavaScript or source control
- Security headers
- Errors that do not expose stack traces or internal identifiers

### 5.2 Performance

- Public listings are paginated.
- Public pages avoid N+1 database queries.
- Images use responsive delivery and appropriate loading priorities.
- Public caching is explicit.
- Admin views are not publicly cached.
- Database queries are bounded and indexed.

Acceptance criteria:

- Initial public listing page contains no more than 12 records.
- Images use WebP or AVIF where supported.
- Public pages load no unbounded image collections.

### 5.3 Responsive Design

- Mobile: at least 320px width
- Tablet: approximately 768px width
- Desktop: approximately 1280px width and wider
- Navigation must not overlap content.
- Tables must convert to cards or safe layouts on narrow screens.
- Images must not overflow containers.

### 5.4 Accessibility

- Target WCAG 2.2 AA
- Semantic HTML
- Visible keyboard focus
- Descriptive labels
- Form validation messages
- Alt text for meaningful images
- Empty alt text for decorative images
- Keyboard-operable dialogs and menus
- Correct document language
- Valid heading hierarchy
- Reduced-motion support
- Load `Noto Sans Myanmar` with `next/font/google`, followed by `"Myanmar Text"`, `"Padauk"`, and `sans-serif` fallbacks.
- Set body line height for Myanmar readability to approximately `1.8`, within `1.75–1.9`, and verify rendering.

### 5.5 SEO

- Localized titles and descriptions
- Open Graph metadata
- Canonical URLs
- Alternate-language metadata
- `sitemap.xml`
- `robots.txt`
- Stable slugs
- Correct 404 handling
- Crawlable locale URLs

### 5.6 Maintainability

- Feature-oriented organization
- Server-only infrastructure modules
- Explicit validation schemas
- Typed database models
- Reusable layout components
- No duplicated authorization logic
- Clear scripts for linting, testing, migrations, and deployment
- Use server-side structured logging and Vercel logs, and use Sentry's free tier for error monitoring through `LOGGING_DSN`.
- Meaningful logs must not contain secrets or personal data.

### 5.7 Reliability

- Database constraints match application validation.
- Multi-record mutations use transactions.
- Upload metadata is stored only after successful upload.
- Orphaned Cloudinary resources are handled intentionally.
- Unexpected failures are reported to Sentry and logged through server-side structured logging and Vercel logs without leaking sensitive details.

---

## 6. Page and Route Specification

| Route | Audience | Rendering | Purpose |
|---|---|---|---|
| `/[locale]` | Public | Server | Home |
| `/[locale]/about` | Public | Server | School information |
| `/[locale]/activities` | Public | Server | Activity listing |
| `/[locale]/activities/[slug]` | Public | Server | Activity detail |
| `/[locale]/gallery` | Public | Server | Album listing |
| `/[locale]/gallery/[slug]` | Public | Server | Album detail |
| `/[locale]/contact` | Public | Server | Contact information |
| `/[locale]/admin/login` | Visitor/Admin | Server/Client | Authentication |
| `/[locale]/admin/dashboard` | Admin | Server | Dashboard |
| `/[locale]/admin/activities` | Admin | Server/Client | Activity management |
| `/[locale]/admin/categories` | Admin | Server/Client | Category management |
| `/[locale]/admin/gallery` | Admin | Server/Client | Gallery management |

Each route should provide appropriate loading, error, and not-found behavior.

### Layout Responsibilities

- `app/[locale]/layout.tsx` is the shared locale-level root layout only. It sets the document language and locale configuration; it must not include the Public Header, Public Footer, or Admin navigation.
- `app/[locale]/(public)/layout.tsx` is the layout for Public pages. It contains the Public Header, rendered page content, and Public Footer.
- `app/[locale]/admin/(protected)/layout.tsx` is the layout for protected Admin pages. It contains the Admin Sidebar, Admin Topbar, and rendered page content.
- `app/[locale]/admin/login/page.tsx` is not nested under `admin/(protected)` and must not use the protected Admin layout.

---

## 7. Admin Panel Specification

### 7.1 Layout

- Protected Admin pages use `admin/(protected)/layout.tsx` with an Admin Sidebar and Admin Topbar.
- Admin Sidebar navigation must include a `View Public Website` link to `/${locale}`, preserving the active locale.
- Admin login must be rendered independently of the protected Admin layout.
- Clear page titles
- Breadcrumb or back navigation
- Accessible form controls
- Success and error notifications
- Confirmation dialogs for deletion
- Mobile navigation

### 7.2 Activity Form

Fields:

- Myanmar title
- English title
- Myanmar description
- English description
- Slug
- Category
- Event date
- Participants or grade level
- Featured status
- Publish status
- Cover image
- Additional images

### 7.3 Category Form

Fields:

- Myanmar name
- English name
- Slug

### 7.4 Gallery Form

Fields:

- Myanmar title
- English title
- Myanmar description
- English description
- Slug
- Published status
- Cover image
- Images
- Captions
- Image order

---

## 8. Database Design and ERD

### 8.1 AdminUser

Purpose: Store authenticated administrator accounts.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | UUID | Yes | Primary key |
| `name` | String | No | Display name |
| `email` | String | Yes | Unique, normalized |
| `passwordHash` | String | Yes | Never store plaintext |
| `role` | Enum | Yes | MVP: `ADMIN` |
| `isActive` | Boolean | Yes | Default true |
| `createdAt` | DateTime | Yes | |
| `updatedAt` | DateTime | Yes | |

Indexes:

- Unique index on `email`
- Index on `isActive`

Relationships:

- Creates many activities
- Creates many gallery albums

Delete behavior:

- Deactivate rather than hard-delete accounts that own content.

### 8.2 ActivityCategory

Purpose: Categorize activities.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | UUID | Yes | Primary key |
| `nameMy` | String | Yes | Myanmar name |
| `nameEn` | String | No | English name |
| `slug` | String | Yes | Unique |
| `isActive` | Boolean | Yes | Default true |
| `createdAt` | DateTime | Yes | |
| `updatedAt` | DateTime | Yes | |

Indexes:

- Unique index on `slug`
- Index on `isActive`

Delete behavior:

- Restrict deletion while activities reference the category.

### 8.3 Activity

Purpose: Store activities and school events.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | UUID | Yes | |
| `titleMy` | String | Yes | |
| `titleEn` | String | No | |
| `slug` | String | Yes | Unique |
| `descriptionMy` | Text | Yes for publish; plain text with line/paragraph breaks only | |
| `descriptionEn` | Text | No; plain text with line/paragraph breaks only | |
| `summaryMy` | String | No | |
| `summaryEn` | String | No | |
| `eventDate` | DateTime | Optional for `DRAFT`; required for `PUBLISHED` | |
| `participants` | String | No | |
| `gradeLevel` | String | No | Grade or learner group |
| `status` | Enum | Yes | `DRAFT` or `PUBLISHED` |
| `isFeatured` | Boolean | Yes | Default false |
| `categoryId` | Foreign key | Yes | MVP decision |
| `coverImageId` | Foreign key | No | |
| `createdById` | Foreign key | Yes | AdminUser |
| `publishedAt` | DateTime | No | Set on first publish |
| `createdAt` | DateTime | Yes | |
| `updatedAt` | DateTime | Yes | |

Indexes:

- Unique index on `slug`
- Index on `status`
- Index on `eventDate`
- Compound index on `status, eventDate`
- Compound index on `status, isFeatured`
- Indexes on `categoryId` and `createdById`

Delete behavior:

- Cascade delete activity images.
- Cloudinary cleanup follows database deletion.

### 8.4 ActivityImage

Purpose: Store images belonging to an activity.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | UUID | Yes | |
| `activityId` | Foreign key | Yes | |
| `publicId` | String | Yes | Unique Cloudinary public ID |
| `assetId` | String | No | Cloudinary asset ID |
| `secureUrl` | String | No | Optional stored URL |
| `altTextMy` | String | No | |
| `altTextEn` | String | No | |
| `captionMy` | String | No | |
| `captionEn` | String | No | |
| `width` | Integer | No | |
| `height` | Integer | No | |
| `format` | String | No | |
| `sortOrder` | Integer | Yes | Default zero |
| `createdAt` | DateTime | Yes | |

Indexes:

- Unique index on `publicId`
- Compound index on `activityId, sortOrder`
- Enforce a maximum of 10 images per activity, counting the cover image.

### 8.5 GalleryAlbum

Purpose: Group school or event photos.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | UUID | Yes | |
| `titleMy` | String | Yes | |
| `titleEn` | String | No | |
| `slug` | String | Yes | Unique |
| `descriptionMy` | Text | No; plain text with line/paragraph breaks only | |
| `descriptionEn` | Text | No; plain text with line/paragraph breaks only | |
| `status` | Enum | Yes | `DRAFT` or `PUBLISHED` |
| `coverImageId` | Foreign key | No | |
| `categoryId` | Foreign key | No | |
| `createdById` | Foreign key | Yes | |
| `publishedAt` | DateTime | No | |
| `createdAt` | DateTime | Yes | |
| `updatedAt` | DateTime | Yes | |

Indexes:

- Unique index on `slug`
- Compound index on `status, publishedAt`
- Indexes on `categoryId` and `createdById`

### 8.6 GalleryImage

Purpose: Store ordered images in a gallery album.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | UUID | Yes | |
| `albumId` | Foreign key | Yes | |
| `publicId` | String | Yes | Unique |
| `assetId` | String | No | |
| `secureUrl` | String | No | |
| `altTextMy` | String | No | |
| `altTextEn` | String | No | |
| `captionMy` | String | No | |
| `captionEn` | String | No | |
| `width` | Integer | No | |
| `height` | Integer | No | |
| `format` | String | No | |
| `sortOrder` | Integer | Yes | |
| `createdAt` | DateTime | Yes | |

Indexes:

- Unique index on `publicId`
- Compound index on `albumId, sortOrder`
- Enforce a maximum of 40 images per album.

### 8.7 ERD

```mermaid
erDiagram
    AdminUser ||--o{ Activity : creates
    AdminUser ||--o{ GalleryAlbum : creates
    ActivityCategory ||--o{ Activity : categorizes
    ActivityCategory ||--o{ GalleryAlbum : optionallyCategorizes
    Activity ||--o{ ActivityImage : contains
    GalleryAlbum ||--o{ GalleryImage : contains
    Activity o|--o| ActivityImage : hasCover
    GalleryAlbum o|--o| GalleryImage : hasCover

    AdminUser {
        uuid id PK
        string email UK
        string passwordHash
        enum role
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }

    ActivityCategory {
        uuid id PK
        string nameMy
        string nameEn
        string slug UK
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }

    Activity {
        uuid id PK
        string titleMy
        string titleEn
        string slug UK
        text descriptionMy
        text descriptionEn
        datetime eventDate
        string participants
        enum status
        boolean isFeatured
        uuid categoryId FK
        uuid coverImageId FK
        uuid createdById FK
        datetime publishedAt
        datetime createdAt
        datetime updatedAt
    }

    ActivityImage {
        uuid id PK
        uuid activityId FK
        string publicId UK
        integer sortOrder
        datetime createdAt
    }

    GalleryAlbum {
        uuid id PK
        string titleMy
        string titleEn
        string slug UK
        enum status
        uuid coverImageId FK
        uuid createdById FK
        datetime publishedAt
        datetime createdAt
        datetime updatedAt
    }

    GalleryImage {
        uuid id PK
        uuid albumId FK
        string publicId UK
        integer sortOrder
        datetime createdAt
    }
```

---

## 9. Application Architecture

### 9.1 Architectural Approach

- Next.js App Router
- React Server Components by default
- Server-only database and authorization modules
- Feature-based organization
- `next-intl` for locale routing and UI dictionaries
- Prisma for database access
- Neon for PostgreSQL hosting
- Auth.js for authentication
- Cloudinary for media
- Server Actions for internal mutations
- Route Handlers only for external integrations or webhooks

### 9.2 Server Components

Server Components will:

- Compose page layouts.
- Read public or protected database data.
- Generate metadata.
- Return minimal serializable data to Client Components.

### 9.3 Client Components

Client Components will be limited to:

- Interactive forms
- Language switcher
- Image upload UI
- Gallery lightbox
- Sortable image lists
- Confirmation dialogs
- Interactive navigation

### 9.4 Server Actions

Server Actions will handle:

- Activity mutations
- Category mutations
- Gallery mutations
- Image metadata mutations
- Publish/unpublish operations
- Logout

Every action must independently:

- Authenticate the administrator
- Authorize the operation
- Validate input
- Mutate with parameterized Prisma operations
- Revalidate affected routes
- Return typed validation or operation errors

### 9.5 Route Handlers

Route Handlers may be used for:

- Cloudinary signed-upload authorization
- Cloudinary webhooks
- External integration endpoints
- Health checks

Route Handlers must not be used merely to proxy ordinary database reads from Server Components.

---

## 10. Folder Structure

```text
src/
  i18n/
    navigation.ts
    request.ts
    routing.ts
  proxy.ts
  app/
    globals.css
    sitemap.ts
    robots.ts
    api/
      cloudinary/
        route.ts
    [locale]/
      layout.tsx
      not-found.tsx
      (public)/
        layout.tsx
        page.tsx
        about/page.tsx
        activities/
          page.tsx
          [slug]/page.tsx
        gallery/
          page.tsx
          [slug]/page.tsx
        contact/page.tsx
      admin/
        login/page.tsx
        (protected)/
          layout.tsx
          dashboard/page.tsx
          activities/
            page.tsx
            new/page.tsx
            [id]/page.tsx
          categories/page.tsx
          gallery/page.tsx
  components/
    layout/
    ui/
  features/
    activities/
      actions/
      components/
      queries/
      validation/
    categories/
      actions/
      components/
      queries/
      validation/
    gallery/
      actions/
      components/
      queries/
      validation/
  lib/
    auth/
    cloudinary/
    db/
    validation/
    utils/
messages/
  en.json
  my.json
prisma/
  schema.prisma
  migrations/
prisma.config.ts
```

### Folder Responsibilities

| Path | Responsibility |
|---|---|
| `app/[locale]` | Locale-aware routing |
| `app/[locale]/layout.tsx` | Root layout for locale-prefixed pages; sets the document language and locale setup without Public or Admin chrome |
| `app/[locale]/(public)/layout.tsx` | Public layout containing Public Header, page content, and Public Footer |
| `app/[locale]/(public)` | Public website routes |
| `app/[locale]/admin/login/page.tsx` | Standalone administrator login page; does not use the protected Admin layout |
| `app/[locale]/admin/(protected)/layout.tsx` | Protected Admin layout containing Admin Sidebar, Admin Topbar, and page content |
| `app/[locale]/admin/(protected)` | Protected administrator routes |
| `features/*` | Feature queries, actions, UI, and validation |
| `components/layout` | Navigation and footer |
| `components/ui` | Reusable UI components |
| `lib/auth` | Authentication and authorization helpers |
| `lib/db` | Prisma client and database helpers |
| `lib/cloudinary` | Signed upload and cleanup helpers |
| `lib/validation` | Shared validation utilities |
| `messages` | UI-only translations |
| `prisma` | Database schema and migrations |

---

## 11. UI/UX Guidelines

### Visual Direction

- Clean and respectful
- Professional and educational
- Warm neutral palette
- Accessible contrast
- Minimal decorative effects
- Strong Myanmar readability
- Consistent and restrained spacing

### Typography

- Load `Noto Sans Myanmar` via `next/font/google`.
- Use `"Myanmar Text", "Padauk", sans-serif` as the CSS fallback stack.
- Set body line height to approximately `1.8` (acceptable range `1.75–1.9`).
- Confirm Burmese shaping in target browsers.
- Keep Myanmar text left-to-right.

### Key Sections

**Home**

- Header and language switcher
- Hero
- School introduction
- Featured activities
- Latest activities
- Gallery preview
- Contact call-to-action
- Footer

**About**

- Breadcrumb or page heading
- School history and background
- Mission and vision
- Founder and Principal/Head-of-School profiles
- Educational approach
- School strengths and facilities
- Contact call-to-action

**Activities**

- Breadcrumb
- Category filter
- Pagination
- Activity cards
- Empty state

**Gallery**

- Album cards
- Album cover
- Captioned image grid
- Accessible detail view

**Admin**

- Consistent title and navigation
- Status badges
- Save and publish actions
- Confirmation dialogs
- Inline validation
- Empty, loading, and error states

---

## 12. Security Requirements

### Authentication

- Use maintained Auth.js integration.
- Hash passwords with Argon2id or an equivalent maintained approach.
- Configure session expiration.
- Use secure cookies.
- Do not log credentials or session tokens.

### Authorization

- Route protection is a convenience, not authorization.
- Verify authentication in every Server Action.
- Verify authentication and role in every protected Route Handler.
- Verify authorization in protected server-side data-access operations.
- Never rely only on hidden links or layouts.

### Input Validation

- Validate all form and action input on the server.
- Enforce maximum lengths.
- Validate enum values.
- Normalize slugs.
- Reject unexpected fields where practical.
- Prevent HTML injection and cross-site scripting.

### File Upload Security

- Verify administrator authorization before issuing signed uploads.
- Never expose `CLOUDINARY_API_SECRET`.
- Restrict file type and size.
- Validate actual image content where practical.
- Use dedicated Cloudinary folders.
- Store public IDs only after server validation.

### Environment Security

- `.env.local` must be ignored by Git.
- `.env.example` must contain names and safe placeholders only.
- Vercel must receive environment-specific secrets.
- Logs must not include passwords, cookies, or API secrets.

---

## 13. Image Management Strategy

### Upload Workflow

1. Administrator selects an image.
2. Browser requests signed configuration from the server.
3. Server verifies administrator authorization.
4. Server validates folder and upload policy.
5. Image uploads to Cloudinary.
6. Browser receives the upload response.
7. Server validates public ID and image metadata.
8. Prisma stores the public ID and optional dimensions.
9. Affected routes are revalidated.

### Validation

| Setting | Proposed MVP Value |
|---|---:|
| Maximum image size | 5 MB |
| Allowed formats | JPEG, PNG, WebP |
| Maximum gallery images per album | 40 (within the 30–50 range) |
| Maximum activity images, including cover | 10 |

Actual limits must be checked against the selected Cloudinary plan.

### Storage and Deletion

- Store Cloudinary public IDs in PostgreSQL.
- Limit each Activity to 10 total images, including its cover, and each Gallery Album to 40 images.
- Do not store API secrets in database records.
- Do not delete source assets before database operations succeed.
- Deleting database records must trigger or queue Cloudinary cleanup.
- Failed cleanup must be logged or retried.

### Delivery

- Use `next/image` or the Cloudinary Next.js SDK.
- Use responsive sizes.
- Generate localized alternative text.
- Lazy-load lower-priority images.
- Use localized fallbacks for missing alternative text.

---

## 14. Testing Strategy

### Unit Testing

Use Vitest for:

- Slug normalization
- Translation fallback
- Date formatting
- Validation schemas
- Authorization helpers
- DTO mapping
- Translation dictionary key parity

### Component Testing

Use React Testing Library for:

- Language switcher
- Navigation
- Form error display
- Activity cards
- Gallery cards
- Empty states

### Server Logic Testing

Test:

- Protected actions reject anonymous users.
- Protected actions reject non-admin users.
- Draft content is not public.
- Duplicate slugs are rejected.
- Category deletion is restricted while in use.
- Publish operations enforce required fields.
- A draft can be saved without `eventDate`, but publishing without it is rejected.
- Database transactions roll back on failure.

### Authentication Testing

Test:

- Valid login
- Invalid login
- Inactive account
- Session expiration
- Logout
- Direct protected-route access
- Login rate limiting

### Image Testing

Test:

- Unauthorized upload rejection
- Unsupported MIME rejection
- Files larger than 5 MB are rejected.
- Activities cannot exceed 10 images total, including the cover.
- Gallery albums cannot exceed 40 images.
- Public ID validation
- Image ordering
- Orphan cleanup behavior

### End-to-End Testing

Use Playwright for:

- Nested-route language switching
- Public activity navigation
- Public gallery navigation
- Login and dashboard access
- Create and publish activity
- Create category
- Duplicate slug rejection
- Create and publish album
- Upload and reorder images
- Logout
- Mobile and desktop rendering

---

## 15. Development Roadmap

### Phase 1: Project Foundation

**Objectives:** Establish the Next.js foundation.

**Tasks:**

- Create App Router project.
- Configure TypeScript, Tailwind CSS, and ESLint.
- Configure locale routes.
- Create environment template.
- Create base layout.

**Deliverables:** Running application and base scripts.

**Dependencies:** Node.js 22.12+, package manager, Git repository.

**Acceptance:** `/my` and `/en` render; build and lint pass.

### Phase 2: Database and Prisma

**Objectives:** Connect and migrate PostgreSQL.

**Tasks:**

- Add stable Prisma packages.
- Configure pooled runtime and direct migration URLs.
- Implement models and indexes.
- Add migrations.
- Implement initial administrator seed.

**Deliverables:** Migrated database and generated client.

**Dependencies:** Neon project and credentials.

**Acceptance:** Runtime uses pooled URL; migrations use direct URL; seed is idempotent.

### Phase 3: Public UI

**Objectives:** Build public visual structure.

**Tasks:**

- Build header and footer.
- Build public route layouts.
- Add responsive components.
- Configure Myanmar font fallback.

**Deliverables:** Complete public route structure.

**Acceptance:** Routes are responsive and accessible.

### Phase 4: Database Integration

**Objectives:** Connect public pages to database content.

**Tasks:**

- Implement public data-access layer.
- Apply publication filters.
- Implement localization and fallback DTOs.
- Add pagination and caching.

**Acceptance:** Draft and unpublished content is not public.

### Phase 5: Admin Authentication

**Objectives:** Establish secure administrator access.

**Tasks:**

- Configure Auth.js.
- Add credential verification.
- Add protected layout.
- Add authorization helpers.

**Acceptance:** Unauthorized users cannot access protected routes or actions.

### Phase 6: Admin Dashboard

**Objectives:** Display operational counts and shortcuts.

**Tasks:**

- Display published and draft activity counts, category and gallery album counts, and the total of activity and gallery image records.
- Show the five newest activities with localized title, status, and creation date, including an empty state.
- Provide shortcuts to activity creation and management, category management, and gallery management.
- Localize dashboard labels and states in Myanmar and English.
- Enforce administrator authorization in the dashboard data-access layer.

**Deliverables:** Localized, administrator-only dashboard with database-backed counts, recent activities, and management shortcuts.

**Acceptance:** Counts match database state and remain admin-only.

### Phase 7: Activity Management

**Objectives:** Implement the complete activity lifecycle.

**Acceptance:** Draft/publish/delete workflows and duplicate slug validation pass.

### Phase 8: Gallery Management

**Objectives:** Implement album lifecycle and image ordering.

**Tasks:**

- Create, edit, publish, unpublish, and delete gallery albums.
- Manage Myanmar and English album titles, descriptions, slugs, and optional categories.
- Reject duplicate album slugs and enforce the 40-image album limit.
- Expose existing image records for localized alt text and caption editing.
- Set a cover image, reorder images, and remove image records.
- Normalize persisted image ordering after reorder or removal.
- Keep unpublished albums out of public gallery queries.
- Cascade delete album image records; Cloudinary source cleanup is implemented in the upload integration phase.

**Deliverables:** Localized, administrator-only gallery album lifecycle and image metadata/ordering management.

**Acceptance:** Unpublished albums remain private and ordering persists.

### Phase 9: Image Upload

**Objectives:** Implement secure Cloudinary workflow.

**Acceptance:** Secrets remain server-side and invalid uploads are rejected.

### Phase 10: Testing and QA

**Objectives:** Verify security and requirements.

**Acceptance:** Unit, integration, and critical end-to-end tests pass.

### Phase 11: SEO and Performance

**Objectives:** Improve discoverability and loading.

**Acceptance:** Metadata, sitemap, robots, and image optimization are complete.

### Phase 12: Deployment

**Objectives:** Release production.

**Acceptance:** Production smoke tests pass and no secrets are exposed.

---

## 16. Deployment Strategy

### 16.1 Environments

| Environment | Purpose |
|---|---|
| Local | Development and testing |
| Preview | Pull-request validation |
| Production | Public website and admin |

### 16.2 Vercel

- Connect the GitHub repository.
- Configure environment variables per environment.
- Use preview deployments.
- Run lint, typecheck, tests, and build before release.
- Treat migrations as controlled deployment steps.

### 16.3 Neon

- Use pooled `DATABASE_URL` for runtime queries.
- Use direct `DATABASE_URL_UNPOOLED` for Prisma migrations.
- Use separate development and production databases or branches.
- Select a region close to the expected audience and Vercel region.
- Never run reset or destructive migration commands against production.

### 16.4 Cloudinary

- Use organized folders:
  - `nmec/activities`
  - `nmec/gallery`
  - `nmec/contact`
- Use separate credentials or folders for development and production.
- Keep API secrets server-side.

### 16.5 Release Checklist

- Tests pass.
- Migration plan is reviewed.
- Initial administrator credentials are secure.
- Vercel environment variables are configured.
- Approved content is seeded.
- SEO metadata is configured.
- Error monitoring is enabled.
- Production smoke tests pass.
- Rollback plan is documented.

---

## 17. Environment Variables

| Variable | Scope | Purpose |
|---|---|---|
| `DATABASE_URL` | Server | Neon pooled runtime connection |
| `DATABASE_URL_UNPOOLED` | Server/CLI | Direct Neon migration connection |
| `AUTH_SECRET` | Server | Auth.js session/encryption secret |
| `AUTH_URL` | Server | Optional canonical authentication URL |
| `INITIAL_ADMIN_EMAIL` | Server/seed | Initial administrator email |
| `INITIAL_ADMIN_PASSWORD` | Server/seed | Initial administrator password |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Public | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Server | Server operations |
| `CLOUDINARY_API_SECRET` | Server | Signed uploads and deletion |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical website base URL |
| `LOGGING_DSN` | Server | Sentry error monitoring DSN |

Environment rules:

- No `NEXT_PUBLIC_` variable may contain a secret.
- `.env.local` must remain Git-ignored.
- `.env.example` must contain names and safe placeholders only.
- Configure Sentry's free tier using `LOGGING_DSN`; retain server-side structured logging and Vercel logs as well.

---

## 18. Acceptance Criteria

### Public Website

- [ ] `/my` and `/en` both render.
- [ ] Myanmar UI is complete.
- [ ] English UI dictionary keys match Myanmar keys.
- [ ] Published activities and galleries are public.
- [ ] Draft content is inaccessible to visitors.
- [ ] Language switching preserves the current route.
- [ ] English database fields fall back to Myanmar.
- [ ] Missing and unpublished activity pages return 404.
- [ ] Public pages are responsive and keyboard accessible.
- [ ] Sitemap and localized metadata are generated.

### Administration

- [ ] Non-administrators cannot access protected routes.
- [ ] Initial administrator can log in and out.
- [ ] Administrators can create, edit, publish, unpublish, and delete activities.
- [ ] Administrators can manage categories and prevent unsafe deletion.
- [ ] Administrators can manage gallery albums and images.
- [ ] Every sensitive mutation authorizes the user independently.
- [ ] Every mutation validates input on the server.

### Data and Quality

- [ ] Database slugs remain unique.
- [ ] Published status is enforced.
- [ ] Image public IDs remain unique.
- [ ] Public queries return bounded data.
- [ ] TypeScript strict checking passes.
- [ ] ESLint passes.
- [ ] Relevant unit and integration tests pass.
- [ ] Critical Playwright flows pass.
- [ ] Production build passes.
- [ ] Production smoke tests pass.

---

## 19. Risks, Assumptions, and Future Improvements

### Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Missing school content | Delayed completion | Mark unknown fields as `TBD` |
| Myanmar font issues | Poor readability | Test licensed fonts across target browsers |
| Cloudinary cleanup errors | Orphaned media | Implement cleanup queue and logging |
| Migration mistakes | Data loss | Use branches and reviewed migrations |
| Weak authorization | Unauthorized changes | Verify auth at every sensitive server boundary |
| Excessive uploads | Storage and performance cost | Validate size/type and optimize delivery |
| Package mismatch | Build failures | Pin compatible versions and verify peers |

### Assumptions

- Address, phone number, history, mission, vision, and facility details are `TBD`.
- Myanmar is the default locale.
- English content may be absent.
- One administrator is required for MVP.
- Rich text is excluded from the MVP; activity and album descriptions are plain text with line and paragraph breaks only.
- Cloudinary is the approved media provider.
- Vercel is the initial hosting platform.
- Neon is the initial PostgreSQL platform.
- GitHub is the source repository provider.

### Future Improvements

- Additional administrator roles
- Passkeys or OAuth
- Admissions workflow
- Email notifications
- Search and filtering
- Scheduled publishing
- Contact form with spam protection
- Audit history
- Image approval workflow
- Multi-campus support
- Backup dashboard
- Myanmar-aware search

---

## 20. Technical References

### Framework and Language

- [Next.js documentation](https://nextjs.org/docs)
- [Next.js project structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js forms and Server Actions](https://nextjs.org/docs/app/guides/forms)
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
- [Next.js caching](https://nextjs.org/docs/app/getting-started/caching)
- [Next.js internationalization](https://nextjs.org/docs/app/guides/internationalization)
- [React Server Components](https://react.dev/reference/rsc/server-components)
- [TypeScript strict configuration](https://www.typescriptlang.org/tsconfig/strict.html)

### Styling and Localization

- [Tailwind CSS Next.js installation](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [shadcn/ui Next.js setup](https://ui.shadcn.com/docs/installation/next)
- [next-intl App Router setup](https://next-intl.dev/docs/getting-started/app-router)
- [next-intl locale routing](https://next-intl.dev/docs/routing/setup)
- [next-intl localized navigation](https://next-intl.dev/docs/routing/navigation)

### Database and Authentication

- [Prisma ORM v7 setup](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/introduction)
- [Neon with Prisma](https://neon.com/docs/guides/prisma)
- [Auth.js getting started](https://authjs.dev/getting-started)
- [Auth.js credentials provider](https://authjs.dev/getting-started/authentication/credentials)
- [Auth.js Prisma adapter](https://authjs.dev/getting-started/adapters/prisma)

### Media and Testing

- [Cloudinary Next.js SDK](https://cloudinary.com/documentation/nextjs_integration)
- [Vitest documentation](https://vitest.dev/guide/)
- [Playwright documentation](https://playwright.dev/docs/intro)

### Hosting

- [Vercel documentation](https://vercel.com/docs)
- [Vercel Next.js deployment](https://vercel.com/docs/frameworks/full-stack/nextjs)

### Research and Version Notes

Official documentation was reviewed on 2026-12-11.

- Recheck framework and package compatibility before implementation.
- Pin stable, compatible package versions rather than prerelease tags.
- Confirm Node.js and peer requirements at project creation time.
- Prisma 7 requires a driver adapter and custom generated-client setup.
- Next.js 16 uses `proxy.ts` for the proxy convention; older examples may still describe `middleware.ts`.
- Next.js 16 and current official defaults enable Cache Components behavior, so caching must be configured explicitly for public content and excluded from personalized admin data.

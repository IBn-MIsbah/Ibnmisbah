# Admin dashboard implementation plan

This plan turns the partially scaffolded `(dashboard)` area into a protected CMS where you can manage work experience, projects and case studies (with links, tech stack, and screenshots), profile and contact details, and visitor contact submissions.

## Starting point in the repository

Several pieces are already present, though none of the dashboard routes are wired yet:

- `app/(dashboard)/layout.tsx` provides a sidebar linking `/admin`, `/admin/projects`, and `/admin/experience`, with no `page.tsx` files behind those paths and no session check.
- `app/lib/auth.ts`, `app/lib/auth-client.ts`, and `app/api/auth/[...all]/route.ts` configure Better Auth with email/password and the Prisma adapter.
- `components/admin/StatCard.tsx` and `components/admin/WorkCard.tsx` exist, though `WorkCard` has inert Edit/Delete buttons and `data: any`.
- `components/Forms/CaseStudyAddForm.tsx` posts to `/api/projects`, and `components/Forms/WorkAddForm.tsx` posts to `/api/work`. Neither API route exists.
- `@vercel/blob` (`^2.0.1`) and `date-fns` (`^4.1.0`) are installed in `package.json` and currently unused.

## Phase 0: Fix baseline blockers

Resolve these before writing new routes so installs, auth, and feedback work cleanly:

1. **Fix `package.json` dependency entries.** Replace `"zod": "link:@hookform/resolvers/zod"` and `"@types/node": "@hookform/resolvers/zod"` with actual version ranges matching Zod v4 (since `CaseStudyAddForm` uses `z.url()`) and your target Node LTS types. Run `pnpm install` to verify the lockfile updates cleanly.
2. **Fix `User.password` in `prisma/schema.prisma`.** Remove the required `password String` field on `User` (or make it `String?`) and generate a migration. Better Auth stores credential hashes in `Account.password` and inserts `user` records without `password`, so a non-null `User.password` blocks account creation.
3. **Environment variables and origin config.** Add an `.env.example` documenting `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `BLOB_READ_WRITE_TOKEN`. Update `app/lib/auth.ts` so `trustedOrigins` reads from `process.env.BETTER_AUTH_URL` (or `NEXT_PUBLIC_APP_URL`) alongside localhost, and replace the hardcoded `http://localhost:3000` `baseURL` in `lib/axios.ts` with `""` (same-origin) or `process.env.NEXT_PUBLIC_APP_URL`.
4. **Layout fixes.** In `app/(dashboard)/layout.tsx`, add `lang="en"` to `<html>`, add dashboard metadata, mount `<Toaster />` from `components/ui/sonner.tsx`, and use the already-imported `Settings` icon for `/admin/settings` (or remove unused imports).
5. **Image host config.** Configure `images.remotePatterns` in `next.config.ts` to allow `*.public.blob.vercel-storage.com` (and any external image domain you use) before rendering project thumbnails or screenshots with `next/image`.

## Phase 1: Extend the Prisma schema

Update `prisma/schema.prisma` and create a migration covering screenshots, editable contact/profile info, and contact form messages:

- **Projects (`Project`):** Keep `imageUrl` as the main thumbnail and add `screenshots String[] @default([])` (or a child `ProjectScreenshot` table with `id`, `url`, `caption`, `sortOrder`, `projectId` if you want per-image captions and ordering). Add `featured Boolean @default(false)` and `sortOrder Int @default(0)` to control display order on the home page.
- **Work experience (`Work`):** The existing fields (`orgName`, `role`, `startDate`, `endDate`, `description`, `location`) already match `WorkAddForm`. Optionally add `sortOrder Int @default(0)` if chronological sorting by `startDate` is not enough.
- **Site profile and contact settings (`SiteProfile`):** Create a singleton configuration model so contact details and social links are editable without code changes:
  - `id` (default `"default"`)
  - `fullName`, `tagline`, `bio`, `availabilityText`
  - `email`, `phonePrimary`, `phoneSecondary`, `location`
  - `githubUrl`, `xUrl`, `linkedinUrl`, `telegramUrl`, `resumeUrl`
  - `updatedAt`
- **Technical skills (`SkillGroup` or JSON on `SiteProfile`):** Optional model (`id`, `title`, `skills String[]`, `sortOrder`) if you want to manage `Tools.tsx` categories from `/admin`.
- **Contact messages (`ContactMessage`):** `id`, `name`, `email`, `message`, `read Boolean @default(false)`, `createdAt DateTime @default(now())` to store submissions from the public contact form.

## Phase 2: Authentication and access control

Because this is a single-admin portfolio, visitors must not be able to register themselves into the dashboard.

1. **Seed one admin account.** Create `prisma/seed.ts` (wired to the existing `"db:seed"` script) or run a one-time local setup script via Better Auth's server API to create your admin user, then disable public registration in `app/lib/auth.ts` (`emailAndPassword: { enabled: true, disableSignUp: true }` or a role check).
2. **Add `/login` (`app/(public)/login/page.tsx` or `app/login/page.tsx`).** Build a sign-in form using `signIn.email` from `app/lib/auth-client.ts`, redirecting to `/admin` on success.
3. **Protect dashboard layouts and pages.** Add a shared server helper (for example `requireAdminSession()` in `app/lib/auth.ts`) using `auth.api.getSession({ headers: await headers() })`. Call it inside `app/(dashboard)/layout.tsx` (redirecting to `/login` when null) and on sensitive server actions/routes.
4. **Add sign-out in the sidebar.** Wire a Sign Out button in `app/(dashboard)/layout.tsx` calling `signOut()` and routing back to `/login`.

## Phase 3: Screenshot and file upload endpoint

Use the already-installed `@vercel/blob` package so you can upload project thumbnails, multiple screenshots, and an optional PDF resume directly from the dashboard:

- **`POST /api/upload` (session-protected):** Accept `multipart/form-data`, validate file MIME type (`image/png`, `image/jpeg`, `image/webp`, `image/gif`, plus `application/pdf` for resume if needed) and size limit (for example 5 MB), upload via `put()` from `@vercel/blob`, and return `{ url }`.
- **`DELETE /api/upload` (session-protected):** Accept `{ url }` and remove unused assets via `del(url)` when screenshots are removed or projects are deleted.
- **Reusable upload UI (`components/admin/ImageUpload.tsx` and `ScreenshotGalleryInput.tsx`):** Support drag-and-drop or file selection, upload progress, thumbnail preview, reordering, and fallback manual URL input.

## Phase 4: REST API endpoints

Create Route Handlers under `app/api/` with shared Zod schemas for validation and session checks on every write operation:

| Route | Methods | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/projects` | `GET`, `POST` | Public `GET` (`published: true` only); Auth `GET ?all=true` & `POST` | List projects or create a new project/case study; catch Prisma `P2002` on `slug` and return `409` |
| `/api/projects/[id]` | `GET`, `PATCH`, `DELETE` | Auth for drafts, `PATCH`, `DELETE` | Fetch, update fields/publish state/screenshots, or delete a project |
| `/api/work` | `GET`, `POST` | Public `GET`; Auth `POST` | List experience ordered by `startDate desc`, or create a role |
| `/api/work/[id]` | `PATCH`, `DELETE` | Auth | Update or delete a work experience entry |
| `/api/profile` | `GET`, `PUT` | Public `GET`; Auth `PUT` | Read or upsert the singleton `SiteProfile` (contact info, bio, social URLs) |
| `/api/contact` | `GET`, `POST` | Public `POST`; Auth `GET` | Store visitor contact messages (`POST` with honeypot/rate check) and list inbox (`GET`) |
| `/api/contact/[id]` | `PATCH`, `DELETE` | Auth | Mark message read/unread or delete |

Whenever an admin mutation succeeds (`POST`, `PATCH`, `PUT`, `DELETE`), call `revalidatePath("/")` and `revalidatePath("/admin")` so the public portfolio reflects updates immediately.

## Phase 5: Build the dashboard pages

Add the missing pages under `app/(dashboard)/admin/` and install needed shadcn/ui primitives (`dialog`, `table`, `tabs`, `alert-dialog`, `sheet` for mobile sidebar, `dropdown-menu`):

1. **Responsive dashboard shell (`app/(dashboard)/layout.tsx`):** Keep the desktop sidebar, add a mobile header with a slide-over `Sheet` menu, highlight the active route, and include links for Overview (`/admin`), Projects (`/admin/projects`), Experience (`/admin/experience`), Messages (`/admin/messages`), and Contact & Profile (`/admin/settings`).
2. **Overview (`/admin/page.tsx`):** Server component querying counts from Prisma (`Project` total and published, `Work` count, unread `ContactMessage` count) rendered with `StatCard.tsx`, plus recent messages and quick links to add a project or role.
3. **Projects & Case Studies (`/admin/projects/page.tsx`, `/admin/projects/new/page.tsx`, `/admin/projects/[id]/page.tsx`):**
   - Table or card list showing thumbnail, title, slug, tech stack badges, GitHub/live status, `Published` toggle switch (`PATCH /api/projects/[id]`), Edit link, and Delete confirmation dialog.
   - Refactor `CaseStudyAddForm.tsx` into a shared `ProjectForm` accepting optional `initialData` so create and edit use the same form, replacing `zodResolver(formSchema) as any` once `zod` is fixed in `package.json`. Integrate `ImageUpload` for `imageUrl` and `ScreenshotGalleryInput` for `screenshots[]`, plus a side-by-side or tabbed Markdown preview for `content`.
4. **Work Experience (`/admin/experience/page.tsx`):**
   - Replace `data: any` in `WorkCard.tsx` with Prisma's `Work` type, format `startDate` and `endDate` (or `"Present"`) with `date-fns`, and wire Edit (dialog using `WorkAddForm` with `initialData`) and Delete (`DELETE /api/work/[id]`).
5. **Contact Info & Profile (`/admin/settings/page.tsx`):**
   - Form backed by `SiteProfile` for name, headline, bio, availability status, email, primary/secondary phone numbers, GitHub, X, LinkedIn, Telegram, and resume upload/URL.
   - Optionally include a second tab for managing `SkillGroup` items shown in `Tools.tsx`.
6. **Inbox (`/admin/messages/page.tsx`):**
   - List contact form submissions with sender name, email (`mailto:` link), timestamp, message body, read/unread toggle, and delete action.

## Phase 6: Connect the public site to Prisma

Once the admin routes and forms work end to end:

1. Convert `app/(public)/page.tsx` into a Server Component that queries published `Project` records, `Work` records, and `SiteProfile` from Prisma (wrapping only the scroll-observer navbar tracking in a small client component).
2. Pass `projects` into `Work.tsx` and `CaseStudy.tsx`, `experiences` into a new `WorkExperience.tsx` section, and `profile` into `Hero.tsx`, `Contact.tsx`, and the footer.
3. Add `app/(public)/work/[slug]/page.tsx` to display a project's full case study (`content`), screenshot gallery, tech stack, GitHub repository link, and live demo link.
4. Wire `Contact.tsx` to `POST /api/contact` with React Hook Form + Zod validation and Sonner toast feedback.

## Verification checklist

After implementing each phase, run these checks inside `portfolio/`:

- `npx tsc --noEmit` and `pnpm lint` pass with zero errors and zero warnings.
- `pnpm build` completes cleanly against the production Next.js compiler.
- Unauthenticated requests to `/admin`, `POST /api/projects`, `POST /api/work`, `PUT /api/profile`, `GET /api/contact`, and `POST /api/upload` are rejected (`redirect` or `401`).
- Creating, editing, toggling publish, uploading screenshots, and deleting a project or work entry updates both `/admin` and `/` after revalidation.

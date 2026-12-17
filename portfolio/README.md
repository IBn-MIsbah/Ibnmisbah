# Ibn_Misbah portfolio

Personal portfolio and admin workspace built with Next.js 16 (App Router), React 19, Prisma 7, PostgreSQL, and Better Auth. The codebase lives under `portfolio/` and is mid-development: the public landing page renders static content, while the database schema, Better Auth endpoint, and admin creation forms are partially wired.

## Tech stack

| Layer | Choice | Version in `package.json` |
| --- | --- | --- |
| Framework | Next.js (App Router) | `16.1.4` |
| UI | React, Tailwind CSS v4, shadcn/ui, Lucide | `19.2.3`, `^4` |
| Forms & validation | React Hook Form, `@hookform/resolvers`, Zod | `^7.71.1`, `^5.2.2` |
| Database & ORM | PostgreSQL (`pg`), Prisma (`@prisma/adapter-pg`) | `^8.17.2`, `^7.3.0` |
| Auth | Better Auth (`emailAndPassword`) | `^1.4.17` |
| Notifications | Sonner | `^2.0.7` |
| HTTP client | Axios (`lib/axios.ts`) | `^1.13.4` |

`motion` (`^12.29.0`) and `@vercel/blob` (`^2.0.1`) are also listed in dependencies, though neither is imported yet.

## Project structure

```text
portfolio/
├── app/
│   ├── (public)/
│   │   ├── layout.tsx          # Public root HTML layout and metadata
│   │   └── page.tsx            # Single-page portfolio with intersection-observer nav
│   ├── (dashboard)/
│   │   └── layout.tsx          # Admin sidebar shell (/admin, /admin/projects, /admin/experience)
│   ├── api/
│   │   └── auth/[...all]/route.ts  # Better Auth GET/POST catch-all handler
│   ├── lib/
│   │   ├── auth.ts             # Better Auth server instance
│   │   └── auth-client.ts      # Better Auth React hooks (signIn, signUp, signOut, useSession)
│   ├── generated/prisma/       # Generated Prisma client (gitignored)
│   └── globals.css             # Tailwind v4 theme variables and smooth scroll
├── components/
│   ├── Hero.tsx                # Hero section with developer card and social links
│   ├── Work.tsx                # Selected projects grid (currently static)
│   ├── Tools.tsx               # Technical stack grid (currently static)
│   ├── CaseStudy.tsx           # Architecture case studies (currently static)
│   ├── Contact.tsx             # Contact details and static form shell
│   ├── Navbar.tsx              # Floating section navigation bar
│   ├── admin/
│   │   ├── StatCard.tsx        # Dashboard metric card
│   │   └── WorkCard.tsx        # Experience list item with edit/delete icon buttons
│   ├── Forms/
│   │   ├── CaseStudyAddForm.tsx # Project/case study creation form (POST /api/projects)
│   │   └── WorkAddForm.tsx     # Work experience creation form (POST /api/work)
│   └── ui/                     # shadcn/ui primitives
├── lib/
│   ├── prisma.ts               # Singleton PrismaClient using PrismaPg adapter
│   ├── axios.ts                # Axios instance pointed at http://localhost:3000
│   └── utils.ts                # cn() class-merging helper
├── prisma/
│   ├── schema.prisma           # PostgreSQL schema
│   └── migrations/             # Four SQL migrations
└── prisma.config.ts            # Prisma 7 CLI configuration reading DATABASE_URL
```

## Routing and layouts

The app splits into two Next.js route groups, `(public)` and `(dashboard)`, each supplying its own `<html>` and `<body>` wrapper because there is no top-level `app/layout.tsx`.

`app/(public)/page.tsx` is a client component that tracks which section (`home`, `work`, `tools`, `case-study`, `contact`) crosses a `0.3` intersection threshold and highlights the matching link in `Navbar`.

`app/(dashboard)/layout.tsx` renders a sidebar linking to `/admin`, `/admin/projects`, and `/admin/experience`. None of those route `page.tsx` files exist yet, and the layout has no session guard.

## Database and Prisma setup

Prisma is configured in two places. `prisma.config.ts` loads `dotenv/config` and passes `process.env["DATABASE_URL"]` to the Prisma CLI for migrations. At runtime, `lib/prisma.ts` instantiates `PrismaPg` with `process.env.DATABASE_URL!` and caches `PrismaClient` (generated into `app/generated/prisma`) on `global` outside production.

The schema in `prisma/schema.prisma` defines six models:

- `User` (`user`): `id`, `email` (unique), `password`, `name`, `emailVerified`, `image`, `createdAt`, `updatedAt`.
- `Session` (`session`): `id`, `expiresAt`, `token` (unique), `ipAddress`, `userAgent`, `userId` -> `User`.
- `Account` (`account`): `id`, `accountId`, `providerId`, `userId` -> `User`, OAuth token fields, and optional `password`.
- `Verification` (`verification`): `id`, `identifier`, `value`, `expiresAt`.
- `Project` (`projects`): `id`, `title`, `slug` (unique), `description`, `techStack` (`String[]`), `githubUrl`, `liveUrl`, `content`, `imageUrl`, `published` (default `false`), `createdAt`, `updatedAt`.
- `Work` (`work_experience`): `id`, `orgName`, `role`, `startDate`, `endDate`, `description`, `location`.

Four migrations live in `prisma/migrations/`, ending with `20260131072501_techstack_url_fields`.

## Authentication

`app/lib/auth.ts` configures `betterAuth` with `prismaAdapter(prisma, { provider: "postgresql" })`, enables `emailAndPassword`, and restricts `trustedOrigins` to `http://localhost:3000` and `http://localhost:3001`. The Next.js handler is exposed at `/api/auth/[...all]` via `toNextJsHandler(auth)`. Client components can import `signIn`, `signUp`, `signOut`, and `useSession` from `app/lib/auth-client.ts`.

## Local development

Run commands inside `portfolio/` using `pnpm`.

1. Create a `.env` file in `portfolio/` with a PostgreSQL connection string:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB_NAME"
   ```

2. Install dependencies and generate the Prisma client (`postinstall` runs `prisma generate` automatically):

   ```bash
   pnpm install
   ```

3. Apply existing migrations and start the dev server:

   ```bash
   pnpm db:migrate
   pnpm dev
   ```

Available scripts in `portfolio/package.json`:

- `pnpm dev` / `pnpm build` / `pnpm start`: run, build, or serve Next.js.
- `pnpm lint`: run ESLint (`eslint-config-next/core-web-vitals` and `typescript`).
- `pnpm db:generate`: regenerate the Prisma client into `app/generated/prisma`.
- `pnpm db:migrate`: run `prisma migrate dev`.
- `pnpm db:push` / `pnpm db:studio` / `pnpm db:format`: push schema, open Prisma Studio, or format `schema.prisma`.
- `pnpm db:seed`: runs `tsx prisma/seed.ts` (note: `prisma/seed.ts` is not created yet).
- `pnpm vercel-build`: runs `prisma generate && pnpm build`.

## Known gaps and work in progress

Several pieces are scaffolded on disk without being connected end to end:

- Missing API routes: `CaseStudyAddForm` submits to `POST /api/projects` and `WorkAddForm` submits to `POST /api/work`, neither of which exists under `app/api/`.
- Missing admin pages: `/admin`, `/admin/projects`, and `/admin/experience` have sidebar links in `app/(dashboard)/layout.tsx` but no `page.tsx` routes.
- Static public sections: `Work.tsx`, `CaseStudy.tsx`, `Tools.tsx`, and `Contact.tsx` use hardcoded arrays and a no-op `onSubmit` rather than reading from or writing to Postgres.
- `User.password` column: `User` defines a required `password` column even though Better Auth stores credential passwords on `Account.password`, which can break sign-ups without a schema adjustment.
- Package constraints in `package.json`: `zod` and `@types/node` are both mapped to `@hookform/resolvers/zod` (`"link:@hookform/resolvers/zod"` and `"@hookform/resolvers/zod"`), which will need fixing before installing from scratch.

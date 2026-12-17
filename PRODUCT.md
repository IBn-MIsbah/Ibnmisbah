# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Backend and fullstack hiring managers and technical leads evaluating real systems, architecture decisions, and database-backed software. Secondary audience: startup founders and collaborators reviewing shipped projects and case studies.

## Product Purpose

Personal engineering portfolio for Kawnullah Misbahudin (`Ibn_Misbah`), presenting shipped projects, Markdown case studies, work experience, and direct contact backed by PostgreSQL, Prisma, and an existing `/admin` CMS.

## Positioning

Backend-focused software engineer building REST APIs, relational data models, and operational web applications with TypeScript, Node.js, PostgreSQL, Prisma, and Python. Every claim on the site is grounded in real projects and verifiable work history rather than synthetic metrics.

## Operating Context

Visitors arrive from GitHub, LinkedIn, or job applications on desktop and mobile, scan for concrete engineering depth within the first viewport, inspect live demos, source code, and `/work/[slug]` Markdown case studies, and submit inquiries through `POST /api/contact`.

## Capabilities and Constraints

- Existing Next.js 16 App Router, Prisma 7 PostgreSQL schema (`Project`, `Work`, `SiteProfile`, `ContactMessage`), Better Auth, and `/api/*` endpoints must remain untouched.
- Current redesign scope covers only the public portfolio pages (`/` and `/work/[slug]`).
- Public site renders `SiteProfile`, published `Project` records (including `techStack`, `githubUrl`, `liveUrl`, `screenshots`, and Markdown `content`), and `Work` records from Prisma.
- Contact form submits to `POST /api/contact` with honeypot protection and inline/toast feedback.
- No invented metrics, uptime percentages, user counts, or fake testimonials.

## Brand Commitments

- Name: Kawnullah Misbahudin (`Ibn_Misbah`).
- Location: Ethiopia.
- Existing contact channels (`kawnuma@gmail.com`, GitHub, X, LinkedIn, Telegram) and optional CV link stored in `SiteProfile`.

## Evidence on Hand

- Live database models and seeded `SiteProfile`, `Project`, and `Work` entries in PostgreSQL (`portfolio/prisma/schema.prisma`).
- Project detail route `portfolio/app/(public)/work/[slug]/page.tsx` with `react-markdown` + `remark-gfm` rendering via `portfolio/components/MarkdownContent.tsx`.
- SEO routes `portfolio/app/robots.ts` and `portfolio/app/sitemap.ts`.

## Product Principles

- Lead with real systems, architecture, and working software over decorative UI.
- Keep every interactive element functional with zero dead links or placeholder metrics.
- Maintain fast initial server rendering, keyboard accessibility, and readable contrast across desktop and mobile.

## Accessibility & Inclusion

- Semantic landmarks, sequential heading hierarchy, keyboard-navigable controls, accessible form labels/errors, and `prefers-reduced-motion` support.

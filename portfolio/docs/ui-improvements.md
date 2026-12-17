# UI improvement guide

This document covers concrete UI, accessibility, and layout fixes for the public portfolio under `app/(public)/` and `components/`. Every item maps to what is currently in the repository.

## Global layout, fonts, and CSS

Right now, `app/(public)/layout.tsx` does not configure any fonts, so Tailwind's `font-sans` and `font-mono` fall back to whatever the visitor's OS provides. Importing a sans and a mono font with `next/font/google` (for example `Inter` or `Plus_Jakarta_Sans` paired with `JetBrains_Mono`) and exposing their CSS variables in `app/globals.css` will make the hero headline, code card, and technical badges render consistently across devices.

A few cleanup fixes in the layout and stylesheet will also prevent drift:

- Fix the metadata typo in `app/(public)/layout.tsx` (`"Kawnullah Misabhudins portfolio website"` -> `"Kawnullah Misbahudin's portfolio website"`).
- Remove the `<style dangerouslySetInnerHTML>` block at the bottom of `app/(public)/page.tsx`. Smooth scrolling already lives in `app/globals.css`, and `.animate-fade-in` and `body { background-color: #0a0a0a; }` belong in `globals.css` too.
- Add `className="dark"` on `<html>` in `app/(public)/layout.tsx`, or align the public `#0a0a0a` palette with the `.dark` CSS variables in `globals.css` so shared UI components (`Button`, `Badge`, `Card`, `Toaster`) match the dark theme instead of inheriting light `:root` defaults.
- Mount `<Toaster />` from `components/ui/sonner.tsx` in the layout so form submissions can show feedback.

## Color contrast and legibility

Several text elements on `#0a0a0a` and `#111` backgrounds use `text-gray-500` or `text-gray-600`, which fall below comfortable contrast on dark surfaces:

- Footer social icons and copyright line in `app/(public)/page.tsx` (`text-gray-600`)
- Contact section phone secondary line, field labels, and label eyebrows in `components/Contact.tsx` (`text-gray-500`)
- Tools subtitle in `components/Tools.tsx` (`text-gray-500`)
- Case study problem/solution headers and metric eyebrow in `components/CaseStudy.tsx` (`text-gray-500`)

Moving secondary copy to `text-neutral-400` and muted labels to `text-neutral-400` or `text-zinc-400` keeps the visual hierarchy while remaining readable. In `components/Hero.tsx`, the outlined `MISBAHUDIN` span uses `rgba(255,255,255,0.3)` for `WebkitTextStroke`. Bumping that alpha to `0.45` or `0.55` helps on standard-DPI monitors.

## Navigation and scroll tracking

`app/(public)/page.tsx` tracks sections with `useInView({ threshold: 0.3 })`. On mobile screens, a tall section like `#case-study` can occupy the full viewport without ever reaching 30% intersection at the moment a user stops scrolling, leaving the wrong pill active in `components/Navbar.tsx`. Switching to `threshold: 0` with a centered `rootMargin` such as `"-40% 0px -50% 0px"` triggers whenever a section crosses the middle band of the screen.

In `components/Navbar.tsx`, labels hide below `md` (`hidden md:inline`), leaving icon-only links on phones with no accessible name. Add `aria-label={item.label}` and `aria-current={isActive ? "true" : undefined}` on each `Link`, and consider animating the active background pill with `motion` (`layoutId`) instead of CSS-only background jumps.

## Hero section

`components/Hero.tsx` presents your name, stack summary, social links, and a decorative code card, yet gives visitors no primary call to action above the fold. Adding two buttons below the bio (`View Projects` linking to `#work` and `Contact Me` linking to `#contact`, or a resume download link) turns the hero into an actual entry point.

Two other adjustments in `Hero.tsx`:

- Replace `animate-bounce` on the floating `MousePointer2` badge with a quieter hover or entrance transition, and respect `prefers-reduced-motion`. Continuous bouncing next to static body text pulls attention away from the headline.
- Standardize animation tooling. `Hero.tsx` uses `animate-in fade-in slide-in-from-left` from `tw-animate-css`, while `motion` (`^12.29.0`) is installed in `package.json` and unused. Picking one system avoids mixing entrance behaviors.

## Selected work, tools, and case studies

Right now all three content sections render hardcoded arrays and have unfinished interactive elements.

In `components/Work.tsx`:

- The `projects` array defines `link: "#"`, which is never attached to the card or the `<ExternalLink>` icon. Once wired to Prisma `Project` rows, render the thumbnail (`imageUrl` via `next/image`), `techStack` tags, separate GitHub and live demo links, and a card link to a detail page (`/work/[slug]`).
- Add a clean fallback thumbnail or placeholder surface when a project image fails to load.

In `components/Tools.tsx`:

- `PostgreSQL` and `Redis` are listed in two separate cards (`Core Stack (PERN)` / `Backend & Systems` / `Database & ORM`). Grouping into non-overlapping buckets (for instance Languages & Runtimes, Frameworks & APIs, Data & Caching, Infrastructure & Tooling) makes the grid easier to scan.

In `components/CaseStudy.tsx`:

- The `"VIEW FULL SCHEMA"` button has no `onClick` handler or link. Either route it to `/work/[slug]` where `Project.content` and screenshots live, or open a modal/drawer displaying the full breakdown.
- The header stats box hardcodes `"99.9% Uptime Focus"` and `"Low Latency"`. Replace those with verifiable metrics from your projects (or count of shipped projects and years of experience) so the numbers reflect real work.

## Missing work experience section

`prisma/schema.prisma` has a `Work` model (`work_experience`) and `components/Forms/WorkAddForm.tsx` already exists, yet `app/(public)/page.tsx` does not display work experience anywhere. Adding an Experience section (timeline cards showing role, organization, location, date range, and summary) and adding it to `navItems` in `components/Navbar.tsx` closes that gap between the database and the public site.

## Contact section and footer

In `components/Contact.tsx`:

- Pair every `<label>` with `htmlFor` and matching input `id`s, add `name`, `autoComplete`, and client validation, and disable the submit button while sending.
- Show clear inline errors and a toast confirmation once wired to `/api/contact`.

In `app/(public)/page.tsx`:

- Add `target="_blank" rel="noopener noreferrer"` and `aria-label`s to the external social links in both `Hero.tsx` and the footer (`GitHub`, `X`, `LinkedIn`, `Telegram`).
- Move the intersection-observer state into a thin client wrapper component so `app/(public)/page.tsx` itself can be a Server Component. That allows querying Prisma directly on the server, improves initial paint, and removes client-only rendering of the entire portfolio.

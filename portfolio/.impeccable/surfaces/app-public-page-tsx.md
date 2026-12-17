---
version: 1
slug: "app-public-page-tsx"
primary_target: "app/(public)/page.tsx"
related_targets: ["app/(public)/work/[slug]/page.tsx"]
---

# Surface Brief: Public Portfolio (`/` and `/work/[slug]`)

- **Scope:** `portfolio/app/(public)/page.tsx`, `portfolio/app/(public)/layout.tsx`, `portfolio/app/(public)/work/[slug]/page.tsx`, and public components under `portfolio/components/`.
- **Mode:** Experience
- **Audience:** Backend and fullstack hiring managers and technical leads evaluating real systems.
- **Job:** Inspect Kawnullah Misbahudin's shipped projects, architecture case studies, work experience, and send direct inquiries.
- **Proof:** Live PostgreSQL-backed `Project` records, Markdown case studies, `Work` experience entries, GitHub/live URLs, and working `POST /api/contact`.

## Direction contract

- **THESIS:** The portfolio is a HyperCard shoebox stack where every project, role, and case study is a crisp 1-bit framed card linked by visible jump buttons rather than a generic dark-mode SaaS grid.
- **OWN-WORLD:** Pure black `#000000` ink on crisp `#ffffff` cards over a subtle 1-bit stipple-dither ground, 2px solid borders, hard `6px 6px 0 #000` card shadows, inverted solid-black active/hover buttons, and clean pixel-inspired display headings paired with crisp legible sans body and monospace data.
- **STORY:** A technical lead lands on the Cover Card, immediately understands Kawnullah's backend focus, jumps straight to the Projects Stack or Experience Card, inspects `/work/[slug]` case studies with full screenshots and Markdown architecture notes, and sends an inquiry on the Contact Card.
- **FIRST VIEWPORT:** Classic top menu bar (`Portfolio Stack`, `Projects`, `Experience`, `About`, `Contact`, card counter) above the centered Cover Card (`#home`) displaying name, backend-focused positioning, direct action buttons (`Open Projects Card ->`, `Experience Card`, `Leave a Note`), and a quick card index.
- **FORM:** HyperCard Stack (`challenger-hypercard` / `medium-native-hypercard-stack-shoebox`), Round 1 alternate, `seed:172da636e3bd7722`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

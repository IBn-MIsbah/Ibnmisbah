# Design System — Public Portfolio

World: **HyperCard Shoebox Stack** (`medium-native-hypercard-stack-shoebox`, `seed:172da636e3bd7722`)
Scope: Public portfolio (`portfolio/app/(public)/`, `portfolio/components/`)

## Palette & Material

- **Page ground:** Warm archival stipple (`#f4f4f0` with `0.65px` `#000000` dot grid at `5px` intervals via `.hypercard-dither`).
- **Card surface:** Crisp white `#ffffff` with `#fafaf7` secondary ledger panels.
- **Ink & borders:** Pure black `#000000` (`2px solid #000000` frames, `4px 4px 0 #000000` and `6px 6px 0 #000000` hard offset shadows).
- **Interactive inversion:** Buttons, tabs, and active stack items invert cleanly between `#ffffff` on `#000000` and `#000000` on `#ffffff`.
- **Media:** Project thumbnails and screenshots render in full color inside `2px solid #000000` frames.

## Typography

- **Display (`--font-display`):** `Pixelify Sans` (`500`, `600`, `700`) for card titles and hero display heading.
- **Body (`--font-sans`):** `Inter` for readable descriptions, work experience, about copy, and Markdown prose.
- **Technical / Chrome (`--font-mono`):** `JetBrains Mono` for the top menu bar, stack contents rail, card indices, technology tags, and form labels.

## Layout & Navigation

- **Top menu bar (`Navbar.tsx`):** Sticky `48px` white bar with `2px` bottom border, `Portfolio Stack` brand mark, and section links (`Welcome`, `Projects`, `Case Studies`, `Experience`, `About`, `Contact`).
- **Stack workspace (`Hero.tsx`):** Left `Stack Contents` index rail (`1`–`6` with active inversion and prev/next card stepper) paired with the primary `Welcome — Card 01` cover card and a ruled lower ledger (`Recent Systems` + `Status & Links`).
- **Projects (`Work.tsx`):** Switchable between a 2-column framed `Grid` and an interactive single-card `Card Deck` stepper, linking to `/work/[slug]`.
- **Case Studies (`/work/[slug]`):** Sticky breadcrumb bar, framed project header + full-width thumbnail, GitHub-Flavored Markdown case study card (`MarkdownContent` `hypercard` variant), and interactive `HyperCardScreenshotDeck`.

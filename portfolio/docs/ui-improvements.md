# Portfolio UI & Engineering Improvement Guide

## Objective

This document defines the improvements required for the public developer portfolio under `app/(public)/` and `components/`.

The goal is not to redesign the entire website or introduce unnecessary visual complexity. The goal is to transform the existing portfolio into a credible, professional, engineering-focused personal website that demonstrates actual development capabilities, real projects, and technical decision-making.

The portfolio should communicate three things:

1. **Engineering capability:** Demonstrate the ability to design and build functional software.
2. **Technical understanding:** Show knowledge of backend engineering, databases, architecture, APIs, and infrastructure.
3. **Problem-solving ability:** Demonstrate how real-world problems are translated into working software.

Preserve the existing visual identity where it works. Prioritize content quality, usability, accessibility, and technical credibility over decorative elements.

---

# 1. Global Layout, Fonts, and CSS

### 1.1 Typography

Currently, `app/(public)/layout.tsx` does not configure fonts. Tailwind's `font-sans` and `font-mono` therefore depend on the visitor's operating system.

Introduce consistent typography using `next/font/google`.

Recommended combination:

- Sans-serif: Inter or Plus Jakarta Sans.
- Monospace: JetBrains Mono.

Expose their CSS variables and configure them in `app/globals.css`.

Typography should establish a clear hierarchy:

- Large, prominent hero headline.
- Readable section headings.
- Comfortable body text.
- Consistent technical labels and code snippets.

Avoid unnecessarily small secondary text.

### 1.2 Layout and stylesheet cleanup

- Correct the metadata typo in `app/(public)/layout.tsx`:
  - `"Kawnullah Misabhudins portfolio website"`
  - Replace with `"Kawnullah Misbahudin's Portfolio"`.
- Remove the `<style dangerouslySetInnerHTML>` block from `app/(public)/page.tsx`.
- Move global styles, including smooth scrolling, animations, and background colors, into `app/globals.css`.
- Align the public dark palette with the `.dark` CSS variables to prevent shared UI components from inheriting inconsistent theme defaults.
- Add `className="dark"` to `<html>` if the application is intended to remain permanently dark.
- Mount `<Toaster />` from the existing Sonner implementation in the appropriate layout.

### 1.3 Visual consistency

Maintain a restrained dark visual identity.

Use:

- Consistent spacing and section widths.
- Limited accent colors.
- Subtle borders and background variations.
- Consistent card radii.
- Purposeful hover states.
- Consistent icon sizing.

Avoid excessive gradients, glowing effects, animated decorations, and dashboard-like elements that do not communicate meaningful information.

The portfolio should look like a professional engineer's website, not a simulated monitoring dashboard.

---

# 2. Professional Positioning and Hero Section

File: `components/Hero.tsx`

### 2.1 Correct professional positioning

The current portfolio uses different descriptions of your professional identity, including Fullstack Engineer and Backend Focus.

Establish one consistent positioning across:

- Hero headline.
- Browser metadata.
- About section.
- Project descriptions.
- Resume.
- Social profile links.

Recommended positioning:

**Backend-Focused Software Engineer**

Suggested introduction:

"I design and build backend systems, REST APIs, and data-driven applications using TypeScript, Node.js, PostgreSQL, and Python. I am particularly interested in backend architecture, database design, and infrastructure."

The positioning should accurately represent actual experience without exaggerating expertise.

### 2.2 Hero call-to-action buttons

The hero currently presents your identity and technical stack but needs stronger navigation actions.

Add:

1. `View Projects` → `#work`
2. `Contact Me` → `#contact`
3. Optional GitHub profile link.

The primary CTA should be visually prominent without overwhelming the headline.

### 2.3 Hero content

Retain:

- Name and professional title.
- Short professional introduction.
- Relevant technology summary.
- GitHub and other professional social links.
- Existing code-inspired visual element, if it remains useful.

Improve the code card so it represents actual development work rather than decorative or unsupported technical claims.

### 2.4 Animation

- Replace continuous `animate-bounce` behavior on the floating `MousePointer2` badge with a subtle entrance or hover animation.
- Respect `prefers-reduced-motion`.
- Standardize animation tooling. Prefer the existing Motion library where animation is necessary, rather than mixing unrelated animation systems.
- Avoid full-screen transitions and unnecessary scroll animations.

---

# 3. Selected Work — Real Projects First

File: `components/Work.tsx`

This is one of the highest-priority improvements.

The existing project presentation should be restructured around actual applications and engineering work.

Do not use generic project descriptions or fictional engineering achievements.

### 3.1 Featured projects

Prioritize these projects:

#### Project 1: InjeraOS

**Description:**

A business management application designed for Ethiopian injera producers and distributors.

**Technical focus:**

- Business-specific operational workflows.
- Inventory and production management.
- Ingredient and material costing.
- Employee and production tracking.
- Sales, expenses, and profitability.
- Database design and business logic.

**Technology:** Next.js, TypeScript, Prisma, PostgreSQL (verify against the actual implementation).

Live website:
https://injera-os.vercel.app/

GitHub: Use the actual repository URL.

#### Project 2: Mayeos Academy SMS

**Description:**

A school management system designed to support academic administration and school operations.

**Technical focus:**

- Authentication and authorization.
- Role-based access control.
- Academic year management.
- Student and administrative records.
- Branch management.
- Database relationships and business rules.

**Technology:** Next.js 16, Better Auth, Prisma, PostgreSQL.

Only display features that have actually been implemented.

#### Project 3: MIZAN

**Description:**

An Android digital-discipline application designed to help users reduce excessive social media usage.

**Technical focus:**

- Android application architecture.
- Local persistence.
- Usage monitoring.
- Application and website filtering.
- Commitment and accountability mechanisms.
- Offline-first behavior.

**Technology:** Kotlin, Android, Room, VPN-based filtering (verify against the implemented architecture).

Clearly identify its current development status.

### 3.2 Project card requirements

Each project card should contain:

- Project name.
- Short, specific description.
- Relevant screenshot or thumbnail.
- Technology stack.
- Development status.
- GitHub repository link.
- Live demo link, where available.
- Case study link.

Avoid using `link: "#"` as a placeholder for an unfinished destination.

If a project does not have a public repository or live demo, omit the corresponding link or clearly explain its availability.

### 3.3 Project data

Replace the hardcoded `projects` array in `components/Work.tsx` with database-driven project data where appropriate.

The Prisma `Project` model should be the source of truth if it already supports the required fields.

Verify the existing schema before introducing additional fields.

Recommended project properties:

- `title`
- `slug`
- `description`
- `imageUrl`
- `techStack`
- `githubUrl`
- `liveUrl`
- `status`
- `featured`
- `content`

Use `next/image` for project thumbnails.

Provide a fallback image or placeholder when an image is unavailable.

### 3.4 Project ordering

Prioritize projects based on:

1. Engineering relevance.
2. Actual implementation depth.
3. Completeness.
4. Ability to demonstrate technical decisions.

Do not rank projects based only on visual attractiveness.

---

# 4. Project Case Studies and Engineering Depth

File: `components/CaseStudy.tsx`

The current case study section should evolve from a collection of impressive-looking technical claims into a genuine demonstration of engineering work.

### 4.1 Remove unsupported metrics

The existing presentation includes:

- `99.9% Uptime Focus`
- `Low Latency`
- Other performance-oriented claims.

These should only appear when supported by actual measurements or documented engineering evidence.

Do not invent:

- Uptime percentages.
- Throughput measurements.
- Performance improvements.
- CPU reduction percentages.
- User counts.
- Production deployment statistics.

When measurements are unavailable, present concrete engineering capabilities instead.

For example:

- REST API Development.
- Relational Database Design.
- Authentication and Authorization.
- Containerized Development.
- Offline-First Architecture.

### 4.2 Case study structure

Each featured project should have a dedicated case study page.

Recommended route:

`/work/[slug]`

Each case study should contain:

**1. Overview**

- Project description.
- Development purpose.
- Current status.

**2. Problem**

- What problem does the application address?
- Who experiences the problem?
- Why was a software solution appropriate?

**3. Solution**

- What was implemented?
- How does the application work?
- What functionality was prioritized?

**4. Technical Architecture**

- Frontend architecture.
- Backend architecture.
- API organization.
- Database architecture.
- Authentication and authorization.
- Infrastructure and deployment.

**5. Database Design**

- Entity relationships.
- Important database models.
- Data integrity considerations.
- Important business rules.

**6. Engineering Challenges**

- Difficult technical decisions.
- Problems encountered.
- Approaches considered.
- Implemented solutions.
- Known limitations.

**7. Results**

- Actual implementation outcomes.
- Demonstrable functionality.
- Verified performance measurements, if available.

**8. Links**

- Live application.
- GitHub repository.
- Relevant documentation.

### 4.3 Architecture visualization

Where useful, include:

- System architecture diagrams.
- Database ERDs.
- API request-flow diagrams.
- Authentication-flow diagrams.
- Screenshots of important application functionality.

Architecture diagrams must represent the actual implementation, not an imagined future architecture.

### 4.4 Existing interaction

The `VIEW FULL SCHEMA` button currently has no meaningful interaction.

Replace it with an appropriate action:

- Navigate to the project's case study.
- Open a schema visualization.
- Open a technical documentation section.

Every visible button must perform its advertised action.

---

# 5. Technical Arsenal — Skills and Technologies

File: `components/Tools.tsx`

The existing technical skills section should communicate actual proficiency rather than simply listing technologies.

### 5.1 Recommended organization

Organize technologies into non-overlapping categories.

**Languages and Runtimes**

- TypeScript.
- JavaScript.
- Python.
- Node.js.

**Backend Frameworks and APIs**

- Express.
- Fastify.
- FastAPI.
- REST API development.

**Frontend**

- React.
- Next.js.

**Databases and ORMs**

- PostgreSQL.
- MongoDB.
- Prisma.
- SQLAlchemy.
- Mongoose.

**Infrastructure and Tooling**

- Docker.
- Linux.
- Git.
- GitHub.

Only include technologies that you can reasonably explain and demonstrate.

### 5.2 Proficiency representation

Do not introduce arbitrary percentage-based skill bars.

Instead, use three categories:

- Primary Tools — technologies used regularly.
- Working Knowledge — technologies used in practical development.
- Currently Exploring — technologies being actively learned.

This provides a more honest representation of professional capabilities.

### 5.3 Remove duplication

Avoid listing PostgreSQL, Redis, or other technologies in multiple cards unless their different roles are explicitly explained.

The goal is to make the section easier to scan and understand.

---

# 6. About Me and Professional Background

Introduce or improve an About section that communicates your professional background.

The section should include:

- Professional introduction.
- Educational background.
- Relevant development experience.
- Engineering interests.
- Current learning direction.
- Professional availability, if applicable.

### Suggested introduction

"I am a software engineer focused on backend development and building practical software solutions. My work involves designing APIs, structuring databases, implementing business logic, and developing applications that address real operational problems.

I am particularly interested in backend architecture, database engineering, Linux, and infrastructure."

Keep the introduction concise and factual.

Avoid generic descriptions such as "passionate about technology" unless supported by meaningful context.

---

# 7. Work Experience Section

The Prisma schema already contains a `Work` model (`work_experience`), and `components/Forms/WorkAddForm.tsx` exists.

However, the public portfolio does not currently display professional experience.

Introduce an Experience section.

### Recommended content

Display each experience as a timeline or compact professional card.

Include:

- Job title.
- Organization.
- Location.
- Employment type.
- Start date.
- End date.
- Responsibilities.
- Technologies used.

### Existing experience

Include the internship at Startup Agile Technology PLC where applicable.

Represent the work accurately:

- Backend development.
- Pharmacy Stock Management System MVP.
- API development.
- Database-layer implementation.
- Collaboration with frontend and deployment teammates.

Do not imply that you independently implemented the entire system.

### Database integration

Use the existing `Work` model and administrative form.

Avoid creating duplicate database models if the current schema already supports the required information.

---

# 8. Navigation and Scroll Tracking

Files:

- `components/Navbar.tsx`
- `app/(public)/page.tsx`

The current implementation uses `useInView({ threshold: 0.3 })`.

On mobile devices, tall sections may not reach the required intersection threshold, resulting in incorrect active navigation indicators.

Improve the scroll tracking logic.

Recommended configuration:

- `threshold: 0`
- Centered `rootMargin`, such as `"-40% 0px -50% 0px"`.

### Navbar improvements

- Add `aria-label` to icon-only navigation links.
- Add `aria-current` to the active link.
- Ensure navigation remains usable on mobile.
- Avoid excessive navigation items.
- Add smooth active-section transitions where appropriate.
- Ensure the mobile menu has accessible keyboard interactions.

Recommended navigation:

1. Home.
2. Projects.
3. Experience.
4. About.
5. Contact.

Do not introduce navigation items that lead to empty sections.

---

# 9. Contact Section and Footer

File: `components/Contact.tsx`

Improve the contact section to make communication straightforward and reliable.

### 9.1 Contact information

Include:

- Professional email.
- GitHub.
- LinkedIn.
- Telegram, if intended for professional contact.
- Location: Ethiopia.
- CV download link.

Only display contact information intended for public access.

### 9.2 Contact form

Improve the existing form:

- Pair every `<label>` with the correct `htmlFor`.
- Assign matching input IDs.
- Add appropriate `name` attributes.
- Add `autoComplete` where relevant.
- Validate required fields.
- Validate email format.
- Disable submission while the request is processing.
- Show clear inline validation errors.
- Provide success and failure notifications through Sonner.

Verify that `/api/contact` actually processes and delivers submissions.

Implement appropriate server-side validation and spam protection.

Do not rely exclusively on client-side validation.

### 9.3 External links

For external social links in `Hero.tsx` and the footer:

- Use `target="_blank"` where appropriate.
- Add `rel="noopener noreferrer"`.
- Provide accessible labels.
- Verify that each destination works.

### 9.4 Footer

Keep the footer minimal.

Include:

- Name.
- Short professional identification.
- GitHub and professional social links.
- Copyright information.
- Optional location.

---

# 10. Responsive Design

The portfolio must provide a consistent experience across desktop, tablet, and mobile devices.

Test the following viewport widths:

| Device          |  Width |
| --------------- | -----: |
| Small mobile    |  320px |
| Standard mobile |  375px |
| Large mobile    |  430px |
| Tablet          |  768px |
| Laptop          | 1024px |
| Desktop         | 1440px |

Verify:

- Hero headline wrapping.
- Navigation behavior.
- Project card layouts.
- Technical skills grid.
- Case study readability.
- Architecture diagram scaling.
- Contact form usability.
- Footer layout.

Prevent horizontal overflow.

Ensure interactive elements have sufficiently large touch targets.

---

# 11. Accessibility

Accessibility should be treated as part of implementation rather than a final decorative improvement.

Requirements:

- Semantic HTML elements.
- Correct heading hierarchy.
- Accessible navigation.
- Keyboard-operable interactive elements.
- Visible focus indicators.
- Appropriate image alt text.
- Sufficient color contrast.
- Accessible form labels and errors.
- Reduced-motion support.
- Accessible dialog and drawer behavior.

Avoid using color alone to communicate project status or form errors.

---

# 12. SEO and Metadata

File: `app/(public)/layout.tsx`

Improve the public portfolio's metadata.

Configure:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Social sharing image.
- Twitter/X card metadata.
- Favicon.
- Appropriate robots directives.

Suggested title:

`Kawnullah Misbahudin | Backend-Focused Software Engineer`

Suggested description:

`Portfolio of Kawnullah Misbahudin, a backend-focused software engineer building APIs, database-driven applications, and practical software solutions.`

Ensure that the website has an appropriate sitemap and `robots.txt`.

Do not index unfinished administrative pages or private application routes.

---

# 13. Performance and Technical Quality

The portfolio should load quickly and remain reliable.

### Performance improvements

- Use `next/image` for optimized images.
- Use appropriate image dimensions.
- Lazy-load non-critical images.
- Avoid unnecessary client-side rendering.
- Avoid excessive animation libraries.
- Minimize unnecessary JavaScript.
- Use server rendering where possible.
- Optimize font loading.
- Avoid unnecessary database queries.

### Server and client architecture

Move the intersection-observer state into a thin client wrapper component.

Where possible, make `app/(public)/page.tsx` a Server Component.

This allows:

- Server-side Prisma queries.
- Reduced client-side JavaScript.
- Better initial rendering.
- Separation of data fetching and UI interactions.

Keep interactive components as Client Components only where required.

### Technical verification

Run Lighthouse and perform manual testing.

Recommended target scores:

| Category       | Target |
| -------------- | -----: |
| Performance    |    90+ |
| Accessibility  |    95+ |
| Best Practices |    95+ |
| SEO            |    95+ |

These are targets, not assumed existing results.

Also verify:

- No broken links.
- No console errors.
- No failed API requests.
- No exposed secrets.
- Correct form behavior.
- Correct responsive layouts.
- No unnecessary database requests.

---

# 14. Implementation Priorities

Implement improvements in the following order.

## Phase 1 — Professional Credibility

Highest priority.

- [ ] Establish consistent professional positioning.
- [ ] Update hero headline and introduction.
- [ ] Add meaningful hero CTAs.
- [ ] Replace generic projects with actual projects.
- [ ] Remove unsupported performance metrics.
- [ ] Verify GitHub and live demo links.
- [ ] Add project development statuses.

## Phase 2 — Project Presentation

- [ ] Improve project cards.
- [ ] Add actual application screenshots.
- [ ] Add project technology tags.
- [ ] Create individual case study pages.
- [ ] Add technical architecture documentation.
- [ ] Add database diagrams where applicable.
- [ ] Explain engineering challenges and decisions.

## Phase 3 — Professional Background

- [ ] Improve About section.
- [ ] Introduce Experience section.
- [ ] Connect the existing Work model.
- [ ] Display education and relevant experience.
- [ ] Improve technical skills organization.
- [ ] Add CV download.

## Phase 4 — UX and Accessibility

- [ ] Improve navigation.
- [ ] Fix scroll tracking.
- [ ] Improve mobile navigation.
- [ ] Improve contact form validation.
- [ ] Improve text contrast.
- [ ] Implement reduced-motion support.
- [ ] Verify keyboard accessibility.

## Phase 5 — Technical Optimization

- [ ] Refactor public page into Server and Client Components appropriately.
- [ ] Optimize image delivery.
- [ ] Improve metadata and SEO.
- [ ] Run Lighthouse audits.
- [ ] Test responsive layouts.
- [ ] Verify all links and interactive elements.
- [ ] Test production deployment.

---

# 15. Design Principles and Constraints

The implementation must follow these principles.

### Preserve

- Existing visual identity.
- Dark professional aesthetic.
- Recognizable typography and design language.
- Existing reusable components where appropriate.
- Functional implementations that already work.

### Improve

- Information hierarchy.
- Project storytelling.
- Technical credibility.
- Navigation.
- Accessibility.
- Mobile experience.
- Performance.

### Avoid

- Unnecessary full redesigns.
- Excessive animations.
- Artificial skill percentages.
- Unsupported performance claims.
- Fake project descriptions.
- Placeholder links.
- Unnecessary technologies.
- Repeated information.
- Decorative elements that reduce usability.

### Important implementation rule

Before modifying database models, API routes, or shared components, inspect the existing implementation.

Reuse existing functionality where possible.

Do not introduce duplicate schemas, unnecessary dependencies, or architectural changes without a clear reason.

All project descriptions, technology lists, metrics, and professional claims must reflect actual implementation and verifiable experience.

---

# 16. Definition of Done

The improvement is complete when:

- [ ] The portfolio clearly communicates a consistent professional identity.
- [ ] Visitors can understand what kind of software you build.
- [ ] Featured projects represent real development work.
- [ ] Each featured project has meaningful documentation or a case study.
- [ ] Technical claims are accurate and defensible.
- [ ] Architecture and database decisions are demonstrated where relevant.
- [ ] Professional experience and background are visible.
- [ ] All navigation links work.
- [ ] Contact form submissions work correctly.
- [ ] The website is responsive.
- [ ] Accessibility requirements are addressed.
- [ ] SEO metadata is configured.
- [ ] Performance has been measured.
- [ ] No broken links, placeholder interactions, or unsupported claims remain.

**Final objective:** Build a portfolio that demonstrates engineering capability through real software, clear technical explanations, and credible professional experience. The website should not merely tell visitors that you are an engineer; it should give them enough evidence to understand how you engineer software.

# Stronghold — Website Project

General contractor based in Flagstaff, AZ. Specializing in remodeling, restoration, new single-family and multi-family construction, and repair projects across northern Arizona.

**Brand:** Red, white, and black. Minimal brutalist design.
**Values:** Integrity, honesty, trusted/knowledgeable friend, community development, safe and soul-refreshing homes.
**Differentiator:** Guided design process for clients who want a remodel but don't know their style. ([/design](https://builtstronghold.com/design))
- Phase 1 (complete): 5-photo style quiz → style reveal → quote CTA
- Phase 2 (pending): 7-step design wizard added to client portal after login
- Three style profiles: Organic Modern, European Modern, Transitional Modern

---

## Architecture Overview

### Tech Stack Decisions

| Layer | Choice | Rationale |
|---|---|---|
| Site framework | **Astro** (static-first) | Fast, zero-JS by default, GitHub Pages native, scales to React islands |
| Styling | **Tailwind CSS** | Utility-first, easy to enforce brand tokens, pairs well with brutalist aesthetic |
| Client/Worker portal (Phase 2) | **Supabase** | Postgres + auth + real-time, generous free tier, no backend server needed |
| Payments (Phase 3) | **Stripe** | Industry standard, handles invoicing and payment collection |
| CMS for project showcases | **Markdown files + Astro Content Collections** | Zero cost, git-tracked, easy to hand off editing. Astro v6 glob loader in `src/content.config.ts` |
| Hosting | **GitHub Pages** | Custom domain `builtstronghold.com` |

### Site Structure (MVP → Full)

```
builtstronghold.com/
├── /                        # Landing page — hero, services, featured projects, CTA
├── /services                # Services breakdown (remodel, restore, new build, repair)
├── /projects                # Project showcase gallery
├── /design                  # Seven-photo quiz across six styles (public)
├── /design/[style]          # Landing page per style, ends in guide form + quote CTA
├── /about                   # Company story, values, team
├── /contact                 # General inquiries — name, email, message (lightweight)
├── /quote                   # Project quote intake — full project details, budget, timeline
│
├── /portal/login            # Phase 2 — unified login (client or worker)
├── /portal/client/          # Client dashboard
│   ├── dashboard            #   Overview — active projects, outstanding items
│   ├── quotes               #   View submitted/approved quotes
│   ├── projects/[id]        #   Project detail — progress, schedule, docs
│   ├── design               #   Design Wizard (7-step material decisions) — src/pages/design-wizard.astro ready to integrate
│   ├── payments             #   Pay invoices, add payment method
│   └── requests             #   Submit new work requests
│
└── /portal/worker/          # Worker/subcontractor dashboard
    ├── dashboard            #   Active assignments
    ├── time                 #   Submit time entries
    └── expenses             #   Submit expense reports with receipts
```

### Design System

- **Typefaces:** Space Grotesk (headings) — geometric, industrial. Inter (body) — clean, readable.
- **Colors:**
  - `--red: #CC0000`
  - `--black: #0A0A0A`
  - `--white: #F5F5F5`
  - `--gray: #2A2A2A` (surface/card backgrounds)
- **Style notes:** Heavy borders, raw grid layouts, high contrast, minimal decoration. Images as full-bleed blocks. Buttons are solid with hard offset shadows (no border-radius or subtle). Typography does heavy lifting.
- **Motion:** Minimal. Snap transitions only — no swooping animations.

---

## MVP Scope

The MVP is a fully styled public-facing marketing site with no portal functionality. Goal: establish brand presence, showcase services, and capture leads.

**MVP includes:**
- Landing page with hero, services overview, and featured project section
- Services page
- Project showcase (static, 3–5 sample projects from markdown)
- About page
- Contact page with functional form (Formspree or Netlify Forms — no backend needed)
- Design (`/design`, `/design/[style]`) — 7-photo quiz, six style landing pages, free guide lead form, quote CTA (static)
- Mobile responsive
- Deployed to GitHub Pages

**MVP excludes:**
- Client/worker portal (Phase 2)
- Real project photos (Unsplash representative photos used; swap in real photos by updating frontmatter `afterImage`/`beforeImage` URLs)
- CMS editing UI (files edited directly in `src/content/projects/`)
- Payments (Phase 3)

---

## To-Do

### Phase 0 — Setup ✓
- [x] Initialize Astro project with Tailwind CSS
- [x] Configure GitHub Pages deployment (GitHub Actions workflow)
- [x] Establish design tokens (colors, type scale, spacing) in Tailwind config
- [x] Create base layout component (nav, footer)
- [x] Set up brand font imports (Space Grotesk + Inter via Google Fonts)

#### Landing Page skeleton
- [x] Hero section — full-bleed, bold headline, subheadline, primary CTA ("Get a Quote")
- [x] Services overview strip — 4 service tiles (Remodel, Restore, New Build, Repair)
- [x] Projects teaser section (placeholder cards)
- [x] Values/trust strip — integrity, honesty, trusted friend messaging
- [x] Design guide callout
- [x] Footer — contact info, service area, nav links, license number placeholder

### Phase 1 — MVP Public Site ✓

#### Landing Page (`/`) ✓
- [x] Hero section — full-bleed, bold headline with `928` watermark, red accent, primary CTA
- [x] Services overview strip — 4 service tiles with hover state
- [x] Featured projects section — pulls `featured: true` entries from content collection
- [x] Values/trust strip — Integrity, Honesty, Community pillars
- [x] Design guide callout (red full-bleed section)
- [x] Footer — contact info, service area, nav links, license number placeholder

#### Services Page (`/services`) ✓
- [x] Remodeling section with photo, description, 6-step process, guided design CTA
- [x] Restoration section with photo and 5-step process
- [x] New Construction section (single-family and multi-family) with photo and 6-step process
- [x] Individual Repairs section with photo and 4-step process
- [x] Sticky jump-nav for each service section
- [x] Service area callout (northern Arizona / Flagstaff)
- [x] Alternating photo-left / photo-right layout per section

#### Projects Page (`/projects`) ✓
- [x] Auto-fill grid pulling from content collection, sorted by `completedDate` desc
- [x] Filter bar (All / Remodeling / Restoration / New Build / Repair) — client-side JS
- [x] Individual project pages at `/projects/[slug]` with before/after layout
- [x] Project detail: highlights sidebar, prose body from markdown, gallery grid
- [x] 5 sample projects with Unsplash representative photos

#### Design (`/design` and `/design/[style]`) ✓ — six-style quiz with guide lead capture
- [x] **Six styles:** Coastal, European, Mountain, Organic, Scandinavian, Transitional, matching the Stronghold Style Guide PDFs
- [x] **Quiz:** 7 photo questions (exterior, living, kitchen, bath, bedroom, powder bath, laundry), six answers each, back button, tie-break question when styles tie
- [x] **Landing page per style:** palette with paint codes, style DNA, specify/skip lists, room gallery, honest fit check, notes on building at 7,000 feet
- [x] **Lead form:** name, email, phone and city, all required. The guide is emailed after the request; there is no download on the site
- [x] **Closing CTA:** quote link with `?ref=design-<style>`, plus phone
- [x] Six-style grid under the quiz for people who skip it

#### Design Wizard (`/design-wizard`) — removed from the repo, `/design-wizard` redirects to `/design/`

The notes below describe the old three-style wizard. Recover it from git history if Phase 2 needs it.

- [x] 7-step material decision wizard (Flooring → Cabinetry → Countertops → Tile → Lighting → Paint → Decor)
  - Sticky header: style name, palette dots, "Step X of 7", 7 clickable step-dot nav
  - Each step: "Why This Comes First" box, 3 style-specific option cards (one tagged "Most Aligned"), Splurge vs. Save guidance
- [x] Summary screen: all 7 decisions in numbered grid, guardrail filter questions, consultation CTA
- [x] Reads selected style from `?style=` URL param; "Start Over" returns to `/design`
- [x] File at `src/pages/design-wizard.astro` — not publicly linked; no nav/footer entry
- [ ] **Future:** Move into client portal at `/portal/client/design` with auth gate (Phase 2)

#### About Page (`/about`) ✓
- [x] Company origin and mission with italic blockquote callout
- [x] Values section — Integrity, Honesty, Community in 3-column grid
- [x] Team section — 3 placeholder cards (owner, PM, design coordinator)
- [x] Community involvement section with 4 real initiatives listed

#### Contact Page (`/contact`) ✓ — general inquiries only
- [x] Lightweight 4-field form: name, phone, email, message
- [x] Divert banner at top of form linking to `/quote` for project-specific requests
- [x] Sidebar: direct contact, service area, license, design quiz CTA
- [x] Async Formspree submission (no page reload); subject line: "General inquiry — Stronghold"
- **Action required:** Replace `FORMSPREE_URL` in `src/pages/contact.astro` with real Formspree form ID

#### Quote Page (`/quote`) ✓ — verbose project intake form
- [x] Expanded form: name, phone, email, project type, property type, ownership status, budget range, address, timeline, project description, referral source
- [x] Form grouped into labeled sections (About You / The Project / Final Details)
- [x] Hidden `source` field populated from `?ref=` URL param (e.g., `?ref=design-quiz`)
- [x] Sidebar: "What Happens Next" 3-step process, direct contact, service area, license
- [x] Async Formspree submission; subject line: "Quote request — Stronghold"
- [x] Reveal CTA on `/design` now routes to `/quote?ref=design-quiz`
- [x] Nav "Get a Quote" and footer CTA both route to `/quote`
- **Action required:** Create a *separate* Formspree form for quote requests; replace `QUOTE_FORM_ID` in `src/pages/quote.astro`

#### Quality & Polish
- [x] Open Graph meta tags (title, description, image) on all pages via Layout
- [x] Canonical URL on every page
- [x] Mobile responsive — all pages tested in build
- [ ] Lighthouse performance and accessibility audit (run post-deploy)
- [ ] Real favicon / brand SVG asset
- [ ] Replace phone/email placeholders with real contact details

### Phase 2 — Client & Worker Portal
- [ ] Supabase project setup (auth, DB schema)
- [ ] Unified login page with role routing
- [ ] **Client portal:** dashboard, quotes view, project detail, design selections, payment, new request form
- [ ] **Design Wizard:** integrate `src/pages/design-wizard.astro` into client portal at `/portal/client/design`; add auth gate so wizard is only accessible after login; persist completed selections to client's Supabase record
- [ ] **Worker portal:** dashboard, time submission, expense submission with photo upload
- [ ] Row-level security policies (clients see only their data)
- [ ] Admin view for Stronghold team

### Phase 3 — Payments & Advanced Features
- [ ] Stripe integration for invoice payment
- [ ] Invoice generation and PDF export
- [ ] Email notifications (project updates, payment receipts)
- [ ] Project photo upload (client and worker)
- [ ] Mobile PWA packaging (optional)

---

## Architectural & Design Decisions

### Content Collections (Phase 1)

Projects live in `src/content/projects/*.md` as Markdown files with YAML frontmatter. The schema is defined in `src/content.config.ts` using Astro v6's glob loader.

**To add a real project:** copy any existing `.md` file in `src/content/projects/`, update the frontmatter fields (especially `afterImage`, `beforeImage` with real photo URLs or local paths in `/public/`), and set `featured: true` if it should appear on the landing page.

**Frontmatter schema:**
```yaml
title: string          # Project name
type: remodeling | restoration | new-build | repair
location: string       # "City, AZ"
description: string    # 1–2 sentence summary (used in cards and OG meta)
completedDate: "YYYY-MM"
featured: true | false # Shows on landing page if true
beforeImage: url       # Optional — enables before/after layout on detail page
afterImage: url        # Required — primary photo
gallery: [url, ...]    # Optional — additional photos shown in gallery strip
highlights: [string]   # Optional — bullet points shown in sidebar on detail page
```

### Photo Sourcing (Phase 1)

Representative photos for the project showcase and style-selector are sourced from [Unsplash](https://unsplash.com), which provides free-to-use high-resolution images. The Unsplash image URL format used is:
```
https://images.unsplash.com/photo-{id}?w={width}&auto=format&fit=crop&q=80
```

These are external URLs that load from Unsplash's CDN. When real project photos are available:
1. Place them in `/public/images/projects/`
2. Reference as `/images/projects/your-photo.jpg` in frontmatter
3. Remove the Unsplash URLs

### Design Quiz Architecture

- **All content lives in `src/data/design-styles.ts`.** The quiz, the landing pages, and the style grid read from it. Copy and hex values come from the Stronghold guides, so if a guide changes, change this file too.
- **Quiz results are real pages.** The quiz sends people to `/design/<style>/?from=quiz`, with `&also=<style>` when there was a runner-up with two or more picks. Each style can be linked, shared, and indexed on its own.
- **Scoring is counted once, at the end,** from one stored pick per question. The earlier version added points on every click, so double-clicks skewed results.
- **Room captions are the alt text and the quiz answers.** They have to describe the actual photo. A missing photo or caption fails the build.
- **Photos** are in `src/assets/design/<style>/<room>.webp`, taken from the licensed style library. They show style direction and the pages say they are not Stronghold-built homes. Derek confirmed on 2026-12-30 that the license covers website use and giving away the guides. `cover.webp` files are left over from the old reveal screen and are not built.
- **The guide PDFs are not on the site or in this repo,** on purpose. A static site cannot lock a file, so anything in `public/` would be downloadable without the form. Each request has to be answered by emailing the PDF.
- **Leads** go to the same Formspree form as `/quote`. Filter on the subject `Style guide lead: <Style>` or the `source` field (`design-quiz` or `design-page`).

**To add a seventh style:** add an entry to `designStyles` and its id to `StyleId`, add seven quiz-room photos plus `guide.webp` (the PDF cover).

### Contact Form (Phase 1)

The contact form submits to [Formspree](https://formspree.io) via async fetch. No backend required.

**To activate:**
1. Sign up at formspree.io
2. Create a form, copy the form ID (e.g. `xabcd123`)
3. In `src/pages/contact.astro`, replace `FORMSPREE_URL` with `https://formspree.io/f/{your-id}`

The form includes a honeypot field (`_gotcha`) to reduce spam.

### Brutalist Design System Decisions

| Decision | Choice | Why |
|---|---|---|
| No border-radius | `border-radius: 0` everywhere | Core to brutalist aesthetic; softened corners signal a different design language |
| Hard offset shadows | `box-shadow: 4px 4px 0 {color}` | Brutalist signature — dimensional without blur or diffusion |
| Red as strike accent | Used on labels, borders, underlines | Not fill — red as emphasis only, not background wash |
| Typography as structure | Large type does layout work | Headlines define sections; no decorative dividers needed |
| `direction: rtl` alternation | Services page alternates photo side | Clean reversal without duplicating CSS layout code |

### Astro Scoped CSS Limitation

Astro's component `<style>` blocks are scoped by adding a unique `data-astro-cid-*` attribute to every element rendered in the template. CSS selectors are compiled with that attribute as a qualifier (e.g. `.wizard-option-card` → `.wizard-option-card[data-astro-cid-xxxx]`).

**Elements injected via `innerHTML` at runtime do not receive the scoping attribute.** They are invisible to scoped styles. The pattern used in this project:

- Static elements → normal scoped `<style>` block (at bottom of `.astro` file)
- Dynamically-injected elements → `<style is:global>` block immediately after the scoped block

Use specific, page-prefixed class names in the global block to avoid leaking styles to other pages. Example prefix convention used: `wizard-`, `reveal-`, `summary-`, `option-`.

**Descendant selectors do work across the boundary** — e.g. `.reveal-dna li` works because the parent `.reveal-dna` is a static element and the child `li` elements only need to be DOM descendants, not attribute-matched. Use this to minimize the global block size.

### Astro v6 Content Collections Note

Astro v6 removed the legacy `src/content/config.ts` format. Collections now require:
- Config file at `src/content.config.ts` (root of `src/`, not inside `content/`)
- Each collection must have a `loader` defined (we use `glob`)
- Routes use `entry.id` (not `entry.slug`)
- `render()` is imported from `astro:content`, not called as `entry.render()`

---

## Development Setup

```bash
# Clone and install
npm install

# Dev server (hot reload)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

**Node version requirement:** `>=22.12.0` (Astro v6 compatibility). CI/CD workflow pins Node 24.

**Claude Code preview server:** `.claude/launch.json` configures the dev server for use with Claude Code's preview tools. The configuration points to `npm run dev` on port 4321. This file is committed so Claude Code can use `preview_start` without manual setup.

Deployment: push to `main` → GitHub Actions builds → deploys to GitHub Pages automatically. Requires GitHub Pages set to "GitHub Actions" source in repo Settings → Pages.

---

## Action Items Before Launch

| Item | File | Notes |
|---|---|---|
| Replace general contact Formspree URL | `src/pages/contact.astro` | Sign up at formspree.io, create a form, replace `FORMSPREE_URL` |
| Replace quote request Formspree URL | `src/pages/quote.astro` | Create a **separate** Formspree form; replace `QUOTE_FORM_ID` |
| Replace email | `src/components/Footer.astro`, `contact.astro`, `quote.astro` | Currently `hello@builtstronghold.com` |
| Enable GitHub Pages | GitHub repo Settings → Pages | Set source to "GitHub Actions" |
| Swap in real project photos | `src/content/projects/*.md` | Update `afterImage`/`beforeImage` in frontmatter |
| Real favicon | `public/favicon.svg` | Brand mark SVG needed |

---

## Notes

- Design page lives at `/design`. The old `/style-selector` URL is no longer active — update any external references.
- `src/pages/design-wizard.astro` no longer exists in the repo. Rebuild or recover it from git history for the Phase 2 client portal.
- All portal routes (Phase 2) must be auth-gated; no sensitive data exposed publicly.
- The `completedDate` field in project frontmatter controls sort order. Format: `"YYYY-MM"`.

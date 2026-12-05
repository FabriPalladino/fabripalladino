# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Satellite Project Reference

This repo is a satellite of digital-brain. Cross-session project state lives there, not here.

- **Canonical project file**: `~/www/digital-brain/projects/active/2026-12-02-exploded-view-personal-website.md`
- **Cross-repo conventions**: `~/www/digital-brain/SATELLITE-SPEC.md`

When capturing decisions, plans, or TODOs that span sessions, append to the canonical project file's Log. Code-local notes (commit messages, code comments, in-repo design docs) stay here.

## Build & Development Commands

- `yarn dev` — Start 11ty + Vite dev server with hot reload
- `yarn build` — Production build to `_site/` (minified, cache-busted)

No test or lint CLI commands configured.

## Architecture

This is an **11ty (Eleventy) 3.x static site** with Vite for asset bundling. It compiles Nunjucks templates, plain CSS, and TypeScript into optimized static HTML/CSS/JS.

**Package manager**: Yarn (not npm)

### Key directories

- `src/` — 11ty input directory
  - `_data/` — Global data files (meta.json, navigation.json)
  - `_includes/layouts/` — Nunjucks page layouts (base.njk, page.njk, post.njk)
  - `_includes/partials/` — Reusable partials (header.njk, footer.njk, seo.njk)
  - `assets/css/` — CSS with `main.css` as entry point (tokens, typography, layout, components, animations, reset)
  - `assets/ts/` — TypeScript modules (main.ts, dark-mode.ts, scroll-reveal.ts, views.ts and others)
  - `assets/images/` — Static images
  - `blog/` — Markdown blog posts with frontmatter
  - Root `.njk` files → pages (index, about, contact, resume, blog)
- `eleventy.config.js` — 11ty configuration (ESM)
- `vite.config.ts` — Vite configuration
- `netlify.toml` — Netlify deploy configuration
- `_site/` — Build output (gitignored)

### How pages are generated

Each `.njk` file in `src/` becomes a page. Blog posts in `src/blog/*.md` use the `post.njk` layout. Collections are defined in `eleventy.config.js`.

### Nunjucks patterns

- Layouts via frontmatter: `layout: layouts/base.njk`
- Partials: `{% include "partials/header.njk" %}`
- Data: `{{ meta.title }}`, `{{ navigation }}`
- Filters: `{{ date | readableDate }}`
- Shortcodes: `{% year %}`

### Styling

- Plain CSS with CSS Custom Properties (all prefixed `--fp-*`)
- Design tokens in `tokens.css` with light/dark mode via `[data-theme]` attribute
- Variable font axes driven by `font-weight` and `font-stretch` (the `@font-face` rules declare ranges); `font-optical-sizing: auto` handles `opsz`. Avoid `font-variation-settings`
- Fluid responsive typography using `clamp()`
- Breakpoints in em (mainly 37.5em and 56.25em, i.e. 600px and 900px at 16px), so they follow the reader's default font size
- Fonts, all self-hosted OFL in `src/assets/fonts/` (licences alongside): Bricolage Grotesque variable (text and display: opsz 12–96, wdth 75–100, wght 200–800), Courier Prime 400/700 (typewriter for meta, labels, navigation), Bodoni Moda subset (background letters), Caveat 600 (pen notes)
- Typewriter rule: Courier Prime marks notes about the content (navigation, dates, labels, tags), muted, and things you press (`.cta-link`, controls), accent and underlined. Sentences use the text face, except the one- or two-line subtitle under a title. Links inherit the surrounding face; the typewriter is set by class, never on `a` globally
- Font tokens: `--fp-font-text`, `--fp-font-mono`, `--fp-font-hand`; weights via `--fp-wght-*`, which `--fp-wght-shift` lowers in dark mode
- Loading: `font-display: swap` plus metric-matched fallback faces (`Bricolage Fallback`, `Courier Fallback`) in `typography.css`; no loader script

### Dark mode

- Toggle in header, persists via `localStorage`
- Respects `prefers-color-scheme` system preference
- CSS tokens swap via `[data-theme="dark"]` selector
- TypeScript in `dark-mode.ts`

### Scroll animations

- Intersection Observer in `scroll-reveal.ts`
- Elements with `data-reveal` attribute fade in on scroll
- Respects `prefers-reduced-motion: reduce`

## Code Style

- 2-space indentation (enforced by .editorconfig)
- Semicolons required
- TypeScript strict mode
- ES modules throughout

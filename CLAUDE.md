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
  - `assets/ts/` — TypeScript modules (main.ts, dark-mode.ts, scroll-reveal.ts)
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
- Mokoko is a variable font with one axis, weight (100–900), set with `font-variation-settings: "wght"` because the kit declares the face at a single weight
- Fluid responsive typography using `clamp()`
- Three breakpoints: 600px, 900px, 1200px
- Fonts: Adobe TypeKit (CDN) for xanti-typewriter-variable and mokoko-variable; Fontshare (CDN) for Cabinet Grotesk
- Font roles are tokens in `tokens.css` (`--fp-font-text`, `--fp-font-display`, `--fp-font-quote`, `--fp-font-label`); each web font has a local fallback sized with `size-adjust` in `typography.css`, so no font-loading script is needed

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

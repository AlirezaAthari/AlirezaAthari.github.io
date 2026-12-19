# Alireza Athary — personal brand site

A fast, static, bilingual personal site for **Alireza Athary** / **علیرضا اطهری**. Persian is the default (`/fa/`, RTL). English lives at `/en/` (LTR). There is no backend: the production output is plain HTML, CSS, and JavaScript.

The site is focused on an independent engineering brand: **AI-Native Engineering Craft & Team Standards**.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL Astro prints. `/` redirects to `/fa/`.

```bash
npm run build
npm run preview
```

`npm run build` type-checks the project, writes the static site to `dist/`, and fails if an internal link is broken.

## Edit personal links, bio, and photo

All personal details live in one file:

[`src/config/site.ts`](src/config/site.ts)

Current public links:

| Field | Value |
| --- | --- |
| LinkedIn | `https://www.linkedin.com/in/alirezaathary` |
| GitHub | `https://github.com/AlirezaAthari` |
| Email | `atharyalireza@gmail.com` |
| Telegram | `https://t.me/alirezaathary` |

If you ever need to hide Telegram, set `links.telegram` to `''`. The site then shows a muted coming-soon card instead of a broken URL.

### Photo

The circular brand logo in the header and the name stay the main visual focus. A small circular photo can sit next to the bio. The logo lives at `public/images/logo.png` and is separate from the optional headshot.

1. Put a square image at `public/images/avatar.jpg`.
2. Rebuild or refresh. The photo appears automatically.
3. If the file is missing, the slot stays hidden. There is no broken image icon.

Set `avatar.enabled` to `false` in `site.ts` if you want to hide the photo even after the file is added.

The same config file holds the bilingual name, positioning, bio, and the coming-soon project cards. When a template repository is public, set that project's `href` and keep or change `status`.

UI labels (navigation, buttons, section titles) live in [`src/i18n/ui.ts`](src/i18n/ui.ts).

## Add a Markdown note in Persian and English

Notes are Markdown files in a content collection:

```text
src/content/notes/fa/your-note-slug.md
src/content/notes/en/your-note-slug.md
```

Use the **same filename** in both folders so the header language switcher can open the matching translation.

Frontmatter:

```md
---
title: عنوان یادداشت
description: یک جملهٔ کوتاه
date: 2026-12-19
tags: ['ai', 'code-review']
lang: fa
translationKey: your-note-slug
starterDraft: false
---

متن یادداشت…
```

English file: same fields, with `lang: en` and English `title` / `description` / body.

Known tags and their labels are listed in `tagLabels` inside `src/i18n/ui.ts`. You can add a new tag id there.

Starter drafts currently on the site:

1. Why adding AI to a team without engineering rules only accelerates tech debt
2. Turning recurring code-review comments into practical team rules and skills

Code blocks and inline code stay left-to-right even inside Persian articles.

## Deploy for free

The production site is the GitHub Pages user site at [https://alirezaathari.github.io](https://alirezaathari.github.io). `astro.config.mjs` defaults to that origin with `base: '/'`.

The build can still read two environment variables:

| Variable | Meaning | Default |
| --- | --- | --- |
| `SITE_URL` | Full origin | `https://alirezaathari.github.io` |
| `BASE_PATH` | Path prefix | `/` |

### GitHub Pages

1. Push this repository to [`AlirezaAthari/AlirezaAthari.github.io`](https://github.com/AlirezaAthari/AlirezaAthari.github.io).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds on pushes to `main` and publishes `dist/` to `https://alirezaathari.github.io`.

`public/.nojekyll` is included so GitHub Pages serves the static files as-is.

### Cloudflare Pages

1. Connect the GitHub repository in Cloudflare Pages.
2. Framework preset: **Astro** (or None).
3. Build command: `npm run build`
4. Output directory: `dist`
5. Environment variables:
   - `SITE_URL` = `https://your-project.pages.dev` or your custom domain
   - `BASE_PATH` = `/`
6. Node version: 22

Cloudflare Pages serves a project at the domain root, so `BASE_PATH` stays `/`.

## Project layout

```text
src/config/site.ts          # personal links, bio, avatar, project cards
src/content/notes/{fa,en}/  # Markdown notes
src/pages/                  # routes, including / → /fa/
src/i18n/ui.ts              # interface copy
public/images/avatar.jpg    # optional photo; drop the file here to activate it
.github/workflows/deploy.yml
```

## License

Private personal site. Add a license later if you open-source the templates.

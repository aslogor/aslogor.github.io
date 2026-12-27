# www.alopezgordon.xyz

Personal academic website of **Asier López-Gordón**, built with [Astro](https://astro.build/) and deployed to GitHub Pages.

## Features
- **Trilingual**: English (`/`), Spanish (`/es/`), and Polish (`/pl/`), with localized dates and `hreflang` alternates.
- **Theme toggle**: Light mode (LaTeX/editorial serif palette) and Dark mode (deep navy palette), respecting OS preference and persisted in `localStorage`.
- **Structured data**: Publications, talks, events, and teaching are stored in `src/data/` so adding an entry updates all three languages automatically.
- **Backward compatibility**: Legacy `.html` routes (`publications.html`, `talks.html`, `index_es.html`, etc.) and asset paths (`cv.pdf`, `zyciorys.pdf`, `talk_slides/*`, `papers/*`, `Docencia/*`) are preserved.
- **Hidden links page**: Accessible directly at `/links.html` or `/links/` (not linked from other pages and excluded from the sitemap).

## Local Development

```bash
npm install
npm run dev      # Start local dev server (http://localhost:4321)
npm run build    # Build static site into dist/
npm run preview  # Preview the production build locally
```

## Updating Content
- **Events**: `src/data/events.ts`
- **Publications, theses & collaborators**: `src/data/publications.ts`
- **Talks, posters & defenses**: `src/data/talks.ts`
- **Teaching**: `src/data/teaching.ts`
- **PDFs & slides**: place files in `public/` (e.g., `public/cv.pdf`, `public/zyciorys.pdf`, `public/talk_slides/`).

## Backup & Deployment
- The original hand-written HTML site is preserved on the `backup/legacy-html` branch (and tag `v1-legacy-html`), and legacy files are archived in `_archive/`.
- Merging `redesign/astro` into `main` triggers `.github/workflows/deploy.yml` to build and deploy to GitHub Pages (make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**).

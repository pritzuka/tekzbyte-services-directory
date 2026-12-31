# Tekzbyte: Official Services & Solutions Directory

A frontend-only website (Vite + React + TypeScript, TanStack Router/Start). No backend,
database, sign-in or paid services. Enquiries open WhatsApp or a phone call.

## Run it locally

Needs Node.js 22+ and [Bun](https://bun.sh).

```sh
bun install
bun run dev      # http://localhost:8080
bun run test
```

## Deploy to GitHub Pages

1. Push this project to a GitHub repository (branch `main`).
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push again, or run **Actions → Deploy to GitHub Pages → Run workflow**.

The workflow (`.github/workflows/deploy-pages.yml`) reads the site address and repository
sub-folder from GitHub, so project sites (`user.github.io/repo`) and custom domains both work
without edits. It generates `sitemap.xml`, adds it to `robots.txt`, and writes `404.html`.

### Why there is no `#` in the addresses

Every page is rendered to its own `index.html` at build time, so each address can be refreshed
and indexed by search engines. This replaces hash routing (`/#/about`), which search engines
cannot index properly.

Note: on a project site, `robots.txt` sits in the sub-folder and crawlers only read the one at
the domain root. Submit `sitemap.xml` in Google Search Console, or use a custom domain.

### Build the static site by hand

```sh
BASE_PATH=/your-repo VITE_SITE_URL=https://you.github.io/your-repo bun run build:pages
```

The result is in `dist/client`. Leave `BASE_PATH` empty when the site is served from a domain root.

## Edit the content

| What | File |
| --- | --- |
| Services (fill the `MISSING` slots) | `src/data/services.ts` |
| Category names and descriptions | `src/data/categories.ts` |
| Phone, WhatsApp, email, founder | `src/data/company.ts` |

A newly named service automatically gets a card, a page, search results and a sitemap entry.

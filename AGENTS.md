## Architecture

- Frontend only: no backend, database, server functions or paid APIs; content lives in `src/data/`. Why: the owner requires a site that runs on GitHub Pages.
- GitHub Pages is built with `bun run build:pages` (static prerender, nitro off), not hash routing. Why: real addresses refresh without 404s and can be indexed.
- Public URLs come from `VITE_SITE_URL` and `BASE_PATH` at build time; reference public files through `import.meta.env.BASE_URL`. Why: the site may live in a repository sub-folder.

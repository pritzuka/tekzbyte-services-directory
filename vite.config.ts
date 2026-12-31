// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { namedEntries } from "./src/data/services";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
const server = { entry: "server" };

// `npm run build:pages` produces a purely static site for GitHub Pages: every page is rendered
// to its own index.html, so refreshing a page works and no server is needed.
const isPages = process.env["DEPLOY_TARGET"] === "github-pages";
// The repository sub-folder the site is served from, e.g. "/my-repo". Empty for a custom domain.
const folder = (process.env["BASE_PATH"] ?? "").replace(/^\/+|\/+$/g, "");

const pages = [
  "/",
  "/services/",
  "/about/",
  "/contact/",
  ...namedEntries.map((entry) => `/services/${entry.slug}/`),
];

export default defineConfig(
  isPages
    ? {
        nitro: false,
        vite: { base: folder ? `/${folder}/` : "/" },
        tanstackStart: {
          server,
          pages: pages.map((path) => ({ path })),
          prerender: {
            enabled: true,
            crawlLinks: false,
            autoStaticPathsDiscovery: false,
            failOnError: true,
          },
        },
      }
    : { tanstackStart: { server } },
);

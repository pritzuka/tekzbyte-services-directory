import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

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

export default defineConfig({
  plugins: [
    ...tanstackStart(
      isPages
        ? {
            server,
            pages: pages.map((path) => ({ path })),
            prerender: {
              enabled: true,
              crawlLinks: false,
              autoStaticPathsDiscovery: false,
              failOnError: true,
            },
          }
        : { server },
    ),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  ...(isPages && { base: folder ? `/${folder}/` : "/" }),
});

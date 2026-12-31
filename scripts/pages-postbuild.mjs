// Finishes the static GitHub Pages output: sitemap, robots.txt, 404 page and .nojekyll.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = "dist/client";
const siteUrl = (process.env.VITE_SITE_URL ?? "").replace(/\/+$/, "");
const folder = (process.env.BASE_PATH ?? "").replace(/^\/+|\/+$/g, "");
const base = folder ? `/${folder}/` : "/";

if (!existsSync(join(out, "index.html"))) {
  console.error(`No ${out}/index.html: the static pages were not generated.`);
  process.exit(1);
}

const findPages = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((item) => {
    if (item.isDirectory()) return findPages(join(dir, item.name));
    if (item.name !== "index.html") return [];
    const path = relative(out, dir).split(sep).join("/");
    return [path ? `/${path}/` : "/"];
  });

const pages = findPages(out).sort();
const robots = readFileSync(join(out, "robots.txt"), "utf8").replace(/\n*Sitemap:.*\n?/g, "\n");

if (siteUrl) {
  const urls = pages.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");
  writeFileSync(
    join(out, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  writeFileSync(
    join(out, "robots.txt"),
    `${robots.trimEnd()}\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
} else {
  console.warn("VITE_SITE_URL is not set: skipping sitemap.xml (it needs the public address).");
}

writeFileSync(
  join(out, "404.html"),
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found | Tekzbyte</title>
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<style>
body{margin:0;min-height:100vh;display:grid;place-content:center;padding:2rem;background:#14110d;color:#f2ede4;font-family:Georgia,serif}
a{color:#dbb968;font-family:system-ui,sans-serif;margin-right:1.25rem}
p{color:#b9b0a0;font-family:system-ui,sans-serif}
</style>
</head>
<body>
<main>
<h1>Page not found</h1>
<p>The page you're looking for doesn't exist or has been moved.</p>
<a href="${base}">Tekzbyte home</a><a href="${base}services/">All services</a>
</main>
</body>
</html>
`,
);
writeFileSync(join(out, ".nojekyll"), "");

console.log(`GitHub Pages output ready in ${out}: ${pages.length} pages.`);

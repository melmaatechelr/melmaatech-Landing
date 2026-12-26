import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = resolve(projectRoot, "dist");
const baseHtml = await readFile(resolve(distRoot, "index.html"), "utf8");

const ssrDir = resolve(projectRoot, "node_modules/.cache/melmaa-ssr");
await build({
  configFile: false, publicDir: false,
  resolve: { alias: { "@": resolve(projectRoot, "src") } },
  esbuild: { jsx: "automatic" },
  build: { ssr: resolve(projectRoot, "src/entry-server.tsx"), outDir: ssrDir,
    emptyOutDir: true, rollupOptions: { output: { entryFileNames: "render.mjs", chunkFileNames: "[name]-[hash].mjs" } } },
  logLevel: "warn",
});
const { render, pages, origin, schemaIds, organizationSchema, websiteSchema } = await import(pathToFileURL(resolve(ssrDir, "render.mjs")).href);

async function withContent(html, path) {
  const markup = await render(path);
  if (!markup.includes("<h1")) throw new Error("No page heading for " + path);
  return html.replace('<div id="root"></div>', () => `<div id="root" data-page="${path}">${markup}</div>`);
}

const escapeAttribute = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function setTag(html, tagName, identifyingAttribute, identifyingValue, attributes) {
  const escapedValue = escapeRegex(identifyingValue);
  const existingTag = new RegExp(
    `<${tagName}\\b(?=[^>]*\\b${identifyingAttribute}=["']${escapedValue}["'])[^>]*\\/?\\s*>`,
    "i",
  );
  const renderedTag = `<${tagName} ${identifyingAttribute}="${escapeAttribute(identifyingValue)}" ${Object.entries(attributes)
    .map(([key, value]) => `${key}="${escapeAttribute(value)}"`)
    .join(" ")} />`;

  return existingTag.test(html)
    ? html.replace(existingTag, renderedTag)
    : html.replace("</head>", `    ${renderedTag}\n  </head>`);
}

function setJsonLd(html, id, schema) {
  const json = JSON.stringify(schema).replaceAll("<", "\\u003c");
  const scriptTag = `<script type="application/ld+json" id="${id}">${json}</script>`;
  const existing = new RegExp(`<script\\b[^>]*\\bid=["']${escapeRegex(id)}["'][^>]*>[\\s\\S]*?<\\/script>`, "i");
  return existing.test(html)
    ? html.replace(existing, () => scriptTag)
    : html.replace("</head>", `    ${scriptTag}\n  </head>`);
}

function removeTag(html, tagName, identifyingAttribute, identifyingValue) {
  const escapedValue = escapeRegex(identifyingValue);
  const pattern = new RegExp(
    `\\s*<${tagName}\\b(?=[^>]*\\b${identifyingAttribute}=["']${escapedValue}["'])[^>]*\\/?\\s*>`,
    "i",
  );
  return html.replace(pattern, "");
}

function makePageHtml(page) {
  const canonical = origin + page.path;
  const image = page.image;
  let html = baseHtml.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(page.title)}</title>`);
  html = setTag(html, "link", "rel", "canonical", { href: canonical });
  html = setTag(html, "meta", "name", "description", { content: page.description });
  html = setTag(html, "meta", "name", "robots", { content: "index, follow" });
  html = setTag(html, "meta", "property", "og:title", { content: page.title });
  html = setTag(html, "meta", "property", "og:description", { content: page.description });
  html = setTag(html, "meta", "property", "og:url", { content: canonical });
  html = setTag(html, "meta", "property", "og:type", { content: "website" });
  html = setTag(html, "meta", "property", "og:site_name", { content: "Melmaa Tech" });
  html = setTag(html, "meta", "property", "og:locale", { content: "en_IN" });
  html = setTag(html, "meta", "property", "og:image", { content: image });
  html = setTag(html, "meta", "property", "og:image:alt", { content: page.imageAlt ?? page.title });
  html = setTag(html, "meta", "property", "og:image:width", { content: String(page.imageWidth ?? 1200) });
  html = setTag(html, "meta", "property", "og:image:height", { content: String(page.imageHeight ?? 630) });
  html = setTag(html, "meta", "name", "twitter:card", { content: "summary_large_image" });
  html = setTag(html, "meta", "name", "twitter:title", { content: page.title });
  html = setTag(html, "meta", "name", "twitter:description", { content: page.description });
  html = setTag(html, "meta", "name", "twitter:image", { content: image });
  html = setTag(html, "meta", "name", "twitter:image:alt", { content: page.imageAlt ?? page.title });

  // Keep global Organization and WebSite JSON-LD synced from src/lib/site.ts.
  html = setJsonLd(html, "organization-schema", organizationSchema);
  html = setJsonLd(html, "website-schema", websiteSchema);

  for (const [index, schema] of (page.schemas ?? []).entries()) {
    const id = schemaIds[schema["@type"]] ?? `page-schema-${index + 1}`;
    html = setJsonLd(html, id, schema);
  }
  return html;
}

for (const page of pages) {
  const outputPath = resolve(distRoot, page.path.slice(1), "index.html");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, await withContent(makePageHtml(page), page.path), "utf8");
  console.log(`Generated route metadata: ${page.path}`);
}

let notFoundHtml = baseHtml.replace(/<title>[^<]*<\/title>/i, "<title>Page not found | Melmaa Tech</title>");
notFoundHtml = setTag(notFoundHtml, "meta", "name", "robots", { content: "noindex, nofollow" });
notFoundHtml = setTag(notFoundHtml, "meta", "name", "description", { content: "The requested page could not be found on Melmaa Tech." });
notFoundHtml = setTag(notFoundHtml, "meta", "property", "og:title", { content: "Page not found | Melmaa Tech" });
notFoundHtml = setTag(notFoundHtml, "meta", "property", "og:description", { content: "The requested page could not be found on Melmaa Tech." });
notFoundHtml = setTag(notFoundHtml, "meta", "name", "twitter:title", { content: "Page not found | Melmaa Tech" });
notFoundHtml = setTag(notFoundHtml, "meta", "name", "twitter:description", { content: "The requested page could not be found on Melmaa Tech." });
notFoundHtml = removeTag(notFoundHtml, "link", "rel", "canonical");
notFoundHtml = removeTag(notFoundHtml, "meta", "property", "og:url");
await writeFile(resolve(distRoot, "404.html"), await withContent(notFoundHtml, "/404"), "utf8");
console.log("Generated 404 page with noindex metadata");

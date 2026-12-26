import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { resolve, join } from "node:path";
import { runnerImport } from "vite";

const modeArg = process.argv.find((arg) => arg.startsWith("--mode="))?.split("=")[1] ?? "all";
const distDir = resolve("dist");

if (!existsSync(distDir)) {
  console.error("dist/ directory not found. Run `npm run build` first.");
  process.exit(1);
}

const { module: site } = await runnerImport("./src/lib/site.ts", { configFile: false });
const { origin, pages, legacyTrainingPaths } = site;
const legacyPatterns = [/netlify\.app/i, /lovable\.dev/i, /melmaa\.tech/i, /localhost:\d+/i];

const routeToFile = (route) =>
  route === "/" ? resolve(distDir, "index.html") : resolve(distDir, route.slice(1), "index.html");

const extractAttr = (html, regex) => regex.exec(html)?.[1]?.trim() ?? "";

function parseJsonLd(html) {
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const parsed = [];
  const errors = [];
  for (const [, raw] of blocks) {
    try {
      parsed.push(JSON.parse(raw));
    } catch (error) {
      errors.push(error.message);
    }
  }
  return { parsed, errors };
}

function getAllFiles(dir, prefix = "") {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...getAllFiles(full, rel));
    else files.push({ path: rel, bytes: statSync(full).size });
  }
  return files;
}

const issues = [];
const info = [];
const fail = (category, msg) => issues.push({ level: "ERROR", category, msg });
const warn = (category, msg) => issues.push({ level: "WARN", category, msg });
const pass = (category, msg) => info.push({ category, msg });

function runValidate() {
  const titles = new Map();
  const descriptions = new Map();

  for (const page of pages) {
    const file = routeToFile(page.path);
    if (!existsSync(file)) {
      fail("validate", `Missing prerendered HTML for route ${page.path}: ${file}`);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const title = extractAttr(html, /<title>([^<]*)<\/title>/i);
    const desc = extractAttr(html, /<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
    const canonical = extractAttr(html, /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
    const robots = extractAttr(html, /<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
    const ogTitle = extractAttr(html, /<meta\b[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i);
    const ogDesc = extractAttr(html, /<meta\b[^>]*property=["']og:description["'][^>]*content=["']([^"']*)["']/i);
    const ogUrl = extractAttr(html, /<meta\b[^>]*property=["']og:url["'][^>]*content=["']([^"']*)["']/i);
    const ogImage = extractAttr(html, /<meta\b[^>]*property=["']og:image["'][^>]*content=["']([^"']*)["']/i);
    const twCard = extractAttr(html, /<meta\b[^>]*name=["']twitter:card["'][^>]*content=["']([^"']*)["']/i);
    const twImage = extractAttr(html, /<meta\b[^>]*name=["']twitter:image["'][^>]*content=["']([^"']*)["']/i);
    const twImageAlt = extractAttr(html, /<meta\b[^>]*name=["']twitter:image:alt["'][^>]*content=["']([^"']*)["']/i);
    const htmlWithoutNoscript = html.replace(/<noscript>[\s\S]*?<\/noscript>/gi, "");
    const h1Count = (html.match(/<h1\b/gi) ?? []).length;
    const opacityZeroCount = (htmlWithoutNoscript.match(/opacity:\s*0(?:\D|$)/g) ?? []).length;
    const headings = [...htmlWithoutNoscript.matchAll(/<(h[1-6])\b[^>]*>/gi)].map((m) => Number(m[1][1]));
    for (let i = 1; i < headings.length; i++) {
      if (headings[i] - headings[i - 1] > 1) {
        warn("validate", `${page.path}: heading hierarchy skip h${headings[i - 1]} -> h${headings[i]}`);
      }
    }

    if (!title) fail("validate", `${page.path}: missing <title>`);
    else if (titles.has(title)) fail("validate", `${page.path}: duplicate title with ${titles.get(title)}: "${title}"`);
    else titles.set(title, page.path);

    if (!desc) fail("validate", `${page.path}: missing meta description`);
    else if (descriptions.has(desc)) fail("validate", `${page.path}: duplicate description with ${descriptions.get(desc)}`);
    else descriptions.set(desc, page.path);

    if (canonical !== origin + page.path) fail("validate", `${page.path}: canonical mismatch (${canonical})`);
    if (!robots.includes("index") || robots.includes("noindex")) fail("validate", `${page.path}: unexpected robots directive "${robots}"`);
    if (h1Count !== 1) fail("validate", `${page.path}: expected 1 <h1>, found ${h1Count}`);
    if (!ogTitle || !ogDesc || ogUrl !== origin + page.path || !ogImage) fail("validate", `${page.path}: incomplete Open Graph metadata`);
    if (!twCard || !twImage || !twImageAlt) fail("validate", `${page.path}: incomplete Twitter metadata`);
    if (ogImage && !existsSync(resolve(distDir, new URL(ogImage).pathname.slice(1)))) {
      fail("validate", `${page.path}: og:image file missing in dist/: ${ogImage}`);
    }
    if (opacityZeroCount > 0) fail("validate", `${page.path}: found ${opacityZeroCount} opacity:0 inline styles in prerendered HTML`);

    // Check img alt attributes and explicit dimensions
    for (const imgTag of html.match(/<img\b[^>]*>/gi) ?? []) {
      if (!/\balt=/i.test(imgTag)) fail("validate", `${page.path}: <img> missing alt attribute: ${imgTag.slice(0, 90)}`);
      if (!/\bwidth=/i.test(imgTag) || !/\bheight=/i.test(imgTag)) {
        warn("validate", `${page.path}: <img> missing width/height: ${imgTag.slice(0, 90)}`);
      }
    }

    // Check legacy domains
    for (const pattern of legacyPatterns) {
      if (pattern.test(html)) fail("validate", `${page.path}: found legacy/invalid domain reference matching ${pattern}`);
    }

    // Validate JSON-LD
    const { parsed, errors } = parseJsonLd(html);
    if (errors.length) fail("validate", `${page.path}: invalid JSON-LD: ${errors.join("; ")}`);
    const types = parsed.map((entry) => entry["@type"]);
    if (!types.includes("Organization") || !types.includes("WebSite")) {
      fail("validate", `${page.path}: missing global Organization/WebSite schema`);
    }
    if (page.path !== "/" && !types.includes("BreadcrumbList")) {
      warn("validate", `${page.path}: missing BreadcrumbList schema`);
    }
    for (const legacy of legacyTrainingPaths) {
      if (html.includes(legacy)) fail("validate", `${page.path}: references legacy training path ${legacy}`);
    }

    pass("validate", `${page.path}: title, description, canonical, 1 H1, ${parsed.length} JSON-LD blocks, ${opacityZeroCount} opacity:0`);
  }

  // Validate 404.html
  const notFound = readFileSync(resolve(distDir, "404.html"), "utf8");
  if (!/noindex,\s*nofollow/i.test(notFound)) fail("validate", "404.html missing noindex, nofollow");
  if (/rel=["']canonical["']/i.test(notFound)) fail("validate", "404.html must not emit a canonical tag");
  if (/property=["']og:url["']/i.test(notFound)) fail("validate", "404.html must not emit homepage og:url");
  pass("validate", "404.html: noindex, nofollow, no canonical, no homepage og:url");
}

function runLinks() {
  const validRoutes = new Set(pages.map((p) => p.path));
  const inbound = new Map([...validRoutes].map((r) => [r, new Set()]));
  const idsByRoute = new Map();

  for (const page of pages) {
    const html = readFileSync(routeToFile(page.path), "utf8");
    const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]));
    idsByRoute.set(page.path, ids);
  }

  for (const page of pages) {
    const html = readFileSync(routeToFile(page.path), "utf8");
    for (const [fullTag, href] of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)) {
      if (href.startsWith("mailto:") || href.startsWith("tel:")) continue;
      if (href.startsWith("http://") || href.startsWith("https://")) {
        if (/target=["']_blank["']/i.test(fullTag) && !/noopener/i.test(fullTag)) {
          warn("links", `${page.path}: external target="_blank" without rel="noopener": ${href}`);
        }
        continue;
      }
      if (href.startsWith("#")) {
        const id = href.slice(1);
        if (!idsByRoute.get(page.path)?.has(id)) fail("links", `${page.path}: missing same-page anchor #${id}`);
        continue;
      }
      const [rawPath, hash] = href.split("#");
      const cleanPath = (rawPath.split("?")[0].replace(/\/$/, "") || "/");
      if (cleanPath.startsWith("/assets/")) {
        if (!existsSync(resolve(distDir, cleanPath.slice(1)))) fail("links", `${page.path}: missing linked asset ${cleanPath}`);
        continue;
      }
      if (!validRoutes.has(cleanPath)) {
        fail("links", `${page.path}: broken internal link target "${href}"`);
        continue;
      }
      if (cleanPath !== page.path) inbound.get(cleanPath)?.add(page.path);
      if (hash && !idsByRoute.get(cleanPath)?.has(hash)) {
        fail("links", `${page.path}: missing fragment #${hash} on target route ${cleanPath}`);
      }
    }
    // Check asset src/href references
    for (const [, assetPath] of html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/gi)) {
      if (!existsSync(resolve(distDir, assetPath.slice(1)))) fail("links", `${page.path}: missing asset ${assetPath}`);
    }
  }

  for (const [route, sources] of inbound.entries()) {
    if (route !== "/" && sources.size === 0) fail("links", `Orphan route detected (0 internal inbound links): ${route}`);
    else pass("links", `${route}: ${sources.size} internal referring page(s)`);
  }
}

function runSitemap() {
  const sitemapPath = resolve(distDir, "sitemap.xml");
  const robotsPath = resolve(distDir, "robots.txt");
  if (!existsSync(sitemapPath)) {
    fail("sitemap", "Missing dist/sitemap.xml");
    return;
  }
  if (!existsSync(robotsPath)) {
    fail("sitemap", "Missing dist/robots.txt");
    return;
  }

  const sitemap = readFileSync(sitemapPath, "utf8");
  const robots = readFileSync(robotsPath, "utf8");

  if (!sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) fail("sitemap", "Invalid XML declaration");
  if (!sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) fail("sitemap", "Missing sitemap namespace");

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = pages.map((p) => origin + p.path);

  if (locs.length !== new Set(locs).size) fail("sitemap", "Duplicate URLs found in sitemap.xml");
  if (locs.length > 50000) fail("sitemap", "Sitemap exceeds 50,000 URL protocol limit");

  for (const loc of locs) {
    if (!loc.startsWith(origin)) fail("sitemap", `Non-canonical origin in sitemap: ${loc}`);
    if (legacyTrainingPaths.some((legacy) => loc.endsWith(legacy))) fail("sitemap", `Legacy redirecting URL in sitemap: ${loc}`);
  }

  const missing = expected.filter((url) => !locs.includes(url));
  const extra = locs.filter((url) => !expected.includes(url));
  if (missing.length) fail("sitemap", `Missing routes in sitemap: ${missing.join(", ")}`);
  if (extra.length) fail("sitemap", `Unexpected URLs in sitemap: ${extra.join(", ")}`);

  if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) fail("sitemap", "robots.txt missing canonical Sitemap directive");
  if (/^Disallow:\s*\/\s*$/m.test(robots)) fail("sitemap", "robots.txt blocks entire site!");
  if (!robots.includes("Disallow: /api/")) warn("sitemap", "robots.txt does not disallow /api/");

  pass("sitemap", `${locs.length} canonical URLs validated and matched to robots.txt`);
}

function runPerformance() {
  const files = getAllFiles(distDir);
  const totalKB = files.reduce((sum, f) => sum + f.bytes, 0) / 1024;
  const htmlFiles = files.filter((f) => f.path.endsWith(".html"));
  const imageFiles = files.filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f.path));
  const jsFiles = files.filter((f) => f.path.endsWith(".js"));
  const cssFiles = files.filter((f) => f.path.endsWith(".css"));

  const sumKB = (list) => list.reduce((sum, f) => sum + f.bytes, 0) / 1024;

  for (const img of imageFiles) {
    if (img.bytes > 200 * 1024) warn("performance", `Large image (>200 KB): ${img.path} (${(img.bytes / 1024).toFixed(1)} KB)`);
  }
  for (const html of htmlFiles) {
    if (html.bytes > 150 * 1024) warn("performance", `Large HTML (>150 KB): ${html.path} (${(html.bytes / 1024).toFixed(1)} KB)`);
  }
  if (existsSync(resolve(distDir, "assets/aboutbgm.jpeg"))) {
    warn("performance", "Legacy unoptimized aboutbgm.jpeg still published in dist/assets/");
  }
  if (existsSync(resolve(distDir, "assets/shaikcharuk.jpg"))) {
    warn("performance", "Legacy unoptimized shaikcharuk.jpg still published in dist/assets/");
  }

  pass(
    "performance",
    `dist/: ${files.length} files, ${totalKB.toFixed(1)} KB total (JS ${sumKB(jsFiles).toFixed(1)} KB, CSS ${sumKB(cssFiles).toFixed(1)} KB, Images ${sumKB(imageFiles).toFixed(1)} KB, HTML ${sumKB(htmlFiles).toFixed(1)} KB)`,
  );
  pass("performance", "Note: Laboratory Lighthouse & field CrUX Core Web Vitals require live browser / PageSpeed Insights execution.");
}

const modes = modeArg === "all" ? ["validate", "links", "sitemap", "performance"] : [modeArg];
for (const mode of modes) {
  if (mode === "validate") runValidate();
  else if (mode === "links") runLinks();
  else if (mode === "sitemap") runSitemap();
  else if (mode === "performance") runPerformance();
  else {
    console.error(`Unknown mode: ${mode}`);
    process.exit(1);
  }
}

for (const entry of info) console.log(`[PASS] [${entry.category}] ${entry.msg}`);
for (const issue of issues) console.log(`[${issue.level}] [${issue.category}] ${issue.msg}`);

const errors = issues.filter((i) => i.level === "ERROR");
const warnings = issues.filter((i) => i.level === "WARN");
console.log(`\nSEO Audit Summary (${modeArg}): ${info.length} passed, ${warnings.length} warnings, ${errors.length} errors.`);
if (errors.length > 0) process.exit(1);

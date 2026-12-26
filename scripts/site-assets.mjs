import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { runnerImport } from "vite";

const { module: site } = await runnerImport("./src/lib/site.ts", { configFile: false });
const { origin, industrialBatch, industrialPath: course, legacyTrainingPaths: oldPaths, pages } = site;
const routes = pages.map(page => page.path).filter(path => path !== "/");
const apex = new URL(origin).hostname.replace(/^www\./, "");
const save = (file, lines) => writeFile(file, lines.join("\n") + "\n");

await save("public/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...["/", ...routes].map(path => `  <url><loc>${origin}${path}</loc></url>`),
  "</urlset>",
]);
await save("public/robots.txt", [
  "User-agent: *",
  "Allow: /",
  "Disallow: /api/",
  "",
  "Sitemap: " + origin + "/sitemap.xml",
]);
await save("public/_redirects", [
  ...oldPaths.map(path => `${path} ${origin}${course} 301!`),
  `https://${apex}/* ${origin}/:splat 301!`,
  ...routes.map(path => `${path} ${path}/index.html 200`),
]);

const vercel = JSON.parse(await readFile("vercel.json", "utf8"));
vercel.redirects = [
  ...oldPaths.map(source => ({ source, destination: origin + course, permanent: true })),
  { source: "/:path*", has: [{ type: "host", value: apex }], destination: origin + "/:path*", permanent: true },
];
vercel.rewrites = routes.map(source => ({ source, destination: source + "/index.html" }));
await writeFile("vercel.json", JSON.stringify(vercel, null, 2) + "\n");

// Render branded link previews as PNGs. Keep titles as live data so that changing a batch
// does not require editing a poster or advertising an older intake on social networks.
const cards = [
  ["melmaa", "SOFTWARE & TRAINING", "Custom software", "for your business.", "Websites, mobile apps and technology training"],
  ["training", "NEXT BATCH   /   " + industrialBatch.toUpperCase(), "Industrial training", "for diploma students", "Full Stack Java with AI    •    6 months    •    Eluru & online"],
  ["platforms", "FOR EDUCATIONAL INSTITUTIONS", "Our learning", "platforms", "Sadhana    •    ECET    •    Attendra    •    ATS Pilot"],
];
const text = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const ribbon = Array.from({ length: 48 }, (_, i) =>
  `<path d="M645 ${560+i*2} C 915 ${280-i*5} 902 ${-90+i*13} 1060 ${235+i*3} S 1300 200 1370 25"/>`
).join("");
for (const [key, tag, first, second, caption] of cards) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
    <defs>
      <linearGradient id="bg"><stop stop-color="#080e27"/><stop offset="1" stop-color="#201958"/></linearGradient>
      <linearGradient id="ink"><stop stop-color="#16d6ff" stop-opacity="0"/><stop offset=".35" stop-color="#45a6ff"/><stop offset="1" stop-color="#b68aff"/></linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <g fill="none" stroke="url(#ink)" stroke-width="2">${ribbon}</g>
    <g font-family="Arial, sans-serif" font-weight="bold" fill="white">
      <text x="70" y="89" font-size="38">Melmaa Tech</text>
      <text x="72" y="198" font-size="20" fill="#8ad8ff" letter-spacing="3">${text(tag)}</text>
      <text x="68" y="299" font-size="74" letter-spacing="-3">${text(first)}</text>
      <text x="68" y="384" font-size="74" letter-spacing="-3" fill="#bcbaff">${text(second)}</text>
      <text x="72" y="455" font-weight="normal" font-size="25" fill="#e0e7ff">${text(caption)}</text>
      <text x="72" y="556" font-size="23" fill="#8ad8ff">${apex}</text>
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).png({ palette: true }).toFile("public/assets/" + key + "-social.png");
}

import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = resolve(projectRoot, "public");
const distRoot = resolve(projectRoot, "dist");

const { publicFiles, publicAssets } = JSON.parse(await readFile(new URL("./public-files.json", import.meta.url), "utf8"));

await mkdir(distRoot, { recursive: true });
await mkdir(resolve(distRoot, "assets"), { recursive: true });

for (const file of publicFiles) {
  await copyFile(resolve(publicRoot, file), resolve(distRoot, file));
}

for (const file of publicAssets) {
  await copyFile(resolve(publicRoot, "assets", file), resolve(distRoot, "assets", file));
}

console.log(`Published ${publicFiles.length} public files and ${publicAssets.length} approved assets.`);

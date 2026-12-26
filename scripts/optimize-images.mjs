import sharp from "sharp";
import { fileURLToPath } from "node:url";

const asset = name => fileURLToPath(new URL("../public/assets/" + name, import.meta.url));
const images = [
  ["melmaa-tech-industrial-training-nov-2025-may-2026.png", "training-collage", [480, 800, 1200]],
  ["approved-by-banner.png", "education-initiatives", [640, 1280, 1920]],
  ...["crr1", "crr2", "crr3", "gud1"].map(name => [name + ".jpg", name, [640, 1280]]),
  ["aboutbgm.jpeg", "aboutbgm", [640]],
  ["shaikcharuk.jpg", "shaikcharuk", [512]],
  ["MelmaatechLogo.PNG", "melmaa-logo", [240]],
];

for (const [input, name, widths] of images) {
  for (const width of widths) {
    const output = asset(name + "-" + width + ".webp");
    const file = await sharp(asset(input)).rotate().resize({ width }).webp({ quality: 82 }).toFile(output);
    console.log(name, width, Math.round(file.size / 1024), "KiB");
  }
}

for (const size of [192, 512]) {
  await sharp(asset("MelmaatechLogo.PNG"))
    .resize(size, size, { fit: "contain", background: "#fff" })
    .png().toFile(asset("icon-" + size + ".png"));
}

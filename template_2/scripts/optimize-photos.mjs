// Compress client photos: photos-raw/*.{jpg,png,heic,webp} -> src/photos/<name>.webp (max 1600px)
// Also creates public/og.jpg (1200x630) from the heroImage in data.ts.
// Usage: npm run photos
import { readdir, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAW = "photos-raw", OUT = "src/photos";
await mkdir(OUT, { recursive: true });
const files = existsSync(RAW) ? (await readdir(RAW)).filter((f) => /\.(jpe?g|png|webp|heic|avif|tiff?)$/i.test(f)) : [];
for (const f of files) {
  const name = path.parse(f).name + ".webp";
  const info = await sharp(path.join(RAW, f)).rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78 }).toFile(path.join(OUT, name));
  console.log(`✓ ${f} -> ${OUT}/${name} (${Math.round(info.size / 1024)} KB)`);
}

// og.jpg from the hero image named in data.ts
const data = await readFile("src/data.ts", "utf8");
const hero = data.match(/heroImage:\s*"([^"]+)"/)?.[1];
if (hero && existsSync(path.join(OUT, hero))) {
  await sharp(path.join(OUT, hero)).resize(1200, 630, { fit: "cover", position: "attention" })
    .jpeg({ quality: 82, mozjpeg: true }).toFile("public/og.jpg");
  console.log("✓ public/og.jpg (1200×630)");
}
if (!files.length) console.log("No files in photos-raw/ — nothing to compress.");

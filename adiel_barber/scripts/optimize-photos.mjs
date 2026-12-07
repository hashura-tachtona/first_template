// Compress the business's photos: business/photos-raw/* -> business/photos/<name>.webp (max 1600px)
// Also creates business/photos/og.jpg (1200x630, for WhatsApp/Facebook previews) from the hero photo.
// Usage: npm run photos
import { readdir, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAW = "business/photos-raw", OUT = "business/photos";
await mkdir(RAW, { recursive: true });
await mkdir(OUT, { recursive: true });

const files = (await readdir(RAW)).filter((f) => /\.(jpe?g|png|webp|heic|avif|tiff?)$/i.test(f));
for (const f of files) {
  const name = path.parse(f).name + ".webp";
  const info = await sharp(path.join(RAW, f)).rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78 }).toFile(path.join(OUT, name));
  console.log(`✓ ${f} -> ${OUT}/${name} (${Math.round(info.size / 1024)} KB)`);
}
if (!files.length) console.log(`No photos in ${RAW}/ — nothing to compress.`);

// og.jpg from the hero photo named in data.ts ("hero" or "hero.jpg" both work)
const data = await readFile("business/data.ts", "utf8");
const hero = data.match(/heroImage:\s*"([^"]+)"/)?.[1];
const heroBase = hero?.replace(/\.[^.]+$/, "").toLowerCase();
const heroFile = heroBase && (await readdir(OUT)).find(
  (f) => /\.(jpe?g|png|webp|avif)$/i.test(f) && f.replace(/\.[^.]+$/, "").toLowerCase() === heroBase && f !== "og.jpg"
);
if (heroFile && existsSync(path.join(OUT, heroFile))) {
  await sharp(path.join(OUT, heroFile)).resize(1200, 630, { fit: "cover", position: "attention" })
    .jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, "og.jpg"));
  console.log(`✓ ${OUT}/og.jpg (1200×630) from ${heroFile}`);
} else if (hero) {
  console.log(`! heroImage "${hero}" not found in ${OUT}/ — og.jpg not created.`);
}

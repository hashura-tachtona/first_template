// Demo only: if src/photos has no images yet, download the sample barbershop
// media (AI-generated photos + hero video) so the demo builds out of the box.
// For a real client this does nothing, because src/photos already has files.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { readdir, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import AdmZip from "adm-zip";

const DEMO_ZIP =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_2z07X7e4sPXMws5vplnwocTE5wW/e0c8adbd-fd9a-43c9-9e64-3e36f8d90e44.zip";

await mkdir("src/photos", { recursive: true });
const has = (await readdir("src/photos")).some((f) => /\.(webp|jpe?g|png|avif|mp4|webm)$/i.test(f));
if (has || process.env.SKIP_DEMO_MEDIA) process.exit(0);

console.log("src/photos is empty: fetching demo media…");
try {
  const res = await fetch(DEMO_ZIP);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const zip = new AdmZip(Buffer.from(await res.arrayBuffer()));
  let n = 0;
  for (const e of zip.getEntries()) {
    const m = e.entryName.match(/^landing-template\/(src\/photos\/[^/]+|public\/og\.jpg)$/);
    if (!m || e.isDirectory) continue;
    await writeFile(m[1], e.getData());
    n++;
  }
  console.log(`✓ ${n} demo files added`);
} catch (err) {
  console.warn(`! Could not fetch demo media (${err.message}). The page will build with placeholders.`);
  if (!existsSync("public/og.jpg")) console.warn("  Add your own photos to photos-raw/ and run `npm run photos`.");
}

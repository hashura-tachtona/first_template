import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { business as b } from "./business/data.ts";

const PHOTOS = path.resolve(import.meta.dirname, "business/photos");

/** Finds a file in business/photos by name, with or without extension ("hero" → hero.webp) */
function findPhoto(name?: string): string | undefined {
  if (!name || !fs.existsSync(PHOTOS)) return undefined;
  const files = fs.readdirSync(PHOTOS);
  const lower = name.toLowerCase();
  const base = lower.replace(/\.[^.]+$/, "");
  return (
    files.find((f) => f.toLowerCase() === lower) ??
    files.find((f) => /\.(jpe?g|png|webp)$/i.test(f) && f.toLowerCase().replace(/\.[^.]+$/, "") === base)
  );
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Builds <head> SEO tags + LocalBusiness JSON-LD from business/data.ts, so crawlers and WhatsApp previews see them without JS */
function seoFromData(): Plugin {
  const remoteOg = b.seo.ogImage && /^https?:/.test(b.seo.ogImage) ? b.seo.ogImage : "";
  const ogSrc = remoteOg ? undefined : findPhoto(b.seo.ogImage) ?? findPhoto("og") ?? findPhoto(b.heroImage);
  const ogFile = ogSrc ? `og-image${path.extname(ogSrc)}` : "";
  const site = (b.seo.siteUrl ?? "").replace(/\/$/, "");
  const og = remoteOg || (ogFile ? (site ? `${site}/${ogFile}` : ogFile) : "");
  const initial = [...b.name.trim()][0] ?? "•";
  const favicon = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='16' fill='${b.theme.bg}'/><text x='32' y='45' text-anchor='middle' font-family='Arial,sans-serif' font-weight='800' font-size='36' fill='${b.theme.accent}'>${esc(initial)}</text></svg>`;

  return {
    name: "seo-from-data",
    buildStart() {
      if (!site) this.warn("seo.siteUrl is empty: share previews will use relative links. Fill it in before going live.");
      if (!ogSrc && !remoteOg) this.warn("No og / hero image found in business/photos for share previews.");
    },
    generateBundle() {
      if (ogSrc) this.emitFile({ type: "asset", fileName: ogFile, source: fs.readFileSync(path.join(PHOTOS, ogSrc)) });
    },
    transformIndexHtml(html) {
      const phoneIntl = b.whatsapp ? `+${b.whatsapp.replace(/\D/g, "")}` : b.phone;

      const ld: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": b.schemaType || "LocalBusiness",
        name: b.name,
        description: b.seo.description,
        url: site || undefined,
        image: og || undefined,
        telephone: phoneIntl,
        address: { "@type": "PostalAddress", streetAddress: b.address, addressLocality: b.city, addressCountry: "IL" },
        hasMap: b.mapsUrl,
        openingHoursSpecification: b.hours
          .map((h, i) => (h.closed ? null : { "@type": "OpeningHoursSpecification", dayOfWeek: DAY[i], opens: h.open, closes: h.close }))
          .filter(Boolean),
        makesOffer: b.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title },
          ...(/^\d+$/.test(s.price) ? { price: s.price, priceCurrency: "ILS" } : {}),
        })),
        sameAs: Object.values(b.social || {}).filter(Boolean),
      };
      if (b.geo) ld.geo = { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng };

      const tags = `
    <title>${esc(b.seo.title)}</title>
    <meta name="description" content="${esc(b.seo.description)}" />
    <meta name="theme-color" content="${esc(b.theme.bg)}" />
    <link rel="icon" href="data:image/svg+xml,${encodeURIComponent(favicon)}" />${site ? `
    <link rel="canonical" href="${esc(site)}/" />
    <meta property="og:url" content="${esc(site)}/" />` : ""}
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="he_IL" />
    <meta property="og:site_name" content="${esc(b.name)}" />
    <meta property="og:title" content="${esc(b.seo.title)}" />
    <meta property="og:description" content="${esc(b.seo.description)}" />
    <meta property="og:image" content="${esc(og)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(b.seo.title)}" />
    <meta name="twitter:description" content="${esc(b.seo.description)}" />
    <meta name="twitter:image" content="${esc(og)}" />
    <style>:root{--bg:${b.theme.bg};--accent:${b.theme.accent};--text:${b.theme.text}}html{background:${b.theme.bg}}</style>
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`;
      return html.replace(/<!-- %SEO%[^>]*-->/, tags);
    },
  };
}

export default defineConfig({
  // "./" makes the build work on any host, including GitHub Pages sub-paths
  base: "./",
  plugins: [react(), seoFromData()],
  build: { assetsInlineLimit: 0, cssMinify: true },
});

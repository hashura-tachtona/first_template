import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { business as b } from "./src/data.ts";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Builds <head> SEO tags + LocalBusiness JSON-LD from src/data.ts, so crawlers and WhatsApp previews see them without JS */
function seoFromData(): Plugin {
  return {
    name: "seo-from-data",
    transformIndexHtml(html) {
      const site = b.seo.siteUrl.replace(/\/$/, "");
      const og = /^https?:/.test(b.seo.ogImage) ? b.seo.ogImage : `${site}/${b.seo.ogImage.replace(/^\//, "")}`;
      const phoneIntl = b.whatsapp ? `+${b.whatsapp.replace(/\D/g, "")}` : b.phone;

      const ld: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": b.schemaType || "LocalBusiness",
        name: b.name,
        description: b.seo.description,
        url: site,
        image: og,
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
    <link rel="canonical" href="${esc(site)}/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="he_IL" />
    <meta property="og:site_name" content="${esc(b.name)}" />
    <meta property="og:title" content="${esc(b.seo.title)}" />
    <meta property="og:description" content="${esc(b.seo.description)}" />
    <meta property="og:url" content="${esc(site)}/" />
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

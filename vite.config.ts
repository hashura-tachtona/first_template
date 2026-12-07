import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { business } from './src/data.ts'
import { buildJsonLd } from './src/lib/seo.ts'

const PHOTOS_DIR = path.resolve(import.meta.dirname, 'src/photos')
const MAX_PHOTO_KB = 450

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * כותב את ה־SEO ישירות לתוך index.html בזמן הבנייה
 * (פייסבוק / וואטסאפ / גוגל לא מריצים JS — לכן זה חייב להיות ב־HTML הסטטי).
 */
function businessHtml(): Plugin {
  const og = business.seo.ogImage
  const isRemote = /^https?:\/\//.test(og)
  const ogFile = isRemote ? '' : `og-image${path.extname(og) || '.jpg'}`
  const site = business.seo.siteUrl?.replace(/\/$/, '')
  const ogUrl = isRemote ? og : site ? `${site}/${ogFile}` : ogFile

  return {
    name: 'business-html',
    buildStart() {
      // אזהרה על תמונות כבדות
      if (!fs.existsSync(PHOTOS_DIR)) return
      for (const f of fs.readdirSync(PHOTOS_DIR)) {
        const kb = fs.statSync(path.join(PHOTOS_DIR, f)).size / 1024
        if (kb > MAX_PHOTO_KB)
          this.warn(`src/photos/${f} שוקלת ${Math.round(kb)}KB — מומלץ לדחוס מתחת ל־${MAX_PHOTO_KB}KB (ראו README)`)
      }
      if (!site) this.warn('seo.siteUrl ריק — תגיות og:image יהיו יחסיות. מלאו אותו לפני העלאה לאוויר.')
    },
    transformIndexHtml(html) {
      const { theme, seo } = business
      const head = [
        `<title>${esc(seo.title)}</title>`,
        `<meta name="description" content="${esc(seo.description)}" />`,
        `<meta name="theme-color" content="${esc(theme.bg)}" />`,
        `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='${theme.bg}'/><text x='16' y='23' text-anchor='middle' font-family='Arial' font-weight='700' font-size='18' fill='${theme.accent}'>${[...business.name][0]}</text></svg>`,
        )}" />`,
        site ? `<link rel="canonical" href="${esc(site)}/" />` : '',
        `<meta property="og:type" content="website" />`,
        `<meta property="og:locale" content="he_IL" />`,
        `<meta property="og:site_name" content="${esc(business.name)}" />`,
        `<meta property="og:title" content="${esc(seo.title)}" />`,
        `<meta property="og:description" content="${esc(seo.description)}" />`,
        site ? `<meta property="og:url" content="${esc(site)}/" />` : '',
        `<meta property="og:image" content="${esc(ogUrl)}" />`,
        `<meta property="og:image:alt" content="${esc(business.name)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<style>:root{--bg:${theme.bg};--accent:${theme.accent};--text:${theme.text}}</style>`,
        `<script type="application/ld+json">${JSON.stringify(buildJsonLd(business, ogUrl)).replace(/</g, '\\u003c')}</script>`,
      ]
        .filter(Boolean)
        .join('\n    ')
      return html.replace('<!--business-head-->', head)
    },
    generateBundle() {
      if (isRemote) return
      const src = path.join(PHOTOS_DIR, og)
      if (!fs.existsSync(src)) {
        this.warn(`seo.ogImage "${og}" לא נמצא ב־src/photos`)
        return
      }
      this.emitFile({ type: 'asset', fileName: ogFile, source: fs.readFileSync(src) })
    },
  }
}

export default defineConfig({
  // נתיבים יחסיים — עובד גם ב־Vercel/Netlify וגם בתת־תיקייה של GitHub Pages
  base: './',
  plugins: [react(), businessHtml()],
  build: { assetsInlineLimit: 2048 },
})

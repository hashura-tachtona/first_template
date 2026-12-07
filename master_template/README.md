# Master landing page template

One template for every local business. The page code never changes: each business is just
**one folder, `business/`**, with its details in `data.ts` and its photos in `photos/`.

```
business/
  data.ts        ← name, phone, address, hours, prices, colors, every text on the page
  photos/        ← photos the page uses (jpg / png / webp, optional hero.mp4)
  photos-raw/    ← optional: drop original photos here and run `npm run photos` to compress them
src/             ← page code, don't touch per business
```

## New business in 4 steps

1. **Copy the template** (or replace the `business/` folder in a copy):
   ```bash
   cp -r master_template client-new-business && cd client-new-business && npm install
   ```
2. **Photos:** delete the sample photos in `business/photos/`, then either
   - put the new photos straight into `business/photos/`, or
   - put the originals (any size, jpg/png/heic) into `business/photos-raw/` and run `npm run photos`.
     That compresses them to WebP in `business/photos/` and makes `og.jpg`, the WhatsApp/Facebook preview image.

   Name the main photo `hero` (e.g. `hero.jpg`). Every other photo shows up in the gallery automatically.
3. **Values:** edit `business/data.ts`. Name, phone, WhatsApp, address, map link, hours, services and prices,
   colors (`theme`), social links, `texts` (every title and button label on the page) and `seo`.
4. **Run / publish:**
   ```bash
   npm run dev      # preview at http://localhost:5173
   npm run build    # static site in dist/, ready for Netlify / Vercel / GitHub Pages
   ```
   Once the site has a domain, set `seo.siteUrl` and build again.

## Photo rules
- In `data.ts`, refer to a photo by file name, with or without the extension: `"hero"` finds `hero.jpg` or `hero.webp`.
- No `gallery` list in `data.ts` → every photo in `business/photos/` is shown, sorted by name, except hero and og.
  Add a `gallery` list only to set the order, captions (`alt`) or cropping (`pos`).
- `heroVideo` is optional: a short silent mp4 under 1 MB. Delete the line if there is no video.
- The favicon is generated from the business name's first letter and the theme colors.

// כל התמונות ב־src/photos נטענות אוטומטית; ב־data.ts כותבים רק את שם הקובץ.
const files = import.meta.glob<string>('../photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const byName: Record<string, string> = {}
for (const [p, url] of Object.entries(files)) byName[p.split('/').pop()!] = url

/** מחזיר URL לתמונה, או undefined אם אין (ואז מוצג placeholder) */
export function photo(name?: string): string | undefined {
  if (!name) return undefined
  if (/^https?:\/\//.test(name)) return name
  const url = byName[name]
  if (!url && import.meta.env.DEV) console.warn(`[photos] "${name}" לא נמצא ב־src/photos`)
  return url
}

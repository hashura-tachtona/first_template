import type { Business } from '../types.ts'
import { HEBREW_DAYS } from '../types.ts'
import { toE164 } from './phone.ts'

const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** LocalBusiness JSON-LD (Schema.org), נבנה כולו מ־data.ts */
export function buildJsonLd(b: Business, ogImageUrl: string) {
  const url = b.seo.siteUrl?.replace(/\/$/, '')
  const sameAs = Object.values(b.social ?? {}).filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': b.schemaType || 'LocalBusiness',
    name: b.name,
    description: b.description,
    slogan: b.tagline,
    telephone: toE164(b.phone),
    ...(url ? { url, '@id': `${url}/#business` } : {}),
    image: ogImageUrl,
    ...(b.priceRange ? { priceRange: b.priceRange } : {}),
    hasMap: b.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.address,
      addressLocality: b.city,
      addressCountry: 'IL',
    },
    openingHoursSpecification: b.hours
      .filter((h) => !h.closed)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${EN_DAYS[HEBREW_DAYS.indexOf(h.day)]}`,
        opens: h.open,
        closes: h.close,
      })),
    makesOffer: b.services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title },
      ...(typeof s.price === 'number' ? { price: s.price, priceCurrency: 'ILS' } : {}),
    })),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

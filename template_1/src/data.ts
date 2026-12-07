import type { Business } from './types.ts'

/**
 * ==============================================
 *  קובץ ההגדרות היחיד של הלקוח.
 *  משנים רק את הקובץ הזה + התמונות ב־src/photos
 * ==============================================
 */
export const business: Business = {
  schemaType: 'BarberShop',
  name: 'בלאק גולד ברברשופ',
  tagline: 'תספורת גברים ועיצוב זקן ברמה אחרת',
  city: 'רמת גן',
  description:
    'מספרת בוטיק לגברים בלב רמת גן. תספורות פייד מדויקות, עיצוב זקן עם מגבת חמה וגילוח בתער — באווירה רגועה, עם קפה טוב ובלי לחכות בתור.',

  phone: '054-555-1234',
  whatsapp: '054-555-1234',
  whatsappMessage: 'היי, אשמח לקבוע תור 🙂',

  address: "ז'בוטינסקי 50, רמת גן",
  mapsUrl: 'https://maps.google.com/?q=ז׳בוטינסקי+50+רמת+גן',

  heroImage: 'hero.jpg',
  priceRange: '₪₪',

  benefits: [
    { icon: 'scissors', title: 'דיוק בכל מילימטר', text: 'ספרים עם ניסיון של מעל 10 שנים בפייד ובתספורות קלאסיות.' },
    { icon: 'clock', title: 'בלי לחכות', text: 'קובעים תור בוואטסאפ ומגיעים בדיוק בזמן. אצלנו לא מחכים.' },
    { icon: 'coffee', title: 'חוויה, לא רק תספורת', text: 'מגבת חמה, אספרסו טוב ומוזיקה טובה. רבע שעה רק בשבילך.' },
  ],

  services: [
    { title: 'תספורת גבר', price: 90, note: 'כולל חפיפה ועיצוב' },
    { title: 'פייד / סקין פייד', price: 100 },
    { title: 'עיצוב זקן', price: 60, note: 'עם מגבת חמה ותער' },
    { title: 'תספורת + זקן', price: 140, note: 'הכי משתלם' },
    { title: 'גילוח קלאסי בתער', price: 80 },
    { title: 'תספורת ילד (עד גיל 12)', price: 70 },
  ],

  hours: [
    { day: 'ראשון', open: '09:00', close: '20:00' },
    { day: 'שני', open: '09:00', close: '20:00' },
    { day: 'שלישי', open: '09:00', close: '20:00' },
    { day: 'רביעי', open: '09:00', close: '21:00' },
    { day: 'חמישי', open: '09:00', close: '21:00' },
    { day: 'שישי', open: '08:00', close: '14:00' },
    { day: 'שבת', closed: true },
  ],

  gallery: [
    { src: 'gallery-1.jpg', alt: 'תספורת פייד קצרה בצדדים', pos: 'center 35%' },
    { src: 'gallery-2.jpg', alt: 'עיצוב זקן עם מגבת חמה' },
    { src: 'gallery-3.jpg', alt: 'עמדת הספר במספרה', pos: 'center top' },
    { src: 'gallery-4.jpg', alt: 'כלי עבודה: מספריים ותער' },
    { src: 'gallery-5.jpg', alt: 'אזור ההמתנה עם פינת קפה' },
    { src: '', alt: 'תמונה תתווסף בקרוב' },
  ],

  cta: {
    title: 'מוכן ללוק חדש?',
    text: 'מתקשרים או שולחים וואטסאפ — ונמצא לך תור עוד השבוע.',
  },

  social: {
    instagram: 'https://instagram.com/',
  },

  theme: {
    bg: '#0b0b0c',
    accent: '#d4af37', // זהב. לניאון: '#39ff88' / '#00e5ff' / '#ff2bd6'
    text: '#f4f1ea',
  },

  seo: {
    title: 'בלאק גולד ברברשופ | מספרת גברים ברמת גן',
    description:
      'מספרת בוטיק לגברים ברמת גן: תספורות פייד, עיצוב זקן וגילוח בתער. קובעים תור בטלפון או בוואטסאפ.',
    ogImage: 'hero.jpg',
    siteUrl: 'https://black-gold-barber.example.co.il',
  },
}

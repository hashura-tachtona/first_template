/** ימי השבוע בעברית — הסדר כאן קובע את הסדר בטבלת השעות */
export const HEBREW_DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'] as const
export type HebrewDay = (typeof HEBREW_DAYS)[number]

export type IconName =
  | 'scissors' | 'razor' | 'star' | 'clock' | 'heart' | 'shield'
  | 'sparkle' | 'leaf' | 'calendar' | 'award' | 'coffee' | 'dumbbell' | 'stethoscope'

export interface Service {
  title: string
  /** מחיר כמספר (יוצג כ־"80 ₪") או כטקסט חופשי ("החל מ־120 ₪") */
  price: number | string
  note?: string
}

export type Hours =
  | { day: HebrewDay; open: string; close: string; closed?: false }
  | { day: HebrewDay; closed: true; open?: never; close?: never }

export interface GalleryItem {
  /** שם קובץ מתוך src/photos (למשל "cut-1.jpg"), כתובת https מלאה, או "" לחלון ריק */
  src: string
  alt: string
  /** חיתוך התמונה: ערך CSS object-position, למשל "center 30%" או "left top" */
  pos?: string
}

export interface Benefit {
  icon: IconName
  title: string
  text: string
}

export interface Theme {
  /** צבע רקע ראשי (כהה) */
  bg: string
  /** צבע הדגשה: זהב ‎#d4af37 / ניאון ‎#39ff88 וכו' */
  accent: string
  /** צבע טקסט ראשי */
  text: string
}

export interface Business {
  /** סוג העסק ל־Schema.org: BarberShop, BeautySalon, HairSalon, DaySpa, MedicalClinic, Dentist, ExerciseGym, HealthClub, LocalBusiness ... */
  schemaType?: string
  name: string
  tagline: string
  city: string
  description: string
  /** טלפון בפורמט ישראלי: "054-555-1234" */
  phone: string
  /** מספר וואטסאפ. ריק = הכפתור לא מוצג */
  whatsapp?: string
  /** הודעה שתופיע מוכנה בוואטסאפ */
  whatsappMessage?: string
  address: string
  mapsUrl: string
  heroImage: string
  /** ממוצע מחירים לגוגל: "₪", "₪₪" ... (לא חובה) */
  priceRange?: string
  benefits: Benefit[]
  services: Service[]
  hours: Hours[]
  gallery: GalleryItem[]
  cta?: { title: string; text: string }
  social?: { instagram?: string; facebook?: string; tiktok?: string }
  theme: Theme
  seo: {
    title: string
    description: string
    /** שם קובץ מתוך src/photos — יועתק בבנייה ל־og-image.<ext> */
    ogImage: string
    /** הכתובת הסופית של האתר (לתגיות OG מוחלטות), למשל "https://black-gold.co.il" */
    siteUrl?: string
  }
}

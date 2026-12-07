export interface Service {
  title: string;
  price: string; // free text: "80", "מ-120", "60–90"
  note?: string;
}

export interface HoursRow {
  /** Display name, e.g. "ראשון" */
  day: string;
  /** "09:00" – ignored when closed */
  open?: string;
  close?: string;
  closed?: boolean;
}

export interface GalleryItem {
  /** File name inside src/photos (e.g. "fade.webp"). Empty string = placeholder slot */
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 20%" or "top" */
  pos?: string;
}

export interface Benefit {
  title: string;
  text: string;
  /** One of the built-in icons */
  icon: "star" | "clock" | "shield" | "scissors" | "heart" | "spark" | "pin" | "leaf";
}

export interface Business {
  name: string;
  tagline: string;
  city: string;
  description: string;
  /** schema.org type: HairSalon, BeautySalon, MedicalClinic, ExerciseGym, DaySpa, Dentist... */
  schemaType: string;

  /** Local format is fine: "052-123-4567" */
  phone: string;
  /** International digits only, no +: "972521234567". Empty string hides the button */
  whatsapp?: string;
  whatsappMessage?: string;

  address: string;
  mapsUrl: string;
  geo?: { lat: number; lng: number };

  benefits: Benefit[];
  services: Service[];
  /** 7 rows in order: Sunday → Saturday (today is highlighted automatically) */
  hours: HoursRow[];

  heroImage: string;
  /** Optional looping hero video in src/photos (mp4). Image is used as poster/fallback */
  heroVideo?: string;
  gallery: GalleryItem[];
  /** Minimum gallery slots; missing ones render as "photo coming soon" */
  gallerySlots?: number;

  theme: {
    bg: string;
    accent: string;
    text: string;
  };

  social?: { instagram?: string; facebook?: string; tiktok?: string };

  seo: {
    title: string;
    description: string;
    /** File in /public, e.g. "og.jpg" (1200×630) */
    ogImage: string;
    /** Final site URL, used for absolute OG/JSON-LD links */
    siteUrl: string;
  };
}

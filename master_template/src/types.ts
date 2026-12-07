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
  /** File name inside business/photos ("fade.webp" or just "fade"). Empty string = placeholder slot */
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 20%" or "top" */
  pos?: string;
}

export interface Review {
  /** Reviewer's name as they signed it, e.g. "Yakir G." */
  name: string;
  text: string;
  /** Free text shown as is, e.g. "03/05/2024" */
  date?: string;
  /** 1–5 stars. Leave out to hide the stars */
  rating?: number;
  /** Optional photo in business/photos that goes with the review */
  photo?: string;
  /** Where the review was posted, e.g. "Google", "איזי" */
  source?: string;
}

export type IconName = "star" | "clock" | "shield" | "scissors" | "heart" | "spark" | "pin" | "leaf";

export interface Benefit {
  title: string;
  text: string;
  /** One of the built-in icons */
  icon: IconName;
}

/** Every piece of visible text on the page that isn't a business detail */
export interface Texts {
  callButton: string;
  whatsappButton: string;
  about: { kicker: string };
  services: { kicker: string; title: string };
  gallery: { kicker: string; title: string; comingSoon: string };
  reviews: { kicker: string; title: string };
  hours: { kicker: string; title: string; openNow: string; closedNow: string; today: string; closed: string };
  location: { kicker: string; title: string; mapsButton: string };
  cta: { title: string; text: string };
  footer: { rights: string };
}

export interface Business {
  name: string;
  tagline: string;
  city: string;
  description: string;
  /** schema.org type: BarberShop, HairSalon, BeautySalon, MedicalClinic, ExerciseGym, DaySpa, Dentist... */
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

  /** File name in business/photos */
  heroImage: string;
  /** Optional looping hero video in business/photos (mp4). Image is used as poster/fallback */
  heroVideo?: string;
  /**
   * Leave out to show every photo in business/photos automatically
   * (except the hero and og files). List items to control order, captions and cropping.
   */
  gallery?: GalleryItem[];
  /** Minimum gallery slots; missing ones render as "photo coming soon" */
  gallerySlots?: number;

  theme: {
    bg: string;
    accent: string;
    text: string;
  };

  /** Customer reviews. Empty or missing = the section is hidden */
  reviews?: Review[];

  social?: { instagram?: string; facebook?: string; tiktok?: string };

  texts: Texts;

  seo: {
    title: string;
    description: string;
    /** File in business/photos used for WhatsApp/Facebook previews (1200×630). Defaults to "og.jpg", then heroImage */
    ogImage?: string;
    /** Final site URL, used for absolute OG/JSON-LD links. Empty until you have a domain */
    siteUrl?: string;
  };
}

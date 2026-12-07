import type { Business } from "./types.ts";

/**
 * ✂️  THE ONLY FILE YOU EDIT PER CLIENT  ✂️
 * Photos go in src/photos — reference them here by file name.
 * Sample client: a barbershop in Tel Aviv (fictional details).
 */
export const business: Business = {
  name: "BLADE & CO.",
  tagline: "מספרת גברים בוטיק. תספורת מדויקת, זקן מעוצב, אווירה שאין בשום מקום אחר.",
  city: "תל אביב",
  description:
    "15 שנה של מספרה עם יד בטוחה ועין לפרטים. אצלנו כל תספורת מתחילה בשיחה קצרה, ממשיכה בעבודה איטית ומדויקת ונגמרת בתוצאה שמחזיקה שבועות. קפה על הבית, מוזיקה טובה ותור בלי לחכות.",
  schemaType: "HairSalon",

  phone: "052-123-4567",
  whatsapp: "972521234567",
  whatsappMessage: "היי, אשמח לקבוע תור 🙌",

  address: "דיזנגוף 150, תל אביב",
  mapsUrl: "https://maps.google.com/?q=%D7%93%D7%99%D7%96%D7%A0%D7%92%D7%95%D7%A3+150+%D7%AA%D7%9C+%D7%90%D7%91%D7%99%D7%91",
  geo: { lat: 32.0853, lng: 34.7745 },

  benefits: [
    { icon: "scissors", title: "דיוק עד המילימטר", text: "פייד חלק, קווים חדים וגימור בתער. בלי קיצורי דרך." },
    { icon: "clock", title: "תור בזמן, באמת", text: "קובעים בוואטסאפ ונכנסים לכיסא בשעה שנקבעה." },
    { icon: "spark", title: "חוויה של פרימיום", text: "מגבת חמה, מוצרים איכותיים וקפה טוב בזמן ההמתנה." },
  ],

  services: [
    { title: "תספורת גבר", price: "90", note: "כולל חפיפה ועיצוב" },
    { title: "תספורת + זקן", price: "130", note: "החבילה הכי מבוקשת" },
    { title: "עיצוב זקן", price: "60", note: "קווים בתער ושמן זקן" },
    { title: "גילוח מגבת חמה", price: "80", note: "טקס גילוח קלאסי, 30 דק׳" },
    { title: "תספורת ילד", price: "70", note: "עד גיל 12" },
    { title: "צבע / גוונים", price: "מ-150", note: "בתיאום מראש" },
  ],

  hours: [
    { day: "ראשון", open: "09:00", close: "20:00" },
    { day: "שני", open: "09:00", close: "20:00" },
    { day: "שלישי", open: "09:00", close: "20:00" },
    { day: "רביעי", open: "09:00", close: "21:00" },
    { day: "חמישי", open: "09:00", close: "22:00" },
    { day: "שישי", open: "08:00", close: "14:00" },
    { day: "שבת", closed: true },
  ],

  heroImage: "hero.webp",
  heroVideo: "hero.mp4",
  gallery: [
    { src: "fade.webp", alt: "תספורת פייד חלקה עם קווים חדים", pos: "50% 35%" },
    { src: "beard.webp", alt: "עיצוב זקן בתער", pos: "50% 40%" },
    { src: "look.webp", alt: "לקוח עם תספורת קרופ מודרנית וזקן מעוצב", pos: "50% 25%" },
    { src: "towel.webp", alt: "גילוח מגבת חמה בכיסא עור", pos: "50% 50%" },
    { src: "tools.webp", alt: "כלי ספרות: מספריים, תער ומברשת גילוח", pos: "center" },
    { src: "chair.webp", alt: "כיסא ספר וינטג׳ במספרה", pos: "50% 60%" },
    { src: "", alt: "" },
    { src: "", alt: "" },
    { src: "", alt: "" },
  ],
  gallerySlots: 9,

  // Gold: accent "#d4af37" · Neon: accent "#39ffb0" / "#ff3ea5" / "#3ee8ff"
  theme: { bg: "#0b0b0d", accent: "#d4af37", text: "#f3efe6" },

  social: { instagram: "https://instagram.com/" },

  seo: {
    title: "BLADE & CO. | מספרת גברים בוטיק בתל אביב",
    description: "תספורת גבר, עיצוב זקן וגילוח מגבת חמה בדיזנגוף 150. קובעים תור בוואטסאפ ונכנסים בזמן.",
    ogImage: "og.jpg",
    siteUrl: "https://blade-and-co.example.com",
  },
};

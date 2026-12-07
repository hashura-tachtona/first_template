import type { Business } from "../src/types.ts";

/**
 * ✂️  THE ONLY FILE YOU EDIT PER BUSINESS  ✂️
 * Photos go in business/photos. Refer to them here by file name ("hero.jpg" or just "hero").
 * Sample business below: a barbershop in Tel Aviv (fictional details).
 */
export const business: Business = {
  name: "BLADE & CO.",
  tagline: "מספרת גברים בוטיק. תספורת מדויקת, זקן מעוצב, אווירה שאין בשום מקום אחר.",
  city: "תל אביב",
  description:
    "15 שנה של מספרה עם יד בטוחה ועין לפרטים. אצלנו כל תספורת מתחילה בשיחה קצרה, ממשיכה בעבודה איטית ומדויקת ונגמרת בתוצאה שמחזיקה שבועות. קפה על הבית, מוזיקה טובה ותור בלי לחכות.",
  schemaType: "BarberShop",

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

  heroImage: "hero",
  heroVideo: "hero.mp4", // optional, delete the line if there is no video

  // Gallery: leave it out and every photo in business/photos is shown (except hero / og).
  // To set order, captions and cropping, list them instead:
  // gallery: [
  //   { src: "fade", alt: "תספורת פייד חלקה עם קווים חדים", pos: "50% 35%" },
  //   { src: "beard", alt: "עיצוב זקן בתער" },
  // ],
  gallerySlots: 6, // minimum squares; empty ones show "coming soon"

  // Gold: accent "#d4af37" · Neon: accent "#39ffb0" / "#ff3ea5" / "#3ee8ff"
  theme: { bg: "#0b0b0d", accent: "#d4af37", text: "#f3efe6" },

  // Customer reviews (leave the list empty to hide the section). Sample review is fictional.
  reviews: [
    { name: "דני ל.", text: "הפייד הכי נקי שעשו לי, ובזמן בדיוק. כבר שנה שאני לא הולך לשום מקום אחר.", rating: 5, source: "Google" },
  ],

  social: { instagram: "https://instagram.com/" },

  // All the page's text that isn't a business detail
  texts: {
    callButton: "התקשרו עכשיו",
    whatsappButton: "וואטסאפ",
    about: { kicker: "קצת עלינו" },
    services: { kicker: "שירותים ומחירים", title: "מה עושים אצלנו" },
    gallery: { kicker: "גלריה", title: "העבודות שלנו", comingSoon: "תמונה בקרוב" },
    reviews: { kicker: "ביקורות", title: "מה הלקוחות אומרים" },
    hours: {
      kicker: "שעות פתיחה",
      title: "מתי אנחנו כאן",
      openNow: "פתוח עכשיו",
      closedNow: "סגור כרגע",
      today: "היום",
      closed: "סגור",
    },
    location: { kicker: "איך מגיעים", title: "המיקום שלנו", mapsButton: "פתיחה במפות" },
    cta: { title: "מוכנים לתור הבא?", text: "מתקשרים או שולחים הודעה, ותוך דקה יש לכם שעה." },
    footer: { rights: "כל הזכויות שמורות" },
  },

  seo: {
    title: "BLADE & CO. | מספרת גברים בוטיק בתל אביב",
    description: "תספורת גבר, עיצוב זקן וגילוח מגבת חמה בדיזנגוף 150. קובעים תור בוואטסאפ ונכנסים בזמן.",
    ogImage: "og.jpg", // preview image for WhatsApp/Facebook; `npm run photos` makes it from the hero
    siteUrl: "", // fill in once the site has a domain, e.g. "https://blade-and-co.co.il"
  },
};

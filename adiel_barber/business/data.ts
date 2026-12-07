import type { Business } from "../src/types.ts";

/**
 * ✂️  THE ONLY FILE YOU EDIT PER BUSINESS  ✂️
 * Photos go in business/photos. Refer to them here by file name ("hero.jpg" or just "hero").
 * Business: עדיאל עיצוב שיער, Hadera.
 */
export const business: Business = {
  name: "עדיאל עיצוב שיער",
  tagline: "מספרת הבוטיק של עדיאל. תספורות לגברים, לנוער ולילדים בחדרה, באווירה צעירה וכיפית.",
  city: "חדרה",
  description:
    "ספר גברים כבר מעל 7 שנים. אצל עדיאל כל תספורת מותאמת למבנה הראש, לפנים וללייפסטייל שלך, עם עמידה בזמנים, יחס אישי ואווירה ביתית. מספרה לגברים, לנוער ולילדים, עם שירות עם המון אהבה לכל לקוח.",
  schemaType: "BarberShop",

  phone: "053-285-1123",
  whatsapp: "972532851123",
  whatsappMessage: "היי עדיאל, אשמח לקבוע תור 🙂",

  address: "הנשיא וייצמן 32, חדרה",
  mapsUrl: "https://maps.google.com/?q=%D7%94%D7%A0%D7%A9%D7%99%D7%90+%D7%95%D7%99%D7%99%D7%A6%D7%9E%D7%9F+32+%D7%97%D7%93%D7%A8%D7%94",

  benefits: [
    { icon: "clock", title: "עמידה בזמנים", text: "קובעים תור מראש ונכנסים לכיסא בזמן. אצל עדיאל שעה שנקבעה היא שעה שנקבעה." },
    { icon: "scissors", title: "תספורת שמתאימה לך", text: "מעל 7 שנים של ניסיון בהתאמת תספורת למבנה הראש, לפנים וללייפסטייל." },
    { icon: "heart", title: "אווירה צעירה וכיפית", text: "אספרסו, צ'ייסר ושעווה במקום. שירות עם המון אהבה לכל לקוח." },
  ],

  services: [
    { title: "תספורת גבר / נוער", price: "70", note: "מותאמת למבנה הראש והפנים" },
    { title: "תספורת + זקן", price: "80", note: "החבילה המשתלמת" },
    { title: "סידור ועיצוב זקן", price: "מ-30", note: "המחיר לפי אורך הזקן" },
    { title: "גוונים וצבע לשיער", price: "בתיאום טלפוני", note: "לפי דרישת הלקוח" },
  ],

  hours: [
    { day: "ראשון", open: "10:00", close: "19:30" },
    { day: "שני", open: "09:00", close: "13:00" },
    { day: "שלישי", open: "10:00", close: "19:30" },
    { day: "רביעי", open: "10:00", close: "19:30" },
    { day: "חמישי", open: "10:00", close: "21:00" },
    { day: "שישי", open: "09:00", close: "13:00" },
    { day: "שבת", closed: true },
  ],

  heroImage: "hero",

  gallery: [
    { src: "hero", alt: "תספורת ילד: פייד גבוה עם תלתלים למעלה", pos: "50% 35%" },
    { src: "1-curly-fade-beard", alt: "פייד עם תלתלים וזקן מעוצב", pos: "50% 30%" },
    { src: "2-fade-beard-side", alt: "פייד קצר וזקן מעוצב, מבט מהצד", pos: "50% 30%" },
    { src: "3-pompadour", alt: "פומפדור עם פייד וזקן", pos: "50% 30%" },
    { src: "4-kid-cut", alt: "תספורת לילד קטן", pos: "50% 30%" },
    { src: "review-yakir", alt: "תספורת קצרה עם פייד, מול המראה במספרה", pos: "50% 30%" },
  ],

  // Gold on black, like the capes in the shop
  theme: { bg: "#0b0b0d", accent: "#d4af37", text: "#f3efe6" },

  reviews: [
    {
      name: "Yakir G.",
      text: "ספר מקצועי, מהיר, אמין והכי הכי חשוב בשבילי כלקוח בן אדם זהב!! אווירה כיפית וקלילה במספרה, אצלו שעה שנקבעה זה דבר קדוש. אין ספק שאני מצאתי את האחד שלי לרוץ איתו תקופה ארוכה מאוד אחרי שחיפשתי את עצמי בהמון מספרות!!",
      date: "03/05/2024",
      photo: "review-yakir",
      source: "איזי",
    },
  ],

  social: {},

  // All the page's text that isn't a business detail
  texts: {
    callButton: "התקשרו עכשיו",
    whatsappButton: "וואטסאפ",
    about: { kicker: "קצת עלינו" },
    services: { kicker: "מחירון המספרה", title: "שירותים ומחירים" },
    gallery: { kicker: "גלריה", title: "העבודות של עדיאל", comingSoon: "תמונה בקרוב" },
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
    cta: { title: "מוכנים לתספורת הבאה?", text: "מתקשרים או שולחים הודעה בוואטסאפ, ונמצא לכם תור." },
    footer: { rights: "כל הזכויות שמורות" },
  },

  seo: {
    title: "עדיאל עיצוב שיער | מספרת גברים וילדים בחדרה",
    description:
      "מספרת גברים, נוער וילדים בהנשיא וייצמן 32, חדרה. תספורת גבר 70 ₪, תספורת וזקן 80 ₪. מעל 7 שנים של ניסיון. קובעים תור ב-053-285-1123.",
    ogImage: "og.jpg",
    siteUrl: "", // fill in once the site has a domain
  },
};

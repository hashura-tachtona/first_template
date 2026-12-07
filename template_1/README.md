# תבנית דף נחיתה לעסקים מקומיים

דף נחיתה כהה ויוקרתי בעברית (RTL) למספרות, מכוני יופי, קליניקות, חדרי כושר ועוד.
**כל לקוח = קובץ אחד (`src/data.ts`) + התמונות שלו (`src/photos`).** לא נוגעים בשום קוד אחר.

טכנולוגיה: Vite + React + TypeScript, CSS רגיל. הבנייה יוצרת קבצים סטטיים בתיקייה `dist/` שאפשר להעלות ל־Vercel, ל־Netlify או ל־GitHub Pages.

---

## דף ללקוח חדש ב־10 דקות

### 1. העתקת הפרויקט (דקה)
```bash
cp -r local-biz-template client-dana-salon
cd client-dana-salon
rm -rf dist node_modules/.tmp
npm install
npm run dev        # http://localhost:5173
```

### 2. עריכת `src/data.ts` (5 דקות)
פותחים את הקובץ ומחליפים את הערכים. השרת מתרענן לבד בכל שמירה.

| שדה | מה כותבים | הערות |
|---|---|---|
| `schemaType` | `BarberShop` / `BeautySalon` / `HairSalon` / `NailSalon` / `DaySpa` / `MedicalClinic` / `Dentist` / `ExerciseGym` / `HealthClub` | סוג העסק לגוגל. אם לא בטוחים: `LocalBusiness` |
| `name`, `tagline`, `city`, `description` | טקסטים | `description` מוצג באזור "קצת עלינו" |
| `phone` | `"054-555-1234"` | הקישור `tel:` בפורמט ‎+972 נבנה אוטומטית |
| `whatsapp` | מספר, או `""` | **ריק = כפתור הוואטסאפ לא מוצג בכלל** |
| `whatsappMessage` | טקסט | ההודעה שתופיע מוכנה בוואטסאפ |
| `address`, `mapsUrl` | כתובת + קישור לגוגל מפות | בגוגל מפות: "שיתוף" ← "העתקת קישור". כפתור Waze נבנה מהכתובת |
| `heroImage` | `"hero.jpg"` | שם קובץ מתוך `src/photos` |
| `benefits` | 3 כרטיסים: `icon`, `title`, `text` | אייקונים זמינים: `scissors` `razor` `star` `clock` `heart` `shield` `sparkle` `leaf` `calendar` `award` `coffee` `dumbbell` `stethoscope` |
| `services` | `{ title, price, note? }` | `price: 90` יוצג כ־‎₪90. אפשר גם טקסט: `price: 'החל מ־120 ₪'` |
| `hours` | `{ day: 'ראשון', open: '09:00', close: '20:00' }` | יום סגור: `{ day: 'שבת', closed: true }`. **היום הנוכחי מודגש אוטומטית** (לפי שעון ישראל) + תגית "פתוח עכשיו" / "סגור כרגע" |
| `gallery` | `{ src, alt, pos? }` | `src: ''` = חלון ריק עם מסגרת מקווקוות "תמונה בקרוב". `pos` = נקודת החיתוך, למשל `'center 30%'` או `'left top'` |
| `cta` | `{ title, text }` | בלוק הקריאה לפעולה בסוף הדף |
| `social` | `instagram` / `facebook` / `tiktok` | מה שריק לא מוצג |
| `theme` | `{ bg, accent, text }` | ראו "ערכות צבע" בהמשך |
| `seo` | `title`, `description`, `ogImage`, `siteUrl` | **חובה למלא `siteUrl` לפני העלאה**, אחרת התצוגה המקדימה בוואטסאפ ובפייסבוק לא תעבוד |

> TypeScript בודק את הקובץ. אם שכחתם שדה או כתבתם יום לא קיים (למשל `'ראשן'`), יופיע קו אדום ב־VS Code, ו־`npm run build` ייכשל עם הסבר.

### 3. החלפת תמונות (3 דקות)
1. מוחקים את התמונות הישנות מ־`src/photos/` ומכניסים את החדשות.
2. מעדכנים את שמות הקבצים ב־`data.ts` (`heroImage`, `gallery`, `seo.ogImage`).

**גדלים מומלצים (חשוב למהירות):**
| תמונה | רוחב | משקל יעד |
|---|---|---|
| Hero | ‎1600px | עד ‎250KB |
| גלריה (יחס 4:5, לאורך) | ‎900px | עד ‎150KB |
| `ogImage` (שיתוף ברשתות) | ‎1200×630 | עד ‎300KB |

דוחסים בחינם ב־[squoosh.app](https://squoosh.app) (MozJPEG באיכות 70–75, או WebP). אם תמונה שוקלת יותר מ־‎450KB, הבנייה תציג אזהרה.
תמונות הגלריה נטענות ב־lazy loading, ותמונת ה־Hero נטענת בעדיפות גבוהה.

### 4. העלאה לאוויר (דקה)
```bash
npm run build      # יוצר את dist/
npm run preview    # בדיקה מקומית של הגרסה הסופית
```

- **Vercel**: מעלים את הפרויקט ל־GitHub ← "Add New Project" ← Vercel מזהה Vite לבד (Build: `npm run build`, Output: `dist`).
- **Netlify**: אותו דבר (Build: `npm run build`, Publish: `dist`), או גוררים את תיקיית `dist` ל־[app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages**: `npx gh-pages -d dist`. הנתיבים יחסיים (`base: './'`), כך שזה עובד גם בתת־תיקייה כמו `user.github.io/client`.

אחרי ההעלאה מעדכנים את `seo.siteUrl` לכתובת הסופית ובונים שוב.

---

## ערכות צבע
```ts
// זהב קלאסי (ברברשופ / יוקרה)
theme: { bg: '#0b0b0c', accent: '#d4af37', text: '#f4f1ea' }
// ניאון ירוק (חדר כושר)
theme: { bg: '#07090a', accent: '#39ff88', text: '#eefcf3' }
// ניאון תכלת (קליניקה / אסתטיקה)
theme: { bg: '#080b10', accent: '#00e5ff', text: '#eef8fb' }
// ורוד ניאון (מכון ציפורניים / יופי)
theme: { bg: '#0c090b', accent: '#ff2bd6', text: '#fbeff8' }
```
כל שאר הגוונים (כרטיסים, קווים, טקסט משני) נגזרים אוטומטית משלושת הצבעים האלה. גם ה־favicon נוצר מהאות הראשונה של שם העסק בצבע ה־accent.

---

## מה נבנה אוטומטית מ־`data.ts`
- `<title>`, ‏meta description, ‏canonical, ‏theme-color
- תגיות Open Graph ו־Twitter Card (נכתבות ל־HTML הסטטי בזמן הבנייה, כי וואטסאפ ופייסבוק לא מריצים JavaScript)
- קובץ `og-image.*` בשורש האתר
- **JSON-LD מסוג LocalBusiness**: שם, טלפון, כתובת, שעות פתיחה, שירותים ומחירים, רשתות חברתיות

**בדיקה אחרי העלאה:**
- [Rich Results Test של גוגל](https://search.google.com/test/rich-results) ל־JSON-LD
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) לתצוגה המקדימה (גם וואטסאפ משתמש בתגיות האלה)

---

## צ'קליסט לפני מסירה ללקוח
- [ ] טלפון ווואטסאפ נבדקו בלחיצה מהנייד
- [ ] כפתור "פתיחה במפות" מוביל למקום הנכון
- [ ] שעות הפתיחה נכונות, כולל שישי ושבת
- [ ] כל התמונות דחוסות, ולכל תמונה יש `alt` בעברית
- [ ] `seo.siteUrl` מעודכן לכתובת הסופית
- [ ] נבדק ברוחב ‎390px (נייד) וברוחב מחשב

## מבנה הפרויקט
```
src/
  data.ts          ← הקובץ היחיד שעורכים
  photos/          ← התמונות של הלקוח
  types.ts         ← הגדרת השדות (לא לשנות)
  App.tsx          ← כל הסקשנים
  styles.css       ← העיצוב
  lib/             ← טלפון, שעות, JSON-LD, טעינת תמונות, אנימציות
vite.config.ts     ← מזריק SEO / OG / JSON-LD ל־index.html בזמן הבנייה
```

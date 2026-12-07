import { useEffect, useMemo, useState, type ReactNode } from "react";
import { business as b } from "./data";
import { Icon } from "./Icons";
import { israelNow, photo, telHref, toMin, useReveal, waHref } from "./lib";

const hasWA = Boolean(b.whatsapp && b.whatsapp.trim());
const tel = telHref(b.phone);
const wa = hasWA ? waHref(b.whatsapp!, b.whatsappMessage) : "";

/** Keeps numbers, phones and times in LTR order inside RTL text */
const N = ({ children }: { children: ReactNode }) => <bdi className="ltr">{children}</bdi>;
/** Business name may be Latin ("BLADE & CO.") — isolate it so punctuation stays put in RTL */
const Name = () => <bdi>{b.name}</bdi>;

function Reveal({ children, as: Tag = "div", className = "", delay = 0 }: {
  children: ReactNode; as?: "div" | "li" | "article" | "figure"; className?: string; delay?: number;
}) {
  const r = useReveal<HTMLDivElement>();
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={r.ref as any} className={`${r.className} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: ReactNode }) {
  return (
    <Reveal className="head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
    </Reveal>
  );
}

function CallButtons({ big = false }: { big?: boolean }) {
  return (
    <div className={`ctas ${big ? "big" : ""}`}>
      <a className="btn gold" href={tel}>
        <Icon name="phone" /> התקשרו עכשיו
      </a>
      {hasWA && (
        <a className="btn ghost" href={wa} target="_blank" rel="noopener">
          <Icon name="whatsapp" /> וואטסאפ
        </a>
      )}
    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const img = photo(b.heroImage);
  const vid = photo(b.heroVideo);
  const [reduce] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  return (
    <header className="hero">
      <div className="hero-media">
        {vid && !reduce ? (
          <video src={vid} poster={img} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
        ) : img ? (
          <img src={img} alt="" fetchPriority="high" />
        ) : null}
      </div>
      <div className="hero-fade" />
      <nav className="topbar wrap" aria-label="ראשי">
        <span className="logo"><Name /></span>
        <a className="top-call" href={tel} aria-label={`התקשרו ${b.phone}`}>
          <Icon name="phone" size={18} /> <N>{b.phone}</N>
        </a>
      </nav>
      <div className="hero-copy wrap">
        <p className="kicker rise" style={{ animationDelay: ".1s" }}>
          <Icon name="pin" size={16} /> {b.city}
        </p>
        <h1 className="rise" style={{ animationDelay: ".22s" }}><Name /></h1>
        <p className="tagline rise" style={{ animationDelay: ".36s" }}>{b.tagline}</p>
        <div className="rise" style={{ animationDelay: ".5s" }}>
          <CallButtons big />
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="גללו למטה"><span /></a>
    </header>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="band wrap">
      <SectionHead kicker="קצת עלינו" title={<><Name /> · {b.city}</>} />
      <Reveal><p className="lead">{b.description}</p></Reveal>
      <ul className="benefits">
        {b.benefits.map((x, i) => (
          <Reveal as="li" key={x.title} className="card benefit" delay={i * 110}>
            <span className="ico"><Icon name={x.icon} size={26} /></span>
            <h3>{x.title}</h3>
            <p>{x.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** "90" → ₪90 · "מ-150" → מ-₪150 (text stays RTL, number stays LTR) */
function Price({ value }: { value: string }) {
  const m = value.match(/^(\D*?)(\d[\d.,\s–-]*)(.*)$/);
  if (!m) return <span className="price">{value}</span>;
  return (
    <span className="price">
      {m[1]}<N>{`₪${m[2].trim()}`}</N>{m[3]}
    </span>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  return (
    <section id="services" className="band wrap">
      <SectionHead kicker="שירותים ומחירים" title="מה עושים אצלנו" />
      <ul className="services">
        {b.services.map((s, i) => (
          <Reveal as="li" key={s.title} className="card service" delay={(i % 2) * 90}>
            <div>
              <h3>{s.title}</h3>
              {s.note && <p>{s.note}</p>}
            </div>
            <span className="dots" aria-hidden="true" />
            <Price value={s.price} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ---------- GALLERY ---------- */
function Gallery() {
  const items = useMemo(() => {
    const list = [...b.gallery];
    while (list.length < (b.gallerySlots ?? 0)) list.push({ src: "", alt: "" });
    return list;
  }, []);
  const [open, setOpen] = useState<number | null>(null);
  const real = items.map((g) => photo(g.src));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="gallery" className="band wrap">
      <SectionHead kicker="גלריה" title="העבודות שלנו" />
      <ul className="gallery">
        {items.map((g, i) => {
          const url = real[i];
          return (
            <Reveal as="li" key={i} delay={(i % 3) * 90} className={url ? "" : "ph"}>
              {url ? (
                <button className="shot" onClick={() => setOpen(i)} aria-label={`הגדלת תמונה: ${g.alt}`}>
                  <img src={url} alt={g.alt} loading="lazy" decoding="async" style={{ objectPosition: g.pos || "center" }} />
                </button>
              ) : (
                <div className="shot empty" role="img" aria-label="תמונה בקרוב">
                  <Icon name="photo" size={30} />
                  <span>תמונה בקרוב</span>
                </div>
              )}
            </Reveal>
          );
        })}
      </ul>
      {open !== null && real[open] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[open].alt} onClick={() => setOpen(null)}>
          <img src={real[open]} alt={items[open].alt} />
          <button className="close" aria-label="סגירה">×</button>
        </div>
      )}
    </section>
  );
}

/* ---------- HOURS ---------- */
function Hours() {
  const [{ day, minutes }] = useState(israelNow);
  const today = b.hours[day];
  const openNow = today && !today.closed && minutes >= toMin(today.open) && minutes < toMin(today.close);
  return (
    <section id="hours" className="band">
      <SectionHead kicker="שעות פתיחה" title="מתי אנחנו כאן" />
      <Reveal className="card hours">
        <p className={`status ${openNow ? "on" : "off"}`}>
          <span className="pulse" /> {openNow ? "פתוח עכשיו" : "סגור כרגע"}
        </p>
        <ul>
          {b.hours.map((h, i) => (
            <li key={h.day} className={i === day ? "today" : ""} aria-current={i === day ? "date" : undefined}>
              <span>
                {h.day}
                {i === day && <em>היום</em>}
              </span>
              <span>{h.closed ? "סגור" : <N>{`${h.open}–${h.close}`}</N>}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ---------- LOCATION ---------- */
function Location() {
  return (
    <section id="location" className="band">
      <SectionHead kicker="איך מגיעים" title="המיקום שלנו" />
      <Reveal className="card location">
        <div className="loc-art" aria-hidden="true">
          <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeOpacity=".12" />
              </pattern>
            </defs>
            <rect width="400" height="220" fill="url(#g)" />
            <path d="M-10 160C80 120 140 190 230 130S360 60 420 90" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="14" />
            <path d="M120-10L170 240" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="10" />
            <circle cx="205" cy="118" r="40" className="ping" />
          </svg>
          <span className="pin-mark"><Icon name="pin" size={34} /></span>
        </div>
        <div className="loc-body">
          <h3>{b.address}</h3>
          <p>{b.city}</p>
          <a className="btn gold" href={b.mapsUrl} target="_blank" rel="noopener">
            <Icon name="map" /> פתיחה במפות
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCta() {
  const bg = photo(b.heroImage);
  return (
    <section className="band wrap">
      <Reveal className="final">
        {bg && <img src={bg} alt="" loading="lazy" aria-hidden="true" />}
        <div className="final-in">
          <h2>מוכנים לתור הבא?</h2>
          <p>
            מתקשרים או שולחים הודעה, ותוך דקה יש לכם שעה. <N>{b.phone}</N>
          </p>
          <CallButtons big />
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const s = b.social || {};
  return (
    <footer className="footer wrap">
      <div>
        <strong className="logo"><Name /></strong>
        <p>{b.address}</p>
        <p><a href={tel}><N>{b.phone}</N></a></p>
      </div>
      <div className="social">
        {s.instagram && <a href={s.instagram} target="_blank" rel="noopener" aria-label="אינסטגרם"><Icon name="instagram" /></a>}
        {s.facebook && <a href={s.facebook} target="_blank" rel="noopener" aria-label="פייסבוק"><Icon name="facebook" /></a>}
        {s.tiktok && <a href={s.tiktok} target="_blank" rel="noopener" aria-label="טיקטוק"><Icon name="tiktok" /></a>}
      </div>
      <p className="copy">© <N>{new Date().getFullYear()}</N> <Name /> · כל הזכויות שמורות</p>
    </footer>
  );
}

/* Sticky mobile action bar, appears after the hero */
function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`sticky ${show ? "show" : ""}`} aria-hidden={!show}>
      <a className="btn gold" href={tel} tabIndex={show ? 0 : -1}>
        <Icon name="phone" /> התקשרו עכשיו
      </a>
      {hasWA && (
        <a className="btn wa" href={wa} target="_blank" rel="noopener" aria-label="וואטסאפ" tabIndex={show ? 0 : -1}>
          <Icon name="whatsapp" size={24} />
        </a>
      )}
    </div>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Services />
        <Gallery />
        <div className="visit wrap">
          <Hours />
          <Location />
        </div>
        <FinalCta />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}

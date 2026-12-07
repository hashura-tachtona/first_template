import { useEffect, useMemo, useRef, useState } from 'react'
import { business as b } from './data'
import { photo } from './lib/photos'
import { telHref, whatsappHref } from './lib/phone'
import { isOpenNow, nowInIsrael } from './lib/hours'
import { useReveal } from './lib/useReveal'
import { Icon } from './components/Icon'

/** מספרים/טלפונים/שעות תמיד משמאל לימין בתוך טקסט עברי */
const Ltr = ({ children }: { children: React.ReactNode }) => <bdi dir="ltr">{children}</bdi>

const Price = ({ value }: { value: number | string }) =>
  typeof value === 'number' ? (
    <Ltr>
      <span className="cur">₪</span>
      {value.toLocaleString('he-IL')}
    </Ltr>
  ) : (
    <>{value}</>
  )

const hasWhatsapp = Boolean(b.whatsapp?.trim())
const wa = hasWhatsapp ? whatsappHref(b.whatsapp!, b.whatsappMessage) : ''
const tel = telHref(b.phone)
const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(`${b.address}`)}&navigate=yes`

function CallButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`btn-row${compact ? ' btn-row--compact' : ''}`}>
      <a className="btn btn--primary" href={tel}>
        <Icon name="phone" size={20} />
        <span>
          התקשרו עכשיו{!compact && <> · <Ltr>{b.phone}</Ltr></>}
        </span>
      </a>
      {hasWhatsapp && (
        <a className="btn btn--ghost" href={wa} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={20} />
          <span>וואטסאפ</span>
        </a>
      )}
    </div>
  )
}

function Hero({ heroRef }: { heroRef: React.RefObject<HTMLElement | null> }) {
  const src = photo(b.heroImage)
  return (
    <header className="hero" ref={heroRef}>
      <div className="hero__media">
        {src ? (
          <img src={src} alt="" fetchPriority="high" decoding="async" />
        ) : (
          <div className="hero__fallback" />
        )}
      </div>
      <nav className="topbar container" aria-label="ניווט ראשי">
        <span className="topbar__brand">{b.name}</span>
        <a className="topbar__call" href={tel} aria-label={`התקשרו ל${b.name}`}>
          <Icon name="phone" size={16} />
          <Ltr>{b.phone}</Ltr>
        </a>
      </nav>
      <div className="hero__content container">
        <p className="eyebrow">
          <Icon name="pin" size={16} /> {b.city}
        </p>
        <h1 className="hero__title">{b.name}</h1>
        <p className="hero__tagline">{b.tagline}</p>
        <CallButtons />
      </div>
    </header>
  )
}

function About() {
  return (
    <section className="section container" id="about" aria-labelledby="about-title">
      <div className="section__head reveal">
        <p className="kicker">מי אנחנו</p>
        <h2 id="about-title">קצת עלינו</h2>
        <p className="lead">{b.description}</p>
      </div>
      <ul className="benefits">
        {b.benefits.slice(0, 3).map((x, i) => (
          <li className="card benefit reveal" style={{ transitionDelay: `${i * 90}ms` }} key={x.title}>
            <span className="benefit__icon">
              <Icon name={x.icon} size={26} />
            </span>
            <h3>{x.title}</h3>
            <p>{x.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Services() {
  return (
    <section className="section container" id="services" aria-labelledby="services-title">
      <div className="section__head reveal">
        <p className="kicker">תפריט</p>
        <h2 id="services-title">שירותים ומחירים</h2>
      </div>
      <ul className="services">
        {b.services.map((s, i) => (
          <li className="card service reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }} key={s.title}>
            <div className="service__text">
              <h3>{s.title}</h3>
              {s.note && <p>{s.note}</p>}
            </div>
            <span className="service__price">
              <Price value={s.price} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Gallery() {
  if (!b.gallery.length) return null
  return (
    <section className="section container" id="gallery" aria-labelledby="gallery-title">
      <div className="section__head reveal">
        <p className="kicker">גלריה</p>
        <h2 id="gallery-title">מהעבודות שלנו</h2>
      </div>
      <ul className="gallery">
        {b.gallery.map((g, i) => {
          const src = photo(g.src)
          return (
            <li className="gallery__item reveal" style={{ transitionDelay: `${(i % 3) * 80}ms` }} key={i}>
              {src ? (
                <figure>
                  <img
                    src={src}
                    alt={g.alt}
                    loading="lazy"
                    decoding="async"
                    width={900}
                    height={1125}
                    style={g.pos ? { objectPosition: g.pos } : undefined}
                  />
                </figure>
              ) : (
                <div className="gallery__empty" role="img" aria-label="תמונה תתווסף בקרוב">
                  <Icon name="sparkle" size={28} />
                  <span>תמונה בקרוב</span>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function OpeningHours() {
  const [now, setNow] = useState(() => nowInIsrael())
  useEffect(() => {
    const t = setInterval(() => setNow(nowInIsrael()), 60_000)
    return () => clearInterval(t)
  }, [])
  const open = useMemo(() => isOpenNow(b.hours, now), [now])

  return (
    <section className="section container" id="hours" aria-labelledby="hours-title">
      <div className="section__head reveal">
        <p className="kicker">מתי פתוח</p>
        <h2 id="hours-title">שעות פתיחה</h2>
      </div>
      <div className="card hours reveal">
        <p className={`status ${open ? 'status--open' : 'status--closed'}`} role="status">
          <span className="status__dot" aria-hidden="true" />
          {open ? 'פתוח עכשיו' : 'סגור כרגע'}
        </p>
        <table className="hours__table">
          <caption className="sr-only">שעות פתיחה לפי ימים</caption>
          <tbody>
            {b.hours.map((h) => {
              const isToday = h.day === now.day
              return (
                <tr key={h.day} className={isToday ? 'is-today' : undefined} aria-current={isToday ? 'date' : undefined}>
                  <th scope="row">
                    יום {h.day}
                    {isToday && <span className="today-badge">היום</span>}
                  </th>
                  <td>
                    {h.closed ? (
                      <span className="muted">סגור</span>
                    ) : (
                      <Ltr>
                        {h.open}–{h.close}
                      </Ltr>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section className="section container" id="location" aria-labelledby="location-title">
      <div className="section__head reveal">
        <p className="kicker">איך מגיעים</p>
        <h2 id="location-title">מיקום</h2>
      </div>
      <div className="card location reveal">
        <span className="location__icon">
          <Icon name="pin" size={28} />
        </span>
        <address className="location__address">
          <strong>{b.address}</strong>
          <span>{b.city}</span>
        </address>
        <div className="btn-row">
          <a className="btn btn--primary" href={b.mapsUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="pin" size={20} />
            <span>פתיחה במפות</span>
          </a>
          <a className="btn btn--ghost" href={wazeUrl} target="_blank" rel="noopener noreferrer">
            <span>ניווט ב־Waze</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  const cta = b.cta ?? { title: 'נשמח לראות אותך', text: 'מתקשרים או שולחים הודעה — ונקבע.' }
  return (
    <section className="section container" aria-labelledby="cta-title">
      <div className="cta reveal">
        <h2 id="cta-title">{cta.title}</h2>
        <p>{cta.text}</p>
        <CallButtons />
      </div>
    </section>
  )
}

function Footer() {
  const socials = Object.entries(b.social ?? {}).filter(([, v]) => v) as [
    'instagram' | 'facebook' | 'tiktok',
    string,
  ][]
  const labels = { instagram: 'אינסטגרם', facebook: 'פייסבוק', tiktok: 'טיקטוק' }
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">{b.name}</p>
          <p className="muted">
            {b.address} · <a href={tel}><Ltr>{b.phone}</Ltr></a>
          </p>
        </div>
        {socials.length > 0 && (
          <ul className="footer__social">
            {socials.map(([k, url]) => (
              <li key={k}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={labels[k]}>
                  <Icon name={k} size={20} />
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="footer__copy muted">
          © <Ltr>{new Date().getFullYear()}</Ltr> {b.name}. כל הזכויות שמורות.
        </p>
      </div>
    </footer>
  )
}

/** כפתור "התקשרו" דביק במובייל — מופיע אחרי שגוללים מעבר ל־Hero */
function StickyCall({ heroRef }: { heroRef: React.RefObject<HTMLElement | null> }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = heroRef.current
    if (!el || !('IntersectionObserver' in window)) return setShow(true)
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [heroRef])

  return (
    <div className={`sticky-call${show ? ' is-shown' : ''}`} aria-hidden={!show}>
      <a className="btn btn--primary" href={tel} tabIndex={show ? 0 : -1}>
        <Icon name="phone" size={20} />
        <span>התקשרו עכשיו</span>
      </a>
      {hasWhatsapp && (
        <a
          className="btn btn--ghost btn--icon"
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="שליחת הודעת וואטסאפ"
          tabIndex={show ? 0 : -1}
        >
          <Icon name="whatsapp" size={22} />
        </a>
      )}
    </div>
  )
}

export default function App() {
  const heroRef = useRef<HTMLElement>(null)
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>
      <Hero heroRef={heroRef} />
      <main id="main">
        <About />
        <Services />
        <Gallery />
        <div className="split container">
          <OpeningHours />
          <Location />
        </div>
        <FinalCta />
      </main>
      <Footer />
      <StickyCall heroRef={heroRef} />
    </>
  )
}

import { useEffect, useRef, useState } from "react";

// Every file in src/photos becomes a hashed, cache-friendly URL at build time.
const files = import.meta.glob("./photos/*.{jpg,jpeg,png,webp,avif,mp4,webm}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function photo(name?: string): string | undefined {
  if (!name) return undefined;
  const url = files[`./photos/${name}`];
  if (!url && import.meta.env.DEV) console.warn(`[data.ts] missing photo: src/photos/${name}`);
  return url;
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const waHref = (num: string, msg?: string) =>
  `https://wa.me/${num.replace(/\D/g, "")}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

/** Day index 0=Sunday … 6=Saturday, always in Israel time */
export function israelNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jerusalem",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
  return { day, minutes };
}

export const toMin = (t?: string) => {
  if (!t) return 0;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + (m || 0);
};

/** Adds "in" class when the element scrolls into view */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, className: shown ? "reveal in" : "reveal" };
}

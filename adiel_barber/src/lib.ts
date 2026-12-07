import { useEffect, useRef, useState } from "react";

// Every file in business/photos becomes a hashed, cache-friendly URL at build time.
const files = import.meta.glob(["../business/photos/*.{jpg,jpeg,png,webp,avif,gif,mp4,webm}", "!../business/photos/og.*"], {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const IMG = /\.(jpe?g|png|webp|avif|gif)$/i;
const fileName = (p: string) => p.split("/").pop()!;
const baseName = (f: string) => f.replace(/\.[^.]+$/, "").toLowerCase();

const byName = new Map<string, string>();
const byBase = new Map<string, string>();
for (const [p, url] of Object.entries(files)) {
  const f = fileName(p);
  byName.set(f.toLowerCase(), url);
  // "hero" finds hero.webp / hero.jpg; images win over videos with the same base name
  if (!byBase.has(baseName(f)) || IMG.test(f)) byBase.set(baseName(f), url);
}

/** URL for a file in business/photos. "hero.jpg", "hero" and "HERO.webp" all work; full https URLs pass through */
export function photo(name?: string): string | undefined {
  if (!name) return undefined;
  if (/^https?:\/\//.test(name)) return name;
  const url = byName.get(name.toLowerCase()) ?? byBase.get(baseName(name));
  if (!url && import.meta.env.DEV) console.warn(`[data.ts] missing photo: business/photos/${name}`);
  return url;
}

/** All image files in business/photos, sorted by name, minus the ones given (by base name) */
export function allPhotos(exclude: (string | undefined)[]): string[] {
  const skip = new Set(exclude.filter(Boolean).map((n) => baseName(n!)));
  return Object.keys(files)
    .map(fileName)
    .filter((f) => IMG.test(f) && !skip.has(baseName(f)))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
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

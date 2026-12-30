"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { locales, segments, type Locale, type SegmentKey } from "@/i18n/routing";

/**
 * Traduce il percorso corrente segmento per segmento.
 * Gli slug dinamici (es. patologie) restano uguali: le pagine EN risolvono
 * anche lo slug IT e il canonical punta allo slug tradotto.
 */
function translatePath(pathname: string, from: Locale, to: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] !== from) return `/${to}`;
  const rest = parts.slice(1);
  const out: string[] = [];
  const keys = Object.keys(segments) as SegmentKey[];
  rest.forEach((seg, i) => {
    // Solo i primi due livelli sono segmenti statici traducibili
    if (i < 2) {
      const k = keys.find((key) => segments[key][from] === seg);
      out.push(k ? segments[k][to] : seg);
    } else out.push(seg);
  });
  return `/${to}${out.length ? "/" + out.join("/") : ""}`;
}

const META: Record<Locale, { code: string; name: string }> = {
  it: { code: "IT", name: "Italiano" },
  en: { code: "EN", name: "English" },
};

function Flag({ locale }: { locale: Locale }) {
  if (locale === "it") {
    return (
      <svg
        viewBox="0 0 24 16"
        width="18"
        height="12"
        aria-hidden="true"
        className="shrink-0 rounded-[2px] ring-1 ring-black/10"
      >
        <rect width="8" height="16" fill="#009246" />
        <rect x="8" width="8" height="16" fill="#FFFFFF" />
        <rect x="16" width="8" height="16" fill="#CE2B37" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 16"
      width="18"
      height="12"
      aria-hidden="true"
      className="shrink-0 rounded-[2px] ring-1 ring-black/10"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = META[locale];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex min-h-[2.4rem] items-center gap-2 rounded-full border border-linea bg-white/80 px-3 py-1.5 text-[0.82rem] font-semibold tracking-wide text-inchiostro transition hover:border-petrolio/40 hover:bg-white"
      >
        <Flag locale={locale} />
        <span>{current.code}</span>
        <svg
          viewBox="0 0 12 12"
          width="11"
          height="11"
          aria-hidden="true"
          className={`text-grafite transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.25L6 7.75L9.5 4.25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={label}
          className="absolute right-0 top-[calc(100%+0.45rem)] z-50 min-w-[9.5rem] rounded-xl border border-linea bg-white p-1.5 shadow-[0_12px_30px_rgba(14,26,38,0.12)]"
        >
          {locales.map((l) => {
            const active = l === locale;
            const m = META[l];
            if (active) {
              return (
                <span
                  key={l}
                  role="menuitemradio"
                  aria-checked="true"
                  className="flex items-center justify-between gap-2.5 rounded-lg bg-petrolio-3 px-2.5 py-2 text-[0.86rem] font-semibold text-petrolio"
                >
                  <span className="flex items-center gap-2.5">
                    <Flag locale={l} />
                    <span>{m.name}</span>
                  </span>
                  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                    <path d="M2.2 6.2L4.8 8.8L9.8 3.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              );
            }
            return (
              <Link
                key={l}
                role="menuitemradio"
                aria-checked="false"
                href={translatePath(pathname, locale, l)}
                hrefLang={l}
                lang={l}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.86rem] font-medium text-inchiostro/85 transition hover:bg-osso-2 hover:text-inchiostro"
              >
                <Flag locale={l} />
                <span>{m.name}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

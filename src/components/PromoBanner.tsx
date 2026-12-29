"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";

const promos = [
  null, null, null, null,

  {
    label: "PROMO DI MAGGIO",
    text: "-10% sui servizi di correzione di bozze",
    cta: "Richiedi il servizio",
  },
  {
    label: "PROMO DI GIUGNO",
    text: "-10% sull’editing stilistico",
    cta: "Richiedi il servizio",
  },
  {
    label: "PROMO DI LUGLIO",
    text: "-10% su pacchetto editing + correzione di bozze",
    cta: "Richiedi il servizio",
  },
  {
    label: "PROMO DI AGOSTO",
    text: "-10% sulla valutazione del manoscritto",
    cta: "Richiedi valutazione",
  },
  {
    label: "PROMO DI SETTEMBRE",
    text: "-10% sull’editing completo",
    cta: "Richiedi il servizio",
  },
  {
    label: "PROMO DI OTTOBRE",
    text: "-10% sulla realizzazione di audiolibri",
    cta: "Richiedi il servizio",
  },
  {
    label: "PROMO DI NOVEMBRE",
    text: "-10% sul servizio di ghostwriting",
    cta: "Richiedi il servizio",
  },
  {
    label: "PROMO DI DICEMBRE",
    text: "-10% su scrittura creativa e writing coaching",
    cta: "Richiedi il servizio",
  },
];

// Promotions are valid for their calendar year, in Italian local time.
const promos2027 = [
  { label: "PROMO DI GENNAIO", text: "-10% sulla valutazione del manoscritto", cta: "Richiedi valutazione" },
  { label: "PROMO DI FEBBRAIO", text: "-5% sull’editing romance", cta: "Richiedi il servizio" },
  { label: "PROMO DI MARZO", text: "-10% sulla revisione saggistica", cta: "Richiedi il servizio" },
  { label: "PROMO DI APRILE", text: "-10% sulla correzione di bozze", cta: "Richiedi il servizio" },
  { label: "PROMO DI MAGGIO", text: "-5% sull’editing del primo volume di saghe e trilogie", cta: "Richiedi il servizio" },
  { label: "PROMO DI GIUGNO", text: "-10% sulla revisione di tesi e articoli", cta: "Richiedi il servizio" },
  { label: "PROMO DI LUGLIO", text: "-10% sul writing coaching", cta: "Richiedi il servizio" },
  { label: "PROMO DI AGOSTO", text: "-10% sull’editing di racconti", cta: "Richiedi il servizio" },
  { label: "PROMO DI SETTEMBRE", text: "-5% sull’editing narrativo", cta: "Richiedi il servizio" },
  { label: "PROMO DI OTTOBRE", text: "-10% sulla valutazione fantasy, thriller e horror", cta: "Richiedi valutazione" },
  { label: "PROMO DI NOVEMBRE", text: "-10% sulla prima fase di ghostwriting", cta: "Richiedi il servizio" },
  { label: "PROMO DI DICEMBRE", text: "-10% sull’adattamento di testi per audiolibri", cta: "Richiedi il servizio" },
];

const romeMonth = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Rome",
  year: "numeric",
  month: "2-digit",
});

function getMonthKey(now = new Date()) {
  const parts = romeMonth.formatToParts(now);
  return parts.find((part) => part.type === "year")?.value + "-" +
    parts.find((part) => part.type === "month")?.value;
}

function getPromo(key: string) {
  const [year, month] = key.split("-").map(Number);
  if (year === 2027) return promos2027[month - 1] ?? null;
  if (year < 2027) return promos[month - 1] ?? null;
  return null;
}

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
  };
}

function getServerSnapshot() {
  // Avoid baking an expired promotion into statically generated pages.
  return "";
}

export default function PromoBanner() {
  const [closedMonth, setClosedMonth] = useState("");

  const monthKey = useSyncExternalStore(subscribe, getMonthKey, getServerSnapshot);
  const promo = getPromo(monthKey);

  if (closedMonth === monthKey || !promo) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-[140] h-10 border-b border-[#c9a96a]/20 bg-[#090909]/92 text-[#F3E9D2] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-center gap-2 px-2 sm:gap-3 sm:px-4">
        <span className="hidden sm:inline text-[#d6b36a]">🎁</span>

        <p className="min-w-0 text-center text-[11px] leading-tight sm:text-sm md:text-base text-[#F3E9D2]/92">
          <span className="font-semibold text-[#f4e7c8]">
            {promo.label}
          </span>{" "}
          {promo.text}
        </p>

        <Link
          href="/#contatti"
          className="animate-pulse shrink-0 rounded-full border border-[#c9a96a]/40 px-3 py-1 text-sm font-medium text-[#d6b36a] hover:bg-[#d6b36a]/10"
        >
          <span className="hidden sm:inline">{promo.cta}</span>
          <span className="sm:hidden">Contatti</span>
        </Link>

        <button
          type="button"
          aria-label="Chiudi promozione"
          onClick={() => setClosedMonth(monthKey)}
          className="text-[#F3E9D2]/55 hover:text-white"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
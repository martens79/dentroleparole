"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMonthlyPromotion } from "@/lib/promotions";

export default function PromoPopup() {
  const { monthKey, promo } = useMonthlyPromotion();
  const [openMonth, setOpenMonth] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const open = !!promo && openMonth === monthKey;

  useEffect(() => {
    if (!promo) return;
    const key = `promo_seen_${monthKey}`;
    try { if (sessionStorage.getItem(key)) return; } catch { /* storage unavailable */ }

    const handleScroll = () => {
      if (window.scrollY > 120 && window.location.hash !== "#contatti") {
        setOpenMonth(monthKey);
        try { sessionStorage.setItem(key, "true"); } catch { /* storage unavailable */ }
        window.removeEventListener("scroll", handleScroll);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [monthKey, promo]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMonth("");
      if (event.key === "Tab") {
        if (event.shiftKey && document.activeElement === closeRef.current) {
          event.preventDefault();
          ctaRef.current?.focus();
        } else if (!event.shiftKey && document.activeElement === ctaRef.current) {
          event.preventDefault();
          closeRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [open]);

  if (!promo) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 px-4">
          <div className="absolute inset-0" onClick={() => setOpenMonth("")} />
          <motion.div role="dialog" aria-modal="true" aria-labelledby="promo-title" className="relative z-10 w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-gold/25 bg-[#0a0a0f]/95 p-7">
            <button type="button" ref={closeRef} aria-label="Chiudi promozione" onClick={() => setOpenMonth("")} className="absolute right-4 top-4">
              ✕
            </button>
            <div className="text-sm uppercase text-gold">{promo.label}</div>
            <h2 id="promo-title" className="mt-3 text-2xl text-ivory">{promo.text}</h2>
            <p className="mt-3 whitespace-pre-line text-ivory/80">
              {promo.description ?? "Promozione valida per tutto il mese indicato. Contattami per informazioni sul tuo progetto."}
            </p>
            <div className="mt-6">
              <Link ref={ctaRef} href="/#contatti" onClick={() => setOpenMonth("")} className="inline-flex rounded-full bg-gold px-6 py-3 font-semibold text-night hover:bg-gold/85">
                {promo.cta}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

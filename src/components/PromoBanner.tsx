"use client";

import { useState } from "react";
import Link from "next/link";

import { useMonthlyPromotion } from "@/lib/promotions";

export default function PromoBanner() {
  const [closedMonth, setClosedMonth] = useState("");

  const { monthKey, promo } = useMonthlyPromotion();

  if (closedMonth === monthKey || !promo) return null;

  return (
    <div data-promo-banner className="fixed inset-x-0 top-0 z-[140] h-16 sm:h-10 border-b border-[#c9a96a]/20 bg-[#090909]/92 text-[#F3E9D2] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-center gap-2 px-2 sm:gap-3 sm:px-4">
        <span className="hidden sm:inline text-[#d6b36a]">🎁</span>

        <p className="min-w-0 text-center text-xs leading-tight sm:text-sm md:text-base text-[#F3E9D2]/92">
          <span className="font-semibold text-[#f4e7c8]">
            {promo.label}
          </span>{" "}
          {promo.text}
        </p>

        <Link
          href="/#contatti"
          className="promo-cta shrink-0 rounded-full border border-[#c9a96a]/40 bg-gold px-3 py-1 text-sm font-semibold text-night hover:bg-gold/85"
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
"use client";

import { useSyncExternalStore } from "react";

type Promotion = { label: string; text: string; cta: string; description?: string };

const promos: (Promotion | null)[] = [
  null, null, null, null,

  {
    label: "PROMO DI MAGGIO",
    text: "-10% sui servizi di correzione di bozze",
    description: `Revisione approfondita di refusi, ortografia, grammatica e punteggiatura, con attenzione a coerenza e uniformità del testo.
Intervento mirato per garantire chiarezza, precisione e qualità editoriale.
Promo valida fino al 31/5`,
    cta: "Richiedi il servizio",
  },

  {
    label: "PROMO DI GIUGNO",
    text: "-10% sull’editing stilistico",
    description: `Intervento su stile, fluidità e leggibilità del testo, con miglioramento della costruzione delle frasi e del ritmo narrativo.
Ottimizzazione del linguaggio per una resa più efficace e professionale.
Promo valida fino al 30/6`,
    cta: "Richiedi il servizio",
  },

  {
    label: "PROMO DI LUGLIO",
    text: "-10% su pacchetto editing + correzione di bozze",
    description: `Revisione completa del testo: intervento su struttura stilistica e controllo finale di refusi e errori formali.
Un percorso completo per portare il manoscritto alla versione definitiva.
Promo valida fino al 31/7`,
    cta: "Richiedi il servizio",
  },

  {
    label: "PROMO DI AGOSTO",
    text: "-10% sulla valutazione del manoscritto",
    description: `Scheda di valutazione completa con analisi di trama, personaggi, struttura e criticità, con priorità nella consegna.
Ideale per impostare o correggere il progetto narrativo.
Posti limitati – Promo valida fino al 31/8`,
    cta: "Richiedi valutazione",
  },

  {
    label: "PROMO DI SETTEMBRE",
    text: "-10% sull’editing completo",
    description: `Intervento integrato di macro editing e editing stilistico: revisione di struttura, coerenza narrativa, sviluppo dei personaggi e qualità della scrittura.
Un lavoro approfondito per rendere il testo solido, fluido e professionale.
Promo valida fino al 30/9`,
    cta: "Richiedi il servizio",
  },

  {
    label: "PROMO DI OTTOBRE",
    text: "-10% sulla realizzazione di audiolibri",
    description: `Registrazione, editing e pulizia audio per ottenere un prodotto professionale, pronto per la distribuzione su piattaforme di ascolto.
Controllo qualità finale per garantire chiarezza, uniformità e resa sonora.
Promo valida fino al 31/10`,
    cta: "Richiedi il servizio",
  },

  {
    label: "PROMO DI NOVEMBRE",
    text: "-10% sul servizio di ghostwriting",
    description: `Scrittura su commissione a partire da idee, appunti o concept, con sviluppo strutturato del testo e adattamento allo stile richiesto.
Supporto completo nella costruzione del contenuto, dalla progettazione alla stesura finale.
Promo valida fino al 30/11`,
    cta: "Richiedi il servizio",
  },

  {
    label: "PROMO DI DICEMBRE",
    text: "-10% su scrittura creativa e writing coaching",
    description: `Percorsi personalizzati per migliorare tecnica narrativa, stile e costruzione del testo.
Supporto individuale con analisi, esercizi mirati e feedback sul lavoro.
Promo valida fino al 31/12`,
    cta: "Richiedi il servizio",
  },
];

const promos2027: Promotion[] = [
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

export function useMonthlyPromotion() {
  const monthKey = useSyncExternalStore(subscribe, getMonthKey, getServerSnapshot);
  return { monthKey, promo: getPromo(monthKey) };
}

export type CertificateImage = {
  src: string;
  /** Dimensioni reali del file in /public: servono a riservare lo spazio senza ritagli. */
  width: number;
  height: number;
  alt: string;
};

export type Certificate = {
  id: string;
  institution: string;
  course: string;
  subtitle?: string;
  edition?: string;
  teacher?: string;
  duration?: string;
  /** Date in formato AAAA-MM-GG. */
  startDate: string;
  endDate: string;
  image?: CertificateImage;
};

// NUOVO ATTESTATO: aggiungere un oggetto qui e il file in /public/images/attestati.
// L'ordine di pubblicazione è calcolato da endDate (dal più recente).
// Inserire solo dati leggibili sull'attestato.
// Le firme autografe vanno oscurate nel file pubblicato (mai nell'originale, che non va nel repository).
export const certificates: Certificate[] = [
  {
    id: "scuola-holden-laboratorio-editing-2025",
    institution: "Scuola Holden",
    course: "Laboratorio di editing",
    subtitle: "Lavorare su un testo per la pubblicazione",
    teacher: "Giulia Romano",
    startDate: "2025-05-20",
    endDate: "2025-07-22",
    image: {
      src: "/images/attestati/scuola-holden-laboratorio-editing-2025.webp",
      width: 1080,
      height: 783,
      alt: "Attestato della Scuola Holden: Donatella Tamburini ha frequentato il Laboratorio di editing «Lavorare su un testo per la pubblicazione» con Giulia Romano, dal 20 maggio 2025 al 22 luglio 2025.",
    },
  },
  {
    id: "herzog-lavoro-editor-2024",
    institution: "Agenzia Letteraria Herzog",
    course: "Editoria – Il lavoro dell’editor",
    edition: "4ª edizione",
    duration: "21,5 ore",
    startDate: "2024-11-07",
    endDate: "2024-12-20",
    image: {
      src: "/images/attestati/herzog-lavoro-editor-2024.webp",
      width: 1050,
      height: 760,
      alt: "Diploma di frequenza dell’Agenzia Letteraria Herzog: Donatella Tamburini ha partecipato alla 4ª edizione del corso «Editoria – Il lavoro dell’editor», dal 7 novembre al 20 dicembre 2024, 21,5 ore. Le firme sono oscurate.",
    },
  },
  {
    id: "herzog-correttore-di-bozze-2024",
    institution: "Agenzia Letteraria Herzog",
    course: "Editoria – Il lavoro del correttore di bozze",
    edition: "23ª edizione",
    duration: "21,5 ore",
    startDate: "2024-09-23",
    endDate: "2024-11-25",
    image: {
      src: "/images/attestati/herzog-correttore-di-bozze-2024.webp",
      width: 1080,
      height: 762,
      alt: "Diploma di frequenza dell’Agenzia Letteraria Herzog: Donatella Tamburini ha partecipato alla 23ª edizione del corso «Editoria – Il lavoro del correttore di bozze», dal 23 settembre al 25 novembre 2024, 21,5 ore. Le firme sono oscurate.",
    },
  },
];

export function sortedCertificates(list: Certificate[] = certificates): Certificate[] {
  return [...list].sort((a, b) => b.endDate.localeCompare(a.endDate));
}

const dayMonth = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

const dayMonthYear = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Es. "20 maggio – 22 luglio 2025"; ripete l'anno solo se il corso ne attraversa due. */
export function formatPeriod(startDate: string, endDate: string): string {
  const sameYear = startDate.slice(0, 4) === endDate.slice(0, 4);
  const start = (sameYear ? dayMonth : dayMonthYear).format(new Date(startDate));
  return `${start} – ${dayMonthYear.format(new Date(endDate))}`;
}

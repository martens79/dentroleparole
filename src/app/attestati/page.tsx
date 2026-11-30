import Link from "next/link";
import CertificateViewer from "@/components/CertificateViewer";
import { formatPeriod, sortedCertificates } from "@/data/certificates";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Formazione e attestati | Dentro le Parole",
  description:
    "La formazione professionale di Donatella Tamburini in ambito editoriale: attestati dei percorsi su editing e correzione di bozze.",
  path: "/attestati",
});

export default function AttestatiPage() {
  return (
    <div className="min-h-screen text-ivory">
      <div className="bg-fixed-sky" />
      <div className="bg-fixed-fantasy" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <nav
          aria-label="Percorso di navigazione"
          className="text-xs uppercase tracking-[0.18em] text-ivory/80"
        >
          <Link href="/" className="transition hover:text-ivory">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span aria-current="page">Attestati</span>
        </nav>

        <header className="mt-6 rounded-[2rem] border border-gold/25 bg-[#0B1020]/60 p-8 backdrop-blur md:p-10">
          <div className="text-xs uppercase tracking-[0.18em] text-ivory/80">
            Percorso formativo
          </div>

          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-tight text-gold md:text-5xl">
            Formazione e attestati
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ivory/90">
            In questa pagina sono raccolti i corsi di formazione in ambito editoriale che ho
            frequentato, dal più recente, con i relativi attestati.
          </p>
        </header>

        <ol className="mt-10 grid gap-6">
          {sortedCertificates().map((certificate) => (
            <li key={certificate.id}>
              <article
                aria-labelledby={certificate.id}
                className="rounded-[2rem] border border-gold/22 bg-[#0B1020]/60 p-6 backdrop-blur md:p-8"
              >
                <div
                  className={
                    certificate.image
                      ? "grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-start"
                      : "grid gap-6"
                  }
                >
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.18em] text-ivory/80">
                      {certificate.institution}
                    </p>

                    <h2
                      id={certificate.id}
                      className="mt-2 font-serif text-2xl leading-tight text-gold md:text-3xl"
                    >
                      {certificate.course}
                    </h2>

                    {certificate.subtitle ? (
                      <p className="mt-3 text-lg text-ivory/90">{certificate.subtitle}</p>
                    ) : null}

                    <dl className="mt-5 space-y-1 text-base text-ivory/90">
                      {(
                        [
                          ["Edizione", certificate.edition],
                          ["Docente", certificate.teacher],
                          ["Periodo", formatPeriod(certificate.startDate, certificate.endDate)],
                          ["Durata", certificate.duration],
                        ] as const
                      ).map(([label, value]) =>
                        value ? (
                          <div key={label}>
                            <dt className="inline font-semibold">{label}: </dt>
                            <dd className="inline">{value}</dd>
                          </div>
                        ) : null,
                      )}
                    </dl>
                  </div>

                  {certificate.image ? (
                    <CertificateViewer
                      image={certificate.image}
                      title={`${certificate.institution}, ${certificate.course}`}
                    />
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ol>

        <section className="mt-10 rounded-[2rem] border border-gold/25 bg-[#0B1020]/60 p-8 backdrop-blur md:p-10">
          <h2 className="max-w-3xl font-serif text-3xl leading-tight text-gold md:text-4xl">
            Hai un testo su cui lavorare?
          </h2>

          <p className="mt-4 max-w-3xl leading-relaxed text-ivory/90">
            Scopri i servizi editoriali oppure scrivimi per raccontarmi il tuo progetto.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/servizi"
              className="btn-shine rounded-2xl bg-gold px-5 py-3 text-sm font-semibold text-night shadow-glow transition hover:opacity-95"
            >
              Scopri i servizi editoriali
            </Link>

            <Link
              href="/#contatti"
              className="rounded-2xl border border-gold/25 bg-night/20 px-5 py-3 text-sm text-ivory/90 transition hover:border-gold/45 hover:text-ivory"
            >
              Richiedi informazioni
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

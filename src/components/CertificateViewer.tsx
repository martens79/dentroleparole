"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CertificateImage } from "@/data/certificates";

const controlClass =
  "inline-flex min-h-11 items-center justify-center rounded-2xl border border-[#D4AF37]/45 px-4 py-2 text-sm text-[#F3E9D2] transition hover:border-[#D4AF37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]";

/**
 * Anteprima dell'attestato con ingrandimento in un <dialog> nativo:
 * focus, tasto Esc e sfondo inerte sono gestiti dal browser.
 * L'immagine non viene mai ritagliata né deformata.
 */
export default function CertificateViewer({
  image,
  title,
}: {
  image: CertificateImage;
  title: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [fullSize, setFullSize] = useState(false);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.showModal();
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group block w-full cursor-zoom-in rounded-2xl border border-[#D4AF37]/25 bg-black/25 p-2 text-left transition hover:border-[#D4AF37]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1152px) 560px, (min-width: 768px) 52vw, calc(100vw - 120px)"
          // Nessun angolo arrotondato: ritaglierebbe i bordi del diploma.
          className="h-auto w-full"
        />
        <span className="mt-2 block text-center text-sm text-[#F3E9D2]/85">
          Ingrandisci l’attestato
        </span>
      </button>

      {open ? (
        <dialog
          ref={dialogRef}
          aria-label={`Attestato ingrandito: ${title}`}
          onClose={() => {
            setOpen(false);
            setFullSize(false);
          }}
          onClick={(event) => {
            // Un click sullo sfondo (fuori dal contenuto) chiude la finestra.
            if (event.target === event.currentTarget) close();
          }}
          className="m-auto h-[92dvh] max-h-none w-[96vw] max-w-[1200px] overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#0B1020] p-0 text-[#F3E9D2] backdrop:bg-black/85"
        >
          <div className="flex h-full flex-col">
            <div className="flex flex-wrap items-center justify-end gap-2 border-b border-[#D4AF37]/20 p-3">
              <button
                type="button"
                aria-pressed={fullSize}
                onClick={() => setFullSize((value) => !value)}
                className={controlClass}
              >
                {fullSize ? "Adatta allo schermo" : "Dimensione reale"}
              </button>
              <a href={image.src} target="_blank" rel="noopener noreferrer" className={controlClass}>
                Apri l’immagine
              </a>
              <button ref={closeRef} type="button" onClick={close} className={controlClass}>
                Chiudi
              </button>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Immagine dell’attestato, scorrevole"
              className="min-h-0 flex-1 overflow-auto overscroll-contain p-3"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                unoptimized
                className={
                  fullSize ? "mx-auto h-auto max-w-none" : "mx-auto h-full w-full object-contain"
                }
              />
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}

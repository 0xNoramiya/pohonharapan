"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Manifesto } from "@/lib/mock";

const ROMANS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

function manifestoToText(manifesto: Manifesto): string {
  const temaText = manifesto.tema_utama
    .map((t) => {
      const aksi = t.aksi
        .map((a, i) => `  ${(i + 1).toString().padStart(2, "0")}. ${a}`)
        .join("\n");
      return `${t.emoji} ${t.nama} (${t.jumlah_suara} suara)\n${t.intisari}\nTindakan:\n${aksi}`;
    })
    .join("\n\n");
  return (
    `${manifesto.judul}\n${manifesto.subjudul}\n\n` +
    `${manifesto.pembuka}\n\n` +
    temaText +
    (manifesto.tema_minor ? `\n\n${manifesto.tema_minor}` : "") +
    `\n\n${manifesto.penutup}\n\n${manifesto.tanda}`
  );
}

type ContentProps = {
  manifesto: Manifesto;
  onClose?: () => void;
  secondaryAction?: ReactNode;
};

export function ManifestoContent({ manifesto, onClose, secondaryAction }: ContentProps) {
  const subjudulParts = manifesto.subjudul.split(" · ");
  const judulRest = manifesto.judul.replace(/^Manifesto\s*/i, "");

  return (
    <>
      {/* Pamphlet noise grain */}
      <div className="absolute inset-0 noise-overlay opacity-[0.09] mix-blend-multiply pointer-events-none" />

      {/* Close button (modal mode) */}
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-3 right-3 z-20 w-9 h-9 ribbon flex items-center justify-center bg-paper hover:bg-clay hover:text-paper border border-ink/40 transition-colors"
        >
          ✕
        </button>
      )}

      {/* Top ribbon */}
      <div className="border-b-2 border-ink/80 px-6 md:px-10 py-3 ribbon flex justify-between items-center text-ink-soft">
        <span>Pamflet Kolektif</span>
        <span className="text-clay">✻</span>
        <span className="hidden sm:inline">{subjudulParts[1] ?? ""}</span>
      </div>

      {/* Body */}
      <div className="px-6 md:px-14 pt-10 md:pt-14 pb-12 relative">
        {/* Series mark */}
        <div className="ribbon text-center text-clay mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-clay/50" />
          <span>No. 01 — {subjudulParts[0]}</span>
          <span className="h-px w-12 bg-clay/50" />
        </div>

        {/* Title block */}
        <div className="text-center mb-2">
          <h1
            className="font-display display-soft italic leading-[0.85] tracking-[-0.02em]"
            style={{ fontSize: "clamp(3rem, 9vw, 5.8rem)" }}
          >
            Manifesto
          </h1>
          <h2
            className="font-display display-crisp leading-[0.92] tracking-[-0.02em] text-clay mt-1"
            style={{ fontSize: "clamp(2.2rem, 7vw, 4.2rem)" }}
          >
            {judulRest}
          </h2>
        </div>

        {/* Ornament rule */}
        <div className="flex items-center gap-3 my-9">
          <div className="flex-1 h-px bg-ink/40" />
          <span className="ribbon text-clay tracking-[0.4em]">✻ ❋ ✻</span>
          <div className="flex-1 h-px bg-ink/40" />
        </div>

        {/* Pembuka with drop cap */}
        <p
          className="drop-cap font-body text-[1.05rem] leading-[1.72] mb-12"
          style={{ textAlign: "justify", hyphens: "auto" }}
        >
          {manifesto.pembuka}
        </p>

        {/* Section header */}
        <div className="ribbon text-clay mb-6 flex items-center gap-3">
          <span>Rencana Per Bidang</span>
          <span className="flex-1 h-px bg-clay/40" />
          <span>{manifesto.tema_utama.length} tema</span>
        </div>

        {/* Tema utama */}
        <div className="space-y-10 mb-12">
          {manifesto.tema_utama.map((t, i) => (
            <motion.section
              key={t.nama}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.1 }}
              className="grid grid-cols-[3.2rem_1fr] gap-2 md:gap-4"
            >
              <div className="font-display italic text-clay leading-none pt-1 text-[2.4rem]">
                {ROMANS[i] ?? `${i + 1}.`}
              </div>
              <div>
                <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                  <span className="text-2xl">{t.emoji}</span>
                  <h3 className="font-display display-crisp text-[1.6rem] leading-tight">
                    {t.nama}
                  </h3>
                  <span className="ribbon text-ink-faint ml-auto">
                    {t.jumlah_suara.toString().padStart(2, "0")} suara
                  </span>
                </div>
                <p
                  className="font-body text-[1rem] leading-[1.6] text-ink-soft mb-4"
                  style={{ textAlign: "justify", hyphens: "auto" }}
                >
                  {t.intisari}
                </p>

                <div className="border-t border-ink/25 pt-3">
                  <div className="ribbon text-clay mb-3">── Tindakan ──</div>
                  <ol className="space-y-2 list-none m-0 p-0">
                    {t.aksi.map((a, j) => (
                      <li
                        key={j}
                        className="grid grid-cols-[2.4rem_1fr] gap-1 items-baseline"
                      >
                        <span className="ribbon text-clay self-start pt-1.5">
                          {(j + 1).toString().padStart(2, "0")}
                        </span>
                        <span className="font-body text-[0.98rem] leading-[1.55] text-ink">
                          {a}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Minor */}
        {manifesto.tema_minor && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="font-body italic text-center text-ink-faint border-t border-b border-ink/20 py-5 my-10 max-w-md mx-auto leading-relaxed"
          >
            {manifesto.tema_minor}
          </motion.p>
        )}

        {/* Penutup */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="font-body text-[1.05rem] leading-[1.72] mt-10"
          style={{ textAlign: "justify", hyphens: "auto" }}
        >
          {manifesto.penutup}
        </motion.p>

        {/* Signature block */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
          className="mt-14 flex flex-col items-end"
        >
          <svg width="160" height="36" viewBox="0 0 160 36" className="mb-1">
            <path
              d="M 4 18 Q 24 4, 44 18 T 84 18 Q 102 28, 124 16 T 156 22"
              stroke="#b8412c"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="156" cy="22" r="1.6" fill="#b8412c" />
          </svg>
          <div
            className="font-display italic text-[1.4rem] text-clay leading-none"
            style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}
          >
            {manifesto.tanda}
          </div>
          <div className="ribbon text-ink-faint mt-2">
            ── Termenung di tanah sendiri ──
          </div>
        </motion.div>

        {/* Closing ornament + actions */}
        <div className="mt-14 flex items-center gap-3">
          <div className="flex-1 h-px bg-ink/30" />
          <span className="text-clay text-base">✻</span>
          <div className="flex-1 h-px bg-ink/30" />
        </div>

        <div className="mt-7 flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => navigator.clipboard.writeText(manifestoToText(manifesto))}
            className="ribbon px-5 py-3 bg-ink text-paper hover:bg-clay transition-colors"
          >
            Salin Pamflet ↘
          </button>
          {secondaryAction}
        </div>
      </div>

      {/* Bottom ribbon */}
      <div className="border-t-2 border-ink/80 px-6 md:px-10 py-3 ribbon flex justify-between items-center text-ink-soft">
        <span>Pamflet · Edisi 01</span>
        <span className="text-clay">❋</span>
      </div>
    </>
  );
}

type ViewProps = {
  manifesto: Manifesto | null;
  open: boolean;
  onClose: () => void;
};

export function ManifestoView({ manifesto, open, onClose }: ViewProps) {
  return (
    <AnimatePresence>
      {open && manifesto && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/85 cursor-pointer"
          >
            <div className="absolute inset-0 noise-overlay opacity-40 mix-blend-overlay pointer-events-none" />
          </motion.div>

          <div className="fixed inset-0 z-50 overflow-y-auto pointer-events-none">
            <motion.article
              initial={{ opacity: 0, y: 50, rotate: -1.4 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: 40, rotate: 0.8 }}
              transition={{ type: "spring", stiffness: 160, damping: 22 }}
              className="relative bg-paper text-ink mx-3 md:mx-auto my-6 md:my-10 max-w-[44rem] pointer-events-auto"
              style={{
                boxShadow:
                  "0 30px 70px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(27,29,34,0.18)",
              }}
            >
              <ManifestoContent
                manifesto={manifesto}
                onClose={onClose}
                secondaryAction={
                  <button
                    onClick={onClose}
                    className="ribbon px-5 py-3 bg-paper text-ink hover:bg-paper-3 border border-ink/50 transition-colors"
                  >
                    Tutup ✕
                  </button>
                }
              />
            </motion.article>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

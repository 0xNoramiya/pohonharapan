"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Manifesto } from "@/lib/mock";

type Props = {
  manifesto: Manifesto | null;
  open: boolean;
  onClose: () => void;
};

export function ManifestoView({ manifesto, open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && manifesto && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="fixed inset-4 md:inset-x-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl md:inset-y-12 z-50 bg-gradient-to-b from-amber-50 to-white rounded-3xl shadow-2xl overflow-y-auto p-8 md:p-12 border border-amber-200"
            style={{ maxWidth: "min(42rem, calc(100vw - 2rem))" }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold"
              aria-label="Tutup"
            >
              ×
            </button>

            <div className="text-center mb-6">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
                {manifesto.judul}
              </h1>
              <p className="text-sm text-stone-500 mt-2 italic">{manifesto.subjudul}</p>
            </div>

            <div className="prose prose-stone max-w-none">
              <p className="text-lg leading-relaxed text-stone-700 italic border-l-4 border-amber-300 pl-4 mb-6">
                {manifesto.pembuka}
              </p>

              <div className="space-y-4 my-8">
                {manifesto.tema_utama.map((t, i) => (
                  <motion.div
                    key={t.nama}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    className="bg-white/60 rounded-xl p-4 border border-amber-100"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{t.emoji}</span>
                      <span className="font-semibold text-stone-800">{t.nama}</span>
                      <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full ml-auto">
                        {t.jumlah_suara} suara
                      </span>
                    </div>
                    <p className="text-stone-700 leading-relaxed">{t.intisari}</p>
                  </motion.div>
                ))}
              </div>

              {manifesto.tema_minor && (
                <p className="text-stone-600 italic text-center mb-6">{manifesto.tema_minor}</p>
              )}

              <p className="text-lg leading-relaxed text-stone-700 mt-8">{manifesto.penutup}</p>

              <p className="text-right text-stone-700 font-serif italic mt-8 text-lg">
                {manifesto.tanda}
              </p>
            </div>

            <div className="mt-8 flex gap-2 justify-center">
              <button
                onClick={() => {
                  const text = `${manifesto.judul}\n${manifesto.subjudul}\n\n${manifesto.pembuka}\n\n${manifesto.tema_utama.map(t => `${t.emoji} ${t.nama} (${t.jumlah_suara} suara)\n${t.intisari}`).join("\n\n")}\n\n${manifesto.tema_minor}\n\n${manifesto.penutup}\n\n${manifesto.tanda}`;
                  navigator.clipboard.writeText(text);
                }}
                className="px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-sm font-medium"
              >
                Salin Teks
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

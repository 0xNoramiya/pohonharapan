"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Tree } from "@/components/Tree";
import { ManifestoView } from "@/components/ManifestoView";
import {
  classifyMock,
  generateMockManifesto,
  PRE_SEEDED_DAUN,
  DEMO_PRESETS,
  Daun,
  Manifesto,
} from "@/lib/mock";

const THRESHOLD = 5;
const REGEN = 5;

export default function Home() {
  const [daun, setDaun] = useState<Daun[]>(PRE_SEEDED_DAUN);
  const [manifesto, setManifesto] = useState<Manifesto | null>(null);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [generatingManifesto, setGeneratingManifesto] = useState(false);
  const [teks, setTeks] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const manifestoReady =
    daun.length >= THRESHOLD &&
    (!manifesto ||
      daun.length - manifesto.tema_utama.reduce((s, t) => s + t.jumlah_suara, 0) >= REGEN);

  async function submitDaun() {
    const trimmed = teks.trim();
    if (!trimmed || submitting) return;
    if (trimmed.length > 100) {
      setToast("Maksimal 100 karakter");
      setTimeout(() => setToast(null), 2000);
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));

    const cls = classifyMock(trimmed);
    const newDaun: Daun = {
      id: crypto.randomUUID(),
      teks: trimmed,
      ...cls,
      posisi_index: daun.length,
    };

    setDaun((prev) => [...prev, newDaun]);
    setTeks("");
    setSubmitting(false);
  }

  async function triggerManifesto() {
    if (manifesto) {
      setManifestoOpen(true);
      return;
    }
    setGeneratingManifesto(true);
    await new Promise((r) => setTimeout(r, 2800));
    const m = generateMockManifesto(daun);
    setManifesto(m);
    setGeneratingManifesto(false);
    setManifestoOpen(true);
  }

  function reset() {
    setDaun(PRE_SEEDED_DAUN);
    setManifesto(null);
    setManifestoOpen(false);
    setTeks("");
  }

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      {/* Paper noise */}
      <div className="fixed inset-0 noise-overlay opacity-[0.10] mix-blend-multiply pointer-events-none z-[1]" />

      {/* Top ribbon */}
      <div className="border-b border-ink/40 px-4 md:px-10 py-3.5 ribbon text-ink-soft flex justify-between items-center relative z-[2] bg-paper/60 backdrop-blur-[2px]">
        <span>Edisi 01 · Pamflet Kolektif</span>
        <span>25.04.2026</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-20 pb-16 relative z-[2]">

        {/* HERO */}
        <header className="grid grid-cols-12 gap-4 md:gap-10 mb-14 md:mb-24">
          <div className="col-span-12 md:col-span-9">
            <div className="ribbon text-clay mb-5 md:mb-7 flex items-center gap-3">
              <span>✻</span>
              <span className="h-px w-10 md:w-14 bg-clay/60" />
              <span>No. 01 · Pengantar</span>
            </div>
            <h1
              className="font-display display-soft leading-[0.82] tracking-[-0.025em] text-ink"
              style={{ fontSize: "clamp(3.2rem, 13vw, 9.5rem)" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="block italic"
              >
                Pohon
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.18 }}
                className="block"
              >
                Harapan
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.28 }}
                className="block ml-[0.45em] text-clay italic"
              >
                Kampung
              </motion.span>
            </h1>
          </div>

          <div className="col-span-12 md:col-span-3 md:pt-14 flex flex-col">
            <p className="font-body text-[1.08rem] leading-[1.55] text-ink-soft border-l-2 border-clay pl-4 italic">
              Sebuah pamflet kolektif untuk kampung yang utuh — ditanam satu harapan, demi satu harapan.
            </p>
            <Link
              href="/manifesto"
              className="mt-5 ribbon text-clay self-start border-b border-dashed border-clay/70 hover:border-clay transition-colors pb-0.5"
            >
              Lihat pamflet terakhir &rarr;
            </Link>
            <button
              onClick={reset}
              className="mt-2 ribbon text-ink-faint hover:text-clay self-start border-b border-dashed border-ink-faint hover:border-clay transition-colors pb-0.5"
            >
              Mulai dari awal &rarr;
            </button>
          </div>
        </header>

        {/* TREE PANEL */}
        <section className="mb-16 md:mb-24">
          <div className="ribbon text-center text-clay mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 md:w-20 bg-clay/40" />
            <span>Plate I — Pohon Bersama</span>
            <span className="h-px w-10 md:w-20 bg-clay/40" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative border-2 border-ink bg-paper-2/40 overflow-hidden"
          >
            {/* Corner ornaments */}
            <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />

            <div className="px-3 md:px-8 pt-8 pb-2 relative">
              <Tree
                daun={daun}
                manifestoReady={manifestoReady && !generatingManifesto}
                hasManifesto={!!manifesto}
                onTrunkClick={triggerManifesto}
              />
            </div>

            {/* Counter ledger */}
            <div className="border-t-2 border-ink bg-paper px-5 md:px-8 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 ribbon">
              <span className="text-ink">
                Tertanam{" "}
                <span className="text-clay text-[14px] font-medium">
                  {daun.length.toString().padStart(2, "0")}
                </span>{" "}
                daun harapan
              </span>
              <span className="hidden md:inline text-ink-faint">{daun.length} suara warga</span>
              {!manifesto && daun.length < THRESHOLD ? (
                <span className="text-clay">
                  ── Butuh {THRESHOLD - daun.length} lagi untuk manifesto
                </span>
              ) : (
                <span className="text-moss-deep">
                  ── Manifesto siap dibuka ↘
                </span>
              )}
            </div>
          </motion.div>
        </section>

        {/* SUBMIT SECTION */}
        <section className="mb-16 md:mb-24 grid grid-cols-12 gap-6 md:gap-12">
          <div className="col-span-12 md:col-span-5">
            <div className="ribbon text-clay mb-4 flex items-center gap-3">
              <span>✻</span>
              <span className="h-px w-10 md:w-14 bg-clay/60" />
              <span>No. 02 · Tanammu</span>
            </div>
            <h2
              className="font-display display-soft leading-[0.92] mb-4 tracking-[-0.015em]"
              style={{ fontSize: "clamp(2.2rem, 5.5vw, 3.6rem)" }}
            >
              Apa <em className="text-clay">harapanmu</em> untuk kampung ini?
            </h2>
            <p className="font-body text-[1.02rem] leading-[1.55] text-ink-soft">
              Tulis dalam satu kalimat. Sederhana saja. Sebuah daun akan tumbuh
              di pohon kita.
            </p>
          </div>

          <div className="col-span-12 md:col-span-7">
            <div className="border-2 border-ink bg-paper relative">
              <div className="absolute -top-[11px] left-6 px-2 bg-paper ribbon text-clay">
                ── Tulis di sini ──
              </div>
              <textarea
                value={teks}
                onChange={(e) => setTeks(e.target.value)}
                placeholder="contoh: sungai depan rumah kami bersih lagi seperti dulu…"
                maxLength={100}
                rows={3}
                className="w-full p-5 pt-7 bg-transparent font-body text-[1.1rem] leading-[1.5] outline-none resize-none placeholder:text-ink-faint placeholder:italic"
              />
              <div className="border-t-2 border-ink px-5 py-3 flex flex-wrap justify-between items-center gap-3">
                <span className="ribbon text-ink-faint">
                  {teks.length.toString().padStart(3, "0")} / 100 karakter
                </span>
                <button
                  onClick={submitDaun}
                  disabled={submitting || !teks.trim()}
                  className="ribbon px-5 py-2.5 bg-ink text-paper hover:bg-clay transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {submitting ? "Menanam..." : "Tanam Harapan ↘"}
                </button>
              </div>
            </div>

            {/* Presets */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 items-baseline">
              <span className="ribbon text-ink-faint">Coba —</span>
              {DEMO_PRESETS.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setTeks(p)}
                  className="font-body italic text-[0.95rem] text-ink-soft hover:text-clay border-b border-dotted border-ink-faint hover:border-clay transition-colors pb-0.5"
                >
                  {p.length > 38 ? p.slice(0, 38) + "…" : p}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* MARGINALIA: how it works */}
        <section className="mb-12 grid grid-cols-12 gap-6 md:gap-10 border-t border-ink/40 pt-12">
          {[
            {
              n: "I",
              h: "Tanam",
              t: "Setiap warga menulis satu harapan untuk kampungnya. Itu jadi sebuah daun di pohon bersama.",
            },
            {
              n: "II",
              h: "Kumpulkan",
              t: "Daun-daun bertambah dari banyak suara. Ada yang lembut, ada yang berseru.",
            },
            {
              n: "III",
              h: "Manifesto",
              t: "Setelah lima daun, suara-suara dirangkum jadi pamflet kolektif untuk dibaca bersama.",
            },
          ].map((step, i) => (
            <article key={i} className="col-span-12 md:col-span-4">
              <div className="font-display italic text-clay text-3xl leading-none mb-2">
                {step.n}.
              </div>
              <h3 className="font-display display-crisp text-[1.6rem] mb-2 leading-tight">
                {step.h}
              </h3>
              <p className="font-body text-[0.98rem] leading-[1.6] text-ink-soft">
                {step.t}
              </p>
            </article>
          ))}
        </section>

      </div>

      {/* GENERATING OVERLAY */}
      <AnimatePresence>
        {generatingManifesto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-ink/85 flex items-center justify-center px-4"
          >
            <div className="absolute inset-0 noise-overlay opacity-30 mix-blend-overlay pointer-events-none" />
            <motion.div
              initial={{ y: 30, opacity: 0, rotate: -1 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 20, opacity: 0 }}
              className="bg-paper text-ink px-8 md:px-12 py-9 max-w-md text-center relative border border-ink/40"
              style={{
                boxShadow: "0 30px 70px -20px rgba(0,0,0,0.6)",
              }}
            >
              <div className="absolute inset-0 noise-overlay opacity-[0.09] mix-blend-multiply pointer-events-none" />
              <div className="ribbon text-clay mb-3">── Sedang dirangkum ──</div>
              <div
                className="font-display display-soft italic leading-[0.9] mb-3"
                style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)" }}
              >
                Menyusun pamflet…
              </div>
              <p className="font-body text-[0.95rem] text-ink-soft italic leading-[1.55]">
                Merangkum {daun.length} suara warga jadi satu manifesto kolektif.
              </p>
              <div className="mt-5 flex justify-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 h-1.5 bg-clay rounded-full"
                    animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.18 }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-ink text-paper px-5 py-2.5 ribbon shadow-2xl z-[60]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <ManifestoView
        manifesto={manifesto}
        open={manifestoOpen}
        onClose={() => setManifestoOpen(false)}
      />
    </main>
  );
}

function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const cls = {
    tl: "top-2 left-2",
    tr: "top-2 right-2",
    bl: "bottom-2 left-2",
    br: "bottom-2 right-2",
  }[pos];
  return (
    <div
      aria-hidden
      className={`absolute ${cls} text-clay text-base leading-none select-none pointer-events-none z-[3]`}
    >
      ✻
    </div>
  );
}

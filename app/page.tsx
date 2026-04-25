"use client";

import { useState } from "react";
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
    (!manifesto || daun.length - manifesto.tema_utama.reduce((s, t) => s + t.jumlah_suara, 0) >= REGEN);

  async function submitDaun() {
    const trimmed = teks.trim();
    if (!trimmed || submitting) return;
    if (trimmed.length > 100) {
      setToast("Maksimal 100 karakter");
      setTimeout(() => setToast(null), 2000);
      return;
    }

    setSubmitting(true);

    // Fake AI delay for realism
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
    // Fake AI thinking — looks legit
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
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-emerald-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <header className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
              🌳 Pohon Harapan Kampung
            </h1>
            <p className="text-stone-600 mt-1 text-sm md:text-base">
              Tulis satu harapan untuk kampungmu. Bersama-sama, kita susun manifestonya.
            </p>
          </div>
          <button
            onClick={reset}
            className="text-xs text-stone-500 hover:text-stone-700 underline"
          >
            Reset
          </button>
        </header>

        <div className="bg-white/40 backdrop-blur rounded-3xl p-2 md:p-4 mb-6">
          <Tree
            daun={daun}
            manifestoReady={manifestoReady && !generatingManifesto}
            hasManifesto={!!manifesto}
            onTrunkClick={triggerManifesto}
          />
        </div>

        {/* Counter */}
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-stone-200">
            <span className="text-2xl">🍃</span>
            <span className="font-semibold text-stone-800">
              {daun.length} daun harapan
            </span>
            {!manifesto && daun.length < THRESHOLD && (
              <span className="text-xs text-stone-500 ml-1">
                (butuh {THRESHOLD - daun.length} lagi untuk manifesto)
              </span>
            )}
          </span>
        </div>

        {/* Submit form */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-5 max-w-2xl mx-auto">
          <label className="block text-sm font-medium text-stone-700 mb-2">
            Apa harapanmu untuk kampung ini?
          </label>
          <textarea
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            placeholder="Tulis dalam 1 kalimat (maks 100 karakter)..."
            maxLength={100}
            rows={2}
            className="w-full p-3 rounded-lg border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none resize-none"
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-stone-400">{teks.length}/100</span>
            <button
              onClick={submitDaun}
              disabled={submitting || !teks.trim()}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-semibold rounded-lg transition"
            >
              {submitting ? "Menanam..." : "🌱 Tanam Harapan"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-xs text-stone-500 self-center">Coba contoh:</span>
            {DEMO_PRESETS.map((p, i) => (
              <button
                key={i}
                onClick={() => setTeks(p)}
                className="text-xs px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                {p.length > 30 ? p.slice(0, 30) + "…" : p}
              </button>
            ))}
          </div>
        </div>

        {/* Generating overlay */}
        {generatingManifesto && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 max-w-sm text-center shadow-2xl">
              <div className="text-5xl mb-4 animate-pulse">📜</div>
              <p className="font-medium text-stone-800">Sedang menyusun manifesto...</p>
              <p className="text-sm text-stone-500 mt-1">Merangkum {daun.length} suara warga</p>
            </div>
          </div>
        )}

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-800 text-white px-4 py-2 rounded-lg shadow-lg z-50 text-sm">
            {toast}
          </div>
        )}

        <footer className="mt-12 text-center text-xs text-stone-400">
          Sprint Hackathon · Community Catalyst 2026
        </footer>
      </div>

      <ManifestoView
        manifesto={manifesto}
        open={manifestoOpen}
        onClose={() => setManifestoOpen(false)}
      />
    </main>
  );
}

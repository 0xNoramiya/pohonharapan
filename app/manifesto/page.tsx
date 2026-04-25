"use client";

import Link from "next/link";
import { ManifestoContent } from "@/components/ManifestoView";
import { generateMockManifesto, Daun } from "@/lib/mock";

const MOCK_DAUN: Daun[] = [
  {
    id: "m-1",
    teks: "sungai depan rumah kami bersih lagi seperti dulu",
    tema: "Lingkungan & Alam",
    emoji: "🌊",
    kekuatan_emosi: "Sedang",
    posisi_index: 0,
  },
  {
    id: "m-2",
    teks: "sampah dipilah biar bisa didaur ulang",
    tema: "Lingkungan & Alam",
    emoji: "♻️",
    kekuatan_emosi: "Lembut",
    posisi_index: 1,
  },
  {
    id: "m-3",
    teks: "pohon di gang kami tidak ditebang lagi",
    tema: "Lingkungan & Alam",
    emoji: "🌳",
    kekuatan_emosi: "Sedang",
    posisi_index: 2,
  },
  {
    id: "m-4",
    teks: "anak kami bisa sekolah sampai kuliah meski kami petani",
    tema: "Pendidikan",
    emoji: "🎓",
    kekuatan_emosi: "Sedang",
    posisi_index: 3,
  },
  {
    id: "m-5",
    teks: "ada perpustakaan kecil di balai RW",
    tema: "Pendidikan",
    emoji: "📚",
    kekuatan_emosi: "Lembut",
    posisi_index: 4,
  },
  {
    id: "m-6",
    teks: "tetangga saling tegur sapa lagi seperti dulu",
    tema: "Sosial & Gotong Royong",
    emoji: "🤝",
    kekuatan_emosi: "Lembut",
    posisi_index: 5,
  },
  {
    id: "m-7",
    teks: "kerja bakti tiap bulan biar kampung bersih",
    tema: "Sosial & Gotong Royong",
    emoji: "👋",
    kekuatan_emosi: "Lembut",
    posisi_index: 6,
  },
  {
    id: "m-8",
    teks: "jangan biarkan tetangga lansia kesepian",
    tema: "Sosial & Gotong Royong",
    emoji: "🫂",
    kekuatan_emosi: "Sedang",
    posisi_index: 7,
  },
  {
    id: "m-9",
    teks: "warung tetangga rame, gak kalah sama mart",
    tema: "Ekonomi",
    emoji: "🛒",
    kekuatan_emosi: "Sedang",
    posisi_index: 8,
  },
  {
    id: "m-10",
    teks: "pasar mini kampung tiap akhir pekan",
    tema: "Ekonomi",
    emoji: "💰",
    kekuatan_emosi: "Lembut",
    posisi_index: 9,
  },
  {
    id: "m-11",
    teks: "posyandu aktif lagi tiap bulan",
    tema: "Kesehatan",
    emoji: "🩺",
    kekuatan_emosi: "Sedang",
    posisi_index: 10,
  },
  {
    id: "m-12",
    teks: "lansia dijenguk rutin biar tidak sakit sendiri",
    tema: "Kesehatan",
    emoji: "❤️",
    kekuatan_emosi: "Sedang",
    posisi_index: 11,
  },
  {
    id: "m-13",
    teks: "malam aman, anak gadis pulang ngaji tanpa takut",
    tema: "Keamanan",
    emoji: "🛡️",
    kekuatan_emosi: "Kuat",
    posisi_index: 12,
  },
  {
    id: "m-14",
    teks: "tempat main anak yang aman dan teduh",
    tema: "Keluarga & Anak",
    emoji: "🛝",
    kekuatan_emosi: "Sedang",
    posisi_index: 13,
  },
  {
    id: "m-15",
    teks: "lampu jalan di gang kami nyala semua",
    tema: "Infrastruktur",
    emoji: "💡",
    kekuatan_emosi: "Sedang",
    posisi_index: 14,
  },
];

const MANIFESTO = generateMockManifesto(MOCK_DAUN);

export default function ManifestoPage() {
  const tanggal = MANIFESTO.subjudul.split(" · ")[1] ?? "";
  const totalSuara = MOCK_DAUN.length;
  const minorCount = totalSuara -
    MANIFESTO.tema_utama.reduce((s, t) => s + t.jumlah_suara, 0);

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <div className="fixed inset-0 noise-overlay opacity-[0.10] mix-blend-multiply pointer-events-none z-[1]" />

      {/* Top ribbon */}
      <div className="border-b border-ink/40 px-4 md:px-10 py-3.5 ribbon text-ink-soft flex justify-between items-center relative z-[2] bg-paper/60 backdrop-blur-[2px]">
        <span>Edisi 01 · Pamflet Kolektif</span>
        <span>{tanggal}</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-16 pb-20 relative z-[2]">

        {/* Hero header */}
        <header className="grid grid-cols-12 gap-4 md:gap-10 mb-12 md:mb-20">
          <div className="col-span-12 md:col-span-9">
            <Link
              href="/"
              className="ribbon text-ink-faint hover:text-clay border-b border-dashed border-ink-faint hover:border-clay transition-colors pb-0.5 inline-block mb-6"
            >
              ← Kembali ke pohon
            </Link>
            <div className="ribbon text-clay mb-5 md:mb-7 flex items-center gap-3">
              <span>✻</span>
              <span className="h-px w-10 md:w-14 bg-clay/60" />
              <span>Arsip · Pamflet Terakhir</span>
            </div>
            <h1
              className="font-display display-soft leading-[0.82] tracking-[-0.025em] text-ink"
              style={{ fontSize: "clamp(3rem, 11vw, 8rem)" }}
            >
              <span className="block italic">Pamflet</span>
              <span className="block italic text-clay ml-[0.3em]">Terakhir</span>
            </h1>
          </div>

          <div className="col-span-12 md:col-span-3 md:pt-12 flex flex-col">
            <p className="font-body text-[1.05rem] leading-[1.55] text-ink-soft border-l-2 border-clay pl-4 italic">
              Pamflet kolektif paling baru dari warga, dirangkum jadi rencana yang akan dijalankan bersama.
            </p>
            <dl className="ribbon text-ink-soft mt-6 grid grid-cols-2 gap-y-2 gap-x-3">
              <dt className="text-ink-faint">Suara</dt>
              <dd className="text-clay font-medium">{totalSuara.toString().padStart(2, "0")}</dd>
              <dt className="text-ink-faint">Tema utama</dt>
              <dd className="text-clay font-medium">{MANIFESTO.tema_utama.length}</dd>
              <dt className="text-ink-faint">Tema minor</dt>
              <dd className="text-clay font-medium">{minorCount.toString().padStart(2, "0")}</dd>
              <dt className="text-ink-faint">Tanggal</dt>
              <dd className="text-ink">{tanggal}</dd>
            </dl>
          </div>
        </header>

        {/* Tema summary strip */}
        <section className="mb-10 md:mb-14">
          <div className="ribbon text-clay mb-4 flex items-center gap-3">
            <span>✻</span>
            <span className="h-px w-12 bg-clay/60" />
            <span>Distribusi Suara</span>
          </div>
          <div className="border-2 border-ink bg-paper-2/40 p-5 md:p-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6 relative">
            {MANIFESTO.tema_utama.map((t, i) => (
              <div key={t.nama} className="flex flex-col">
                <div className="ribbon text-ink-faint mb-1">
                  {(i + 1).toString().padStart(2, "0")}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl">{t.emoji}</span>
                  <span className="font-display display-crisp text-clay text-3xl leading-none">
                    {t.jumlah_suara.toString().padStart(2, "0")}
                  </span>
                </div>
                <div className="font-body text-[0.85rem] leading-tight text-ink-soft mt-1.5">
                  {t.nama}
                </div>
                {/* mini bar */}
                <div className="mt-2 h-[2px] bg-ink/15 relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-clay"
                    style={{
                      width: `${
                        (t.jumlah_suara /
                          Math.max(...MANIFESTO.tema_utama.map((x) => x.jumlah_suara))) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Inline pamphlet */}
        <article
          className="relative bg-paper text-ink mx-auto max-w-[44rem]"
          style={{
            boxShadow:
              "0 25px 60px -25px rgba(0,0,0,0.4), 0 0 0 1px rgba(27,29,34,0.18)",
          }}
        >
          <ManifestoContent
            manifesto={MANIFESTO}
            secondaryAction={
              <Link
                href="/"
                className="ribbon px-5 py-3 bg-paper text-ink hover:bg-paper-3 border border-ink/50 transition-colors"
              >
                Kembali ke Pohon ↘
              </Link>
            }
          />
        </article>

        {/* Page bottom — single back link, no branded footer */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/"
            className="ribbon text-ink-soft hover:text-clay border-b border-dashed border-ink-soft hover:border-clay transition-colors pb-0.5"
          >
            ← Kembali ke pohon
          </Link>
        </div>
      </div>
    </main>
  );
}

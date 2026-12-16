import { ArrowRight, BookOpen, Gamepad2, Globe2, Leaf, QrCode } from "lucide-react";
import { useState } from "react";
import { CASE_STUDIES } from "../data/caseStudies";
import type { AppTab, SavedProgress } from "../types";

interface HomeViewProps {
  progress: SavedProgress;
  onNavigate: (tab: AppTab) => void;
  onStartQuickChallenge: () => void;
  onOpenQrModal: () => void;
}

export function HomeView({
  progress,
  onNavigate,
  onStartQuickChallenge,
  onOpenQrModal,
}: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const completedCount = Object.keys(progress.completedCases).length;
  const totalCases = CASE_STUDIES.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-wide text-emerald-700">
              Edukasi Eco-Tech SMA · Usia 15–18 Tahun · Aksi Nyata SDGs
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] [text-wrap:balance]">
              Pilah Sampah Secara Ilmiah, Rancang Solusi Kota Berkelanjutan.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              EcoLogic melatih ketajaman analisis siswa SMA menghadapi dilema
              limbah modern—dari kontaminasi kertas berminyak, bahaya sel lithium
              E-Waste, hingga strategi kebijakan emisi metana dan mikroplastik
              berbasis target SDGs.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartQuickChallenge}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>Main Tantangan 60 Detik</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("cases")}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span>Jelajahi Studi Kasus SDGs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenQrModal}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <QrCode className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>QR Code Web</span>
            </button>
          </div>
        </div>

        <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-5">
          {!heroImgFailed ? (
            <img
              src="/assets/aistudio/Screenshot_2026-12-16_080025_28206d5b.png"
              alt="Gedung Sekolah Global Mandiri dengan deretan pepohonan hijau dan lapangan rumput"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-8 text-center text-white">
              <Leaf className="h-12 w-12 text-emerald-400" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-semibold">
                Material Recovery &amp; Circular Hub
              </p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="text-xs font-medium text-emerald-300">
              Ekonomi Sirkular · 5 Aliran Limbah · SDGs 11, 12, 13, 14
            </p>
            <p className="mt-1 text-sm font-medium text-slate-100">
              Pemilahan presisi di hulu mencegah kebocoran mikroplastik &amp; emisi
              metana di hilir.
            </p>
          </div>
        </div>
      </section>

      {/* 4-column Progress & System Metrics Strip */}
      <section
        aria-label="Ringkasan Kemajuan Belajar"
        className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Skor Tertinggi Arkade
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {progress.bestArcadeScore.toLocaleString("id-ID")}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Rekor Tantangan 60 Detik
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
            {progress.bestTimedScore.toLocaleString("id-ID")}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Lencana Tertinggi
          </p>
          <p className="mt-1.5 font-display text-lg font-semibold text-slate-900 truncate">
            {progress.highestBadge || "Belum Ada"}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Studi Kasus Disimulasikan
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {completedCount}/{totalCases}
          </p>
        </div>
      </section>

      {/* 3 Core Learning Modules */}
      <section className="mt-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Tiga Pilar Eksplorasi EcoLogic
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pilih modul untuk mengasah ketepatan pemilahan, pengambilan
              keputusan kebijakan, dan literasi polimer plastik.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Module 1 */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow duration-150 hover:shadow-sm">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>01 · Modul Interaktif</span>
                <Gamepad2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Game Pilah Sampah 5 Kategori
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Latih refleks dan nalar kimia-material menghadapi Organik,
                Anorganik Daur Ulang, Limbah B3, E-Waste, dan Residu dengan
                kontrol klik, seret-lepas, atau pintasan angka 1–5.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("game")}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <span>Buka Arena Permainan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* Module 2 */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow duration-150 hover:shadow-sm">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>02 · Simulasi Kebijakan</span>
                <Globe2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Studi Kasus &amp; Mentor AI SDGs
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Analisis krisis TPA &amp; gas metana, kebocoran sachet ke laut,
                serta limbah makanan dan E-Waste di sekolah. Uji dampak
                keputusan Anda dan diskusikan ide bersama Mentor AI.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("cases")}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <span>Mulai Simulasi Kasus</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* Module 3 */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow duration-150 hover:shadow-sm">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>03 · Referensi Cerdas</span>
                <BookOpen className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Pustaka 5R &amp; 7 Kode Resin Plastik
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Kenali sifat kimia resin plastik #1 PET hingga #7 Other, batas
                aman pemakaian suhu panas, status daur ulangnya di Indonesia,
                serta transformasi Ekonomi Sirkular.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("library")}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <span>Pelajari Pustaka Cerdas</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}

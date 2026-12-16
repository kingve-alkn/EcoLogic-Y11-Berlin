import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import {
  CIRCULAR_VS_LINEAR,
  FIVE_R_PRINCIPLES,
  PLASTIC_RESIN_CODES,
} from "../data/libraryData";
import type { PlasticResinCode } from "../types";

type LibrarySubTab = "resin" | "circular";
type ResinFilter = "all" | "high" | "limited" | "avoid";

function getSafetyBadgeStyle(level: PlasticResinCode["safetyLevel"]): string {
  if (level === "Aman & Stabil") {
    return "text-emerald-700";
  }
  if (level === "Aman Sekali Pakai") {
    return "text-sky-700";
  }
  return "text-rose-700";
}

export function SmartLibraryView() {
  const [subTab, setSubTab] = useState<LibrarySubTab>("resin");
  const [resinFilter, setResinFilter] = useState<ResinFilter>("all");
  const [selectedCode, setSelectedCode] = useState<number>(1);

  const filteredResins =
    resinFilter === "all"
      ? PLASTIC_RESIN_CODES
      : PLASTIC_RESIN_CODES.filter((r) => r.recycleFilterGroup === resinFilter);

  const activeResin =
    PLASTIC_RESIN_CODES.find((r) => r.code === selectedCode) ||
    PLASTIC_RESIN_CODES[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header + Segmented Section Switcher */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-emerald-700">
            Referensi Ilmiah &amp; Gaya Hidup Berkelanjutan
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Pustaka Cerdas: Kode Plastik &amp; Ekonomi Sirkular
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Pilih topik pustaka"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 self-start sm:self-auto"
        >
          <button
            role="tab"
            aria-selected={subTab === "resin"}
            type="button"
            onClick={() => setSubTab("resin")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "resin"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            7 Kode Resin Plastik
          </button>
          <button
            role="tab"
            aria-selected={subTab === "circular"}
            type="button"
            onClick={() => setSubTab("circular")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "circular"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            5R &amp; Ekonomi Sirkular
          </button>
        </div>
      </div>

      {/* TAB 1: 7 PLASTIC RESIN CODES */}
      {subTab === "resin" && (
        <div className="mt-8 space-y-6">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1">
              {[
                { id: "all", label: "Semua Kode (1–7)" },
                { id: "high", label: "Daur Ulang Tinggi (#1, #2, #5)" },
                { id: "limited", label: "Khusus (#4)" },
                { id: "avoid", label: "Waspada Panas (#3, #6, #7)" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setResinFilter(item.id as ResinFilter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    resinFilter === item.id
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Klik kartu kode resin untuk melihat detail polimer &amp; keamanan pangan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Resin Selector Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {filteredResins.map((resin) => {
                const isSelected = activeResin.code === resin.code;
                return (
                  <button
                    key={resin.code}
                    type="button"
                    onClick={() => setSelectedCode(resin.code)}
                    className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-50/70"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white font-mono text-base font-bold text-slate-900 tabular-nums">
                          #{resin.code}
                        </span>
                        <div>
                          <p className="font-display text-base font-bold text-slate-900">
                            {resin.acronym}
                          </p>
                          <p className="text-xs text-slate-500">
                            {resin.polymerName}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <span
                        className={`font-semibold ${getSafetyBadgeStyle(
                          resin.safetyLevel
                        )}`}
                      >
                        {resin.safetyLevel}
                      </span>
                      <span className="text-slate-500">
                        {resin.recycleFilterGroup === "high"
                          ? "Nilai Daur Ulang Tinggi"
                          : resin.recycleFilterGroup === "limited"
                          ? "Daur Ulang Khusus"
                          : "Sulit Didaur Ulang"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Resin Chemical & Safety Inspector */}
            <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-emerald-700">
                    KODE IDENTIFIKASI RESIN #{activeResin.code}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                    {activeResin.acronym} · {activeResin.polymerName}
                  </h2>
                </div>
                <FlaskConical
                  className="h-6 w-6 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-slate-500">Keamanan Pangan</p>
                    <p
                      className={`mt-1 font-semibold ${getSafetyBadgeStyle(
                        activeResin.safetyLevel
                      )}`}
                    >
                      {activeResin.safetyLevel}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-slate-500">Status Daur Ulang</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {activeResin.recycleStatus}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    Contoh Kemasan Sehari-hari
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-slate-600">
                    {activeResin.commonExamples.map((ex) => (
                      <li key={ex}>• {ex}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    Karakteristik Polimer &amp; Catatan Kimia
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {activeResin.chemicalNote}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    {activeResin.recycleFilterGroup === "avoid" ? (
                      <AlertTriangle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    )}
                    <span>Aksi Praktis Pelajar SMA</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-800">
                    {activeResin.teenTip}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* TAB 2: 5R & CIRCULAR ECONOMY */}
      {subTab === "circular" && (
        <div className="mt-8 space-y-10">
          {/* Linear vs Circular Comparison Table */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Ekonomi Linear vs Ekonomi Sirkular
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Mengapa sekadar membuang sampah ke tong tidak cukup tanpa
                  mengubah desain konsumsi remaja?
                </p>
              </div>
              <RefreshCw
                className="h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-3 pr-4">Dimensi Sistem</th>
                    <th className="py-3 pr-4 text-rose-700">
                      Ekonomi Linear (Take-Make-Waste)
                    </th>
                    <th className="py-3 text-emerald-700">
                      Ekonomi Sirkular (Loop Tertutup)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CIRCULAR_VS_LINEAR.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-4 pr-4 font-semibold text-slate-900 align-top">
                        {row.dimension}
                      </td>
                      <td className="py-4 pr-4 text-slate-600 align-top">
                        {row.linear}
                      </td>
                      <td className="py-4 font-medium text-slate-800 align-top">
                        {row.circular}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5R Hierarchy */}
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Hierarki 5R dalam Kehidupan Sekolah &amp; Remaja
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Urutan prioritas dari pencegahan di hulu (langkah 1) hingga
              pemulihan nutrisi di hilir (langkah 5).
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">
              {FIVE_R_PRINCIPLES.map((item) => (
                <article
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-emerald-700 tabular-nums">
                        0{item.step}
                      </span>
                      {item.step < 5 && (
                        <ArrowRight
                          className="hidden h-3.5 w-3.5 text-slate-300 md:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {item.englishName}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="text-[11px] font-semibold text-slate-700">
                      Aksi di SMA:
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.schoolExample}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

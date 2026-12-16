import {
  AlertCircle,
  CheckCircle2,
  Compass,
  Loader2,
  MessageSquareText,
  Send,
  ShieldAlert,
} from "lucide-react";
import { useState } from "react";
import { CASE_STUDIES } from "../data/caseStudies";
import type { AiEvaluationResponse, CaseStudyOption } from "../types";

interface CaseStudiesViewProps {
  completedCases: Record<string, string>;
  onSelectCaseOption: (caseId: string, optionId: string) => void;
}

function getImpactStatus(value: number): {
  label: string;
  barColor: string;
  textColor: string;
} {
  if (value >= 75) {
    return {
      label: "Tinggi",
      barColor: "bg-emerald-600",
      textColor: "text-emerald-700",
    };
  }
  if (value >= 55) {
    return {
      label: "Sedang",
      barColor: "bg-amber-500",
      textColor: "text-amber-700",
    };
  }
  return {
    label: "Rendah",
    barColor: "bg-rose-600",
    textColor: "text-rose-700",
  };
}

export function CaseStudiesView({
  completedCases,
  onSelectCaseOption,
}: CaseStudiesViewProps) {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >(completedCases);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  // AI Mentor state per case
  const [ideaInputs, setIdeaInputs] = useState<Record<string, string>>({});
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResults, setAiResults] = useState<
    Record<string, AiEvaluationResponse>
  >({});

  const activeCase = CASE_STUDIES[activeCaseIndex];
  const chosenOptionId = selectedOptions[activeCase.id];
  const chosenOption: CaseStudyOption | undefined = activeCase.options.find(
    (opt) => opt.id === chosenOptionId
  );

  const currentIdea = ideaInputs[activeCase.id] || "";
  const currentAiResult = aiResults[activeCase.id];

  const handleChooseOption = (optionId: string) => {
    setSelectedOptions((prev) => ({ ...prev, [activeCase.id]: optionId }));
    onSelectCaseOption(activeCase.id, optionId);
  };

  const handleEvaluateIdea = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = currentIdea.trim();
    if (trimmed.length < 12) {
      setAiError(
        "Tuliskan ide solusi minimal 12 karakter agar Mentor AI dapat menganalisis kelayakannya."
      );
      return;
    }

    setAiLoading(true);
    setAiError(null);

    try {
      const response = await fetch("/api/evaluate-solution", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: activeCase.id,
          caseTitle: activeCase.title,
          sdgTargets: activeCase.sdgTags.map((t) => `${t.code}: ${t.label}`),
          dilemma: activeCase.dilemma,
          userIdea: trimmed,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setAiError(
          data.error ||
            "Gagal memproses evaluasi Mentor AI. Silakan coba beberapa saat lagi."
        );
        return;
      }

      setAiResults((prev) => ({
        ...prev,
        [activeCase.id]: data as AiEvaluationResponse,
      }));
    } catch {
      setAiError(
        "Koneksi ke server Mentor AI terputus. Periksa jaringan Anda lalu coba lagi."
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header + Case Switcher */}
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-emerald-700">
          Simulasi Pengambilan Keputusan · Konteks Indonesia &amp; Global
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Studi Kasus Interaktif Berbasis SDGs
        </h1>

        <div
          role="tablist"
          aria-label="Pilih Studi Kasus"
          className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {CASE_STUDIES.map((cs, idx) => {
            const isActive = idx === activeCaseIndex;
            const isDone = Boolean(selectedOptions[cs.id]);
            return (
              <button
                key={cs.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setActiveCaseIndex(idx);
                  setAiError(null);
                }}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "border-emerald-600 bg-emerald-50/70 text-slate-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs">
                  <span
                    className={
                      isActive
                        ? "font-semibold text-emerald-700"
                        : "text-slate-500"
                    }
                  >
                    {cs.indexLabel}
                  </span>
                  {isDone && (
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Disimulasikan</span>
                    </span>
                  )}
                </div>
                <span className="mt-1 text-sm font-semibold leading-snug line-clamp-2">
                  {cs.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Case Brief */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Case Hero Photo */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
            {!imgErrors[activeCase.id] ? (
              <img
                src={activeCase.imagePath}
                alt={activeCase.imageAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setImgErrors((prev) => ({ ...prev, [activeCase.id]: true }))
                }
                className="h-64 w-full object-cover sm:h-72"
              />
            ) : (
              <div className="flex h-64 w-full flex-col items-center justify-center bg-slate-800 p-6 text-center text-white sm:h-72">
                <Compass className="h-10 w-10 text-emerald-400" aria-hidden="true" />
                <p className="mt-2 font-display text-lg font-semibold">
                  {activeCase.title}
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs font-medium text-emerald-300">
                {activeCase.locationContext}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold sm:text-2xl [text-wrap:balance]">
                {activeCase.title}
              </h2>
            </div>
          </div>

          {/* SDG Targets & Facts */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
              {activeCase.sdgTags.map((tag, i) => (
                <span key={tag.code} className="inline-flex items-center gap-1.5">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}
                  <strong className="font-semibold text-emerald-700">
                    {tag.code}
                  </strong>
                  <span>{tag.label}</span>
                </span>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-y border-slate-100 py-4 sm:grid-cols-3">
              {activeCase.keyFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                    {fact.value}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-600">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Fakta Masalah Lapangan
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeCase.problemSummary}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-700">
                  Peran Anda: {activeCase.roleTitle}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {activeCase.dilemma}
                </p>
              </div>
            </div>
          </div>

          {/* Decision Options */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Pilih Strategi Kebijakan Anda
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Setiap keputusan menghasilkan profil dampak lingkungan, ekonomi,
              dan sosial yang berbeda.
            </p>

            <div className="mt-4 space-y-3">
              {activeCase.options.map((opt, index) => {
                const isSelected = chosenOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChooseOption(opt.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-50/70"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-emerald-700">
                          Opsi 0{index + 1} · {opt.roleAction}
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          {opt.title}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-semibold ${
                          isSelected ? "text-emerald-700" : "text-slate-400"
                        }`}
                      >
                        {isSelected ? "Terpilih" : "Pilih"}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {opt.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Impact Meter & AI Mentor */}
        <div className="space-y-6 lg:col-span-5">
          {/* Meteran Dampak */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Meteran Dampak Keputusan
            </h3>

            {!chosenOption ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
                <p className="text-sm font-medium text-slate-700">
                  Belum ada strategi yang dipilih
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Klik salah satu opsi kebijakan di sebelah kiri untuk melihat
                  simulasi dampak Lingkungan, Ekonomi, dan Sosialnya.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-5 animate-card-enter">
                <p className="text-xs font-medium text-slate-500">
                  Hasil Simulasi:{" "}
                  <span className="font-semibold text-slate-900">
                    {chosenOption.title}
                  </span>
                </p>

                {/* 3 Impact Bars */}
                <div className="space-y-4">
                  {[
                    {
                      label: "Dampak Lingkungan",
                      val: chosenOption.impacts.environmental,
                    },
                    {
                      label: "Kelayakan Ekonomi",
                      val: chosenOption.impacts.economic,
                    },
                    {
                      label: "Partisipasi Sosial",
                      val: chosenOption.impacts.social,
                    },
                  ].map((metric) => {
                    const status = getImpactStatus(metric.val);
                    return (
                      <div key={metric.label}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-700">
                            {metric.label}
                          </span>
                          <span
                            className={`font-mono font-semibold tabular-nums ${status.textColor}`}
                          >
                            {metric.val}/100 · {status.label}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full transition-all duration-300 ${status.barColor}`}
                            style={{ width: `${metric.val}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pros & Trade-offs */}
                <div className="space-y-3 border-t border-slate-100 pt-4">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kelebihan Utama</span>
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600">
                      {chosenOption.pros.map((pro) => (
                        <li key={pro}>• {pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tantangan &amp; Trade-Off</span>
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600">
                      {chosenOption.tradeOffs.map((t) => (
                        <li key={t}>• {t}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                    {chosenOption.analysisSummary}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Mentor AI / Evaluasi Solusi */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <MessageSquareText
                className="h-5 w-5 text-emerald-600"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-bold text-slate-900">
                Tanya Mentor AI: Evaluasi Ide Anda
              </h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Punya gagasan alternatif untuk kasus ini? Tuliskan rencana solusi
              kreatif Anda untuk mendapatkan skor relevansi SDGs dan ulasan
              ilmiah.
            </p>

            <form onSubmit={handleEvaluateIdea} className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="mentor-idea-input"
                  className="sr-only"
                >
                  Ide solusi kreatif Anda
                </label>
                <textarea
                  id="mentor-idea-input"
                  rows={4}
                  value={currentIdea}
                  onChange={(e) =>
                    setIdeaInputs((prev) => ({
                      ...prev,
                      [activeCase.id]: e.target.value,
                    }))
                  }
                  placeholder={activeCase.samplePromptHint}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {currentIdea.trim().length}/1500 karakter
                </span>
                <button
                  type="submit"
                  disabled={aiLoading}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {aiLoading ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Menganalisis...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Evaluasi Solusi</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {aiError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
                  aria-hidden="true"
                />
                <span>{aiError}</span>
              </div>
            )}

            {currentAiResult && (
              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 animate-card-enter">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700">
                    Hasil Analisis Mentor AI
                  </span>
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    Skor SDGs: {currentAiResult.relevanceScore}/100
                  </span>
                </div>

                <p className="text-xs font-medium text-slate-700">
                  {currentAiResult.sdgAlignmentLabel}
                </p>

                <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
                  <div className="rounded-lg bg-emerald-50/70 p-3">
                    <p className="font-semibold text-emerald-800">
                      Kekuatan Gagasan
                    </p>
                    <p className="mt-1 text-slate-700">
                      {currentAiResult.strengths}
                    </p>
                  </div>

                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="font-semibold text-slate-800">
                      Catatan Ilmiah &amp; Risiko Implementasi
                    </p>
                    <p className="mt-1 text-slate-700">
                      {currentAiResult.scientificCritique}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 p-3">
                    <p className="font-semibold text-slate-900">
                      Langkah Aksi Konkret Berikutnya
                    </p>
                    <p className="mt-1 text-slate-700">
                      {currentAiResult.actionableNextStep}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

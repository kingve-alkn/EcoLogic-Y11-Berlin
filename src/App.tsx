import { QrCode } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { CaseStudiesView } from "./components/CaseStudiesView";
import { HomeView } from "./components/HomeView";
import { Navbar } from "./components/Navbar";
import { QrShareModal } from "./components/QrShareModal";
import { SmartLibraryView } from "./components/SmartLibraryView";
import { WasteSortingGame } from "./components/WasteSortingGame";
import type { AppTab, GameMode, SavedProgress } from "./types";

const STORAGE_KEY = "ecologic_sma_progress_v1";

const BADGE_RANK: Record<string, number> = {
  "Eco-Rookie": 1,
  "Material Analyst": 2,
  "Circular Strategist": 3,
  "Zero-Waste Champion": 4,
};

const DEFAULT_PROGRESS: SavedProgress = {
  bestArcadeScore: 0,
  bestTimedScore: 0,
  highestBadge: "",
  completedCases: {},
};

function getInitialTabFromUrl(): AppTab {
  if (typeof window === "undefined") return "home";
  const tabParam = new URLSearchParams(window.location.search).get("tab");
  if (
    tabParam === "home" ||
    tabParam === "game" ||
    tabParam === "cases" ||
    tabParam === "library"
  ) {
    return tabParam;
  }
  return "home";
}

function loadSavedProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      bestArcadeScore: Number(parsed.bestArcadeScore) || 0,
      bestTimedScore: Number(parsed.bestTimedScore) || 0,
      highestBadge: typeof parsed.highestBadge === "string" ? parsed.highestBadge : "",
      completedCases:
        parsed.completedCases && typeof parsed.completedCases === "object"
          ? parsed.completedCases
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(() =>
    getInitialTabFromUrl()
  );
  const [quickStartSignal, setQuickStartSignal] = useState(0);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [serverAppUrl, setServerAppUrl] = useState<string | null>(null);
  const [sharedAppUrl, setSharedAppUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState<SavedProgress>(() =>
    loadSavedProgress()
  );

  useEffect(() => {
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.appUrl === "string" && data.appUrl) {
          setServerAppUrl(data.appUrl);
        }
        if (data && typeof data.sharedAppUrl === "string" && data.sharedAppUrl) {
          setSharedAppUrl(data.sharedAppUrl);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const syncTabUrl = useCallback((tab: AppTab) => {
    try {
      const url = new URL(window.location.href);
      if (tab === "home") {
        url.searchParams.delete("tab");
      } else {
        url.searchParams.set("tab", tab);
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history API errors
    }
  }, []);

  const handleStartQuickChallenge = useCallback(() => {
    setActiveTab("game");
    syncTabUrl("game");
    setQuickStartSignal((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [syncTabUrl]);

  const handleSelectTab = useCallback(
    (tab: AppTab) => {
      setActiveTab(tab);
      syncTabUrl(tab);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [syncTabUrl]
  );

  const handleGameComplete = useCallback(
    ({ mode, score, badge }: { mode: GameMode; score: number; badge: string }) => {
      setProgress((prev) => {
        const currentRank = BADGE_RANK[prev.highestBadge] || 0;
        const newRank = BADGE_RANK[badge] || 0;
        return {
          ...prev,
          bestArcadeScore:
            mode === "arcade"
              ? Math.max(prev.bestArcadeScore, score)
              : prev.bestArcadeScore,
          bestTimedScore:
            mode === "timed60"
              ? Math.max(prev.bestTimedScore, score)
              : prev.bestTimedScore,
          highestBadge: newRank >= currentRank ? badge : prev.highestBadge,
        };
      });
    },
    []
  );

  const handleSelectCaseOption = useCallback((caseId: string, optionId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedCases: {
        ...prev.completedCases,
        [caseId]: optionId,
      },
    }));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onStartChallenge={handleStartQuickChallenge}
      />

      <main className="flex-1">
        {activeTab === "home" && (
          <HomeView
            progress={progress}
            onNavigate={handleSelectTab}
            onStartQuickChallenge={handleStartQuickChallenge}
            onOpenQrModal={() => setQrModalOpen(true)}
          />
        )}

        {activeTab === "game" && (
          <WasteSortingGame
            autoStartSignal={quickStartSignal}
            bestArcadeScore={progress.bestArcadeScore}
            bestTimedScore={progress.bestTimedScore}
            onGameComplete={handleGameComplete}
          />
        )}

        {activeTab === "cases" && (
          <CaseStudiesView
            completedCases={progress.completedCases}
            onSelectCaseOption={handleSelectCaseOption}
          />
        )}

        {activeTab === "library" && <SmartLibraryView />}
      </main>

      <QrShareModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        activeTab={activeTab}
        serverAppUrl={serverAppUrl}
        sharedAppUrl={sharedAppUrl}
      />

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            EcoLogic: Pemilahan Sampah &amp; Aksi SDGs · Platform Edukasi
            Lingkungan untuk Pelajar SMA Indonesia
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleSelectTab("game")}
              className="hover:text-slate-900 cursor-pointer"
            >
              Game Pilah
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("cases")}
              className="hover:text-slate-900 cursor-pointer"
            >
              Studi Kasus SDGs
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("library")}
              className="hover:text-slate-900 cursor-pointer"
            >
              Pustaka Cerdas
            </button>
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>QR Code Web</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

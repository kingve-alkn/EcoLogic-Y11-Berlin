import {
  AlertTriangle,
  ArrowDown,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Keyboard,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORY_MAP, WASTE_CATEGORIES, WASTE_ITEMS } from "../data/wasteItems";
import type {
  GameMode,
  MistakeRecord,
  WasteCategoryId,
  WasteItem,
} from "../types";
import {
  playClawGrabSound,
  playClawMissSound,
  playCorrectSound,
  playFinishSound,
  playWrongSound,
} from "../utils/sound";
import { WasteItemIcon } from "./WasteItemIcon";

interface WasteSortingGameProps {
  initialMode?: GameMode;
  autoStartSignal?: number;
  bestArcadeScore: number;
  bestTimedScore: number;
  onGameComplete: (result: {
    mode: GameMode;
    score: number;
    badge: string;
  }) => void;
}

type Phase = "MENU" | "PLAYING" | "EDU_PAUSE" | "SUMMARY";
type ClawPhase = "SEEKING" | "GRABBING" | "CARRYING" | "DROPPING";

const SLOT_CENTERS = [10, 30, 50, 70, 90];

function pickRandomItem(excludeId?: string): WasteItem {
  const pool = excludeId
    ? WASTE_ITEMS.filter((item) => item.id !== excludeId)
    : WASTE_ITEMS;
  return pool[Math.floor(Math.random() * pool.length)];
}

function pickRandomSlot(excludeSlot?: number): number {
  const slots = [0, 1, 2, 3, 4].filter((s) => s !== excludeSlot);
  return slots[Math.floor(Math.random() * slots.length)];
}

function getBadgeForScore(score: number, accuracy: number): {
  title: string;
  description: string;
} {
  if (score >= 1600 && accuracy >= 85) {
    return {
      title: "Zero-Waste Champion",
      description:
        "Ketepatan pemilahan dan kecepatan kendali mesin capit Anda setara auditor ekonomi sirkular profesional.",
    };
  }
  if (score >= 950) {
    return {
      title: "Circular Strategist",
      description:
        "Anda menguasai perbedaan limbah daur ulang bersih, B3, E-Waste, dan residu kontaminan.",
    };
  }
  if (score >= 450) {
    return {
      title: "Material Analyst",
      description:
        "Pemahaman dasar sudah kuat; terus latih akurasi pada limbah komposit dan B3 tersembunyi.",
    };
  }
  return {
    title: "Eco-Rookie",
    description:
      "Langkah awal yang baik! Pelajari umpan balik ilmiah di setiap kesalahan untuk meningkatkan skor.",
  };
}

export function WasteSortingGame({
  initialMode = "arcade",
  autoStartSignal = 0,
  bestArcadeScore,
  bestTimedScore,
  onGameComplete,
}: WasteSortingGameProps) {
  const [mode, setMode] = useState<GameMode>(initialMode);
  const [phase, setPhase] = useState<Phase>("MENU");
  const [muted, setMuted] = useState(false);

  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);
  const [level, setLevel] = useState(1);

  const [currentItem, setCurrentItem] = useState<WasteItem>(() =>
    pickRandomItem()
  );
  const [itemSlot, setItemSlot] = useState<number>(2);
  const [clawSlot, setClawSlot] = useState<number>(2);
  const [clawPhase, setClawPhase] = useState<ClawPhase>("SEEKING");
  const [droppingSlot, setDroppingSlot] = useState<number | null>(null);
  const [missNotice, setMissNotice] = useState<string | null>(null);
  const [binFlash, setBinFlash] = useState<{
    category: WasteCategoryId;
    type: "correct" | "wrong";
  } | null>(null);

  const [itemTimeLeftMs, setItemTimeLeftMs] = useState(11000);
  const [itemMaxTimeMs, setItemMaxTimeMs] = useState(11000);
  const [globalTimeLeftMs, setGlobalTimeLeftMs] = useState(60000);

  const [pauseFeedback, setPauseFeedback] = useState<{
    item: WasteItem;
    chosenCategory: WasteCategoryId | "timeout";
  } | null>(null);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);

  const [scorePop, setScorePop] = useState<{
    id: number;
    points: number;
    multiplier: number;
    slot: number;
  } | null>(null);

  const reportedEndRef = useRef(false);
  const actionLockRef = useRef(false);
  const animTimersRef = useRef<number[]>([]);

  const clearAnimTimers = useCallback(() => {
    animTimersRef.current.forEach((id) => window.clearTimeout(id));
    animTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAnimTimers();
  }, [clearAnimTimers]);

  const getItemDurationForLevel = useCallback((lvl: number) => {
    return Math.max(5800, 11500 - (lvl - 1) * 900);
  }, []);

  const startGame = useCallback(
    (selectedMode: GameMode) => {
      clearAnimTimers();
      actionLockRef.current = false;
      reportedEndRef.current = false;
      const firstDuration = getItemDurationForLevel(1);
      const startSlot = pickRandomSlot();
      setMode(selectedMode);
      setScore(0);
      setCombo(0);
      setMaxCombo(0);
      setLives(3);
      setCorrectCount(0);
      setTotalAttempted(0);
      setLevel(1);
      setMistakes([]);
      setPauseFeedback(null);
      setScorePop(null);
      setMissNotice(null);
      setBinFlash(null);
      setCurrentItem(pickRandomItem());
      setItemSlot(startSlot);
      setClawSlot(2);
      setClawPhase("SEEKING");
      setDroppingSlot(null);
      setItemMaxTimeMs(firstDuration);
      setItemTimeLeftMs(firstDuration);
      setGlobalTimeLeftMs(60000);
      setPhase("PLAYING");
    },
    [clearAnimTimers, getItemDurationForLevel]
  );

  // Trigger quick start from top CTA
  useEffect(() => {
    if (autoStartSignal > 0) {
      startGame("timed60");
    }
  }, [autoStartSignal, startGame]);

  const finishGame = useCallback(
    (finalScore: number, finalCorrect: number, finalTotal: number) => {
      if (reportedEndRef.current) return;
      clearAnimTimers();
      actionLockRef.current = false;
      reportedEndRef.current = true;
      const accuracy =
        finalTotal > 0 ? Math.round((finalCorrect / finalTotal) * 100) : 0;
      const badge = getBadgeForScore(finalScore, accuracy).title;
      playFinishSound(muted);
      setPhase("SUMMARY");
      onGameComplete({ mode, score: finalScore, badge });
    },
    [clearAnimTimers, mode, muted, onGameComplete]
  );

  const advanceNextItem = useCallback(
    (nextCorrectCount: number) => {
      const nextLevel = Math.min(7, 1 + Math.floor(nextCorrectCount / 5));
      const nextDuration = getItemDurationForLevel(nextLevel);
      setLevel(nextLevel);
      setCurrentItem((prev) => pickRandomItem(prev.id));
      setItemSlot((prevSlot) => pickRandomSlot(prevSlot));
      setClawPhase("SEEKING");
      setDroppingSlot(null);
      setMissNotice(null);
      setItemMaxTimeMs(nextDuration);
      setItemTimeLeftMs(nextDuration);
    },
    [getItemDurationForLevel]
  );

  const resolveBinDrop = useCallback(
    (chosenCategory: WasteCategoryId | "timeout", dropSlotIndex: number) => {
      const isCorrect = chosenCategory === currentItem.category;
      const nextTotal = totalAttempted + 1;
      setTotalAttempted(nextTotal);

      if (isCorrect) {
        const nextCombo = combo + 1;
        const multiplier = Math.min(4, 1 + Math.floor(nextCombo / 3));
        const speedBonus = Math.round((itemTimeLeftMs / itemMaxTimeMs) * 40);
        const earnedPoints = (100 + speedBonus) * multiplier;
        const nextScore = score + earnedPoints;
        const nextCorrect = correctCount + 1;

        setScore(nextScore);
        setCombo(nextCombo);
        setMaxCombo((prev) => Math.max(prev, nextCombo));
        setCorrectCount(nextCorrect);
        setScorePop({
          id: Date.now(),
          points: earnedPoints,
          multiplier,
          slot: dropSlotIndex,
        });
        setBinFlash({ category: chosenCategory, type: "correct" });
        playCorrectSound(nextCombo, muted);

        const t = window.setTimeout(() => {
          setBinFlash(null);
          actionLockRef.current = false;
          advanceNextItem(nextCorrect);
        }, 240);
        animTimersRef.current.push(t);
      } else {
        playWrongSound(muted);
        if (chosenCategory !== "timeout") {
          setBinFlash({ category: chosenCategory, type: "wrong" });
        }
        setCombo(0);
        setMistakes((prev) => [
          ...prev,
          { item: currentItem, chosenCategory },
        ]);
        setPauseFeedback({ item: currentItem, chosenCategory });

        if (mode === "arcade") {
          setLives((prev) => prev - 1);
        } else {
          setGlobalTimeLeftMs((prev) => Math.max(0, prev - 3000));
        }

        const t = window.setTimeout(() => {
          setBinFlash(null);
          actionLockRef.current = false;
          setPhase("EDU_PAUSE");
        }, 260);
        animTimersRef.current.push(t);
      }
    },
    [
      advanceNextItem,
      combo,
      correctCount,
      currentItem,
      itemMaxTimeMs,
      itemTimeLeftMs,
      mode,
      muted,
      score,
      totalAttempted,
    ]
  );

  // Move claw left or right across the 5 gantry positions
  const moveClaw = useCallback(
    (delta: -1 | 1) => {
      if (phase !== "PLAYING" || actionLockRef.current) return;
      if (clawPhase !== "SEEKING" && clawPhase !== "CARRYING") return;
      setMissNotice(null);
      setClawSlot((prev) => Math.max(0, Math.min(4, prev + delta)));
    },
    [clawPhase, phase]
  );

  // Grab item from conveyor when aligned (or auto-align if clicked directly)
  const triggerGrab = useCallback(
    (targetSlotOverride?: number) => {
      if (phase !== "PLAYING" || actionLockRef.current) return;
      if (clawPhase !== "SEEKING") return;

      const activeSlot =
        typeof targetSlotOverride === "number" ? targetSlotOverride : clawSlot;
      if (typeof targetSlotOverride === "number") {
        setClawSlot(targetSlotOverride);
      }

      if (activeSlot !== itemSlot) {
        playClawMissSound(muted);
        setMissNotice("Capit meleset! Geser tepat ke atas posisi sampah lalu capit.");
        const t = window.setTimeout(() => setMissNotice(null), 1500);
        animTimersRef.current.push(t);
        return;
      }

      actionLockRef.current = true;
      setMissNotice(null);
      setClawPhase("GRABBING");
      playClawGrabSound(muted);

      const t = window.setTimeout(() => {
        setClawPhase("CARRYING");
        actionLockRef.current = false;
      }, 240);
      animTimersRef.current.push(t);
    },
    [clawPhase, clawSlot, itemSlot, muted, phase]
  );

  // Drop carried item into the bin underneath targetSlot
  const triggerDropToSlot = useCallback(
    (slotIndex: number) => {
      if (phase !== "PLAYING" || actionLockRef.current) return;
      const targetCat = WASTE_CATEGORIES[slotIndex];
      if (!targetCat) return;

      if (clawPhase === "SEEKING") {
        // Shortcut convenience: auto-grab from itemSlot, glide to target bin, and drop
        actionLockRef.current = true;
        setMissNotice(null);
        setClawSlot(itemSlot);
        setClawPhase("GRABBING");
        playClawGrabSound(muted);

        const t1 = window.setTimeout(() => {
          setClawPhase("CARRYING");
          setClawSlot(slotIndex);

          const t2 = window.setTimeout(() => {
            setClawPhase("DROPPING");
            setDroppingSlot(slotIndex);

            const t3 = window.setTimeout(() => {
              resolveBinDrop(targetCat.id, slotIndex);
            }, 220);
            animTimersRef.current.push(t3);
          }, 190);
          animTimersRef.current.push(t2);
        }, 200);
        animTimersRef.current.push(t1);
        return;
      }

      if (clawPhase === "CARRYING") {
        actionLockRef.current = true;
        setClawSlot(slotIndex);

        const t1 = window.setTimeout(() => {
          setClawPhase("DROPPING");
          setDroppingSlot(slotIndex);

          const t2 = window.setTimeout(() => {
            resolveBinDrop(targetCat.id, slotIndex);
          }, 230);
          animTimersRef.current.push(t2);
        }, clawSlot === slotIndex ? 20 : 180);
        animTimersRef.current.push(t1);
      }
    },
    [clawPhase, clawSlot, itemSlot, muted, phase, resolveBinDrop]
  );

  const handlePrimaryClawAction = useCallback(() => {
    if (phase !== "PLAYING" || actionLockRef.current) return;
    if (clawPhase === "SEEKING") {
      triggerGrab();
    } else if (clawPhase === "CARRYING") {
      triggerDropToSlot(clawSlot);
    }
  }, [clawPhase, clawSlot, phase, triggerDropToSlot, triggerGrab]);

  const handleResumeAfterPause = useCallback(() => {
    if (phase !== "EDU_PAUSE") return;
    if (mode === "arcade" && lives <= 0) {
      finishGame(score, correctCount, totalAttempted);
      return;
    }
    if (mode === "timed60" && globalTimeLeftMs <= 0) {
      finishGame(score, correctCount, totalAttempted);
      return;
    }
    setPauseFeedback(null);
    advanceNextItem(correctCount);
    setPhase("PLAYING");
  }, [
    advanceNextItem,
    correctCount,
    finishGame,
    globalTimeLeftMs,
    lives,
    mode,
    phase,
    score,
    totalAttempted,
  ]);

  // Game tick loop (pauses during brief grab/drop animation so timer is fair)
  useEffect(() => {
    if (phase !== "PLAYING") return;

    const interval = window.setInterval(() => {
      if (!actionLockRef.current) {
        setItemTimeLeftMs((prev) => (prev - 100 <= 0 ? 0 : prev - 100));
        if (mode === "timed60") {
          setGlobalTimeLeftMs((prev) => (prev - 100 <= 0 ? 0 : prev - 100));
        }
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [mode, phase]);

  // Check timer expiration
  useEffect(() => {
    if (phase !== "PLAYING" || actionLockRef.current) return;
    if (mode === "timed60" && globalTimeLeftMs <= 0) {
      finishGame(score, correctCount, totalAttempted);
      return;
    }
    if (itemTimeLeftMs <= 0) {
      actionLockRef.current = true;
      resolveBinDrop("timeout", itemSlot);
    }
  }, [
    correctCount,
    finishGame,
    globalTimeLeftMs,
    itemSlot,
    itemTimeLeftMs,
    mode,
    phase,
    resolveBinDrop,
    score,
    totalAttempted,
  ]);

  // Keyboard controls: Arrows/A/D to move claw, Space/Enter/ArrowDown to grab/drop, 1-5 quick bin
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (phase === "PLAYING") {
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          e.preventDefault();
          moveClaw(-1);
          return;
        }
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          e.preventDefault();
          moveClaw(1);
          return;
        }
        if (e.key === " " || e.key === "ArrowDown" || e.key === "Enter") {
          e.preventDefault();
          handlePrimaryClawAction();
          return;
        }
        const matchIndex = WASTE_CATEGORIES.findIndex(
          (cat) => cat.shortcut === e.key
        );
        if (matchIndex !== -1) {
          e.preventDefault();
          triggerDropToSlot(matchIndex);
        }
      } else if (phase === "EDU_PAUSE") {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleResumeAfterPause();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    handlePrimaryClawAction,
    handleResumeAfterPause,
    moveClaw,
    phase,
    triggerDropToSlot,
  ]);

  const multiplier = useMemo(
    () => Math.min(4, 1 + Math.floor(combo / 3)),
    [combo]
  );

  const accuracy = useMemo(
    () =>
      totalAttempted > 0
        ? Math.round((correctCount / totalAttempted) * 100)
        : 0,
    [correctCount, totalAttempted]
  );

  const earnedBadge = useMemo(
    () => getBadgeForScore(score, accuracy),
    [score, accuracy]
  );

  const itemTimerPercent = Math.max(
    0,
    Math.min(100, (itemTimeLeftMs / itemMaxTimeMs) * 100)
  );

  const clawLeftPercent = SLOT_CENTERS[clawSlot];
  const itemLeftPercent = SLOT_CENTERS[itemSlot];
  const isClawOverItem = clawSlot === itemSlot;

  // Compute cable length and item position inside the claw machine chamber
  const cableHeightPx =
    clawPhase === "GRABBING"
      ? 96
      : clawPhase === "DROPPING"
        ? 110
        : 30;
  const clawOpen = clawPhase === "SEEKING" || clawPhase === "DROPPING";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-emerald-700">
            Mesin Capit Eco-Crane · Geser Rel, Capit Sampah, Jatuhkan ke Tong
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Game Mesin Capit Pilah Sampah
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Aktifkan suara efek" : "Bisukan suara efek"}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-slate-500" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            )}
            <span>{muted ? "Suara Mati" : "Suara Aktif"}</span>
          </button>

          {phase !== "MENU" && (
            <button
              type="button"
              onClick={() => {
                clearAnimTimers();
                actionLockRef.current = false;
                setPhase("MENU");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ganti Mode</span>
            </button>
          )}
        </div>
      </div>

      {/* MENU PHASE */}
      {phase === "MENU" && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
                <div>
                  <p className="text-xs font-medium text-emerald-700">
                    Mode 01 · Progresif
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                    Mode Arkade (3 Nyawa)
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Arahkan mesin capit ke item sampah di konveyor, angkat, lalu
                    jatuhkan ke tong kategori yang benar sebelum waktu habis.
                  </p>
                  <p className="mt-3 font-mono text-xs text-slate-500 tabular-nums">
                    Rekor Terbaik: {bestArcadeScore.toLocaleString("id-ID")} poin
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startGame("arcade")}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Mulai Mode Arkade</span>
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
                <div>
                  <p className="text-xs font-medium text-sky-700">
                    Mode 02 · Adu Cepat
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                    Tantangan 60 Detik
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Capit dan jatuhkan sampah sebanyak mungkin dalam 60 detik!
                    Jawaban salah mengurangi waktu 3 detik dan menampilkan
                    penjelasan ilmiah.
                  </p>
                  <p className="mt-3 font-mono text-xs text-slate-500 tabular-nums">
                    Rekor Terbaik: {bestTimedScore.toLocaleString("id-ID")} poin
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startGame("timed60")}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Mulai Tantangan 60 Detik</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Keyboard className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Cara Mengendalikan Mesin Capit</span>
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-600 sm:grid-cols-3">
                <li>
                  1. Geser rel capit dengan tombol ◀ / ▶ atau panah keyboard (← / →).
                </li>
                <li>
                  2. Tekan Spasi atau tombol CAPIT tepat di atas item untuk
                  mengangkatnya.
                </li>
                <li>
                  3. Geser ke atas tong tujuan lalu tekan JATUHKAN (atau klik
                  langsung tong / angka 1–5).
                </li>
              </ul>
            </div>
          </div>

          {/* 5 Category Reference Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              5 Tong Sampah Kategori Lanjut
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Kenali batas kontaminasi sebelum mengoperasikan mesin capit.
            </p>
            <div className="mt-4 divide-y divide-slate-100">
              {WASTE_CATEGORIES.map((cat) => (
                <div key={cat.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-semibold ${cat.accentText}`}>
                      [{cat.shortcut}] {cat.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PLAYING OR EDUCATIONAL PAUSE PHASE */}
      {(phase === "PLAYING" || phase === "EDU_PAUSE") && (
        <div className="mt-6 space-y-5">
          {/* HUD Bar */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Skor</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {score.toLocaleString("id-ID")}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">
                Combo Multiplier
              </p>
              <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                x{multiplier}{" "}
                <span className="text-xs font-normal text-slate-500">
                  ({combo} beruntun)
                </span>
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">
                {mode === "arcade" ? "Nyawa Tersisa" : "Sisa Waktu Global"}
              </p>
              {mode === "arcade" ? (
                <div
                  className="mt-1 flex items-center gap-1.5"
                  aria-label={`${lives} nyawa tersisa`}
                >
                  {[1, 2, 3].map((idx) => (
                    <Heart
                      key={idx}
                      className={`h-5 w-5 ${
                        idx <= lives
                          ? "fill-rose-600 text-rose-600"
                          : "text-slate-200"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1 font-mono text-sm font-semibold text-slate-700 tabular-nums">
                    {lives}/3
                  </span>
                </div>
              ) : (
                <p
                  className={`font-mono text-2xl font-bold tabular-nums ${
                    globalTimeLeftMs <= 10000
                      ? "text-rose-600"
                      : "text-slate-900"
                  }`}
                >
                  {(globalTimeLeftMs / 1000).toFixed(1)}s
                </p>
              )}
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">
                Level Kecepatan
              </p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                Lv.{level}{" "}
                <span className="text-xs font-normal text-slate-500">
                  · {(itemMaxTimeMs / 1000).toFixed(1)}s/item
                </span>
              </p>
            </div>
          </div>

          {phase === "PLAYING" ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {/* Top Status & Item Timer Strip */}
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-700">
                    {clawPhase === "SEEKING" &&
                      (isClawOverItem
                        ? "Posisi Tepat! Tekan CAPIT untuk mengangkat sampah."
                        : "Langkah 1: Geser mesin capit ke atas item sampah.")}
                    {clawPhase === "GRABBING" && "Menurunkan capit..."}
                    {clawPhase === "CARRYING" &&
                      `Langkah 2: Geser ke atas tong ${WASTE_CATEGORIES[clawSlot].shortLabel} atau pilih tong untuk menjatuhkan!`}
                    {clawPhase === "DROPPING" && "Melepas item ke dalam tong..."}
                  </span>
                  <span className="font-mono font-semibold text-slate-700 tabular-nums">
                    {(itemTimeLeftMs / 1000).toFixed(1)} detik
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full transition-all duration-100 ${
                      itemTimerPercent < 30 ? "bg-rose-600" : "bg-emerald-600"
                    }`}
                    style={{ width: `${itemTimerPercent}%` }}
                  />
                </div>
              </div>

              {/* CLAW MACHINE CABINET STAGE */}
              <div className="relative bg-slate-900 px-2 pb-4 pt-5 sm:px-6">
                {/* Cabinet Background Grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />

                {/* Stage Area (Rail + Suspended Claw + Conveyor Pickup) */}
                <div className="relative mx-auto h-[250px] w-full sm:h-[265px]">
                  {/* Horizontal Gantry Rail */}
                  <div className="absolute inset-x-3 top-2 h-3 rounded-full border border-slate-600 bg-slate-800" />
                  {SLOT_CENTERS.map((pos, idx) => (
                    <div
                      key={pos}
                      style={{ left: `${pos}%` }}
                      className={`absolute top-1.5 h-4 w-1 -translate-x-1/2 rounded-full ${
                        clawSlot === idx ? "bg-emerald-400" : "bg-slate-600"
                      }`}
                    />
                  ))}

                  {/* Moving Trolley + Cable + Claw + Carried Card */}
                  <div
                    style={{ left: `${clawLeftPercent}%` }}
                    className="absolute top-0 z-20 flex -translate-x-1/2 flex-col items-center transition-[left] duration-200 ease-out"
                  >
                    {/* Trolley Carriage */}
                    <div className="flex h-7 w-14 items-center justify-center rounded-lg border border-slate-500 bg-slate-700 shadow-md">
                      <span className="font-mono text-[10px] font-bold text-emerald-300">
                        {clawSlot + 1}
                      </span>
                    </div>

                    {/* Retracting Steel Cable */}
                    <div
                      style={{ height: `${cableHeightPx}px` }}
                      className="w-1 bg-slate-300 transition-[height] duration-200 ease-out"
                    />

                    {/* Mechanical Claw Head SVG */}
                    <div className="relative -mt-1 flex flex-col items-center">
                      <svg
                        width="58"
                        height="34"
                        viewBox="0 0 58 34"
                        fill="none"
                        aria-hidden="true"
                        className="drop-shadow"
                      >
                        <rect
                          x="21"
                          y="0"
                          width="16"
                          height="8"
                          rx="3"
                          fill="#E2E8F0"
                        />
                        {/* Left Prong */}
                        <path
                          d={
                            clawOpen
                              ? "M22 6 L7 18 L13 31"
                              : "M22 6 L12 18 L20 29"
                          }
                          stroke="#10B981"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Right Prong */}
                        <path
                          d={
                            clawOpen
                              ? "M36 6 L51 18 L45 31"
                              : "M36 6 L46 18 L38 29"
                          }
                          stroke="#10B981"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      {/* Carried Item Suspended Inside the Claw */}
                      {(clawPhase === "CARRYING" || clawPhase === "DROPPING") && (
                        <div
                          className={`-mt-2 flex flex-col items-center transition-all duration-200 ${
                            clawPhase === "DROPPING"
                              ? "translate-y-24 scale-75 opacity-20"
                              : "translate-y-0 scale-100 opacity-100"
                          }`}
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-emerald-400 bg-white text-slate-900 shadow-lg sm:h-14 sm:w-14">
                            <WasteItemIcon
                              iconKey={currentItem.iconKey}
                              className="h-6 w-6 sm:h-7 sm:w-7"
                            />
                          </div>
                          <div className="mt-1 max-w-[140px] rounded-md bg-slate-950/90 px-2 py-0.5 text-center text-[11px] font-semibold text-white shadow">
                            <span className="line-clamp-1">
                              {currentItem.name}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Active Item Info Banner (always legible while seeking or carrying) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-[84px] z-10 flex justify-center px-2">
                    <div className="rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-2 text-center backdrop-blur-xs">
                      <p className="text-xs font-bold text-white sm:text-sm">
                        {currentItem.name}
                      </p>
                      <p className="text-[11px] text-slate-300">
                        {currentItem.materialNote}
                      </p>
                    </div>
                  </div>

                  {/* Miss Feedback Toast */}
                  {missNotice && (
                    <div className="pointer-events-none absolute inset-x-0 top-10 z-30 flex justify-center px-4">
                      <div className="rounded-lg border border-amber-400 bg-amber-950/95 px-3 py-1.5 text-xs font-medium text-amber-200">
                        {missNotice}
                      </div>
                    </div>
                  )}

                  {/* Score Pop Feedback Above Target Bin */}
                  {scorePop && (
                    <div
                      key={scorePop.id}
                      style={{ left: `${SLOT_CENTERS[scorePop.slot]}%` }}
                      className="animate-pop-score pointer-events-none absolute bottom-4 z-30 -translate-x-1/2 font-mono text-base font-bold text-emerald-300 tabular-nums sm:text-lg"
                    >
                      +{scorePop.points} (x{scorePop.multiplier})
                    </div>
                  )}

                  {/* Pickup Conveyor Pedestal (Visible while SEEKING / GRABBING) */}
                  {(clawPhase === "SEEKING" || clawPhase === "GRABBING") && (
                    <div
                      style={{ left: `${itemLeftPercent}%` }}
                      className="absolute bottom-2 z-10 -translate-x-1/2"
                    >
                      <button
                        type="button"
                        onClick={() => triggerGrab(itemSlot)}
                        title="Klik untuk arahkan mesin capit dan ambil item ini"
                        className={`group flex flex-col items-center rounded-xl border-2 p-2 transition-all duration-150 cursor-pointer sm:p-2.5 ${
                          isClawOverItem
                            ? "border-emerald-400 bg-emerald-950/70 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]"
                            : "border-slate-600 bg-slate-800 hover:border-emerald-400"
                        }`}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-slate-900 sm:h-14 sm:w-14">
                          <WasteItemIcon
                            iconKey={currentItem.iconKey}
                            className="h-6 w-6 sm:h-7 sm:w-7"
                          />
                        </div>
                        <span className="mt-1 font-mono text-[10px] font-semibold text-emerald-300">
                          {isClawOverItem ? "SIAP CAPIT" : "AMBIL"}
                        </span>
                      </button>
                    </div>
                  )}
                </div>

                {/* 5 ALIGNED WASTE BINS DIRECTLY BELOW THE 5 GANTRY COLUMNS */}
                <div className="mt-2 grid grid-cols-5 gap-1.5 sm:gap-3">
                  {WASTE_CATEGORIES.map((cat, idx) => {
                    const isClawAbove = clawSlot === idx;
                    const isDroppingHere =
                      clawPhase === "DROPPING" && droppingSlot === idx;
                    const flash =
                      binFlash?.category === cat.id ? binFlash.type : null;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => triggerDropToSlot(idx)}
                        className={`relative flex min-h-[92px] flex-col justify-between rounded-xl border-2 p-2 text-left transition-all duration-150 cursor-pointer sm:min-h-[108px] sm:p-3 ${
                          flash === "correct"
                            ? "border-emerald-400 bg-emerald-900/80"
                            : flash === "wrong"
                              ? "border-rose-400 bg-rose-900/80"
                              : isDroppingHere
                                ? `${cat.accentBorder} bg-slate-800 scale-[0.98]`
                                : isClawAbove && clawPhase === "CARRYING"
                                  ? "border-emerald-400 bg-slate-800"
                                  : "border-slate-700 bg-slate-800/90 hover:border-slate-500"
                        }`}
                      >
                        {/* Bin Rim Opening */}
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`inline-flex h-5 w-5 items-center justify-center rounded font-mono text-[11px] font-bold text-white sm:h-6 sm:w-6 sm:text-xs ${cat.accentBg}`}
                          >
                            {cat.shortcut}
                          </span>
                          {isClawAbove && clawPhase === "CARRYING" && (
                            <ArrowDown
                              className="h-3.5 w-3.5 text-emerald-400"
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        <div className="mt-2">
                          <p className="text-[11px] font-bold leading-tight text-white sm:text-sm">
                            {cat.shortLabel}
                          </p>
                          <p className="mt-0.5 hidden text-[11px] leading-snug text-slate-400 md:line-clamp-2">
                            {cat.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Arcade Joystick & Action Controls Deck */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3.5 sm:flex-row sm:px-6">
                <div className="flex w-full items-center justify-center gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => moveClaw(-1)}
                    disabled={clawSlot <= 0}
                    aria-label="Geser mesin capit ke kiri"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-40 sm:flex-initial cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Kiri (←)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrimaryClawAction}
                    className={`inline-flex h-11 flex-[1.5] items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold text-white transition-colors sm:min-w-[180px] sm:flex-initial cursor-pointer ${
                      clawPhase === "CARRYING"
                        ? "bg-slate-900 hover:bg-slate-800"
                        : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {clawPhase === "CARRYING"
                        ? `Jatuhkan di ${WASTE_CATEGORIES[clawSlot].shortLabel}`
                        : "Capit Item (Spasi)"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => moveClaw(1)}
                    disabled={clawSlot >= 4}
                    aria-label="Geser mesin capit ke kanan"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-40 sm:flex-initial cursor-pointer"
                  >
                    <span>Kanan (→)</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-center text-xs text-slate-500 sm:text-right">
                  Atau klik langsung tong sampah / tekan angka 1–5 untuk kirim kilat.
                </p>
              </div>
            </div>
          ) : (
            pauseFeedback && (
              <div
                role="alertdialog"
                aria-labelledby="edu-pause-title"
                className="animate-card-enter rounded-2xl border border-rose-300 bg-white p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-rose-700">
                      {pauseFeedback.chosenCategory === "timeout"
                        ? "Waktu Item Habis · Penalti Diterapkan"
                        : `Tong Kurang Tepat (Anda Menjatuhkan ke: ${
                            CATEGORY_MAP[pauseFeedback.chosenCategory].name
                          })`}
                    </p>
                    <h2
                      id="edu-pause-title"
                      className="mt-1 font-display text-xl font-bold text-slate-900"
                    >
                      {pauseFeedback.item.name} →{" "}
                      <span
                        className={
                          CATEGORY_MAP[pauseFeedback.item.category].accentText
                        }
                      >
                        {CATEGORY_MAP[pauseFeedback.item.category].name}
                      </span>
                    </h2>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-700">
                    Penjelasan Ilmiah
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {pauseFeedback.item.explanation}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">
                    Tekan tombol Enter / Spasi atau klik tombol untuk melanjutkan.
                  </p>
                  <button
                    type="button"
                    onClick={handleResumeAfterPause}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <span>
                      {(mode === "arcade" && lives <= 0) ||
                      (mode === "timed60" && globalTimeLeftMs <= 0)
                        ? "Lihat Ringkasan Skor"
                        : "Lanjutkan Permainan"}
                    </span>
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      )}

      {/* SUMMARY PHASE */}
      {phase === "SUMMARY" && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {mode === "arcade"
                      ? "Sesi Mode Arkade Selesai"
                      : "Sesi Tantangan 60 Detik Selesai"}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
                  Peringkat: {earnedBadge.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                  {earnedBadge.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => startGame(mode)}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Main Lagi</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    startGame(mode === "arcade" ? "timed60" : "arcade")
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    Coba{" "}
                    {mode === "arcade" ? "Tantangan 60 Detik" : "Mode Arkade"}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Skor Akhir</p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {score.toLocaleString("id-ID")}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Akurasi</p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                  {accuracy}%
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Combo Maksimal
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {maxCombo}x
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Item Terpilah Benar
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {correctCount}/{totalAttempted}
                </p>
              </div>
            </div>
          </div>

          {/* Mistake Review Log */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Catatan Evaluasi Pemilahan
            </h3>
            {mistakes.length === 0 ? (
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>
                  Akurasi sempurna! Tidak ada kesalahan pemilahan selama sesi ini.
                </span>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {mistakes.map((rec, idx) => (
                  <div
                    key={`${rec.item.id}-${idx}`}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">
                        {rec.item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        Pilihan Anda:{" "}
                        <span className="font-medium text-rose-700">
                          {rec.chosenCategory === "timeout"
                            ? "Waktu Habis"
                            : CATEGORY_MAP[rec.chosenCategory].shortLabel}
                        </span>{" "}
                        · Seharusnya:{" "}
                        <span
                          className={`font-semibold ${
                            CATEGORY_MAP[rec.item.category].accentText
                          }`}
                        >
                          {CATEGORY_MAP[rec.item.category].name}
                        </span>
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {rec.item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

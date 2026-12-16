import { Check, Copy, Download, QrCode, RefreshCw, X } from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useMemo, useState } from "react";
import type { AppTab } from "../types";

interface QrShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: AppTab;
  serverAppUrl: string | null;
  sharedAppUrl: string | null;
}

const TAB_TARGETS: { id: AppTab; label: string }[] = [
  { id: "home", label: "Beranda Utama" },
  { id: "game", label: "Game Mesin Capit" },
  { id: "cases", label: "Studi Kasus SDGs" },
  { id: "library", label: "Pustaka Cerdas" },
];

type UrlHostMode = "shared" | "dev";

export function QrShareModal({
  isOpen,
  onClose,
  activeTab,
  serverAppUrl,
  sharedAppUrl,
}: QrShareModalProps) {
  const [hostMode, setHostMode] = useState<UrlHostMode>("shared");
  const [selectedTargetTab, setSelectedTargetTab] = useState<AppTab>(activeTab);
  const [customUrl, setCustomUrl] = useState<string>("");
  const [isCustomEdited, setIsCustomEdited] = useState(false);

  const [qrPngUrl, setQrPngUrl] = useState<string>("");
  const [qrError, setQrError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const defaultBaseUrl = useMemo(() => {
    const fallbackOrigin =
      typeof window !== "undefined" ? window.location.origin : "";
    if (hostMode === "shared") {
      return (
        sharedAppUrl ||
        (fallbackOrigin
          ? fallbackOrigin.replace("://ais-dev-", "://ais-pre-")
          : "")
      );
    }
    return serverAppUrl || fallbackOrigin;
  }, [hostMode, serverAppUrl, sharedAppUrl]);

  useEffect(() => {
    if (isOpen) {
      setSelectedTargetTab(activeTab);
      setIsCustomEdited(false);
    }
  }, [isOpen, activeTab]);

  const computedUrl = useMemo(() => {
    if (isCustomEdited) {
      return customUrl.trim();
    }
    if (!defaultBaseUrl) return "";
    if (selectedTargetTab === "home") {
      return defaultBaseUrl;
    }
    return `${defaultBaseUrl}/?tab=${selectedTargetTab}`;
  }, [customUrl, defaultBaseUrl, isCustomEdited, selectedTargetTab]);

  // Real-time QR regeneration whenever computedUrl changes
  useEffect(() => {
    if (!isOpen) return;
    if (!computedUrl) {
      setQrPngUrl("");
      setQrError("Masukkan URL yang valid untuk membuat QR Code.");
      return;
    }

    let cancelled = false;
    const qrApi =
      typeof QRCode?.toDataURL === "function"
        ? QRCode
        : (QRCode as unknown as { default?: typeof QRCode }).default;

    if (!qrApi || typeof qrApi.toDataURL !== "function") {
      setQrError("Modul QR Code tidak tersedia di browser ini.");
      return;
    }

    qrApi
      .toDataURL(computedUrl, {
        width: 560,
        margin: 2,
        color: {
          dark: "#0f172a",
          light: "#ffffff",
        },
        errorCorrectionLevel: "M",
      })
      .then((dataUrl) => {
        if (!cancelled) {
          setQrPngUrl(dataUrl);
          setQrError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrPngUrl("");
          setQrError("Gagal membuat QR Code dari URL tersebut.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [computedUrl, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    if (!computedUrl) return;
    try {
      await navigator.clipboard.writeText(computedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownloadPng = () => {
    if (!qrPngUrl) return;
    const link = document.createElement("a");
    link.href = qrPngUrl;
    link.download = `ecologic-qr-${selectedTargetTab}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-card-enter max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="qr-modal-title"
                className="font-display text-lg font-bold text-slate-900"
              >
                QR Code Akses Live EcoLogic
              </h2>
              <p className="text-xs text-slate-500">
                Pindai untuk membuka web secara real-time di ponsel siswa
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog QR Code"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {/* Host URL Mode Switcher */}
          <div>
            <p className="text-xs font-semibold text-slate-700">
              Mode Tautan Web
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setIsCustomEdited(false);
                  setHostMode("shared");
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  !isCustomEdited && hostMode === "shared"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                URL Publik (Scan HP)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCustomEdited(false);
                  setHostMode("dev");
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  !isCustomEdited && hostMode === "dev"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                URL Preview Dev
              </button>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
              Gunakan <strong>URL Publik</strong> saat dipindai dari HP siswa
              (pastikan aplikasi sudah di-<em>Publish / Share</em> di AI Studio
              agar tidak meminta login).
            </p>
          </div>

          {/* Quick Page Target Selector */}
          <div>
            <p className="text-xs font-semibold text-slate-700">
              Halaman Tujuan Saat QR Dipindai
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
              {TAB_TARGETS.map((target) => {
                const active = !isCustomEdited && selectedTargetTab === target.id;
                return (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => {
                      setIsCustomEdited(false);
                      setSelectedTargetTab(target.id);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {target.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live QR Display */}
          <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
            {qrPngUrl ? (
              <img
                src={qrPngUrl}
                alt={`QR Code menuju ${computedUrl}`}
                className="h-48 w-48 rounded-xl border border-slate-200 bg-white p-2"
              />
            ) : (
              <div className="flex h-48 w-48 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-4 text-center text-xs text-slate-500">
                {qrError || "Membuat QR Code..."}
              </div>
            )}

            <p className="mt-2.5 text-center text-xs leading-relaxed text-slate-600">
              QR ini mengarah ke URL web yang aktif. Jika ada pembaruan di web,
              siapa pun yang memindai QR tetap otomatis melihat versi terbaru.
            </p>
          </div>

          {/* Editable Live URL Input */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="qr-live-url"
                className="text-xs font-semibold text-slate-700"
              >
                URL Tujuan (Update QR Secara Real-Time)
              </label>
              {isCustomEdited && (
                <button
                  type="button"
                  onClick={() => setIsCustomEdited(false)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset ke URL Otomatis</span>
                </button>
              )}
            </div>
            <input
              id="qr-live-url"
              type="url"
              value={computedUrl}
              onChange={(e) => {
                setIsCustomEdited(true);
                setCustomUrl(e.target.value);
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-800 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!computedUrl}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Tautan Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Salin URL</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={!qrPngUrl}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Unduh QR (PNG)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

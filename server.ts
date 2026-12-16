import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

interface EvaluationPayload {
  caseId?: string;
  caseTitle?: string;
  sdgTargets?: string[];
  dilemma?: string;
  userIdea?: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY?.trim() &&
        process.env.GEMINI_API_KEY.trim() !== "MY_GEMINI_API_KEY"
    );
    const rawAppUrl = process.env.APP_URL?.trim();
    const appUrl =
      rawAppUrl && rawAppUrl !== "MY_APP_URL"
        ? rawAppUrl.replace(/\/+$/, "")
        : null;
    const sharedAppUrl = appUrl
      ? appUrl.replace("://ais-dev-", "://ais-pre-")
      : null;
    res.json({ ok: true, aiConfigured: hasKey, appUrl, sharedAppUrl });
  });

  app.post("/api/evaluate-solution", async (req, res) => {
    const body = (req.body || {}) as EvaluationPayload;
    const caseTitle = typeof body.caseTitle === "string" ? body.caseTitle.trim() : "";
    const dilemma = typeof body.dilemma === "string" ? body.dilemma.trim() : "";
    const userIdea = typeof body.userIdea === "string" ? body.userIdea.trim() : "";
    const sdgTargets = Array.isArray(body.sdgTargets)
      ? body.sdgTargets.filter((item): item is string => typeof item === "string")
      : [];

    if (!caseTitle || !userIdea || userIdea.length < 12) {
      res.status(400).json({
        error: "Mohon tulis ide solusi minimal 12 karakter agar dapat dievaluasi secara analitis.",
      });
      return;
    }

    if (userIdea.length > 1500) {
      res.status(400).json({
        error: "Panjang ide solusi maksimal 1.500 karakter.",
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: "API_KEY_NOT_CONFIGURED",
        error:
          "Mentor AI (Gemini API) belum aktif karena GEMINI_API_KEY belum dikonfigurasi pada server.",
      });
      return;
    }

    try {
      const prompt = [
        `Studi Kasus: ${caseTitle}`,
        `Target SDGs: ${sdgTargets.join(", ")}`,
        `Dilema Utama: ${dilemma}`,
        `Ide Solusi Siswa SMA: "${userIdea}"`,
        "",
        "Evaluasi ide solusi siswa tersebut secara objektif, ilmiah, dan konstruktif dalam Bahasa Indonesia yang cocok untuk pelajar SMA (15-18 tahun).",
      ].join("\n");

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: prompt,
        system_instruction:
          "Anda adalah Mentor Riset Keberlanjutan & Kebijakan Lingkungan untuk siswa SMA di Indonesia. Tugas Anda mengevaluasi ide solusi siswa terhadap studi kasus SDGs dan pengelolaan sampah. Berikan skor relevansi 0-100 berdasarkan kelayakan ilmiah, keselarasan dengan target SDGs, dan potensi dampak nyata di sekolah/kota Indonesia. Hindari pujian kosong; berikan kritik teknis yang membangun dan langkah konkret berikutnya.",
        store: false,
        generation_config: {
          thinking_level: "low",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              relevanceScore: {
                type: "integer",
                description: "Skor relevansi SDGs dan kelayakan solusi dari 0 sampai 100.",
              },
              sdgAlignmentLabel: {
                type: "string",
                description:
                  "Ringkasan singkat keselarasan dengan target SDG terkait (maksimal 18 kata).",
              },
              strengths: {
                type: "string",
                description: "Kekuatan utama ide siswa dari sisi lingkungan, sosial, atau teknis.",
              },
              scientificCritique: {
                type: "string",
                description:
                  "Catatan ilmiah atau kendala implementasi yang perlu diantisipasi oleh siswa.",
              },
              actionableNextStep: {
                type: "string",
                description:
                  "Satu langkah aksi nyata berskala proyek SMA/komunitas untuk menguji ide ini.",
              },
            },
            required: [
              "relevanceScore",
              "sdgAlignmentLabel",
              "strengths",
              "scientificCritique",
              "actionableNextStep",
            ],
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: "Respons Mentor AI kosong. Silakan coba kirim ulang ide Anda.",
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      const relevanceScore = Math.max(
        0,
        Math.min(100, Number(parsed.relevanceScore) || 0)
      );

      res.json({
        source: "gemini",
        relevanceScore,
        sdgAlignmentLabel: String(parsed.sdgAlignmentLabel || ""),
        strengths: String(parsed.strengths || ""),
        scientificCritique: String(parsed.scientificCritique || ""),
        actionableNextStep: String(parsed.actionableNextStep || ""),
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Terjadi gangguan pada layanan AI.";
      const status =
        typeof err === "object" &&
        err !== null &&
        "status" in err &&
        typeof (err as { status?: unknown }).status === "number"
          ? (err as { status: number }).status
          : 500;

      if (status === 403 || status === 400 || message.includes("API_KEY")) {
        res.status(status).json({
          error:
            "Konfigurasi kunci Gemini API tidak valid atau ditolak. Periksa pengaturan Secrets di panel AI Studio.",
        });
        return;
      }

      if (status === 429) {
        res.status(429).json({
          error:
            "Kuota panggilan Mentor AI sedang penuh. Tunggu beberapa saat lalu coba lagi.",
        });
        return;
      }

      res.status(500).json({
        error: "Gagal terhubung ke Mentor AI saat mengevaluasi solusi. Silakan coba lagi.",
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EcoLogic server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start EcoLogic server:", err);
  process.exit(1);
});

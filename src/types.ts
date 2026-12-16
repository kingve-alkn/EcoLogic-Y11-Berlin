export type AppTab = "home" | "game" | "cases" | "library";

export type WasteCategoryId =
  | "organik"
  | "anorganik"
  | "b3"
  | "ewaste"
  | "residu";

export interface WasteCategoryMeta {
  id: WasteCategoryId;
  shortcut: "1" | "2" | "3" | "4" | "5";
  name: string;
  shortLabel: string;
  description: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  badgeBg: string;
}

export interface WasteItem {
  id: string;
  name: string;
  category: WasteCategoryId;
  materialNote: string;
  explanation: string;
  iconKey:
    | "banana"
    | "leaf"
    | "coffee"
    | "bottle"
    | "box"
    | "can"
    | "glass"
    | "battery"
    | "pill"
    | "spray"
    | "cable"
    | "phone"
    | "bulb"
    | "chip"
    | "pizza"
    | "sachet"
    | "diaper"
    | "tissue"
    | "cup"
    | "receipt";
}

export type GameMode = "arcade" | "timed60";

export interface MistakeRecord {
  item: WasteItem;
  chosenCategory: WasteCategoryId | "timeout";
}

export interface SavedProgress {
  bestArcadeScore: number;
  bestTimedScore: number;
  highestBadge: string;
  completedCases: Record<string, string>; // caseId -> chosenOptionId
}

export interface CaseStudyOption {
  id: string;
  title: string;
  roleAction: string;
  summary: string;
  impacts: {
    environmental: number;
    economic: number;
    social: number;
  };
  pros: string[];
  tradeOffs: string[];
  analysisSummary: string;
}

export interface CaseStudy {
  id: string;
  indexLabel: string;
  title: string;
  locationContext: string;
  roleTitle: string;
  sdgTags: {
    code: string;
    label: string;
  }[];
  imagePath: string;
  imageAlt: string;
  keyFacts: {
    value: string;
    label: string;
  }[];
  problemSummary: string;
  dilemma: string;
  options: CaseStudyOption[];
  samplePromptHint: string;
}

export interface AiEvaluationResponse {
  source: "gemini";
  relevanceScore: number;
  sdgAlignmentLabel: string;
  strengths: string;
  scientificCritique: string;
  actionableNextStep: string;
}

export interface PlasticResinCode {
  code: number;
  acronym: string;
  polymerName: string;
  commonExamples: string[];
  safetyLevel: "Aman Sekali Pakai" | "Aman & Stabil" | "Waspada / Hindari Panas";
  recycleStatus: "Tinggi (Bernilai Ekonomis)" | "Menengah (Fasilitas Khusus)" | "Rendah / Sulit Didaur Ulang";
  recycleFilterGroup: "high" | "limited" | "avoid";
  chemicalNote: string;
  teenTip: string;
}

export interface FiveRPrinciple {
  step: number;
  name: string;
  englishName: string;
  summary: string;
  schoolExample: string;
}

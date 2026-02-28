import type { Question } from "./types";

/** 質問JSONファイルパス */
export const QUESTION_FILE_PATHS = [
  "data/diagnosis/questions/temperament.json",
  "data/diagnosis/questions/adaptation.json",
] as const;

/** 軸のデフォルト順序（レーダーチャート表示順） */
export const DEFAULT_AXIS_ORDER = [
  "energy",
  "initiative",
  "resilience",
  "scope",
  "expression",
  "position",
  "speed",
] as const;

/** 質問を順序付きで返す（temperament → adaptation） */
export function getQuestionOrder(questions: Question[]): string[] {
  const temp = questions.filter((q) => q.layerId === "temperament");
  const adapt = questions.filter((q) => q.layerId === "adaptation");
  return [...temp, ...adapt].map((q) => q.id);
}

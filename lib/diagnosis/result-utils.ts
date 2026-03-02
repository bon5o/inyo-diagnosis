import type { AxisResultEntry, DifferenceResultEntry } from "./types";
import { DEFAULT_AXIS_ORDER } from "./constants";

/** スコア 0〜100 を表示用 index 0〜9 に変換 */
export function scoreToLevelIndex(score: number): number {
  const v = Math.max(0, Math.min(100, score));
  return Math.min(9, Math.floor(v / 10));
}

/** 同期版：軸結果テキスト（low/mid/high フォールバック） */
export function getAxisResultTextSync(
  axisId: string,
  score: number,
  axisResultsList: AxisResultEntry[]
): string {
  const entry = axisResultsList.find((e) => e.axisId === axisId);
  if (!entry) return "";
  if (score < 40 && entry.low) return entry.low;
  if (score > 60 && entry.high) return entry.high;
  return entry.mid ?? "";
}

/** 10段階レベル文言取得。temperamentLevels/adaptationLevels 優先、無ければ low/mid/high */
export function getLevelTextSync(
  axisId: string,
  score: number,
  layer: "temperament" | "adaptation",
  axisResultsList: AxisResultEntry[]
): string {
  const entry = axisResultsList.find((e) => e.axisId === axisId);
  if (!entry) return "";
  const index = scoreToLevelIndex(score);
  const levels = layer === "temperament" ? entry.temperamentLevels : entry.adaptationLevels;
  if (levels && levels[index]) return levels[index];
  return getAxisResultTextSync(axisId, score, axisResultsList);
}

/** 差分のしきい値 */
export const DIFF_THRESHOLD = 10;

/** 差分解釈の共通ロジック（総評用） */
export function getDiffBasedText(temperamentScore: number, adaptationScore: number): string {
  const diff = adaptationScore - temperamentScore;
  if (diff > DIFF_THRESHOLD) {
    return "本来より外向的・陽的に振る舞っている傾向があります。";
  }
  if (diff < -DIFF_THRESHOLD) {
    return "本来より抑制的・陰的に振る舞っている傾向があります。";
  }
  return "気質と現在の振る舞いが一致しています。";
}

/** 同期版：差分テキスト（getDiffBasedText のラッパー、後方互換用） */
export function getDifferenceTextSync(
  _axisId: string,
  temperamentScore: number,
  adaptationScore: number,
  _differenceResultsList: DifferenceResultEntry[]
): string {
  return getDiffBasedText(temperamentScore, adaptationScore);
}

/** レーダーチャート用の軸ラベル順 */
export function getRadarAxisOrder(): readonly string[] {
  return DEFAULT_AXIS_ORDER;
}

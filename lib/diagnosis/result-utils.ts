import type { AxisResultEntry, DifferenceResultEntry } from "./types";
import { DEFAULT_AXIS_ORDER } from "./constants";

/** 同期版：軸結果テキスト（クライアント用・loader に依存しない） */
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

/** 同期版：差分テキスト（クライアント用） */
export function getDifferenceTextSync(
  axisId: string,
  temperamentScore: number,
  adaptationScore: number,
  differenceResultsList: DifferenceResultEntry[]
): string {
  const entry = differenceResultsList.find((e) => e.axisId === axisId);
  if (!entry?.texts?.length) return "";
  const diff = adaptationScore - temperamentScore;
  if (diff > 10) return entry.texts[0] ?? "";
  if (diff < -10) return entry.texts[2] ?? "";
  return entry.texts[1] ?? "";
}

/** レーダーチャート用の軸ラベル順 */
export function getRadarAxisOrder(): readonly string[] {
  return DEFAULT_AXIS_ORDER;
}

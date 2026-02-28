import type { AxisResultEntry, DifferenceResultEntry } from "./types";
import { loadAxisResults, loadDifferenceResults } from "./loader";
import {
  getAxisResultTextSync,
  getDifferenceTextSync,
  getRadarAxisOrder,
} from "./result-utils";

export { getAxisResultTextSync, getDifferenceTextSync, getRadarAxisOrder } from "./result-utils";

let axisResults: AxisResultEntry[] | null = null;
let differenceResults: DifferenceResultEntry[] | null = null;

async function ensureAxisResults() {
  if (!axisResults) axisResults = await loadAxisResults();
  return axisResults;
}

async function ensureDifferenceResults() {
  if (!differenceResults) differenceResults = await loadDifferenceResults();
  return differenceResults;
}

/** 軸スコアに対応するテキスト（low/mid/high） */
export async function getAxisResultText(axisId: string, score: number): Promise<string> {
  const list = await ensureAxisResults();
  return getAxisResultTextSync(axisId, score, list);
}

/** 気質と適応の差分に応じたテキスト */
export async function getDifferenceText(
  axisId: string,
  temperamentScore: number,
  adaptationScore: number
): Promise<string> {
  const list = await ensureDifferenceResults();
  return getDifferenceTextSync(axisId, temperamentScore, adaptationScore, list);
}

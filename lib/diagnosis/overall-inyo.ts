import type { AxisScores } from "./types";
import { clamp } from "./helpers";

/** 陰キャ度のレンジ */
export const INYO_SCORE_MIN = -100;
export const INYO_SCORE_MAX = 100;

/**
 * rawScore (0〜100) を表示用スコア (-100〜100) に変換する。
 * プラスほど陰寄り、マイナスほど陽寄り、0が中間。
 */
export function toSignedInyoAxisScore(rawScore: number): number {
  const centered = rawScore - 50;
  const scaled = centered * 2;
  const negated = -scaled;
  const clamped = clamp(negated, INYO_SCORE_MIN, INYO_SCORE_MAX);
  return Math.round(clamped);
}

/** 表示用スコアのフォーマット（+/- を明示） */
export function formatSignedInyoScore(displayScore: number): string {
  if (displayScore > 0) return `+${displayScore}`;
  return String(displayScore);
}

/**
 * rawScore (0〜100) をレーダーチャート描画用スコアに変換する。
 * 外側ほど陰寄り、内側ほど陽寄りになるように反転。
 */
export function toRadarInyoScore(rawScore: number): number {
  return 100 - rawScore;
}

/**
 * 全軸・全層のスコアから陰キャ度を算出する。
 * - プラスほど陰寄り、マイナスほど陽寄り、0付近が中間
 * - 返却値は -100〜100 の整数
 */
export function computeOverallInyoScore(
  axisScoresByLayer: Record<string, AxisScores>
): number {
  const allScores: number[] = [];
  for (const layerScores of Object.values(axisScoresByLayer)) {
    for (const score of Object.values(layerScores)) {
      if (typeof score === "number") allScores.push(score);
    }
  }
  if (allScores.length === 0) return 0;

  const centered = allScores.map((s) => s - 50);
  const avg = centered.reduce((a, b) => a + b, 0) / centered.length;
  const raw = -(avg * 2);
  const clamped = clamp(raw, INYO_SCORE_MIN, INYO_SCORE_MAX);
  return Math.round(clamped);
}

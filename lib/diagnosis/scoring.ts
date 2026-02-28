import type { Question, AnswerMap, AxisScores } from "./types";
import type { Layer } from "./types";
import { loadQuestions, loadLayers } from "./loader";
import { computeAxisScoresSync } from "./scoring-client";

/** 全回答から軸スコアを計算（サーバー専用） */
export async function computeAxisScores(
  answers: AnswerMap,
  questionsOverride?: Question[],
  layersOverride?: Layer[]
): Promise<{
  axisScores: AxisScores;
  axisScoresByLayer: Record<string, AxisScores>;
}> {
  const questions = questionsOverride ?? (await loadQuestions());
  const layers = layersOverride ?? (await loadLayers());
  return computeAxisScoresSync(answers, questions, layers);
}

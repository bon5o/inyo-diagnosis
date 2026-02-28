import type {
  Question,
  LikertQuestionBase,
  ForcedChoiceQuestion,
  SjtQuestion,
  AnswerMap,
  AxisScores,
  Layer,
} from "./types";
import { validateAnswer } from "./validators";
import { clamp, round } from "./helpers";

function isLikert(q: Question): q is LikertQuestionBase {
  return q.type === "L" || q.type === "R";
}

function getScoreFromLikert(q: LikertQuestionBase, choiceIndex: number): number {
  if (!validateAnswer(q, choiceIndex)) return 0;
  const s = q.scores?.[choiceIndex];
  return typeof s === "number" ? s : 0;
}

function getScoreFromOption(q: ForcedChoiceQuestion | SjtQuestion, choiceIndex: number): number {
  if (!validateAnswer(q, choiceIndex)) return 0;
  const opt = q.options?.[choiceIndex];
  return opt && typeof opt.score === "number" ? opt.score : 0;
}

/** 1質問分のスコア取得 */
export function getScoreForQuestion(q: Question, choiceIndex: number): number {
  if (isLikert(q)) return getScoreFromLikert(q, choiceIndex);
  return getScoreFromOption(q, choiceIndex);
}

function normalizeScore(raw: number, count: number): number {
  if (count <= 0) return 0;
  const avg = raw / count;
  return clamp(round(avg, 1), 0, 100);
}

/** 同期版：クライアントで使用（loader に依存しない） */
export function computeAxisScoresSync(
  answers: AnswerMap,
  questions: Question[],
  layers: Layer[]
): { axisScores: AxisScores; axisScoresByLayer: Record<string, AxisScores> } {
  const layerIds = layers.map((l) => l.id);
  const byAxis: Record<string, { sum: number; count: number }> = {};
  const byAxisLayer: Record<string, Record<string, { sum: number; count: number }>> = {};

  for (const q of questions) {
    const choiceIndex = answers[q.id];
    if (choiceIndex === undefined) continue;

    const score = getScoreForQuestion(q, choiceIndex);
    const aid = q.axisId;
    const lid = q.layerId;

    if (!byAxis[aid]) byAxis[aid] = { sum: 0, count: 0 };
    byAxis[aid].sum += score;
    byAxis[aid].count += 1;

    if (!byAxisLayer[aid]) byAxisLayer[aid] = {};
    for (const l of layerIds) {
      if (!byAxisLayer[aid][l]) byAxisLayer[aid][l] = { sum: 0, count: 0 };
    }
    if (byAxisLayer[aid][lid]) {
      byAxisLayer[aid][lid].sum += score;
      byAxisLayer[aid][lid].count += 1;
    }
  }

  const axisScores: AxisScores = {};
  for (const [aid, v] of Object.entries(byAxis)) {
    axisScores[aid] = normalizeScore(v.sum, v.count);
  }

  const axisScoresByLayer: Record<string, AxisScores> = {};
  for (const lid of layerIds) {
    axisScoresByLayer[lid] = {};
    for (const [aid, layerData] of Object.entries(byAxisLayer)) {
      const ld = layerData[lid];
      if (ld && ld.count > 0) {
        axisScoresByLayer[lid][aid] = normalizeScore(ld.sum, ld.count);
      } else {
        axisScoresByLayer[lid][aid] = 0;
      }
    }
  }

  return { axisScores, axisScoresByLayer };
}

import type {
  IntrovertTypeDefinition,
  IntrovertTypeRules,
  RangeCondition,
  AxisConditionMap,
  MatchedIntrovertType,
  AxisScores,
} from "./types";
import { DEFAULT_AXIS_ORDER } from "./constants";

/** adaptation - temperament を軸ごとに計算 */
export function computeDifference(
  temperament: AxisScores,
  adaptation: AxisScores
): AxisScores {
  const diff: AxisScores = {};
  for (const axisId of DEFAULT_AXIS_ORDER) {
    const t = temperament[axisId] ?? 0;
    const a = adaptation[axisId] ?? 0;
    diff[axisId] = a - t;
  }
  return diff;
}

/** マッチング用のコンテキスト */
export interface TypeMatchContext {
  overallInyoScore: number;
  temperament: AxisScores;
  adaptation: AxisScores;
  difference: AxisScores;
}

/** フォールバック用の仮タイプ */
const FALLBACK_TYPE: MatchedIntrovertType = {
  id: "mixed",
  name: "分類中の陰キャ型",
  shortName: "分類中",
  catchphrase: "いくつかの陰キャ傾向が混ざり合ったタイプ",
  description:
    "いくつかの陰キャ傾向が混ざり合ったタイプです。七軸のどこに強みや特徴があるか、各軸の傾向をあわせてご覧ください。",
  strengths: [],
  cautions: [],
};

function satisfiesRange(value: number, cond?: RangeCondition): boolean {
  if (!cond) return true;
  if (cond.min !== undefined && value < cond.min) return false;
  if (cond.max !== undefined && value > cond.max) return false;
  return true;
}

const AXIS_IDS = [...DEFAULT_AXIS_ORDER];

function satisfiesAxisMap(scores: AxisScores, map?: AxisConditionMap): boolean {
  if (!map) return true;
  for (const axisId of AXIS_IDS) {
    const cond = map[axisId as keyof AxisConditionMap];
    if (!cond) continue;
    const value = scores[axisId] ?? 0;
    if (!satisfiesRange(value, cond)) return false;
  }
  return true;
}

function satisfiesRequired(
  ctx: TypeMatchContext,
  rules?: IntrovertTypeRules
): boolean {
  const required = rules?.required;
  if (!required) return true;

  if (required.overallInyoScore && !satisfiesRange(ctx.overallInyoScore, required.overallInyoScore)) {
    return false;
  }
  if (required.temperament && !satisfiesAxisMap(ctx.temperament, required.temperament)) {
    return false;
  }
  if (required.adaptation && !satisfiesAxisMap(ctx.adaptation, required.adaptation)) {
    return false;
  }
  if (required.difference && !satisfiesAxisMap(ctx.difference, required.difference)) {
    return false;
  }
  return true;
}

function countPreferredMatchesForLayer(
  scores: AxisScores,
  map?: AxisConditionMap
): number {
  if (!map) return 0;
  let count = 0;
  for (const axisId of AXIS_IDS) {
    const cond = map[axisId as keyof AxisConditionMap];
    if (!cond) continue;
    const value = scores[axisId] ?? 0;
    if (satisfiesRange(value, cond)) count++;
  }
  return count;
}

function computePreferredScore(ctx: TypeMatchContext, rules?: IntrovertTypeRules): number {
  const preferred = rules?.preferred;
  if (!preferred) return 0;
  const weight = rules?.scoreWeights?.preferred ?? 1;
  let total = 0;
  total += countPreferredMatchesForLayer(ctx.temperament, preferred.temperament) * weight;
  total += countPreferredMatchesForLayer(ctx.adaptation, preferred.adaptation) * weight;
  total += countPreferredMatchesForLayer(ctx.difference, preferred.difference) * weight;
  return total;
}

/**
 * 診断結果から最も一致する陰キャタイプを判定する。
 * required を満たすタイプのうち、preferred の一致数でスコア化し、
 * スコアが同点なら priority が高い方を返す。
 * いずれも満たさない場合は fallback を返す。
 */
export function matchIntrovertType(
  types: IntrovertTypeDefinition[],
  ctx: TypeMatchContext
): MatchedIntrovertType {
  const requiredWeight = 3;
  const candidates: { def: IntrovertTypeDefinition; score: number }[] = [];

  for (const def of types) {
    if (!satisfiesRequired(ctx, def.rules)) continue;
    const preferredScore = computePreferredScore(ctx, def.rules);
    const baseScore = requiredWeight * (def.rules?.scoreWeights?.required ?? 1);
    const totalScore = baseScore + preferredScore;
    candidates.push({ def, score: totalScore });
  }

  if (candidates.length === 0) return FALLBACK_TYPE;

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (b.def.priority ?? 0) - (a.def.priority ?? 0);
  });

  const best = candidates[0]!;
  return {
    id: best.def.id,
    name: best.def.name,
    shortName: best.def.shortName,
    catchphrase: best.def.catchphrase,
    description: best.def.description,
    strengths: best.def.strengths,
    cautions: best.def.cautions,
    inyoScore: best.def.inyoScore,
    matchedScore: best.score,
  };
}

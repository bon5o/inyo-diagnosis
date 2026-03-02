/** 質問タイプ */
export type QuestionType = "L" | "R" | "F" | "S";

/** 選択肢（F/S用） */
export interface QuestionOption {
  label: string;
  score: number;
}

/** L/R 型の共通項目 */
export interface LikertQuestionBase {
  id: string;
  type: "L" | "R";
  axisId: string;
  layerId: string;
  prompt: string;
  labels: string[];
  scores: number[];
}

/** F 型 */
export interface ForcedChoiceQuestion {
  id: string;
  type: "F";
  axisId: string;
  layerId: string;
  prompt: string;
  options: QuestionOption[];
}

/** S 型（SJT） */
export interface SjtQuestion {
  id: string;
  type: "S";
  axisId: string;
  layerId: string;
  prompt: string;
  scenario: string;
  options: QuestionOption[];
}

/** 質問のユニオン型 */
export type Question = LikertQuestionBase | ForcedChoiceQuestion | SjtQuestion;

/** 軸定義 */
export interface Axis {
  id: string;
  label: string;
}

/** レイヤー定義 */
export interface Layer {
  id: string;
  label: string;
}

/** メタ情報 */
export interface DiagnosisMeta {
  id: string;
  title: string;
  description: string;
  version?: string;
  introDetail?: string;
  estimatedTime?: string;
  questionCount?: string;
  resultEmptyMessage?: string;
}

/** 回答データ（questionId -> 選択インデックス or option index） */
export type AnswerMap = Record<string, number>;

/** 軸スコア（0〜100） */
export type AxisScores = Record<string, number>;

/** 診断結果 */
export interface DiagnosisResult {
  axisScores: AxisScores;
  axisScoresByLayer: Record<string, AxisScores>;
  /** 計算上の陰キャ度（-100〜100、タイプ未マッチ時のフォールバック用） */
  overallInyoScore?: number;
  /** 判定された陰キャタイプ */
  matchedIntrovertType?: MatchedIntrovertType;
  /**
   * 表示用陰キャ度。
   * 優先: matchedIntrovertType.inyoScore (0〜100)
   * フォールバック: overallInyoScore (-100〜100)
   */
  displayInyoScore?: number;
}

/** 範囲条件（min/max は両方とも任意） */
export interface RangeCondition {
  min?: number;
  max?: number;
}

/** 軸IDをキーにした条件マップ */
export interface AxisConditionMap {
  energy?: RangeCondition;
  initiative?: RangeCondition;
  resilience?: RangeCondition;
  scope?: RangeCondition;
  expression?: RangeCondition;
  position?: RangeCondition;
  speed?: RangeCondition;
}

/** タイプ判定ルール */
export interface IntrovertTypeRules {
  required?: {
    overallInyoScore?: RangeCondition;
    temperament?: AxisConditionMap;
    adaptation?: AxisConditionMap;
    difference?: AxisConditionMap;
  };
  preferred?: {
    temperament?: AxisConditionMap;
    adaptation?: AxisConditionMap;
    difference?: AxisConditionMap;
  };
  scoreWeights?: {
    required?: number;
    preferred?: number;
  };
}

/** 陰キャタイプ定義（JSON由来） */
export interface IntrovertTypeDefinition {
  id: string;
  name: string;
  shortName?: string;
  catchphrase?: string;
  description?: string;
  strengths?: string[];
  cautions?: string[];
  /** タイプに紐づく陰キャ度（0〜100、未定義時は計算値にフォールバック） */
  inyoScore?: number;
  priority?: number;
  rules?: IntrovertTypeRules;
}

/** 判定結果として返す陰キャタイプ */
export interface MatchedIntrovertType {
  id: string;
  name: string;
  shortName?: string;
  catchphrase?: string;
  description?: string;
  strengths?: string[];
  cautions?: string[];
  /** タイプに紐づく陰キャ度（0〜100、未定義時は計算値にフォールバック） */
  inyoScore?: number;
  matchedScore?: number;
}

/** introvert-types.json のルート構造 */
export interface IntrovertTypesData {
  meta?: { id?: string; version?: string; title?: string; description?: string };
  types: IntrovertTypeDefinition[];
}

/** 軸結果テキスト */
export interface AxisResultEntry {
  axisId: string;
  low?: string;
  mid?: string;
  high?: string;
  /** index 0〜9 = レベル1〜10 の文言 */
  temperamentLevels?: string[];
  adaptationLevels?: string[];
}

/** 差分結果テキスト */
export interface DifferenceResultEntry {
  axisId: string;
  texts?: string[];
}

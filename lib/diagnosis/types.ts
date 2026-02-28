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
}

/** 軸結果テキスト */
export interface AxisResultEntry {
  axisId: string;
  low?: string;
  mid?: string;
  high?: string;
}

/** 差分結果テキスト */
export interface DifferenceResultEntry {
  axisId: string;
  texts?: string[];
}

import type { Question, LikertQuestionBase, ForcedChoiceQuestion, SjtQuestion } from "./types";

function isLikert(q: Question): q is LikertQuestionBase {
  return q.type === "L" || q.type === "R";
}

function isForcedChoice(q: Question): q is ForcedChoiceQuestion {
  return q.type === "F";
}

function isSjt(q: Question): q is SjtQuestion {
  return q.type === "S";
}

/** L/R: 選択インデックスが有効か */
export function validateLikertAnswer(q: LikertQuestionBase, choiceIndex: number): boolean {
  return (
    Number.isInteger(choiceIndex) &&
    choiceIndex >= 0 &&
    choiceIndex < (q.labels?.length ?? 0)
  );
}

/** F: 選択インデックスが有効か */
export function validateForcedChoiceAnswer(q: ForcedChoiceQuestion, choiceIndex: number): boolean {
  return (
    Number.isInteger(choiceIndex) &&
    choiceIndex >= 0 &&
    choiceIndex < (q.options?.length ?? 0)
  );
}

/** S: 選択インデックスが有効か */
export function validateSjtAnswer(q: SjtQuestion, choiceIndex: number): boolean {
  return (
    Number.isInteger(choiceIndex) &&
    choiceIndex >= 0 &&
    choiceIndex < (q.options?.length ?? 0)
  );
}

/** 汎用: 質問と回答の妥当性チェック */
export function validateAnswer(q: Question, choiceIndex: number): boolean {
  if (isLikert(q)) return validateLikertAnswer(q, choiceIndex);
  if (isForcedChoice(q)) return validateForcedChoiceAnswer(q, choiceIndex);
  if (isSjt(q)) return validateSjtAnswer(q, choiceIndex);
  return false;
}

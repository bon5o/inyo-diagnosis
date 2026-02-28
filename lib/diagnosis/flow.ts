import type { Question } from "./types";
import { loadFlow, loadQuestions } from "./loader";

/** 質問IDの並び */
let flowIds: string[] | null = null;

/** 質問一覧（id → Question） */
let questionsMap: Map<string, Question> | null = null;

export async function getFlowIds(): Promise<string[]> {
  if (!flowIds) {
    flowIds = await loadFlow();
  }
  return [...flowIds];
}

export async function getQuestionById(id: string): Promise<Question | undefined> {
  if (!questionsMap) {
    const list = await loadQuestions();
    questionsMap = new Map(list.map((q) => [q.id, q]));
  }
  return questionsMap.get(id);
}

export async function getQuestionAtStep(step: number): Promise<Question | undefined> {
  const ids = await getFlowIds();
  const id = ids[step];
  return id ? getQuestionById(id) : undefined;
}

export async function getTotalSteps(): Promise<number> {
  return (await getFlowIds()).length;
}

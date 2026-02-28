"use client";

import type { Question, LikertQuestionBase, ForcedChoiceQuestion, SjtQuestion } from "@/lib/diagnosis/types";
import { LikertQuestion } from "./LikertQuestion";
import { ForcedChoiceQuestion as FCQuestion } from "./ForcedChoiceQuestion";
import { SjtQuestion as SjtQuestionComp } from "./SjtQuestion";

interface QuestionRendererProps {
  question: Question;
  value: number | undefined;
  onChange: (choiceIndex: number) => void;
}

function isLikert(q: Question): q is LikertQuestionBase {
  return q.type === "L" || q.type === "R";
}

function isForcedChoice(q: Question): q is ForcedChoiceQuestion {
  return q.type === "F";
}

function isSjt(q: Question): q is SjtQuestion {
  return q.type === "S";
}

export function QuestionRenderer({ question, value, onChange }: QuestionRendererProps) {
  if (isLikert(question)) {
    return <LikertQuestion question={question} value={value} onChange={onChange} />;
  }
  if (isForcedChoice(question)) {
    return <FCQuestion question={question} value={value} onChange={onChange} />;
  }
  if (isSjt(question)) {
    return <SjtQuestionComp question={question} value={value} onChange={onChange} />;
  }
  return null;
}

import { getQuestionAtStep, getTotalSteps } from "@/lib/diagnosis/flow";
import { redirect } from "next/navigation";
import { QuestionPageClient } from "./QuestionPageClient";

interface Props {
  params: Promise<{ step: string }>;
}

export default async function QuestionStepPage({ params }: Props) {
  const { step } = await params;
  const stepNum = parseInt(step, 10);
  if (isNaN(stepNum) || stepNum < 0) redirect("/diagnosis/intro");

  const [question, total] = await Promise.all([getQuestionAtStep(stepNum), getTotalSteps()]);
  if (!question) redirect("/diagnosis/result");

  return (
    <QuestionPageClient
      question={question}
      step={stepNum}
      total={total}
    />
  );
}

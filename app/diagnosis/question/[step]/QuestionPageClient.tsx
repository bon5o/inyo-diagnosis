"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { Question } from "@/lib/diagnosis/types";
import { QuestionRenderer } from "@/components/diagnosis/QuestionRenderer";
import { ProgressBar } from "@/components/diagnosis/ProgressBar";
import { loadAnswers, saveAnswers } from "@/lib/diagnosis/storage";

interface Props {
  question: Question;
  step: number;
  total: number;
}

export function QuestionPageClient({ question, step, total }: Props) {
  const router = useRouter();
  const [value, setValue] = useState<number | undefined>(undefined);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const answers = loadAnswers();
    const v = answers[question.id];
    setValue(v !== undefined ? v : undefined);
  }, [mounted, question.id]);

  const handleChange = useCallback(
    (choiceIndex: number) => {
      const answers = loadAnswers();
      answers[question.id] = choiceIndex;
      saveAnswers(answers);
      setValue(choiceIndex);
      const nextStep = step + 1;
      if (nextStep >= total) {
        router.push("/diagnosis/result");
      } else {
        router.push(`/diagnosis/question/${nextStep}`);
      }
    },
    [question.id, step, total, router]
  );

  const handleBack = useCallback(() => {
    if (step <= 0) {
      router.push("/diagnosis/intro");
    } else {
      router.push(`/diagnosis/question/${step - 1}`);
    }
  }, [step, router]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className="text-black">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-8">
      <main className="mx-auto w-full max-w-2xl">
        <ProgressBar current={step + 1} total={total} />
        <div className="mt-8">
          <QuestionRenderer question={question} value={value} onChange={handleChange} />
        </div>
        <div className="mt-12">
          <button
            type="button"
            onClick={handleBack}
            className="text-sm text-black underline hover:text-black/80"
          >
            ← 戻る
          </button>
        </div>
      </main>
    </div>
  );
}

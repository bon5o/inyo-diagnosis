"use client";

import type { LikertQuestionBase } from "@/lib/diagnosis/types";
import { OptionCard } from "./OptionCard";

interface Props {
  question: LikertQuestionBase;
  value: number | undefined;
  onChange: (choiceIndex: number) => void;
}

export function LikertQuestion({ question, value, onChange }: Props) {
  const labels = question.labels ?? [];
  return (
    <div className="space-y-6">
      <p className="text-lg font-medium text-black">{question.prompt}</p>
      <div className="flex flex-col gap-3">
        {labels.map((label, i) => (
          <OptionCard
            key={i}
            label={label}
            selected={value === i}
            onClick={() => onChange(i)}
          />
        ))}
      </div>
    </div>
  );
}

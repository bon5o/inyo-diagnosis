"use client";

import type { SjtQuestion } from "@/lib/diagnosis/types";
import { OptionCard } from "./OptionCard";

interface SjtQuestionProps {
  question: SjtQuestion;
  value: number | undefined;
  onChange: (choiceIndex: number) => void;
}

export function SjtQuestion({ question, value, onChange }: SjtQuestionProps) {
  const options = question.options ?? [];
  return (
    <div className="space-y-6">
      <p className="text-lg font-medium text-black">{question.prompt}</p>
      {question.scenario && (
        <div
          className="rounded-lg border-2 border-[#d4d4d4] px-4 py-3"
          style={{ backgroundColor: "rgba(202, 229, 205, 0.4)" }}
        >
          <p className="text-sm font-medium text-black/70">シナリオ</p>
          <p className="mt-1 text-black">{question.scenario}</p>
        </div>
      )}
      <div className="flex flex-col gap-3">
        {options.map((opt, i) => (
          <OptionCard
            key={i}
            label={opt.label}
            selected={value === i}
            onClick={() => onChange(i)}
          />
        ))}
      </div>
    </div>
  );
}

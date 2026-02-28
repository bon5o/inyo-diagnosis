"use client";

import type { ForcedChoiceQuestion } from "@/lib/diagnosis/types";
import { OptionCard } from "./OptionCard";

interface Props {
  question: ForcedChoiceQuestion;
  value: number | undefined;
  onChange: (choiceIndex: number) => void;
}

export function ForcedChoiceQuestion({ question, value, onChange }: Props) {
  const options = question.options ?? [];
  return (
    <div className="space-y-6">
      <p className="text-lg font-medium text-black">{question.prompt}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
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

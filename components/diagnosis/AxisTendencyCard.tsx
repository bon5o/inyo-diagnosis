"use client";

import type { AxisResultEntry } from "@/lib/diagnosis/types";
import {
  getDiffBasedText,
  getLevelTextSync,
  scoreToLevelIndex,
} from "@/lib/diagnosis/result-utils";
import { toSignedInyoAxisScore, formatSignedInyoScore } from "@/lib/diagnosis/overall-inyo";

interface AxisTendencyCardProps {
  axisId: string;
  axisLabel: string;
  temperamentScore: number;
  adaptationScore: number;
  axisResults: AxisResultEntry[];
}

export function AxisTendencyCard({
  axisId,
  axisLabel,
  temperamentScore,
  adaptationScore,
  axisResults,
}: AxisTendencyCardProps) {
  const totalText = getDiffBasedText(temperamentScore, adaptationScore);
  const tempText = getLevelTextSync(axisId, temperamentScore, "temperament", axisResults);
  const adaptText = getLevelTextSync(axisId, adaptationScore, "adaptation", axisResults);
  const tempLevel = scoreToLevelIndex(temperamentScore) + 1;
  const adaptLevel = scoreToLevelIndex(adaptationScore) + 1;
  const tempDisplayScore = toSignedInyoAxisScore(temperamentScore);
  const adaptDisplayScore = toSignedInyoAxisScore(adaptationScore);

  return (
    <li className="rounded-lg border-2 border-[#d4d4d4] bg-white p-5">
      <h3 className="text-base font-semibold text-black">{axisLabel}</h3>
      <p className="mt-2 text-sm leading-relaxed text-black">{totalText}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex min-h-[100px] flex-col rounded-lg border-l-4 border-[#CDCAE5] bg-[#f8f7fc] px-4 py-3">
          <p className="text-xs font-medium text-black/70">気質</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-black">
            {formatSignedInyoScore(tempDisplayScore)}
            <span className="ml-1 text-sm font-normal text-black/70">
              （レベル{tempLevel}）
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-black" style={{ lineHeight: 1.7 }}>
            {tempText}
          </p>
        </div>
        <div
          className="flex min-h-[100px] flex-col rounded-lg border-l-4 px-4 py-3"
          style={{ borderLeftColor: "#E5CDCA", backgroundColor: "#fcf7f7" }}
        >
          <p className="text-xs font-medium text-black/70">適応</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-black">
            {formatSignedInyoScore(adaptDisplayScore)}
            <span className="ml-1 text-sm font-normal text-black/70">
              （レベル{adaptLevel}）
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-black" style={{ lineHeight: 1.7 }}>
            {adaptText}
          </p>
        </div>
      </div>
    </li>
  );
}

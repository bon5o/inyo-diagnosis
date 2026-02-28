"use client";

import type { AxisResultEntry, DifferenceResultEntry } from "@/lib/diagnosis/types";
import { getAxisResultTextSync, getDifferenceTextSync } from "@/lib/diagnosis/result-utils";

interface AxisTendencyCardProps {
  axisId: string;
  axisLabel: string;
  temperamentScore: number;
  adaptationScore: number;
  axisResults: AxisResultEntry[];
  differenceResults?: DifferenceResultEntry[];
}

function tendencyLabel(score: number): string {
  if (score < 40) return "低め";
  if (score > 60) return "高め";
  return "中程度";
}

export function AxisTendencyCard({
  axisId,
  axisLabel,
  temperamentScore,
  adaptationScore,
  axisResults,
  differenceResults = [],
}: AxisTendencyCardProps) {
  const tempText = getAxisResultTextSync(axisId, temperamentScore, axisResults);
  const adaptText = getAxisResultTextSync(axisId, adaptationScore, axisResults);
  const diffText = getDifferenceTextSync(
    axisId,
    temperamentScore,
    adaptationScore,
    differenceResults
  );

  return (
    <li className="rounded-lg border-2 border-[#d4d4d4] bg-white p-4">
      <h3 className="font-medium text-black">{axisLabel}</h3>
      {diffText && (
        <p className="mt-2 text-xs text-black/80">{diffText}</p>
      )}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded border-l-4 border-[#CDCAE5] bg-[#f8f7fc] px-3 py-2">
          <p className="text-xs font-medium text-black/70">気質</p>
          <p className="mt-0.5 text-sm font-medium text-black">
            {tendencyLabel(temperamentScore)}（{Math.round(temperamentScore)}）
          </p>
          <p className="mt-1 text-xs text-black">{tempText}</p>
        </div>
        <div
          className="rounded border-l-4 px-3 py-2"
          style={{ borderLeftColor: "#E5CDCA", backgroundColor: "#fcf7f7" }}
        >
          <p className="text-xs font-medium text-black/70">適応</p>
          <p className="mt-0.5 text-sm font-medium text-black">
            {tendencyLabel(adaptationScore)}（{Math.round(adaptationScore)}）
          </p>
          <p className="mt-1 text-xs text-black">{adaptText}</p>
        </div>
      </div>
    </li>
  );
}

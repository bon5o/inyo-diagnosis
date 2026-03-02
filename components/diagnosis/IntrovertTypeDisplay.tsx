"use client";

import type { MatchedIntrovertType } from "@/lib/diagnosis/types";

interface IntrovertTypeDisplayProps {
  type: MatchedIntrovertType;
}

export function IntrovertTypeDisplay({ type }: IntrovertTypeDisplayProps) {
  return (
    <div className="overflow-hidden rounded-lg border-2 border-[#d4d4d4] bg-white">
      {/* ヘッダー（差し色で装飾） */}
      <div
        className="px-5 py-3"
        style={{ backgroundColor: "rgba(202, 229, 205, 0.25)", borderBottom: "1px solid rgba(202, 229, 205, 0.5)" }}
      >
        <p className="text-xs font-medium uppercase tracking-wider text-black/60">
          あなたの陰キャタイプ
        </p>
        <h2 className="mt-1 text-2xl font-bold text-black sm:text-3xl">{type.name}</h2>
        {type.catchphrase && (
          <p className="mt-2 text-base font-semibold text-black/90">
            「{type.catchphrase}」
          </p>
        )}
      </div>

      {/* 本文 */}
      <div className="px-5 py-5">
        {type.description && (
          <p className="text-sm leading-relaxed text-black" style={{ lineHeight: 1.8 }}>
            {type.description}
          </p>
        )}

        {type.strengths && type.strengths.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-semibold text-black">強み</h3>
            <ul className="mt-2 space-y-2">
              {type.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-black">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: "#CAE5CD" }}
                  />
                  <span style={{ lineHeight: 1.7 }}>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {type.cautions && type.cautions.length > 0 && (
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-black">注意点</h3>
            <ul className="mt-2 space-y-2">
              {type.cautions.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-black">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: "#E5CDCA" }}
                  />
                  <span style={{ lineHeight: 1.7 }}>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

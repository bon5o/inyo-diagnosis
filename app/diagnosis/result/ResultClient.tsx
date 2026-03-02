"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type {
  Question,
  Layer,
  AxisResultEntry,
  DiagnosisMeta,
  IntrovertTypeDefinition,
} from "@/lib/diagnosis/types";
import { loadAnswers } from "@/lib/diagnosis/storage";
import { computeAxisScoresSync } from "@/lib/diagnosis/scoring-client";
import { ResultRadar } from "@/components/diagnosis/ResultRadar";
import { ResultRadarOverlay } from "@/components/diagnosis/ResultRadarOverlay";
import { AxisTendencyCard } from "@/components/diagnosis/AxisTendencyCard";
import { InyoScoreDisplay } from "@/components/diagnosis/InyoScoreDisplay";
import { IntrovertTypeDisplay } from "@/components/diagnosis/IntrovertTypeDisplay";
import { computeOverallInyoScore } from "@/lib/diagnosis/overall-inyo";
import {
  matchIntrovertType,
  computeDifference,
} from "@/lib/diagnosis/type-matcher";

/** 気質: #CDCAE5 */
const TEMPERAMENT_FILL = "rgba(205, 202, 229, 0.6)";
const TEMPERAMENT_STROKE = "#9a96b8";
/** 適応: #E5CDCA */
const ADAPTATION_FILL = "rgba(229, 205, 202, 0.6)";
const ADAPTATION_STROKE = "#b8969a";

interface Props {
  meta: DiagnosisMeta;
  questions: Question[];
  layers: Layer[];
  axisResults: AxisResultEntry[];
  introvertTypes: IntrovertTypeDefinition[];
  axisOrder: string[];
  axisLabels: Record<string, string>;
}

export function ResultClient({
  meta,
  questions,
  layers,
  axisResults,
  introvertTypes,
  axisOrder,
  axisLabels,
}: Props) {
  const [axisScores, setAxisScores] = useState<Record<string, number>>({});
  const [axisScoresByLayer, setAxisScoresByLayer] = useState<Record<string, Record<string, number>>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const answers = loadAnswers();
    const { axisScores: as, axisScoresByLayer: asbl } = computeAxisScoresSync(
      answers,
      questions,
      layers
    );
    setAxisScores(as);
    setAxisScoresByLayer(asbl);
  }, [mounted, questions, layers]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className="text-black">読み込み中...</p>
      </div>
    );
  }

  const hasResults = Object.keys(axisScores).length > 0;

  if (!hasResults) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
        <p className="text-black">
          {meta.resultEmptyMessage ?? "診断結果がありません。先に診断を完了してください。"}
        </p>
        <Link
          href="/diagnosis/intro"
          className="mt-6 text-black underline hover:text-black/80"
        >
          診断を始める
        </Link>
      </div>
    );
  }

  const temperamentScores = axisScoresByLayer.temperament ?? {};
  const adaptationScores = axisScoresByLayer.adaptation ?? {};
  const overallInyoScore = computeOverallInyoScore(axisScoresByLayer);
  const differenceScores = computeDifference(temperamentScores, adaptationScores);
  const matchedType = matchIntrovertType(introvertTypes, {
    overallInyoScore,
    temperament: temperamentScores,
    adaptation: adaptationScores,
    difference: differenceScores,
  });

  /** 表示用陰キャ度：タイプの inyoScore を優先、未定義・フォールバック時は計算値（-100〜100） */
  const displayInyoScore =
    matchedType.inyoScore !== undefined
      ? matchedType.inyoScore
      : overallInyoScore;
  const isTypeBasedInyo = matchedType.inyoScore !== undefined;

  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-8">
      <main className="mx-auto w-full max-w-3xl">
        <h1 className="text-2xl font-bold text-black">{meta.title} 結果</h1>

        {/* 結果サマリ：陰キャ度 ＋ 陰キャタイプ */}
        <section className="mt-6 space-y-4 sm:space-y-5">
          <InyoScoreDisplay
            score={displayInyoScore}
            isTypeBased={isTypeBasedInyo}
          />
          <IntrovertTypeDisplay type={matchedType} />
        </section>

        {/* 上段：気質と適応の個別チャート（横並び） */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-black">レーダーチャート</h2>
          <p className="mt-1 text-sm text-black/70">外側ほど陰寄り、内側ほど陽寄りです</p>
          <div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-base font-medium text-black">気質</h3>
              <ResultRadar
                scores={temperamentScores}
                axisOrder={axisOrder}
                axisLabels={axisLabels}
                fillColor={TEMPERAMENT_FILL}
                strokeColor={TEMPERAMENT_STROKE}
              />
            </div>
            <div>
              <h3 className="mb-3 text-base font-medium text-black">適応</h3>
              <ResultRadar
                scores={adaptationScores}
                axisOrder={axisOrder}
                axisLabels={axisLabels}
                fillColor={ADAPTATION_FILL}
                strokeColor={ADAPTATION_STROKE}
              />
            </div>
          </div>
        </section>

        {/* 中段：気質と適応を重ねた比較チャート */}
        <section className="mt-12">
          <h3 className="mb-3 text-base font-semibold text-black">気質と適応の比較</h3>
          <div className="flex justify-center">
            <ResultRadarOverlay
              temperamentScores={temperamentScores}
              adaptationScores={adaptationScores}
              axisOrder={axisOrder}
              axisLabels={axisLabels}
              size={240}
            />
          </div>
        </section>

        {/* 気質・適応の簡単な説明 */}
        <section className="mt-12 rounded-lg border-2 border-[#d4d4d4] bg-white p-4">
          <h3 className="text-base font-semibold text-black">気質と適応について</h3>
          <div className="mt-3 space-y-4">
            <div>
              <p className="text-sm font-medium text-black">気質</p>
              <p className="mt-1 text-sm text-black">
                もともとの傾向や、日常で自然に出る特性です。「いつもの自分」に近い振る舞いの傾向を表しています。
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-black">適応</p>
              <p className="mt-1 text-sm text-black">
                現在の環境や状況の中での出方です。最近の状態や、身につけた振る舞いの傾向を表しています。
              </p>
            </div>
          </div>
        </section>

        {/* 最下段：各軸の傾向（気質・適応を2つずつ） */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-black">各軸の傾向</h2>
          <ul className="mt-4 space-y-8">
            {axisOrder.map((axisId) => {
              const label = axisLabels[axisId] ?? axisId;
              const tempScore = temperamentScores[axisId] ?? 0;
              const adaptScore = adaptationScores[axisId] ?? 0;
              return (
                <AxisTendencyCard
                  key={axisId}
                  axisId={axisId}
                  axisLabel={label}
                  temperamentScore={tempScore}
                  adaptationScore={adaptScore}
                  axisResults={axisResults}
                />
              );
            })}
          </ul>
        </section>

        <div className="mt-12">
          <Link href="/" className="text-black underline hover:text-black/80">
            ← トップに戻る
          </Link>
        </div>
      </main>
    </div>
  );
}

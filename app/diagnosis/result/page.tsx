import {
  loadMeta,
  loadQuestions,
  loadAxes,
  loadLayers,
  loadAxisResults,
  loadIntrovertTypes,
} from "@/lib/diagnosis/loader";
import { getRadarAxisOrder } from "@/lib/diagnosis/result-utils";
import { ResultClient } from "./ResultClient";

export default async function ResultPage() {
  const [meta, questions, axes, layers, axisResults, introvertTypesData] =
    await Promise.all([
      loadMeta(),
      loadQuestions(),
      loadAxes(),
      loadLayers(),
      loadAxisResults(),
      loadIntrovertTypes(),
    ]);

  const axisOrder = getRadarAxisOrder();
  const axisLabels = Object.fromEntries(axes.map((a) => [a.id, a.label]));

  return (
    <ResultClient
      meta={meta}
      questions={questions}
      layers={layers}
      axisResults={axisResults}
      introvertTypes={introvertTypesData.types}
      axisOrder={[...axisOrder]}
      axisLabels={axisLabels}
    />
  );
}

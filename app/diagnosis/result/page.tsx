import {
  loadMeta,
  loadQuestions,
  loadAxes,
  loadLayers,
  loadAxisResults,
  loadDifferenceResults,
} from "@/lib/diagnosis/loader";
import { getRadarAxisOrder } from "@/lib/diagnosis/result-utils";
import { ResultClient } from "./ResultClient";

export default async function ResultPage() {
  const [meta, questions, axes, layers, axisResults, differenceResults] =
    await Promise.all([
      loadMeta(),
      loadQuestions(),
      loadAxes(),
      loadLayers(),
      loadAxisResults(),
      loadDifferenceResults(),
    ]);

  const axisOrder = getRadarAxisOrder();
  const axisLabels = Object.fromEntries(axes.map((a) => [a.id, a.label]));

  return (
    <ResultClient
      meta={meta}
      questions={questions}
      layers={layers}
      axisResults={axisResults}
      differenceResults={differenceResults}
      axisOrder={[...axisOrder]}
      axisLabels={axisLabels}
    />
  );
}

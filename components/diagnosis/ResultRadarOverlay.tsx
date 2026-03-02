"use client";

import { toRadarInyoScore } from "@/lib/diagnosis/overall-inyo";

/** 気質: #CDCAE5 系 */
const TEMPERAMENT_FILL = "rgba(205, 202, 229, 0.55)";
const TEMPERAMENT_STROKE = "#9a96b8";
/** 適応: #E5CDCA 系 */
const ADAPTATION_FILL = "rgba(229, 205, 202, 0.55)";
const ADAPTATION_STROKE = "#b8969a";

interface ResultRadarOverlayProps {
  temperamentScores: Record<string, number>;
  adaptationScores: Record<string, number>;
  axisOrder: readonly string[];
  axisLabels: Record<string, string>;
  /** チャートサイズ（比較用は少し大きめ） */
  size?: number;
}

export function ResultRadarOverlay({
  temperamentScores,
  adaptationScores,
  axisOrder,
  axisLabels,
  size = 240,
}: ResultRadarOverlayProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = (size / 2) * 0.85;
  const n = axisOrder.length;
  /** ラベル用余白（左右上下） */
  const padding = 56;
  /** ラベルを軸先端より少し内側に（見切れ防止） */
  const labelRadius = r + 8;

  const toPoint = (i: number, value: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const v = Math.max(0, Math.min(100, value)) / 100;
    const x = cx + r * Math.cos(angle) * v;
    const y = cy + r * Math.sin(angle) * v;
    return { x, y };
  };

  const toLabel = (i: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const x = cx + labelRadius * Math.cos(angle);
    const y = cy + labelRadius * Math.sin(angle);
    return { x, y };
  };

  const getTextAnchor = (x: number) =>
    x > cx + 2 ? "start" : x < cx - 2 ? "end" : "middle";

  const tempPts = axisOrder.map((id, i) =>
    toPoint(i, toRadarInyoScore(temperamentScores[id] ?? 0))
  );
  const adaptPts = axisOrder.map((id, i) =>
    toPoint(i, toRadarInyoScore(adaptationScores[id] ?? 0))
  );
  const tempPathD = tempPts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";
  const adaptPathD = adaptPts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";

  const legendHeight = 24;
  const svgW = size + padding * 2;
  const svgH = size + padding * 2 + legendHeight;

  return (
    <div className="flex flex-col items-center overflow-visible">
      <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} className="overflow-visible">
        <g transform={`translate(${padding}, ${padding})`}>
          {/* 背景グリッド */}
          {[0.25, 0.5, 0.75, 1].map((scale) => {
            const ps = axisOrder.map((_, i) => toPoint(i, scale * 100));
            const d = ps.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";
            return (
              <path key={scale} d={d} fill="none" stroke="#adadad" strokeWidth="1" />
            );
          })}
          {/* 軸線 */}
          {axisOrder.map((_, i) => {
            const p = toPoint(i, 100);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={p.x}
                y2={p.y}
                stroke="#adadad"
                strokeWidth="1"
              />
            );
          })}
          {/* 気質（後ろ） */}
          <path d={tempPathD} fill={TEMPERAMENT_FILL} stroke={TEMPERAMENT_STROKE} strokeWidth="2" />
          {/* 適応（前） */}
          <path d={adaptPathD} fill={ADAPTATION_FILL} stroke={ADAPTATION_STROKE} strokeWidth="2" />
          {/* ラベル */}
          {axisOrder.map((id, i) => {
            const { x, y } = toLabel(i);
            const label = axisLabels[id] ?? id;
            const anchor = getTextAnchor(x);
            return (
              <text
                key={id}
                x={x}
                y={y}
                textAnchor={anchor}
                dominantBaseline="middle"
                className="fill-black text-xs"
              >
                {label}
              </text>
            );
          })}
        </g>
        {/* 凡例 */}
        <g transform={`translate(${padding}, ${size + padding + 8})`}>
          <rect x={0} y={0} width={12} height={12} fill={TEMPERAMENT_FILL} stroke={TEMPERAMENT_STROKE} strokeWidth="1" />
          <text x={16} y={11} className="fill-black text-xs">気質</text>
          <rect x={70} y={0} width={12} height={12} fill={ADAPTATION_FILL} stroke={ADAPTATION_STROKE} strokeWidth="1" />
          <text x={86} y={11} className="fill-black text-xs">適応</text>
        </g>
      </svg>
    </div>
  );
}

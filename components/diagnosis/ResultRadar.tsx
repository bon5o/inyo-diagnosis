"use client";

interface ResultRadarProps {
  scores: Record<string, number>;
  axisOrder: readonly string[];
  axisLabels: Record<string, string>;
  /** 塗り色（例: #CDCAE5） */
  fillColor?: string;
  /** 線色（塗りよりやや濃い色推奨） */
  strokeColor?: string;
}

const DEFAULT_FILL = "rgba(202, 229, 205, 0.6)";
const DEFAULT_STROKE = "#9ec9a2";

export function ResultRadar({
  scores,
  axisOrder,
  axisLabels,
  fillColor = DEFAULT_FILL,
  strokeColor = DEFAULT_STROKE,
}: ResultRadarProps) {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const r = (size / 2) * 0.85;
  const n = axisOrder.length;

  const toPoint = (i: number, value: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const v = Math.max(0, Math.min(100, value)) / 100;
    const x = cx + r * Math.cos(angle) * v;
    const y = cy + r * Math.sin(angle) * v;
    return { x, y };
  };

  const toLabel = (i: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const lr = r + 16;
    const x = cx + lr * Math.cos(angle);
    const y = cy + lr * Math.sin(angle);
    return { x, y };
  };

  const pts = axisOrder.map((id, i) => toPoint(i, scores[id] ?? 0));
  const pathD = pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";

  return (
    <div className="flex justify-center">
      <svg width={size + 80} height={size + 60} viewBox={`0 0 ${size + 80} ${size + 60}`}>
        <g transform="translate(40, 30)">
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
          {/* データ領域 */}
          <path d={pathD} fill={fillColor} stroke={strokeColor} strokeWidth="2" />
          {/* ラベル */}
          {axisOrder.map((id, i) => {
            const { x, y } = toLabel(i);
            const label = axisLabels[id] ?? id;
            return (
              <text
                key={id}
                x={x}
                y={y}
                textAnchor={x > cx ? "start" : x < cx ? "end" : "middle"}
                dominantBaseline="middle"
                className="fill-black text-xs"
              >
                {label}
              </text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

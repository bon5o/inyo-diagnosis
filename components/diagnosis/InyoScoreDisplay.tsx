"use client";

interface InyoScoreDisplayProps {
  /** 陰キャ度（タイプ由来は 0〜100、フォールバックは -100〜100） */
  score: number;
  /** タイプ定義の inyoScore を使っている場合 true */
  isTypeBased?: boolean;
}

function formatScore(score: number, isTypeBased: boolean): string {
  if (isTypeBased) return String(score);
  if (score > 0) return `+${score}`;
  return String(score);
}

export function InyoScoreDisplay({
  score,
  isTypeBased = false,
}: InyoScoreDisplayProps) {
  return (
    <div className="rounded-lg border-2 border-[#d4d4d4] bg-white px-5 py-4">
      <p className="text-xs font-medium text-black/60">陰キャ度</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-black sm:text-3xl">
        {formatScore(score, isTypeBased)}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-black/80">
        {isTypeBased
          ? "数値が高いほど陰寄りです"
          : "プラスほど陰寄り、マイナスほど陽寄り。0に近いほど中間です。"}
      </p>
    </div>
  );
}

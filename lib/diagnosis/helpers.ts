/** 値を min〜max の範囲にクランプ */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** 指定桁で四捨五入 */
export function round(value: number, digits: number = 0): number {
  const d = Math.pow(10, digits);
  return Math.round(value * d) / d;
}

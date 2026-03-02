import type {
  Question,
  Axis,
  Layer,
  DiagnosisMeta,
  AxisResultEntry,
  DifferenceResultEntry,
  IntrovertTypesData,
} from "./types";
import { QUESTION_FILE_PATHS } from "./constants";
import { readFileSync } from "fs";
import { join } from "path";

const dataBase = process.cwd();

function loadJsonSync<T>(relativePath: string): T {
  const fullPath = join(dataBase, relativePath);
  const raw = readFileSync(fullPath, "utf-8");
  return JSON.parse(raw) as T;
}

/** メタ情報を読み込み */
export async function loadMeta(): Promise<DiagnosisMeta> {
  return loadJsonSync<DiagnosisMeta>("data/diagnosis/meta.json");
}

/** 全質問を読み込み（temperament → adaptation の順） */
export async function loadQuestions(): Promise<Question[]> {
  const all: Question[] = [];
  for (const p of QUESTION_FILE_PATHS) {
    const arr = loadJsonSync<Question[]>(p);
    all.push(...(Array.isArray(arr) ? arr : []));
  }
  return all;
}

/** 軸定義を読み込み */
export async function loadAxes(): Promise<Axis[]> {
  return loadJsonSync<Axis[]>("data/diagnosis/axes.json");
}

/** レイヤー定義を読み込み */
export async function loadLayers(): Promise<Layer[]> {
  return loadJsonSync<Layer[]>("data/diagnosis/layers.json");
}

/** 質問フロー（IDの並び）を読み込み */
export async function loadFlow(): Promise<string[]> {
  return loadJsonSync<string[]>("data/diagnosis/flow.json");
}

/** 用語集を読み込み */
export async function loadGlossary(): Promise<{ id: string; label: string; description: string }[]> {
  return loadJsonSync("data/diagnosis/glossary.json");
}

/** 軸結果テキストを読み込み */
export async function loadAxisResults(): Promise<AxisResultEntry[]> {
  return loadJsonSync<AxisResultEntry[]>("data/diagnosis/results/axis-results.json");
}

/** 差分結果テキストを読み込み */
export async function loadDifferenceResults(): Promise<DifferenceResultEntry[]> {
  return loadJsonSync<DifferenceResultEntry[]>("data/diagnosis/results/difference-results.json");
}

/** 陰キャタイプ定義を読み込み */
export async function loadIntrovertTypes(): Promise<IntrovertTypesData> {
  return loadJsonSync<IntrovertTypesData>("data/diagnosis/results/introvert-types.json");
}

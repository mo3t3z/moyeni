import type { Level } from "./config/types";
import { subjectsFor, trimesterAverage, type TrimesterResult } from "./engine/calc";
import { gradesKey, type Saved } from "./storage/store";

export function resultFor(state: Saved, stageId: string, level: Level, trimester: string): TrimesterResult {
  return trimesterAverage(subjectsFor(level, trimester), state.grades[gradesKey(stageId, level.id, trimester)] ?? {});
}

const round2 = (x: number) => Math.round(x * 100 + Number.EPSILON) / 100;

/** Change against the previous trimester, when both averages are complete. */
export function deltaFromPrevious(state: Saved, stageId: string, level: Level, trimester: string): number | null {
  const n = Number(trimester);
  if (n <= 1) return null;
  const current = resultFor(state, stageId, level, trimester).average;
  const previous = resultFor(state, stageId, level, String(n - 1)).average;
  if (current === null || previous === null) return null;
  return round2(round2(current) - round2(previous));
}

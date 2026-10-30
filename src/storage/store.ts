import type { CustomKind, CustomSubject, Lang } from "../config/types";
import type { Inputs } from "../engine/calc";

const KEY = "moyeni:v1";

export interface Last {
  stage: string;
  level: string;
  trimester: string;
}

export interface Saved {
  version: 1;
  lang: Lang;
  last?: Last;
  /** keyed by "stage/level/trimester", e.g. "college/8/2" */
  grades: Record<string, Inputs>;
  /** subjects of the "custom" stage, in the order they were added */
  custom: CustomSubject[];
}

export const emptySaved = (): Saved => ({ version: 1, lang: "ar", grades: {}, custom: [] });

const KINDS: CustomKind[] = ["average", "fmSynth", "fmOralSynth"];

function isCustomSubject(x: unknown): x is CustomSubject {
  const s = x as CustomSubject;
  return (
    typeof s?.id === "string" &&
    typeof s.name === "string" &&
    typeof s.coef === "number" &&
    s.coef > 0 &&
    KINDS.includes(s.kind)
  );
}

export const gradesKey = (stage: string, level: string, trimester: string) => `${stage}/${level}/${trimester}`;

/** Returns null when storage is unavailable (private mode, blocked site data). */
export function load(): Saved | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptySaved();
    const parsed = JSON.parse(raw) as Partial<Saved>;
    if (parsed.version !== 1) return emptySaved();
    const custom = Array.isArray(parsed.custom) ? parsed.custom.filter(isCustomSubject) : [];
    return { ...emptySaved(), ...parsed, custom } as Saved;
  } catch {
    return null;
  }
}

export function save(data: Saved): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

import type { Assessment, Level, Subject, SubjectPart } from "../config/types";

/** Raw user input for one subject. Values stay strings so typing "13," isn't lost. */
export interface SubjectInput {
  exempt?: boolean;
  notTaught?: boolean;
  values?: Record<string, string>;
}

export type Inputs = Record<string, SubjectInput | undefined>;

/** The level's subjects with only the assessments held in that trimester. */
export function subjectsFor(level: Level, trimester: string): Subject[] {
  const held = (list: Assessment[]) => list.filter((a) => !a.skipIn?.includes(trimester));
  return level.subjects.map((s) => ({
    ...s,
    assessments: s.assessments && held(s.assessments),
    parts: s.parts?.map((p) => ({ ...p, assessments: held(p.assessments) })),
  }));
}

export interface Field {
  /** "synth" for flat subjects, "composition.synth" for subjects with parts */
  key: string;
  assessment: Assessment;
  part?: SubjectPart;
}

export function fields(subject: Subject): Field[] {
  if (subject.parts) {
    return subject.parts.flatMap((part) =>
      part.assessments.map((assessment) => ({ key: `${part.id}.${assessment.id}`, assessment, part })),
    );
  }
  return (subject.assessments ?? []).map((assessment) => ({ key: assessment.id, assessment }));
}

/** Parses a grade between 0 and 20. Accepts "13,5" as well as "13.5". */
export function parseGrade(raw: string | undefined): number | null {
  if (raw == null) return null;
  const text = raw.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(text)) return null;
  const value = Number(text);
  return value >= 0 && value <= 20 ? value : null;
}

export type FieldState = "empty" | "invalid" | "ok";

export function fieldState(raw: string | undefined): FieldState {
  if (raw == null || raw.trim() === "") return "empty";
  return parseGrade(raw) === null ? "invalid" : "ok";
}

export function isExcluded(subject: Subject, input: SubjectInput | undefined): boolean {
  return Boolean(input?.exempt || (subject.optional && input?.notTaught));
}

function weightedMean(assessments: Assessment[], value: (a: Assessment) => number | null): number | null {
  let sum = 0;
  let weights = 0;
  for (const assessment of assessments) {
    const v = value(assessment);
    if (v === null) return null;
    sum += v * assessment.weight;
    weights += assessment.weight;
  }
  return weights === 0 ? null : sum / weights;
}

/** Subject average, or null while any field is empty or invalid. */
export function subjectAverage(subject: Subject, input: SubjectInput | undefined): number | null {
  const values = input?.values ?? {};
  if (subject.parts) {
    let sum = 0;
    let weights = 0;
    for (const part of subject.parts) {
      const avg = weightedMean(part.assessments, (a) => parseGrade(values[`${part.id}.${a.id}`]));
      if (avg === null) return null;
      const weight = part.weight ?? 1;
      sum += avg * weight;
      weights += weight;
    }
    return sum / weights;
  }
  return weightedMean(subject.assessments ?? [], (a) => parseGrade(values[a.id]));
}

export interface TrimesterResult {
  /** null until every counted field holds a valid grade */
  average: number | null;
  perSubject: Record<string, number | null>;
  totalCoef: number;
  missing: number;
  invalid: number;
}

export function trimesterAverage(subjects: Subject[], inputs: Inputs): TrimesterResult {
  const perSubject: Record<string, number | null> = {};
  let sum = 0;
  let totalCoef = 0;
  let missing = 0;
  let invalid = 0;

  for (const subject of subjects) {
    const input = inputs[subject.id];
    if (isExcluded(subject, input)) continue;

    for (const field of fields(subject)) {
      const state = fieldState(input?.values?.[field.key]);
      if (state === "empty") missing++;
      else if (state === "invalid") invalid++;
    }

    const avg = subjectAverage(subject, input);
    perSubject[subject.id] = avg;
    totalCoef += subject.coef;
    if (avg !== null) sum += avg * subject.coef;
  }

  const complete = missing === 0 && invalid === 0 && totalCoef > 0;
  return { average: complete ? sum / totalCoef : null, perSubject, totalCoef, missing, invalid };
}

/** Display rounding: always two decimals. */
export function format2(value: number | null): string {
  return value === null ? "—" : (Math.round(value * 100 + Number.EPSILON) / 100).toFixed(2);
}

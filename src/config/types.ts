export type Lang = "ar" | "fr";

export type Localized = Record<Lang, string>;

/** How a user-added subject's average is computed. */
export type CustomKind = "average" | "fmSynth" | "fmOralSynth";

/** A subject the user added, with their own coefficient. */
export interface CustomSubject {
  id: string;
  name: string;
  coef: number;
  kind: CustomKind;
}

export interface Assessment {
  id: string;
  label: Localized;
  weight: number;
  /** trimesters ("1", "2", "3") in which this assessment is not held */
  skipIn?: string[];
}

export interface SubjectPart {
  id: string;
  label: Localized;
  /** weight of this part in the subject average (default 1) */
  weight?: number;
  assessments: Assessment[];
}

export interface Subject {
  id: string;
  label: Localized;
  coef: number;
  /** may not be taught (e.g. theatre when no teacher) */
  optional?: boolean;
  /** either assessments, or parts averaged together */
  assessments?: Assessment[];
  parts?: SubjectPart[];
}

export interface Level {
  id: string;
  /** full name, e.g. "2ème année Sciences" */
  label: Localized;
  /** year chip on the selection screen, e.g. "2ème" */
  short: Localized;
  /** lycée section; levels with the same section id are its years (Lettres: 2ème, 3ème, bac) */
  section?: { id: string; label: Localized };
  subjects: Subject[];
}

export interface Stage {
  id: "college" | "lycee" | "custom";
  label: Localized;
  levels: Level[];
}

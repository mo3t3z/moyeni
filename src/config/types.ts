export type Lang = "ar" | "fr";

export type Localized = Record<Lang, string>;

export interface Assessment {
  id: string;
  label: Localized;
  weight: number;
}

export interface SubjectPart {
  id: string;
  label: Localized;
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
  label: Localized;
  subjects: Subject[];
}

export interface Stage {
  id: "college" | "lycee";
  label: Localized;
  levels: Level[];
}

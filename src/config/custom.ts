import { fm, fmOralSynth, synth } from "./assessments";
import type { Assessment, CustomKind, CustomSubject, Stage, Subject } from "./types";

const kinds: Record<CustomKind, () => Assessment[]> = {
  // the student already knows the subject average
  average: () => [{ id: "avg", label: { ar: "معدل المادة", fr: "Moyenne de la matière" }, weight: 1 }],
  // (contrôle + synthèse×2) / 3
  fmSynth: () => [fm(), synth()],
  // (contrôle + oral + synthèse×2) / 4
  fmOralSynth,
};

export const customKinds = Object.keys(kinds) as CustomKind[];

const toSubject = (s: CustomSubject): Subject => ({
  id: s.id,
  label: { ar: s.name, fr: s.name },
  coef: s.coef,
  assessments: kinds[s.kind](),
});

/** The stage built from the subjects the user added; it has a single level. */
export const customStage = (subjects: CustomSubject[]): Stage => ({
  id: "custom",
  label: { ar: "موادي", fr: "Mes matières" },
  levels: [
    {
      id: "custom",
      label: { ar: "موادي", fr: "Mes matières" },
      short: { ar: "موادي", fr: "Mes matières" },
      subjects: subjects.map(toSubject),
    },
  ],
});

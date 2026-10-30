import { activities, fm, fmOralSynth, oral, periodic, sportTests, synth, tp } from "./assessments";
import type { Level, Stage, Subject } from "./types";

export const collegeSubjects: Subject[] = [
  {
    id: "arabic",
    label: { ar: "العربية", fr: "Arabe" },
    coef: 4,
    // (oral + étude de texte + rédaction×2) / 4, each written part being (contrôle + synthèse×2) / 3
    parts: [
      { id: "oral", label: { ar: "الشفوي", fr: "Oral" }, assessments: [oral()] },
      {
        id: "text",
        label: { ar: "دراسة النص", fr: "Étude de texte" },
        assessments: [fm(), synth()],
      },
      {
        id: "composition",
        label: { ar: "الإنشاء", fr: "Rédaction" },
        weight: 2,
        assessments: [fm(), synth()],
      },
    ],
  },
  {
    id: "french",
    label: { ar: "الفرنسية", fr: "Français" },
    coef: 4,
    assessments: [fm("fm1", 1), fm("fm2", 2), oral(), synth()],
  },
  {
    id: "math",
    label: { ar: "الرياضيات", fr: "Mathématiques" },
    coef: 3,
    assessments: [fm("fm1", 1), fm("fm2", 2), synth()],
  },
  {
    id: "english",
    label: { ar: "الإنجليزية", fr: "Anglais" },
    coef: 1.5,
    assessments: fmOralSynth(),
  },
  {
    id: "history",
    label: { ar: "التاريخ", fr: "Histoire" },
    coef: 1,
    assessments: fmOralSynth(),
  },
  {
    id: "geography",
    label: { ar: "الجغرافيا", fr: "Géographie" },
    coef: 1,
    assessments: fmOralSynth(),
  },
  {
    id: "islamic",
    label: { ar: "التربية الإسلامية", fr: "Éducation islamique" },
    coef: 1,
    assessments: fmOralSynth(),
  },
  {
    id: "civic",
    label: { ar: "التربية المدنية", fr: "Éducation civique" },
    coef: 1,
    assessments: fmOralSynth(),
  },
  {
    id: "physics",
    label: { ar: "العلوم الفيزيائية", fr: "Sciences physiques" },
    coef: 1,
    assessments: [fm(), synth()],
  },
  {
    id: "svt",
    label: { ar: "علوم الحياة والأرض", fr: "SVT" },
    coef: 1,
    assessments: [fm(), tp, synth()],
  },
  {
    id: "computer",
    label: { ar: "الإعلامية", fr: "Informatique" },
    coef: 1,
    // (évaluations périodiques + synthèse) / 2
    assessments: [periodic, synth(1)],
  },
  {
    id: "technology",
    label: { ar: "التربية التكنولوجية", fr: "Éducation technologique" },
    coef: 1,
    assessments: [
      fm(),
      activities,
      synth(),
    ],
  },
  {
    id: "music",
    label: { ar: "التربية الموسيقية", fr: "Éducation musicale" },
    coef: 1,
    assessments: [oral(2), synth(1)],
  },
  {
    id: "art",
    label: { ar: "التربية التشكيلية", fr: "Arts plastiques" },
    coef: 1,
    assessments: [
      { id: "test", label: { ar: "اختبار تشكيلي", fr: "Épreuve plastique" }, weight: 2 },
      { id: "continuous", label: { ar: "الملاحظة المستمرة", fr: "Observation continue" }, weight: 1 },
    ],
  },
  {
    id: "theatre",
    label: { ar: "التربية المسرحية", fr: "Éducation théâtrale" },
    coef: 1,
    optional: true,
    assessments: [
      synth(1),
      { id: "continuous", label: { ar: "المتابعة المستمرة", fr: "Suivi continu" }, weight: 2 },
    ],
  },
  {
    id: "sport",
    label: { ar: "التربية البدنية", fr: "Éducation physique" },
    coef: 1,
    assessments: sportTests,
  },
];

const level = (id: string, ar: string, fr: string): Level => ({
  id,
  label: { ar, fr },
  short: { ar: `${id} أساسي`, fr: `${id}ème` },
  subjects: collegeSubjects,
});

export const college: Stage = {
  id: "college",
  label: { ar: "المرحلة الإعدادية", fr: "Collège" },
  levels: [
    level("7", "السابعة أساسي", "7ème année"),
    level("8", "الثامنة أساسي", "8ème année"),
    level("9", "التاسعة أساسي", "9ème année"),
  ],
};

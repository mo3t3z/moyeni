import type { Assessment, Level, Stage, Subject } from "./types";

// Reusable assessments. The weight is the multiplier in the trimester formula.
const fm = (id = "fm", n?: number): Assessment => ({
  id,
  label: n
    ? { ar: `فرض مراقبة ${n}`, fr: `Devoir de contrôle ${n}` }
    : { ar: "فرض مراقبة", fr: "Devoir de contrôle" },
  weight: 1,
});
const synth = (weight = 2): Assessment => ({
  id: "synth",
  label: { ar: "فرض تأليفي", fr: "Devoir de synthèse" },
  weight,
});
const oral = (weight = 1): Assessment => ({
  id: "oral",
  label: { ar: "شفاهي", fr: "Oral" },
  weight,
});
const tp: Assessment = {
  id: "tp",
  label: { ar: "أشغال تطبيقية", fr: "Travaux pratiques" },
  weight: 1,
};

// (devoir de contrôle + oral + synthèse×2) / 4
const fmOralSynth = (): Assessment[] => [fm(), oral(), synth()];

export const collegeSubjects: Subject[] = [
  {
    id: "arabic",
    label: { ar: "العربية", fr: "Arabe" },
    coef: 4,
    parts: [
      {
        id: "composition",
        label: { ar: "الإنشاء", fr: "Rédaction" },
        assessments: [fm(), synth()],
      },
      {
        id: "text",
        label: { ar: "دراسة النص", fr: "Étude de texte" },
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
    assessments: [tp, synth()],
  },
  {
    id: "technology",
    label: { ar: "التربية التكنولوجية", fr: "Éducation technologique" },
    coef: 1,
    assessments: [
      fm(),
      { id: "activities", label: { ar: "أنشطة مختلفة", fr: "Activités diverses" }, weight: 1 },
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
    assessments: [
      { id: "test1", label: { ar: "اختبار 1", fr: "Épreuve 1" }, weight: 1 },
      { id: "test2", label: { ar: "اختبار 2", fr: "Épreuve 2" }, weight: 1 },
    ],
  },
];

const level = (id: string, ar: string, fr: string): Level => ({
  id,
  label: { ar, fr },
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

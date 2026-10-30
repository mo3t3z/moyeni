import type { Assessment } from "./types";

// Reusable assessments. The weight is the multiplier in the trimester formula.
export const fm = (id = "fm", n?: number): Assessment => ({
  id,
  label: n
    ? { ar: `فرض مراقبة ${n}`, fr: `Devoir de contrôle ${n}` }
    : { ar: "فرض مراقبة", fr: "Devoir de contrôle" },
  weight: 1,
});
export const synth = (weight = 2): Assessment => ({
  id: "synth",
  label: { ar: "فرض تأليفي", fr: "Devoir de synthèse" },
  weight,
});
export const oral = (weight = 1): Assessment => ({
  id: "oral",
  label: { ar: "شفاهي", fr: "Oral" },
  weight,
});
export const tp: Assessment = {
  id: "tp",
  label: { ar: "أشغال تطبيقية", fr: "Travaux pratiques" },
  weight: 1,
};
export const activities: Assessment = {
  id: "activities",
  label: { ar: "أنشطة مختلفة", fr: "Activités diverses" },
  weight: 1,
};
/** Note globale of the periodic evaluations (informatique). */
export const periodic: Assessment = {
  id: "periodic",
  label: { ar: "معدل التقييمات الدورية", fr: "Évaluations périodiques" },
  weight: 1,
};
export const sportTests: Assessment[] = [
  { id: "test1", label: { ar: "اختبار 1", fr: "Épreuve 1" }, weight: 1 },
  { id: "test2", label: { ar: "اختبار 2", fr: "Épreuve 2" }, weight: 1 },
];

// (devoir de contrôle + oral + synthèse×2) / 4
export const fmOralSynth = (): Assessment[] => [fm(), oral(), synth()];

import { activities, fm, fmOralSynth, oral, periodic, sportTests, synth, tp } from "./assessments";
import type { Level, Localized, Stage, Subject } from "./types";

// Coefficients: tawjih.tn (décret 1085 du 19-11-2019); each section checked against its total.
// Formulas: circulaire du contrôle continu du 5-10-2018.

const subject = (id: string, label: Localized, coef: number, assessments: Subject["assessments"]): Subject => ({
  id,
  label,
  coef,
  assessments,
});

const L = {
  arabic: { ar: "العربية", fr: "Arabe" },
  french: { ar: "الفرنسية", fr: "Français" },
  english: { ar: "الإنجليزية", fr: "Anglais" },
  math: { ar: "الرياضيات", fr: "Mathématiques" },
  physics: { ar: "العلوم الفيزيائية", fr: "Sciences physiques" },
  svt: { ar: "علوم الحياة والأرض", fr: "SVT" },
  computer: { ar: "الإعلامية", fr: "Informatique" },
  technology: { ar: "التكنولوجيا", fr: "Technologie" },
  history: { ar: "التاريخ", fr: "Histoire" },
  geography: { ar: "الجغرافيا", fr: "Géographie" },
  islamic: { ar: "التفكير الإسلامي", fr: "Pensée islamique" },
  civic: { ar: "التربية المدنية", fr: "Éducation civique" },
  sport: { ar: "التربية البدنية", fr: "Éducation physique" },
  economics: { ar: "الاقتصاد", fr: "Économie" },
  management: { ar: "التصرف", fr: "Gestion" },
  philosophy: { ar: "الفلسفة", fr: "Philosophie" },
  algo: { ar: "الخوارزميات والبرمجة", fr: "Algorithmique et programmation" },
  sti: { ar: "الأنظمة وتكنولوجيات الإعلامية", fr: "Systèmes et technologies de l'informatique" },
  databases: { ar: "قواعد البيانات وتكنولوجيات المعلومات", fr: "Bases de données et TIC" },
} satisfies Record<string, Localized>;

// (langue + oral + composition×2) / 4, each written part being (contrôle + synthèse×2) / 3
const arabicParts = (coef: number): Subject => ({
  id: "arabic",
  label: L.arabic,
  coef,
  parts: [
    {
      id: "language",
      label: { ar: "اللغة والبلاغة", fr: "Langue et rhétorique" },
      assessments: [fm(), synth()],
    },
    { id: "oral", label: { ar: "الشفاهي", fr: "Oral" }, assessments: [oral()] },
    {
      id: "composition",
      label: { ar: "المقال", fr: "Composition" },
      weight: 2,
      assessments: [fm(), synth()],
    },
  ],
});

const twoFm = () => [fm("fm1", 1), fm("fm2", 2), synth()];
const physics = (coef: number) => subject("physics", L.physics, coef, [fm(), tp, synth()]);
const svt = (coef: number) => subject("svt", L.svt, coef, [tp, fm(), synth()]);
const computer = (coef: number) => subject("computer", L.computer, coef, [periodic, synth(1)]);
const technology = (coef: number) => subject("technology", L.technology, coef, [activities, fm(), synth()]);

/** Histoire, géographie, pensée islamique, éducation civique, éducation physique. */
const common = (historyGeoCoef: number): Subject[] => [
  subject("history", L.history, historyGeoCoef, fmOralSynth()),
  subject("geography", L.geography, historyGeoCoef, fmOralSynth()),
  subject("islamic", L.islamic, 1, fmOralSynth()),
  subject("civic", L.civic, 1, fmOralSynth()),
  subject("sport", L.sport, 1, sportTests),
];

// 1ère année — tronc commun (total 22.5)
const first: Subject[] = [
  arabicParts(3),
  subject("french", L.french, 2.5, [fm("fm1", 1), fm("fm2", 2), oral(), synth()]),
  subject("math", L.math, 3, twoFm()),
  subject("english", L.english, 1.5, fmOralSynth()),
  physics(2.5),
  svt(1.5),
  computer(1.5),
  technology(1),
  ...common(1.5),
];

// 2ème année — the languages follow the general regime: (oral + contrôle + synthèse×2) / 4
const languages = (coef: number): Subject[] => [
  subject("arabic", L.arabic, coef, fmOralSynth()),
  subject("french", L.french, coef, fmOralSynth()),
  subject("english", L.english, coef, fmOralSynth()),
];

// Sciences (total 24.5)
const sciences: Subject[] = [
  subject("math", L.math, 4, twoFm()),
  physics(4),
  svt(2),
  technology(2),
  computer(1.5),
  ...languages(2),
  ...common(1),
];

// Technologies de l'informatique (total 23)
const techInfo: Subject[] = [
  subject("math", L.math, 4, twoFm()),
  computer(3),
  physics(3),
  technology(2),
  ...languages(2),
  ...common(1),
];

// Économie et services (total 21.5)
const economy: Subject[] = [
  subject("economics", L.economics, 3, [fm(), synth()]),
  subject("management", L.management, 2.5, [fm(), synth()]),
  subject("math", L.math, 2.5, twoFm()),
  computer(1.5),
  ...languages(2),
  ...common(1.5),
];

// Lettres (total 20)
const letters: Subject[] = [
  arabicParts(4),
  subject("french", L.french, 4, [fm("fm1", 1), fm("fm2", 2), oral(), synth()]),
  subject("english", L.english, 3, fmOralSynth()),
  subject("math", L.math, 1, [fm(), synth()]),
  svt(1),
  computer(1),
  ...common(1.5),
];

// 3ème and 4ème
const fmSynth = () => [fm(), synth()];
/** (oral×0.5 + contrôle + synthèse×2) / 3.5 */
const halfOralFmSynth = () => [oral(0.5), fm(), synth()];
const ngSynth = (synthWeight: number) => [periodic, synth(synthWeight)];
const arabic = (coef: number, assessments = fmOralSynth()) => subject("arabic", L.arabic, coef, assessments);
const french = (coef: number) => subject("french", L.french, coef, fmOralSynth());
const frenchLetters = (coef: number) =>
  subject("french", L.french, coef, [fm("fm1", 1), fm("fm2", 2), oral(), synth()]);
const english = (coef: number) => subject("english", L.english, coef, fmOralSynth());
/** 4ème: no contrôle in the 3rd trimester, so (oral + synthèse×2) / 3 */
const english4 = (coef: number) =>
  subject("english", L.english, coef, [{ ...fm(), skipIn: ["3"] }, oral(), synth()]);
const philosophy = (coef: number) => subject("philosophy", L.philosophy, coef, halfOralFmSynth());
const historyGeo = (coef: number): Subject[] => [
  subject("history", L.history, coef, halfOralFmSynth()),
  subject("geography", L.geography, coef, halfOralFmSynth()),
];
const islamic = subject("islamic", L.islamic, 1, fmOralSynth());
const sport = subject("sport", L.sport, 1, sportTests);
const computer3 = computer(1);
const computer4 = subject("computer", L.computer, 1, fmSynth());

/** Génie mécanique and génie électrique: each TP and contrôle counts half, one synthèse. */
const half = (id: string, ar: string, fr: string) => ({ id, label: { ar, fr }, weight: 0.5 });
const technique = subject("technology", L.technology, 4, [
  half("tp_gm", "أشغال تطبيقية (هندسة آلية)", "TP (génie mécanique)"),
  half("tp_ge", "أشغال تطبيقية (هندسة كهربائية)", "TP (génie électrique)"),
  half("fm_gm", "فرض مراقبة (هندسة آلية)", "Devoir de contrôle (GM)"),
  half("fm_ge", "فرض مراقبة (هندسة كهربائية)", "Devoir de contrôle (GE)"),
  synth(),
]);

const third: Record<string, Subject[]> = {
  // total 21.5
  math: [
    subject("math", L.math, 4, fmSynth()),
    physics(4),
    svt(1.5),
    computer3,
    arabic(2),
    french(2),
    english(2),
    ...historyGeo(1),
    islamic,
    philosophy(1),
    sport,
  ],
  // total 23
  sci: [
    svt(4),
    physics(4),
    subject("math", L.math, 3, fmSynth()),
    computer3,
    arabic(2),
    french(2),
    english(2),
    ...historyGeo(1),
    islamic,
    philosophy(1),
    sport,
  ],
  // total 21
  tech: [
    technique,
    subject("math", L.math, 3, fmSynth()),
    physics(4),
    computer3,
    arabic(1),
    french(2),
    english(2),
    ...historyGeo(1),
    philosophy(1),
    sport,
  ],
  // total 21
  info: [
    subject("algo", L.algo, 3, ngSynth(2)),
    subject("sti", L.sti, 3, ngSynth(2)),
    subject("math", L.math, 3, fmSynth()),
    physics(3),
    arabic(1),
    french(2),
    english(2),
    ...historyGeo(1),
    philosophy(1),
    sport,
  ],
  // total 22.5
  eco: [
    subject("economics", L.economics, 4, fmSynth()),
    subject("management", L.management, 4, fmSynth()),
    subject("math", L.math, 2.5, fmSynth()),
    computer3,
    arabic(2),
    french(2),
    english(2),
    ...historyGeo(1.5),
    philosophy(1),
    sport,
  ],
  // total 18
  let: [
    arabicParts(4),
    frenchLetters(3),
    english(3),
    ...historyGeo(1.5),
    islamic,
    subject("civic", L.civic, 1, fmOralSynth()),
    philosophy(1),
    computer3,
    sport,
  ],
};

const fourth: Record<string, Subject[]> = {
  // total 15
  math: [
    subject("math", L.math, 4, fmSynth()),
    physics(4),
    subject("svt", L.svt, 1, fmSynth()),
    computer4,
    arabic(1, fmSynth()),
    french(1),
    english4(1),
    philosophy(1),
    sport,
  ],
  // total 17
  sci: [
    subject("svt", L.svt, 4, fmSynth()),
    physics(4),
    subject("math", L.math, 3, fmSynth()),
    computer4,
    arabic(1, fmSynth()),
    french(1),
    english4(1),
    philosophy(1),
    sport,
  ],
  // total 17
  tech: [
    technique,
    subject("math", L.math, 3, fmSynth()),
    physics(4),
    computer4,
    arabic(1, fmSynth()),
    french(1),
    english4(1),
    philosophy(1),
    sport,
  ],
  // total 17
  info: [
    subject("algo", L.algo, 3, fmSynth()),
    subject("databases", L.databases, 3, fmSynth()),
    subject("math", L.math, 3, fmSynth()),
    physics(3),
    arabic(1, fmSynth()),
    french(1),
    english4(1),
    philosophy(1),
    sport,
  ],
  // total 19.5
  eco: [
    subject("economics", L.economics, 4, fmSynth()),
    subject("management", L.management, 4, fmSynth()),
    subject("math", L.math, 2.5, fmSynth()),
    computer4,
    arabic(1, fmSynth()),
    french(1),
    english4(1),
    ...historyGeo(1.5),
    philosophy(1),
    sport,
  ],
  // total 20
  let: [
    arabic(4, fmSynth()),
    philosophy(4),
    frenchLetters(3),
    english4(3),
    ...historyGeo(1.5),
    islamic,
    computer4,
    sport,
  ],
};

/** Bac sections; the selection screen lists them after the 1ère and 2ème ones. */
const bacSections: { id: string; ar: string; fr: string }[] = [
  { id: "math", ar: "رياضيات", fr: "Mathématiques" },
  { id: "sci", ar: "علوم تجريبية", fr: "Sciences expérimentales" },
  { id: "tech", ar: "علوم تقنية", fr: "Sciences techniques" },
  { id: "info", ar: "علوم الإعلامية", fr: "Sciences de l'informatique" },
  { id: "eco", ar: "اقتصاد وتصرف", fr: "Économie et gestion" },
  { id: "let", ar: "آداب", fr: "Lettres" },
];

const upper = (year: "3" | "4", subjects: Record<string, Subject[]>): Level[] =>
  bacSections.map((sec) => ({
    id: `${year}-${sec.id}`,
    label:
      year === "3"
        ? { ar: `الثالثة ثانوي ${sec.ar}`, fr: `3ème année ${sec.fr}` }
        : { ar: `باكالوريا ${sec.ar}`, fr: `Bac ${sec.fr}` },
    short: year === "3" ? { ar: "الثالثة", fr: "3ème" } : { ar: "الباكالوريا", fr: "Bac" },
    // Lettres is the one section that runs from 2ème to the bac
    section: { id: sec.id === "let" ? "let" : `bac-${sec.id}`, label: { ar: sec.ar, fr: sec.fr } },
    subjects: subjects[sec.id],
  }));

const second = (id: string, subjects: Subject[], ar: string, fr: string): Level => ({
  id: `2-${id}`,
  label: { ar: `الثانية ثانوي ${ar}`, fr: `2ème année ${fr}` },
  short: { ar: "الثانية", fr: "2ème" },
  section: { id: id === "let" ? "let" : `2-${id}`, label: { ar, fr } },
  subjects,
});

export const lycee: Stage = {
  id: "lycee",
  label: { ar: "المرحلة الثانوية", fr: "Lycée" },
  levels: [
    {
      id: "1",
      label: { ar: "الأولى ثانوي", fr: "1ère année" },
      short: { ar: "الأولى", fr: "1ère" },
      section: { id: "common", label: { ar: "جذع مشترك", fr: "Tronc commun" } },
      subjects: first,
    },
    second("sci", sciences, "علوم", "Sciences"),
    second("ti", techInfo, "تكنولوجيا الإعلامية", "Technologies de l'informatique"),
    second("eco", economy, "اقتصاد وخدمات", "Économie et services"),
    second("let", letters, "آداب", "Lettres"),
    ...upper("3", third),
    ...upper("4", fourth),
  ],
};

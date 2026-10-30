import { describe, expect, it } from "vitest";
import { collegeSubjects } from "../config/college";
import { customStage } from "../config/custom";
import { lycee } from "../config/lycee";
import type { Subject } from "../config/types";
import { fields, format2, parseGrade, subjectAverage, subjectsFor, trimesterAverage, type Inputs } from "./calc";

const subject = (id: string): Subject => collegeSubjects.find((s) => s.id === id)!;

/** Every field of every subject set to the same grade. */
function fill(grade: string, subjects = collegeSubjects): Inputs {
  return Object.fromEntries(
    subjects.map((s) => [s.id, { values: Object.fromEntries(fields(s).map((f) => [f.key, grade])) }]),
  );
}

describe("parseGrade", () => {
  it("accepts 0–20 with dot or comma", () => {
    expect(parseGrade("13.5")).toBe(13.5);
    expect(parseGrade("13,5")).toBe(13.5);
    expect(parseGrade("0")).toBe(0);
    expect(parseGrade("20")).toBe(20);
  });
  it("rejects out of range and garbage", () => {
    expect(parseGrade("20.25")).toBeNull();
    expect(parseGrade("-1")).toBeNull();
    expect(parseGrade("")).toBeNull();
    expect(parseGrade("abc")).toBeNull();
  });
});

describe("subjectAverage", () => {
  it("french: (fm1 + fm2 + oral + 2·synth) / 5", () => {
    const avg = subjectAverage(subject("french"), { values: { fm1: "10", fm2: "12", oral: "14", synth: "16" } });
    expect(avg).toBeCloseTo((10 + 12 + 14 + 32) / 5);
  });
  it("math: (fm1 + fm2 + 2·synth) / 4", () => {
    const avg = subjectAverage(subject("math"), { values: { fm1: "8", fm2: "12", synth: "14" } });
    expect(avg).toBeCloseTo((8 + 12 + 28) / 4);
  });
  it("physics: (fm + 2·synth) / 3", () => {
    expect(subjectAverage(subject("physics"), { values: { fm: "9", synth: "15" } })).toBeCloseTo(13);
  });
  it("music: (2·oral + synth) / 3", () => {
    expect(subjectAverage(subject("music"), { values: { oral: "18", synth: "12" } })).toBeCloseTo(16);
  });
  it("sport: (test1 + test2) / 2", () => {
    expect(subjectAverage(subject("sport"), { values: { test1: "15", test2: "17" } })).toBeCloseTo(16);
  });
  it("arabic: (oral + text + 2·composition) / 4", () => {
    const avg = subjectAverage(subject("arabic"), {
      values: {
        "oral.oral": "17",
        "composition.fm": "9",
        "composition.synth": "12",
        "text.fm": "15",
        "text.synth": "15",
      },
    });
    // composition = (9 + 24) / 3 = 11, text = 15
    expect(avg).toBeCloseTo((17 + 15 + 11 * 2) / 4);
  });
  it("computer: (periodic + synth) / 2", () => {
    expect(subjectAverage(subject("computer"), { values: { periodic: "14", synth: "11" } })).toBeCloseTo(12.5);
  });
  it("is null while a field is empty", () => {
    expect(subjectAverage(subject("math"), { values: { fm1: "8", synth: "14" } })).toBeNull();
  });
});

describe("trimesterAverage", () => {
  it("total coefficient is 24.5", () => {
    expect(trimesterAverage(collegeSubjects, fill("10")).totalCoef).toBe(24.5);
  });
  it("all 20 → 20, all 0 → 0", () => {
    expect(trimesterAverage(collegeSubjects, fill("20")).average).toBeCloseTo(20);
    expect(trimesterAverage(collegeSubjects, fill("0")).average).toBe(0);
  });
  it("exempt subject drops out with its coefficient", () => {
    const inputs = fill("10");
    inputs.sport = { exempt: true };
    inputs.math = { values: { fm1: "16", fm2: "16", synth: "16" } };
    const result = trimesterAverage(collegeSubjects, inputs);
    expect(result.totalCoef).toBe(23.5);
    expect(result.average).toBeCloseTo((10 * 20.5 + 16 * 3) / 23.5);
  });
  it("theatre not taught drops out", () => {
    const inputs = fill("12");
    inputs.theatre = { notTaught: true };
    const result = trimesterAverage(collegeSubjects, inputs);
    expect(result.totalCoef).toBe(23.5);
    expect(result.average).toBeCloseTo(12);
  });
  it("counts missing and invalid fields and withholds the average", () => {
    const inputs = fill("10");
    inputs.math = { values: { fm1: "", fm2: "25", synth: "10" } };
    const result = trimesterAverage(collegeSubjects, inputs);
    expect(result.missing).toBe(1);
    expect(result.invalid).toBe(1);
    expect(result.average).toBeNull();
  });
  it("empty inputs → every field missing", () => {
    const result = trimesterAverage(collegeSubjects, {});
    const total = collegeSubjects.reduce((n, s) => n + fields(s).length, 0);
    expect(result.missing).toBe(total);
  });
});

describe("format2", () => {
  it("rounds to two decimals", () => {
    expect(format2(12.345)).toBe("12.35");
    expect(format2(10)).toBe("10.00");
    expect(format2(null)).toBe("—");
  });
});

describe("lycée", () => {
  const level = (id: string) => lycee.levels.find((l) => l.id === id)!;

  it("coefficient totals per level", () => {
    const totals = Object.fromEntries(
      lycee.levels.map((l) => [l.id, trimesterAverage(l.subjects, fill("10", l.subjects)).totalCoef]),
    );
    expect(totals).toEqual({
      "1": 22.5,
      "2-sci": 24.5,
      "2-ti": 23,
      "2-eco": 21.5,
      "2-let": 20,
      "3-math": 21.5,
      "3-sci": 23,
      "3-tech": 21,
      "3-info": 21,
      "3-eco": 22.5,
      "3-let": 18,
      "4-math": 15,
      "4-sci": 17,
      "4-tech": 17,
      "4-info": 17,
      "4-eco": 19.5,
      "4-let": 20,
    });
  });
  it("bac english: no contrôle in the 3rd trimester", () => {
    const english = (tr: string) => subjectsFor(level("4-sci"), tr).find((s) => s.id === "english")!;
    const values = { fm: "4", oral: "16", synth: "13" };
    expect(subjectAverage(english("1"), { values })).toBeCloseTo((4 + 16 + 13 * 2) / 4);
    expect(subjectAverage(english("3"), { values })).toBeCloseTo((16 + 13 * 2) / 3);
    expect(fields(english("3")).map((f) => f.key)).toEqual(["oral", "synth"]);
  });
  it("lettres history: (oral×0.5 + contrôle + synthèse×2) / 3.5", () => {
    const history = level("4-let").subjects.find((s) => s.id === "history")!;
    expect(subjectAverage(history, { values: { oral: "17", fm: "10", synth: "12" } })).toBeCloseTo(
      (17 * 0.5 + 10 + 24) / 3.5,
    );
  });
  it("arabic 1ère: (langue + oral + composition×2) / 4", () => {
    const arabic = level("1").subjects.find((s) => s.id === "arabic")!;
    const values = {
      "language.fm": "8",
      "language.synth": "11", // langue 10
      "oral.oral": "14",
      "composition.fm": "12",
      "composition.synth": "15", // composition 14
    };
    expect(subjectAverage(arabic, { values })).toBeCloseTo((10 + 14 + 14 * 2) / 4);
  });
  it("informatique: (évaluations périodiques + synthèse) / 2", () => {
    const computer = level("2-sci").subjects.find((s) => s.id === "computer")!;
    expect(subjectAverage(computer, { values: { periodic: "16", synth: "10" } })).toBe(13);
  });
});

describe("custom subjects", () => {
  const stage = customStage([
    { id: "c1", name: "Robotique", coef: 2, kind: "average" },
    { id: "c2", name: "Théâtre", coef: 1.5, kind: "fmSynth" },
  ]);
  const subjects = stage.levels[0].subjects;

  it("uses the coefficients the user gave", () => {
    const result = trimesterAverage(subjects, {
      c1: { values: { avg: "16" } },
      c2: { values: { fm: "10", synth: "13" } }, // 12
    });
    expect(result.totalCoef).toBe(3.5);
    expect(result.average).toBeCloseTo((16 * 2 + 12 * 1.5) / 3.5);
  });
});

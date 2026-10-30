import { describe, expect, it } from "vitest";
import { collegeSubjects } from "../config/college";
import type { Subject } from "../config/types";
import { fields, format2, parseGrade, subjectAverage, trimesterAverage, type Inputs } from "./calc";

const subject = (id: string): Subject => collegeSubjects.find((s) => s.id === id)!;

/** Every field of every subject set to the same grade. */
function fill(grade: string): Inputs {
  return Object.fromEntries(
    collegeSubjects.map((s) => [s.id, { values: Object.fromEntries(fields(s).map((f) => [f.key, grade])) }]),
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
  it("arabic: mean of composition and text", () => {
    const avg = subjectAverage(subject("arabic"), {
      values: { "composition.fm": "9", "composition.synth": "12", "text.fm": "15", "text.synth": "15" },
    });
    // composition = (9 + 24) / 3 = 11, text = 15
    expect(avg).toBeCloseTo(13);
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

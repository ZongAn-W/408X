import type { FilterState, ProgramRecord } from "../types/program";
import {
  canSelectProgram,
  compareProgramsBySort,
  DEFAULT_FILTERS,
  DEFAULT_SORT,
  filterPrograms,
  getAvailableFilterOptions,
  getSelectionMessage,
  summarizePrograms,
} from "./dashboard";

const baseProgram: ProgramRecord = {
  id: "base-081200-2026",
  year: 2026,
  schoolName: "Base University",
  province: "Beijing",
  city: "Beijing",
  schoolLevel: "211",
  schoolType: "science_engineering",
  collegeName: "Computer School",
  majorCode: "081200",
  majorName: "Computer Science and Technology",
  degreeType: "academic",
  studyMode: "full_time",
  researchDirection: "Systems",
  examSubjects: {
    politics: "101",
    foreignLanguage: "201 English I",
    math: "301 Math I",
    professionalCourse: "408 Computer Science",
  },
  uses408: true,
  plannedEnrollment: 20,
  recommendedExemption: 5,
  officialUrl: "https://example.com/base",
  notes: "base sample",
  updatedAt: "2026-06-15",
};

function program(overrides: Partial<ProgramRecord>): ProgramRecord {
  return { ...baseProgram, ...overrides };
}

describe("filterPrograms", () => {
  const programs = [
    program({
      id: "a",
      schoolName: "Alpha University",
      province: "Beijing",
      uses408: true,
      plannedEnrollment: 30,
    }),
    program({
      id: "b",
      schoolName: "Beta University",
      province: "Shanghai",
      uses408: false,
      plannedEnrollment: 8,
    }),
    program({
      id: "c",
      schoolName: "Gamma Institute",
      province: "Guangdong",
      uses408: false,
      plannedEnrollment: 60,
      degreeType: "professional",
      examSubjects: {
        politics: "101",
        foreignLanguage: "204 English II",
        math: "302 Math II",
        professionalCourse: "900 Computer Basics",
      },
    }),
  ];

  it("filters by 408 usage and enrollment range", () => {
    const filters: FilterState = {
      ...DEFAULT_FILTERS,
      uses408: "yes",
      enrollmentMin: 20,
      enrollmentMax: 40,
    };

    expect(filterPrograms(programs, filters).map((item) => item.id)).toEqual([
      "a",
    ]);
  });

  it("searches across school, province, major, subjects, and notes", () => {
    expect(
      filterPrograms(programs, { ...DEFAULT_FILTERS, query: "gamma" }),
    ).toHaveLength(1);
    expect(
      filterPrograms(programs, { ...DEFAULT_FILTERS, query: "408" }),
    ).toHaveLength(2);
    expect(
      filterPrograms(programs, { ...DEFAULT_FILTERS, query: "guangdong" }),
    ).toHaveLength(1);
  });
});

describe("summarizePrograms", () => {
  it("counts schools, programs, 408 records, and enrollment total", () => {
    const result = summarizePrograms([
      program({
        id: "a",
        schoolName: "Alpha",
        uses408: true,
        plannedEnrollment: 10,
      }),
      program({
        id: "b",
        schoolName: "Alpha",
        uses408: false,
        plannedEnrollment: 5,
      }),
      program({
        id: "c",
        schoolName: "Beta",
        uses408: true,
        plannedEnrollment: 7,
      }),
    ]);

    expect(result).toEqual({
      schoolCount: 2,
      programCount: 3,
      uses408Count: 2,
      plannedEnrollmentTotal: 22,
    });
  });
});

describe("compareProgramsBySort", () => {
  it("sorts by enrollment descending", () => {
    const items = [
      program({ id: "small", plannedEnrollment: 5 }),
      program({ id: "large", plannedEnrollment: 50 }),
    ].sort((a, b) => compareProgramsBySort(a, b, DEFAULT_SORT));

    expect(items.map((item) => item.id)).toEqual(["large", "small"]);
  });
});

describe("selection helpers", () => {
  it("allows selecting up to four records", () => {
    expect(canSelectProgram(["a", "b", "c"], "d")).toBe(true);
    expect(canSelectProgram(["a", "b", "c", "d"], "e")).toBe(false);
    expect(canSelectProgram(["a", "b", "c", "d"], "c")).toBe(true);
  });

  it("explains compare readiness", () => {
    expect(getSelectionMessage(0)).toBe("Select at least 2 programs to compare.");
    expect(getSelectionMessage(1)).toBe("Select 1 more program to compare.");
    expect(getSelectionMessage(2)).toBe("Ready to compare 2 programs.");
    expect(getSelectionMessage(4)).toBe("Ready to compare 4 programs.");
  });
});

describe("getAvailableFilterOptions", () => {
  it("returns sorted option lists derived from programs", () => {
    const options = getAvailableFilterOptions([
      program({ id: "a", year: 2026, province: "Shanghai" }),
      program({ id: "b", year: 2025, province: "Beijing" }),
    ]);

    expect(options.years).toEqual([2026, 2025]);
    expect(options.provinces).toEqual(["Beijing", "Shanghai"]);
  });
});

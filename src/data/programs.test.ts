import { PROGRAMS } from "./programs";

describe("PROGRAMS", () => {
  it("contains enough records to exercise the dashboard", () => {
    expect(PROGRAMS.length).toBeGreaterThanOrEqual(20);
  });

  it("uses stable unique ids", () => {
    const ids = PROGRAMS.map((program) => program.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => id.length > 4)).toBe(true);
  });

  it("contains both 408 and non-408 records", () => {
    expect(PROGRAMS.some((program) => program.uses408)).toBe(true);
    expect(PROGRAMS.some((program) => !program.uses408)).toBe(true);
  });

  it("has required display and comparison fields", () => {
    for (const program of PROGRAMS) {
      expect(program.year).toBeGreaterThanOrEqual(2024);
      expect(program.schoolName).toBeTruthy();
      expect(program.province).toBeTruthy();
      expect(program.city).toBeTruthy();
      expect(program.collegeName).toBeTruthy();
      expect(program.majorCode).toMatch(/^[0-9A-Z]{6}$/);
      expect(program.majorName).toBeTruthy();
      expect(program.examSubjects.professionalCourse).toBeTruthy();
      expect(program.plannedEnrollment).toBeGreaterThanOrEqual(0);
      expect(program.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

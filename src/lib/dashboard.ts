import { SCHOOL_LEVEL_ORDER } from "../data/options";
import type {
  FilterState,
  ProgramRecord,
  SortState,
  SummaryStats,
} from "../types/program";

export const DEFAULT_FILTERS: FilterState = {
  year: "all",
  province: "all",
  schoolLevel: "all",
  schoolType: "all",
  uses408: "all",
  degreeType: "all",
  studyMode: "all",
  enrollmentMin: 0,
  enrollmentMax: 100,
  query: "",
};

export const DEFAULT_SORT: SortState = {
  key: "plannedEnrollment",
  direction: "desc",
};

export function normalizeSearch(value: string): string {
  return value.trim().toLocaleLowerCase();
}

function programSearchText(program: ProgramRecord): string {
  return [
    program.schoolName,
    program.province,
    program.city,
    program.collegeName,
    program.majorCode,
    program.majorName,
    program.researchDirection,
    program.examSubjects.politics,
    program.examSubjects.foreignLanguage,
    program.examSubjects.math,
    program.examSubjects.professionalCourse,
    program.notes,
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

export function filterPrograms(
  programs: ProgramRecord[],
  filters: FilterState,
): ProgramRecord[] {
  const query = normalizeSearch(filters.query);

  return programs.filter((program) => {
    if (filters.year !== "all" && program.year !== filters.year) return false;
    if (filters.province !== "all" && program.province !== filters.province) {
      return false;
    }
    if (
      filters.schoolLevel !== "all" &&
      program.schoolLevel !== filters.schoolLevel
    ) {
      return false;
    }
    if (filters.schoolType !== "all" && program.schoolType !== filters.schoolType) {
      return false;
    }
    if (filters.uses408 === "yes" && !program.uses408) return false;
    if (filters.uses408 === "no" && program.uses408) return false;
    if (filters.degreeType !== "all" && program.degreeType !== filters.degreeType) {
      return false;
    }
    if (filters.studyMode !== "all" && program.studyMode !== filters.studyMode) {
      return false;
    }
    if (program.plannedEnrollment < filters.enrollmentMin) return false;
    if (program.plannedEnrollment > filters.enrollmentMax) return false;
    if (query && !programSearchText(program).includes(query)) return false;
    return true;
  });
}

export function summarizePrograms(programs: ProgramRecord[]): SummaryStats {
  return {
    schoolCount: new Set(programs.map((program) => program.schoolName)).size,
    programCount: programs.length,
    uses408Count: programs.filter((program) => program.uses408).length,
    plannedEnrollmentTotal: programs.reduce(
      (total, program) => total + program.plannedEnrollment,
      0,
    ),
  };
}

export function compareProgramsBySort(
  a: ProgramRecord,
  b: ProgramRecord,
  sort: SortState,
): number {
  const direction = sort.direction === "asc" ? 1 : -1;

  switch (sort.key) {
    case "plannedEnrollment":
      return (a.plannedEnrollment - b.plannedEnrollment) * direction;
    case "schoolLevel":
      return (
        (SCHOOL_LEVEL_ORDER[a.schoolLevel] -
          SCHOOL_LEVEL_ORDER[b.schoolLevel]) *
        direction
      );
    case "location":
      return (
        `${a.province}${a.city}`.localeCompare(`${b.province}${b.city}`) *
        direction
      );
    case "schoolName":
      return a.schoolName.localeCompare(b.schoolName) * direction;
    case "majorCode":
      return a.majorCode.localeCompare(b.majorCode) * direction;
    default:
      return 0;
  }
}

export function sortPrograms(
  programs: ProgramRecord[],
  sort: SortState,
): ProgramRecord[] {
  return [...programs].sort((a, b) => compareProgramsBySort(a, b, sort));
}

export function canSelectProgram(
  selectedIds: string[],
  programId: string,
): boolean {
  return selectedIds.includes(programId) || selectedIds.length < 4;
}

export function getSelectionMessage(selectedCount: number): string {
  if (selectedCount === 0) return "Select at least 2 programs to compare.";
  if (selectedCount === 1) return "Select 1 more program to compare.";
  if (selectedCount <= 4) return `Ready to compare ${selectedCount} programs.`;
  return "Only 4 programs can be compared at once.";
}

export function getAvailableFilterOptions(programs: ProgramRecord[]) {
  return {
    years: [...new Set(programs.map((program) => program.year))].sort(
      (a, b) => b - a,
    ),
    provinces: [...new Set(programs.map((program) => program.province))].sort(),
    schoolLevels: [...new Set(programs.map((program) => program.schoolLevel))],
    schoolTypes: [...new Set(programs.map((program) => program.schoolType))],
    degreeTypes: [...new Set(programs.map((program) => program.degreeType))],
    studyModes: [...new Set(programs.map((program) => program.studyMode))],
  };
}

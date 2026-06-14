export type SchoolLevel = "985" | "211" | "double_first_class" | "regular";
export type SchoolType =
  | "science_engineering"
  | "comprehensive"
  | "normal"
  | "finance";
export type DegreeType = "academic" | "professional";
export type StudyMode = "full_time" | "part_time";

export interface ExamSubjects {
  politics: string;
  foreignLanguage: string;
  math: string;
  professionalCourse: string;
}

export interface ProgramRecord {
  id: string;
  year: number;
  schoolName: string;
  province: string;
  city: string;
  schoolLevel: SchoolLevel;
  schoolType: SchoolType;
  collegeName: string;
  majorCode: string;
  majorName: string;
  degreeType: DegreeType;
  studyMode: StudyMode;
  researchDirection?: string;
  examSubjects: ExamSubjects;
  uses408: boolean;
  plannedEnrollment: number;
  recommendedExemption?: number;
  officialUrl?: string;
  notes?: string;
  updatedAt: string;
  retestLine?: number;
  admittedMinScore?: number;
  admittedAvgScore?: number;
  applicationAdmissionRatio?: string;
  sourceSnapshotUrl?: string;
}

export interface FilterState {
  year: "all" | number;
  province: "all" | string;
  schoolLevel: "all" | SchoolLevel;
  schoolType: "all" | SchoolType;
  uses408: "all" | "yes" | "no";
  degreeType: "all" | DegreeType;
  studyMode: "all" | StudyMode;
  enrollmentMin: number;
  enrollmentMax: number;
  query: string;
}

export type SortKey =
  | "plannedEnrollment"
  | "schoolLevel"
  | "location"
  | "schoolName"
  | "majorCode";

export type SortDirection = "asc" | "desc";

export interface SortState {
  key: SortKey;
  direction: SortDirection;
}

export interface SummaryStats {
  schoolCount: number;
  programCount: number;
  uses408Count: number;
  plannedEnrollmentTotal: number;
}

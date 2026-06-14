import type {
  DegreeType,
  SchoolLevel,
  SchoolType,
  StudyMode,
} from "../types/program";

export const SCHOOL_LEVEL_LABELS: Record<SchoolLevel, string> = {
  "985": "985",
  "211": "211",
  double_first_class: "Double First-Class",
  regular: "Regular",
};

export const SCHOOL_TYPE_LABELS: Record<SchoolType, string> = {
  science_engineering: "Science & Engineering",
  comprehensive: "Comprehensive",
  normal: "Normal",
  finance: "Finance",
};

export const DEGREE_TYPE_LABELS: Record<DegreeType, string> = {
  academic: "Academic",
  professional: "Professional",
};

export const STUDY_MODE_LABELS: Record<StudyMode, string> = {
  full_time: "Full-time",
  part_time: "Part-time",
};

export const SCHOOL_LEVEL_ORDER: Record<SchoolLevel, number> = {
  "985": 0,
  "211": 1,
  double_first_class: 2,
  regular: 3,
};

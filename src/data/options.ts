import type {
  DegreeType,
  SchoolLevel,
  SchoolType,
  StudyMode,
} from "../types/program";

export const SCHOOL_LEVEL_LABELS: Record<SchoolLevel, string> = {
  "985": "985",
  "211": "211",
  double_first_class: "双一流",
  regular: "普通院校",
};

export const SCHOOL_TYPE_LABELS: Record<SchoolType, string> = {
  science_engineering: "理工类",
  comprehensive: "综合类",
  normal: "师范类",
  finance: "财经类",
};

export const DEGREE_TYPE_LABELS: Record<DegreeType, string> = {
  academic: "学术学位",
  professional: "专业学位",
};

export const STUDY_MODE_LABELS: Record<StudyMode, string> = {
  full_time: "全日制",
  part_time: "非全日制",
};

export const SCHOOL_LEVEL_ORDER: Record<SchoolLevel, number> = {
  "985": 0,
  "211": 1,
  double_first_class: 2,
  regular: 3,
};

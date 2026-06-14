import { ExternalLink, X } from "lucide-react";
import {
  DEGREE_TYPE_LABELS,
  SCHOOL_LEVEL_LABELS,
  SCHOOL_TYPE_LABELS,
  STUDY_MODE_LABELS,
} from "../data/options";
import type { ProgramRecord } from "../types/program";

interface CompareViewProps {
  programs: ProgramRecord[];
  onClose: () => void;
}

interface ComparisonRow {
  label: string;
  values: string[];
}

function different(values: string[]): boolean {
  return new Set(values).size > 1;
}

function row(label: string, values: string[]): ComparisonRow {
  return { label, values };
}

function renderRows(rows: ComparisonRow[], programs: ProgramRecord[]) {
  return rows.map((item) => (
    <tr key={item.label} className={different(item.values) ? "difference-row" : undefined}>
      <th scope="row">{item.label}</th>
      {programs.map((program, index) => (
        <td key={program.id}>{item.values[index] || "暂无数据"}</td>
      ))}
    </tr>
  ));
}

export function CompareView({ programs, onClose }: CompareViewProps) {
  const schoolRows = [
    row("院校", programs.map((program) => program.schoolName)),
    row("地区", programs.map((program) => `${program.province} / ${program.city}`)),
    row("层次", programs.map((program) => SCHOOL_LEVEL_LABELS[program.schoolLevel])),
    row("类型", programs.map((program) => SCHOOL_TYPE_LABELS[program.schoolType])),
  ];

  const programRows = [
    row("学院", programs.map((program) => program.collegeName)),
    row("专业", programs.map((program) => `${program.majorCode} ${program.majorName}`)),
    row("学位", programs.map((program) => DEGREE_TYPE_LABELS[program.degreeType])),
    row("学习方式", programs.map((program) => STUDY_MODE_LABELS[program.studyMode])),
    row("研究方向", programs.map((program) => program.researchDirection ?? "暂无数据")),
  ];

  const examRows = [
    row("政治", programs.map((program) => program.examSubjects.politics)),
    row("外语", programs.map((program) => program.examSubjects.foreignLanguage)),
    row("数学", programs.map((program) => program.examSubjects.math)),
    row("专业课", programs.map((program) => program.examSubjects.professionalCourse)),
    row("408 状态", programs.map((program) => (program.uses408 ? "408" : "非 408"))),
  ];

  const enrollmentRows = [
    row("计划招生", programs.map((program) => String(program.plannedEnrollment))),
    row(
      "推免名额",
      programs.map((program) => String(program.recommendedExemption ?? "未知")),
    ),
  ];

  const sourceRows = [
    row("更新时间", programs.map((program) => program.updatedAt)),
    row("备注", programs.map((program) => program.notes ?? "暂无备注")),
  ];

  return (
    <section className="compare-view" aria-labelledby="comparison-heading">
      <div className="compare-header">
        <div>
          <p className="eyebrow">横向专业对比</p>
          <h2 id="comparison-heading">专业对比</h2>
        </div>
        <button
          className="icon-button"
          aria-label="关闭对比"
          type="button"
          onClick={onClose}
        >
          <X aria-hidden="true" size={18} />
        </button>
      </div>

      <div className="compare-scroll">
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col">字段</th>
              {programs.map((program) => (
                <th scope="col" key={program.id}>
                  {program.schoolName}
                  <span>{program.majorCode}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                院校信息
              </th>
            </tr>
            {renderRows(schoolRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                专业信息
              </th>
            </tr>
            {renderRows(programRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                初试科目
              </th>
            </tr>
            {renderRows(examRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                招生计划
              </th>
            </tr>
            {renderRows(enrollmentRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                来源信息
              </th>
            </tr>
            {renderRows(sourceRows, programs)}
            <tr>
              <th scope="row">官方链接</th>
              {programs.map((program) => (
                <td key={program.id}>
                  {program.officialUrl ? (
                    <a href={program.officialUrl} target="_blank" rel="noreferrer">
                      打开来源 <ExternalLink aria-hidden="true" size={14} />
                    </a>
                  ) : (
                    "暂无链接"
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

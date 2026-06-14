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
        <td key={program.id}>{item.values[index] || "Not available"}</td>
      ))}
    </tr>
  ));
}

export function CompareView({ programs, onClose }: CompareViewProps) {
  const schoolRows = [
    row("School", programs.map((program) => program.schoolName)),
    row("Location", programs.map((program) => `${program.province} / ${program.city}`)),
    row("Level", programs.map((program) => SCHOOL_LEVEL_LABELS[program.schoolLevel])),
    row("Type", programs.map((program) => SCHOOL_TYPE_LABELS[program.schoolType])),
  ];

  const programRows = [
    row("College", programs.map((program) => program.collegeName)),
    row("Major", programs.map((program) => `${program.majorCode} ${program.majorName}`)),
    row("Degree", programs.map((program) => DEGREE_TYPE_LABELS[program.degreeType])),
    row("Mode", programs.map((program) => STUDY_MODE_LABELS[program.studyMode])),
    row("Direction", programs.map((program) => program.researchDirection ?? "Not available")),
  ];

  const examRows = [
    row("Politics", programs.map((program) => program.examSubjects.politics)),
    row("Foreign language", programs.map((program) => program.examSubjects.foreignLanguage)),
    row("Math", programs.map((program) => program.examSubjects.math)),
    row("Professional course", programs.map((program) => program.examSubjects.professionalCourse)),
    row("408 status", programs.map((program) => (program.uses408 ? "408" : "Non-408"))),
  ];

  const enrollmentRows = [
    row("Planned enrollment", programs.map((program) => String(program.plannedEnrollment))),
    row(
      "Recommended exemption",
      programs.map((program) => String(program.recommendedExemption ?? "Unknown")),
    ),
  ];

  const sourceRows = [
    row("Updated", programs.map((program) => program.updatedAt)),
    row("Notes", programs.map((program) => program.notes ?? "No notes")),
  ];

  return (
    <section className="compare-view" aria-labelledby="comparison-heading">
      <div className="compare-header">
        <div>
          <p className="eyebrow">Side-by-side review</p>
          <h2 id="comparison-heading">Program comparison</h2>
        </div>
        <button
          className="icon-button"
          aria-label="Close comparison"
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
              <th scope="col">Field</th>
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
                School information
              </th>
            </tr>
            {renderRows(schoolRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                Program information
              </th>
            </tr>
            {renderRows(programRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                Exam subjects
              </th>
            </tr>
            {renderRows(examRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                Enrollment
              </th>
            </tr>
            {renderRows(enrollmentRows, programs)}
            <tr className="group-row">
              <th scope="row" colSpan={programs.length + 1}>
                Source
              </th>
            </tr>
            {renderRows(sourceRows, programs)}
            <tr>
              <th scope="row">Official link</th>
              {programs.map((program) => (
                <td key={program.id}>
                  {program.officialUrl ? (
                    <a href={program.officialUrl} target="_blank" rel="noreferrer">
                      Open source <ExternalLink aria-hidden="true" size={14} />
                    </a>
                  ) : (
                    "No link"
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

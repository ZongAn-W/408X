import { ArrowUpDown, ExternalLink } from "lucide-react";
import {
  DEGREE_TYPE_LABELS,
  SCHOOL_LEVEL_LABELS,
  STUDY_MODE_LABELS,
} from "../data/options";
import type { ProgramRecord, SortState } from "../types/program";

interface ProgramTableProps {
  programs: ProgramRecord[];
  selectedIds: string[];
  sort: SortState;
  onSortChange: (sort: SortState) => void;
  onToggleSelected: (programId: string) => void;
}

const SORT_OPTIONS: Array<{
  value: `${SortState["key"]}:${SortState["direction"]}`;
  label: string;
  sort: SortState;
}> = [
  {
    value: "plannedEnrollment:desc",
    label: "Enrollment high to low",
    sort: { key: "plannedEnrollment", direction: "desc" },
  },
  {
    value: "plannedEnrollment:asc",
    label: "Enrollment low to high",
    sort: { key: "plannedEnrollment", direction: "asc" },
  },
  {
    value: "schoolName:asc",
    label: "School name",
    sort: { key: "schoolName", direction: "asc" },
  },
  {
    value: "majorCode:asc",
    label: "Major code",
    sort: { key: "majorCode", direction: "asc" },
  },
  {
    value: "location:asc",
    label: "Location",
    sort: { key: "location", direction: "asc" },
  },
  {
    value: "schoolLevel:asc",
    label: "School level",
    sort: { key: "schoolLevel", direction: "asc" },
  },
];

function sortValue(sort: SortState) {
  return `${sort.key}:${sort.direction}` as const;
}

export function ProgramTable({
  programs,
  selectedIds,
  sort,
  onSortChange,
  onToggleSelected,
}: ProgramTableProps) {
  return (
    <section className="table-shell" aria-labelledby="program-results-heading">
      <div className="table-toolbar">
        <div>
          <h2 id="program-results-heading">Program results</h2>
          <p>
            {programs.length} programs match the current filters. {selectedIds.length} selected.
          </p>
        </div>
        <label className="sort-control">
          <ArrowUpDown aria-hidden="true" size={18} />
          Sort results
          <select
            value={sortValue(sort)}
            onChange={(event) => {
              const option = SORT_OPTIONS.find(
                (item) => item.value === event.target.value,
              );
              if (option) onSortChange(option.sort);
            }}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="sort-status" aria-live="polite">
        Sorted by{" "}
        {SORT_OPTIONS.find((option) => option.value === sortValue(sort))?.label.toLowerCase()}.
      </p>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Select</th>
              <th scope="col">School</th>
              <th scope="col">Location</th>
              <th scope="col">Level</th>
              <th scope="col">College / Major</th>
              <th scope="col">Course</th>
              <th scope="col">Enrollment</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((program) => {
              const selected = selectedIds.includes(program.id);
              return (
                <tr key={program.id} className={selected ? "selected-row" : undefined}>
                  <td>
                    <input
                      aria-label={`Select ${program.schoolName} ${program.majorName}`}
                      checked={selected}
                      type="checkbox"
                      onChange={() => onToggleSelected(program.id)}
                    />
                  </td>
                  <td>
                    <strong>{program.schoolName}</strong>
                    <span>{program.year}</span>
                  </td>
                  <td>
                    {program.province} / {program.city}
                  </td>
                  <td>{SCHOOL_LEVEL_LABELS[program.schoolLevel]}</td>
                  <td>
                    <strong>{program.collegeName}</strong>
                    <span>
                      {program.majorCode} {program.majorName}
                    </span>
                  </td>
                  <td>
                    <span className={program.uses408 ? "pill pill-green" : "pill pill-gray"}>
                      {program.uses408 ? "408" : "Non-408"}
                    </span>
                    <span>{program.examSubjects.professionalCourse}</span>
                  </td>
                  <td className="numeric">{program.plannedEnrollment}</td>
                  <td>
                    <details>
                      <summary>Open</summary>
                      <dl className="details-grid">
                        <div>
                          <dt>Degree</dt>
                          <dd>{DEGREE_TYPE_LABELS[program.degreeType]}</dd>
                        </div>
                        <div>
                          <dt>Mode</dt>
                          <dd>{STUDY_MODE_LABELS[program.studyMode]}</dd>
                        </div>
                        <div>
                          <dt>Recommended exemption</dt>
                          <dd>{program.recommendedExemption ?? "Unknown"}</dd>
                        </div>
                        <div>
                          <dt>Notes</dt>
                          <dd>{program.notes ?? "No notes"}</dd>
                        </div>
                        <div>
                          <dt>Source</dt>
                          <dd>
                            {program.officialUrl ? (
                              <a
                                href={program.officialUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                Official link <ExternalLink aria-hidden="true" size={14} />
                              </a>
                            ) : (
                              "No link"
                            )}
                          </dd>
                        </div>
                      </dl>
                    </details>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

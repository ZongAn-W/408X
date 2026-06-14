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
    label: "计划招生从高到低",
    sort: { key: "plannedEnrollment", direction: "desc" },
  },
  {
    value: "plannedEnrollment:asc",
    label: "计划招生从低到高",
    sort: { key: "plannedEnrollment", direction: "asc" },
  },
  {
    value: "schoolName:asc",
    label: "院校名称",
    sort: { key: "schoolName", direction: "asc" },
  },
  {
    value: "majorCode:asc",
    label: "专业代码",
    sort: { key: "majorCode", direction: "asc" },
  },
  {
    value: "location:asc",
    label: "地区",
    sort: { key: "location", direction: "asc" },
  },
  {
    value: "schoolLevel:asc",
    label: "院校层次",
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
          <h2 id="program-results-heading">专业结果</h2>
          <p>
            当前筛选匹配 {programs.length} 个专业，已选 {selectedIds.length} 个。
          </p>
        </div>
        <label className="sort-control">
          <ArrowUpDown aria-hidden="true" size={18} />
          结果排序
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
        当前按{SORT_OPTIONS.find((option) => option.value === sortValue(sort))?.label}
        排序。
      </p>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">选择</th>
              <th scope="col">院校</th>
              <th scope="col">地区</th>
              <th scope="col">层次</th>
              <th scope="col">学院 / 专业</th>
              <th scope="col">专业课</th>
              <th scope="col">计划招生</th>
              <th scope="col">详情</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((program) => {
              const selected = selectedIds.includes(program.id);
              return (
                <tr key={program.id} className={selected ? "selected-row" : undefined}>
                  <td>
                    <input
                      aria-label={`选择 ${program.schoolName} ${program.majorName}`}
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
                      {program.uses408 ? "408" : "非 408"}
                    </span>
                    <span>{program.examSubjects.professionalCourse}</span>
                  </td>
                  <td className="numeric">{program.plannedEnrollment}</td>
                  <td>
                    <details>
                      <summary>展开</summary>
                      <dl className="details-grid">
                        <div>
                          <dt>学位</dt>
                          <dd>{DEGREE_TYPE_LABELS[program.degreeType]}</dd>
                        </div>
                        <div>
                          <dt>方式</dt>
                          <dd>{STUDY_MODE_LABELS[program.studyMode]}</dd>
                        </div>
                        <div>
                          <dt>推免名额</dt>
                          <dd>{program.recommendedExemption ?? "未知"}</dd>
                        </div>
                        <div>
                          <dt>备注</dt>
                          <dd>{program.notes ?? "暂无备注"}</dd>
                        </div>
                        <div>
                          <dt>来源</dt>
                          <dd>
                            {program.officialUrl ? (
                              <a
                                href={program.officialUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                官方链接 <ExternalLink aria-hidden="true" size={14} />
                              </a>
                            ) : (
                              "暂无链接"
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

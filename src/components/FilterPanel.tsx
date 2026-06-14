import {
  DEGREE_TYPE_LABELS,
  SCHOOL_LEVEL_LABELS,
  SCHOOL_TYPE_LABELS,
  STUDY_MODE_LABELS,
} from "../data/options";
import type { FilterState } from "../types/program";

interface FilterPanelProps {
  filters: FilterState;
  options: {
    years: number[];
    provinces: string[];
    schoolLevels: Array<keyof typeof SCHOOL_LEVEL_LABELS>;
    schoolTypes: Array<keyof typeof SCHOOL_TYPE_LABELS>;
    degreeTypes: Array<keyof typeof DEGREE_TYPE_LABELS>;
    studyModes: Array<keyof typeof STUDY_MODE_LABELS>;
  };
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

export function FilterPanel({
  filters,
  options,
  onChange,
  onReset,
}: FilterPanelProps) {
  function update<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <aside className="filter-panel" aria-label="专业筛选">
      <div className="panel-heading">
        <h2>筛选</h2>
        <button className="text-button" type="button" onClick={onReset}>
          重置
        </button>
      </div>

      <label>
        搜索院校或专业
        <input
          value={filters.query}
          onChange={(event) => update("query", event.target.value)}
          placeholder="院校、专业、城市、科目"
        />
      </label>

      <label>
        年份
        <select
          value={filters.year}
          onChange={(event) =>
            update(
              "year",
              event.target.value === "all" ? "all" : Number(event.target.value),
            )
          }
        >
          <option value="all">全部年份</option>
          {options.years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </label>

      <label>
        省份
        <select
          value={filters.province}
          onChange={(event) => update("province", event.target.value)}
        >
          <option value="all">全部省份</option>
          {options.provinces.map((province) => (
            <option key={province} value={province}>
              {province}
            </option>
          ))}
        </select>
      </label>

      <label>
        院校层次
        <select
          value={filters.schoolLevel}
          onChange={(event) =>
            update("schoolLevel", event.target.value as FilterState["schoolLevel"])
          }
        >
          <option value="all">全部层次</option>
          {options.schoolLevels.map((level) => (
            <option key={level} value={level}>
              {SCHOOL_LEVEL_LABELS[level]}
            </option>
          ))}
        </select>
      </label>

      <label>
        院校类型
        <select
          value={filters.schoolType}
          onChange={(event) =>
            update("schoolType", event.target.value as FilterState["schoolType"])
          }
        >
          <option value="all">全部类型</option>
          {options.schoolTypes.map((type) => (
            <option key={type} value={type}>
              {SCHOOL_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>

      <label>
        专业课
        <select
          value={filters.uses408}
          onChange={(event) =>
            update("uses408", event.target.value as FilterState["uses408"])
          }
        >
          <option value="all">全部专业课</option>
          <option value="yes">仅 408</option>
          <option value="no">非 408</option>
        </select>
      </label>

      <label>
        学位类型
        <select
          value={filters.degreeType}
          onChange={(event) =>
            update("degreeType", event.target.value as FilterState["degreeType"])
          }
        >
          <option value="all">全部学位类型</option>
          {options.degreeTypes.map((type) => (
            <option key={type} value={type}>
              {DEGREE_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>

      <label>
        学习方式
        <select
          value={filters.studyMode}
          onChange={(event) =>
            update("studyMode", event.target.value as FilterState["studyMode"])
          }
        >
          <option value="all">全部方式</option>
          {options.studyModes.map((mode) => (
            <option key={mode} value={mode}>
              {STUDY_MODE_LABELS[mode]}
            </option>
          ))}
        </select>
      </label>

      <div className="range-row">
        <label>
          最低招生数
          <input
            min={0}
            type="number"
            value={filters.enrollmentMin}
            onChange={(event) => update("enrollmentMin", Number(event.target.value))}
          />
        </label>
        <label>
          最高招生数
          <input
            min={0}
            type="number"
            value={filters.enrollmentMax}
            onChange={(event) => update("enrollmentMax", Number(event.target.value))}
          />
        </label>
      </div>
    </aside>
  );
}

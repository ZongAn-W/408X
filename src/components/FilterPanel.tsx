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
    <aside className="filter-panel" aria-label="Program filters">
      <div className="panel-heading">
        <h2>Filters</h2>
        <button className="text-button" type="button" onClick={onReset}>
          Reset
        </button>
      </div>

      <label>
        Search programs
        <input
          value={filters.query}
          onChange={(event) => update("query", event.target.value)}
          placeholder="School, major, city, subject"
        />
      </label>

      <label>
        Year
        <select
          value={filters.year}
          onChange={(event) =>
            update(
              "year",
              event.target.value === "all" ? "all" : Number(event.target.value),
            )
          }
        >
          <option value="all">All years</option>
          {options.years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </label>

      <label>
        Province
        <select
          value={filters.province}
          onChange={(event) => update("province", event.target.value)}
        >
          <option value="all">All provinces</option>
          {options.provinces.map((province) => (
            <option key={province} value={province}>
              {province}
            </option>
          ))}
        </select>
      </label>

      <label>
        School level
        <select
          value={filters.schoolLevel}
          onChange={(event) =>
            update("schoolLevel", event.target.value as FilterState["schoolLevel"])
          }
        >
          <option value="all">All levels</option>
          {options.schoolLevels.map((level) => (
            <option key={level} value={level}>
              {SCHOOL_LEVEL_LABELS[level]}
            </option>
          ))}
        </select>
      </label>

      <label>
        School type
        <select
          value={filters.schoolType}
          onChange={(event) =>
            update("schoolType", event.target.value as FilterState["schoolType"])
          }
        >
          <option value="all">All types</option>
          {options.schoolTypes.map((type) => (
            <option key={type} value={type}>
              {SCHOOL_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>

      <label>
        Professional course
        <select
          value={filters.uses408}
          onChange={(event) =>
            update("uses408", event.target.value as FilterState["uses408"])
          }
        >
          <option value="all">All courses</option>
          <option value="yes">408 only</option>
          <option value="no">Non-408 only</option>
        </select>
      </label>

      <label>
        Degree type
        <select
          value={filters.degreeType}
          onChange={(event) =>
            update("degreeType", event.target.value as FilterState["degreeType"])
          }
        >
          <option value="all">All degree types</option>
          {options.degreeTypes.map((type) => (
            <option key={type} value={type}>
              {DEGREE_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>

      <label>
        Study mode
        <select
          value={filters.studyMode}
          onChange={(event) =>
            update("studyMode", event.target.value as FilterState["studyMode"])
          }
        >
          <option value="all">All modes</option>
          {options.studyModes.map((mode) => (
            <option key={mode} value={mode}>
              {STUDY_MODE_LABELS[mode]}
            </option>
          ))}
        </select>
      </label>

      <div className="range-row">
        <label>
          Min enrollment
          <input
            min={0}
            type="number"
            value={filters.enrollmentMin}
            onChange={(event) => update("enrollmentMin", Number(event.target.value))}
          />
        </label>
        <label>
          Max enrollment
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

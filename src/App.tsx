import { useMemo, useState } from "react";
import { CompareBar } from "./components/CompareBar";
import { CompareView } from "./components/CompareView";
import { EmptyState } from "./components/EmptyState";
import { FilterPanel } from "./components/FilterPanel";
import { ProgramTable } from "./components/ProgramTable";
import { SummaryStats } from "./components/SummaryStats";
import { PROGRAMS } from "./data/programs";
import {
  DEFAULT_FILTERS,
  DEFAULT_SORT,
  canSelectProgram,
  filterPrograms,
  getAvailableFilterOptions,
  sortPrograms,
  summarizePrograms,
} from "./lib/dashboard";
import type { FilterState, SortState } from "./types/program";

export default function App() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortState>(DEFAULT_SORT);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const filterOptions = useMemo(() => getAvailableFilterOptions(PROGRAMS), []);
  const filteredPrograms = useMemo(
    () => sortPrograms(filterPrograms(PROGRAMS, filters), sort),
    [filters, sort],
  );
  const stats = useMemo(() => summarizePrograms(filteredPrograms), [filteredPrograms]);
  const selectedPrograms = useMemo(
    () =>
      selectedIds
        .map((id) => PROGRAMS.find((program) => program.id === id))
        .filter((program): program is NonNullable<typeof program> => Boolean(program)),
    [selectedIds],
  );

  function toggleSelected(programId: string) {
    setSelectedIds((current) => {
      if (current.includes(programId)) {
        return current.filter((id) => id !== programId);
      }
      if (!canSelectProgram(current, programId)) {
        return current;
      }
      return [...current, programId];
    });
  }

  function removeSelected(programId: string) {
    setSelectedIds((current) => current.filter((id) => id !== programId));
  }

  return (
    <div className="app-layout">
      <FilterPanel
        filters={filters}
        options={filterOptions}
        onChange={setFilters}
        onReset={() => {
          setFilters(DEFAULT_FILTERS);
          setSelectedIds([]);
          setShowComparison(false);
        }}
      />

      <main className="dashboard-main">
        <header className="page-header">
          <div>
            <p className="eyebrow">Program-level admissions explorer</p>
            <h1>408 Admissions Dashboard</h1>
            <p>
              Showing {filters.uses408 === "yes" ? "408 programs only" : "all matching programs"}.
            </p>
          </div>
        </header>

        <SummaryStats stats={stats} />

        {showComparison && selectedPrograms.length >= 2 ? (
          <CompareView programs={selectedPrograms} onClose={() => setShowComparison(false)} />
        ) : filteredPrograms.length === 0 ? (
          <EmptyState
            title="No matching programs"
            description="Adjust the filters or clear the search query to see more results."
          />
        ) : (
          <ProgramTable
            programs={filteredPrograms}
            selectedIds={selectedIds}
            sort={sort}
            onSortChange={setSort}
            onToggleSelected={toggleSelected}
          />
        )}

        {selectedPrograms.length > 0 && (
          <CompareBar
            selectedPrograms={selectedPrograms}
            onCompare={() => setShowComparison(true)}
            onClear={() => {
              setSelectedIds([]);
              setShowComparison(false);
            }}
            onRemove={removeSelected}
          />
        )}
      </main>
    </div>
  );
}

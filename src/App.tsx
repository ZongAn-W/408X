import { useMemo, useState } from "react";
import { EmptyState } from "./components/EmptyState";
import { FilterPanel } from "./components/FilterPanel";
import { SummaryStats } from "./components/SummaryStats";
import { PROGRAMS } from "./data/programs";
import {
  DEFAULT_FILTERS,
  DEFAULT_SORT,
  filterPrograms,
  getAvailableFilterOptions,
  sortPrograms,
  summarizePrograms,
} from "./lib/dashboard";
import type { FilterState, SortState } from "./types/program";

export default function App() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sort] = useState<SortState>(DEFAULT_SORT);

  const filterOptions = useMemo(() => getAvailableFilterOptions(PROGRAMS), []);
  const filteredPrograms = useMemo(
    () => sortPrograms(filterPrograms(PROGRAMS, filters), sort),
    [filters, sort],
  );
  const stats = useMemo(() => summarizePrograms(filteredPrograms), [filteredPrograms]);

  return (
    <div className="app-layout">
      <FilterPanel
        filters={filters}
        options={filterOptions}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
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

        {filteredPrograms.length === 0 ? (
          <EmptyState
            title="No matching programs"
            description="Adjust the filters or clear the search query to see more results."
          />
        ) : (
          <section className="table-shell">
            <h2>Program results</h2>
            <p>{filteredPrograms.length} programs match the current filters.</p>
          </section>
        )}
      </main>
    </div>
  );
}

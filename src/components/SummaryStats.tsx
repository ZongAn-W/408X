import type { SummaryStats as SummaryStatsType } from "../types/program";

interface SummaryStatsProps {
  stats: SummaryStatsType;
}

export function SummaryStats({ stats }: SummaryStatsProps) {
  const items = [
    ["Matched schools", stats.schoolCount],
    ["Matched programs", stats.programCount],
    ["408 programs", stats.uses408Count],
    ["Planned enrollment", stats.plannedEnrollmentTotal],
  ];

  return (
    <section className="summary-grid" aria-label="Summary metrics">
      {items.map(([label, value]) => (
        <article className="summary-card" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </section>
  );
}

import type { SummaryStats as SummaryStatsType } from "../types/program";

interface SummaryStatsProps {
  stats: SummaryStatsType;
}

export function SummaryStats({ stats }: SummaryStatsProps) {
  const items = [
    ["匹配院校", stats.schoolCount],
    ["匹配专业", stats.programCount],
    ["408 专业", stats.uses408Count],
    ["计划招生", stats.plannedEnrollmentTotal],
  ];

  return (
    <section className="summary-grid" aria-label="汇总指标">
      {items.map(([label, value]) => (
        <article className="summary-card" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </section>
  );
}

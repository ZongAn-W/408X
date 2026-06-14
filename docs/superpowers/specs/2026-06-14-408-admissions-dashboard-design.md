# 408 Admissions Dashboard Design

## Goal

Build a local, browser-based dashboard for exploring postgraduate 408 admissions information at the program level. The first version uses representative sample data and focuses on fast filtering plus program-level comparison.

The app opens directly into the dashboard. It is not a marketing site.

## Scope

In scope for the first version:

- Program-level admissions records.
- Sample data with enough variety to exercise filters and comparison.
- Filters for year, region, school level, school type, 408 usage, degree type, and enrollment range.
- Keyword search across school, college, major, city, subject, and notes.
- Summary metrics for the current result set.
- Sortable, selectable program table.
- Comparison flow for 2 to 4 selected programs.
- Responsive desktop and mobile layouts.
- Empty states and guardrails for incomplete sample data.

Out of scope for the first version:

- Real-time scraping or automatic data updates.
- Login, user accounts, favorites sync, or comments.
- Recommendation scoring.
- China map visualization.
- Full historical trend analysis.

These can be added after the core data model and dashboard interactions are stable.

## Product Flow

1. The user lands on the dashboard.
2. The user filters program records by region, school level, exam type, degree type, and planned enrollment.
3. The dashboard updates summary metrics and the program table.
4. The user selects 2 to 4 rows from the table.
5. A compare bar appears with the selected programs.
6. The user opens the comparison view.
7. The comparison view shows selected programs side by side, grouped by school, program, exam, enrollment, and source information.

## Data Model

The first version stores data in a local TypeScript or JSON module. Each record represents one admissions program for one year.

Fields:

- `id`: Stable unique record id.
- `year`: Admissions year, such as `2026`.
- `schoolName`: School name.
- `province`: Province or municipality.
- `city`: City.
- `schoolLevel`: One of `985`, `211`, `double_first_class`, `regular`.
- `schoolType`: School category such as `science_engineering`, `comprehensive`, `normal`, `finance`.
- `collegeName`: College or school within the university.
- `majorCode`: Major code.
- `majorName`: Major name.
- `degreeType`: `academic` or `professional`.
- `studyMode`: `full_time` or `part_time`.
- `researchDirection`: Optional research direction.
- `examSubjects`: Structured subject list, including politics, foreign language, math, and professional course.
- `uses408`: Boolean for whether the professional course is 408.
- `plannedEnrollment`: Planned non-exempt enrollment count.
- `recommendedExemption`: Recommended exemption count when available.
- `officialUrl`: Official admissions catalog or college link when available.
- `notes`: Source notes and caveats.
- `updatedAt`: Date when this record was last checked.

Reserved fields for later:

- `retestLine`
- `admittedMinScore`
- `admittedAvgScore`
- `applicationAdmissionRatio`
- `sourceSnapshotUrl`

Sample data should include 20 to 40 records across different regions, school levels, exam types, and enrollment ranges. It should include both 408 and non-408 examples so filtering and comparison are meaningful.

## Interface Design

The interface is a quiet, scan-friendly data product:

- Light background.
- Restrained blue and green accents.
- Clear tables and compact controls.
- Tabular numbers for counts.
- No landing-page hero.
- No decorative visual noise.

Desktop layout:

- Left filter sidebar.
- Main content area with summary metrics, search/sort controls, table, compare bar, and comparison view.

Mobile layout:

- Collapsed filter panel.
- Summary metrics in a compact grid.
- Table becomes horizontally manageable through prioritized columns and expandable details.
- Compare bar remains reachable without covering table controls.

## Components

Core components:

- `DashboardShell`: Overall page structure.
- `FilterPanel`: All filtering controls and reset action.
- `SummaryStats`: Current result metrics.
- `ProgramSearch`: Keyword input.
- `ProgramTable`: Sortable, selectable results table.
- `ProgramDetails`: Expanded details for secondary fields.
- `CompareBar`: Selected program summary and compare action.
- `CompareView`: Side-by-side comparison of selected programs.
- `EmptyState`: No-result and no-selection messaging.

## Filtering And Sorting

Filters:

- Year.
- Region: province and city.
- School level.
- School type.
- 408 only toggle.
- Degree type.
- Study mode.
- Planned enrollment minimum and maximum.

Search should match:

- School name.
- Province and city.
- College name.
- Major code and major name.
- Exam subjects.
- Notes.

Sorting:

- Planned enrollment.
- School level.
- Province/city.
- School name.
- Major code.

## Program Comparison

Selection rules:

- Fewer than 2 selected programs: compare action is disabled with a clear reason.
- 2 to 4 selected programs: compare action is enabled.
- More than 4 selected programs: prevent selection and show a concise message.

Comparison groups:

- School: school name, province, city, level, type.
- Program: college, major code, major name, degree type, study mode, research direction.
- Exam: subject list and 408 status.
- Enrollment: planned enrollment and recommended exemption count.
- Source: official link, notes, updated date.

Important differences should be visually easy to scan, especially school level, 408 status, and enrollment counts. The UI should not rely on color alone to communicate differences.

## Error And Empty States

The app should handle:

- No matching results after filtering.
- Missing official links.
- Missing optional score fields.
- Invalid or incomplete sample records.
- Compare action with fewer than 2 programs.
- Attempting to select more than 4 programs.

The page should continue rendering even when optional fields are missing.

## Technical Approach

Use React + Vite + TypeScript for the first implementation. Keep data local and static in the first version. This keeps the first version fast to build and easy to inspect while preserving a clean path to future imports from CSV, Excel, a database, or manually curated real data.

Recommended boundaries:

- `src/data`: Sample records and option metadata.
- `src/types`: Shared TypeScript types.
- `src/lib`: Filtering, sorting, summary, and comparison helpers.
- `src/components`: UI components.
- `src/App.tsx`: Dashboard composition.

Avoid coupling filter logic directly to components. Keep filtering and comparison helpers testable as plain functions.

## Verification

Automated checks:

- TypeScript build.
- Unit tests for filtering, search, sorting, summary metrics, and comparison selection constraints.

Manual browser checks:

- Desktop dashboard layout.
- Mobile layout around 375px width.
- Filtering by 408 status and enrollment range.
- Search by school and major.
- Selecting exactly 2 programs and opening comparison.
- Attempting to select more than 4 programs.
- No-result empty state.

## Future Enhancements

Likely next steps after the first version:

- CSV or Excel import.
- Real admissions data collection workflow.
- Data source confidence and last-verified indicators.
- School-level details page.
- Comparison export.
- Map view by province.
- Historical trends by year.
- Recommendation or shortlist scoring.

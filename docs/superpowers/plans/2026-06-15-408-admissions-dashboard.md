# 408 Admissions Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a React dashboard that lets users filter postgraduate 408 admissions programs and compare 2 to 4 selected programs side by side.

**Architecture:** The app is a Vite React TypeScript single-page dashboard with local sample data. Domain logic lives in plain TypeScript helpers so filters, sorting, summary metrics, and comparison constraints can be tested without rendering components. UI components consume typed data and callbacks from `App.tsx`.

**Tech Stack:** React, Vite, TypeScript, Vitest, Testing Library, lucide-react, CSS.

---

## Source Spec

- `docs/superpowers/specs/2026-06-14-408-admissions-dashboard-design.md`

## File Structure

- Create: `package.json` - npm scripts and dependencies.
- Create: `index.html` - Vite HTML entry.
- Create: `tsconfig.json` - TypeScript browser config.
- Create: `tsconfig.node.json` - TypeScript Node config for Vite/Vitest.
- Create: `vite.config.ts` - Vite React and Vitest config.
- Create: `vitest.setup.ts` - Testing Library matcher setup.
- Create: `src/main.tsx` - React entry.
- Create: `src/App.tsx` - dashboard state orchestration.
- Create: `src/App.test.tsx` - end-to-end component behavior checks.
- Create: `src/types/program.ts` - domain types.
- Create: `src/data/programs.ts` - local sample records.
- Create: `src/data/options.ts` - UI option metadata and display labels.
- Create: `src/data/programs.test.ts` - sample data integrity tests.
- Create: `src/lib/dashboard.ts` - filtering, sorting, summary, and selection helpers.
- Create: `src/lib/dashboard.test.ts` - helper tests.
- Create: `src/components/FilterPanel.tsx` - filter controls.
- Create: `src/components/SummaryStats.tsx` - result metrics.
- Create: `src/components/ProgramTable.tsx` - sortable, selectable table and details rows.
- Create: `src/components/CompareBar.tsx` - selected-program compare action.
- Create: `src/components/CompareView.tsx` - side-by-side program comparison.
- Create: `src/components/EmptyState.tsx` - reusable empty state.
- Create: `src/styles.css` - layout, table, controls, responsive behavior, and accessibility states.

## Task 1: Scaffold Tooling And Smoke Test

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.setup.ts`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/App.test.tsx`
- Create: `src/styles.css`

- [ ] **Step 1: Create base project files**

Create `package.json`:

```json
{
  "name": "408-admissions-dashboard",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc -b && vite build",
    "preview": "vite preview --host 127.0.0.1",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.0.0",
    "typescript": "^5.8.0",
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "lucide-react": "^0.468.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "jsdom": "^25.0.0",
    "vitest": "^2.1.0"
  }
}
```

Create `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>408 Admissions Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "types": ["vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src", "vitest.setup.ts"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Create `tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

Create `vite.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./vitest.setup.ts",
    globals: true,
  },
});
```

Create `vitest.setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

Create `src/main.tsx`:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Create `src/App.tsx`:

```tsx
export default function App() {
  return (
    <main className="app-shell">
      <h1>408 Admissions Dashboard</h1>
      <p>Program-level admissions filtering and comparison.</p>
    </main>
  );
}
```

Create `src/styles.css`:

```css
:root {
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  color: #172033;
  background: #f6f8fb;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

.app-shell {
  min-height: 100vh;
  padding: 32px;
}
```

- [ ] **Step 2: Write the smoke test**

Create `src/App.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the dashboard heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /408 admissions dashboard/i }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Install dependencies**

Run:

```powershell
npm install
```

Expected: command exits 0 and creates `package-lock.json`.

- [ ] **Step 4: Run smoke checks**

Run:

```powershell
npm test
npm run build
```

Expected: both commands exit 0. The test output includes one passing `App` test. The build output creates `dist/`.

- [ ] **Step 5: Commit scaffold**

Run:

```powershell
git add package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts vitest.setup.ts src
git commit -m "chore: scaffold React dashboard"
```

Expected: git creates one commit containing the scaffold.

## Task 2: Domain Types And Sample Data

**Files:**
- Create: `src/types/program.ts`
- Create: `src/data/options.ts`
- Create: `src/data/programs.ts`
- Create: `src/data/programs.test.ts`

- [ ] **Step 1: Write sample data integrity tests**

Create `src/data/programs.test.ts`:

```ts
import { PROGRAMS } from "./programs";

describe("PROGRAMS", () => {
  it("contains enough records to exercise the dashboard", () => {
    expect(PROGRAMS.length).toBeGreaterThanOrEqual(20);
  });

  it("uses stable unique ids", () => {
    const ids = PROGRAMS.map((program) => program.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => id.length > 4)).toBe(true);
  });

  it("contains both 408 and non-408 records", () => {
    expect(PROGRAMS.some((program) => program.uses408)).toBe(true);
    expect(PROGRAMS.some((program) => !program.uses408)).toBe(true);
  });

  it("has required display and comparison fields", () => {
    for (const program of PROGRAMS) {
      expect(program.year).toBeGreaterThanOrEqual(2024);
      expect(program.schoolName).toBeTruthy();
      expect(program.province).toBeTruthy();
      expect(program.city).toBeTruthy();
      expect(program.collegeName).toBeTruthy();
      expect(program.majorCode).toMatch(/^[0-9A-Z]{6}$/);
      expect(program.majorName).toBeTruthy();
      expect(program.examSubjects.professionalCourse).toBeTruthy();
      expect(program.plannedEnrollment).toBeGreaterThanOrEqual(0);
      expect(program.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```powershell
npm test -- src/data/programs.test.ts
```

Expected: FAIL because `src/data/programs.ts` does not exist.

- [ ] **Step 3: Add domain types**

Create `src/types/program.ts`:

```ts
export type SchoolLevel = "985" | "211" | "double_first_class" | "regular";
export type SchoolType =
  | "science_engineering"
  | "comprehensive"
  | "normal"
  | "finance";
export type DegreeType = "academic" | "professional";
export type StudyMode = "full_time" | "part_time";

export interface ExamSubjects {
  politics: string;
  foreignLanguage: string;
  math: string;
  professionalCourse: string;
}

export interface ProgramRecord {
  id: string;
  year: number;
  schoolName: string;
  province: string;
  city: string;
  schoolLevel: SchoolLevel;
  schoolType: SchoolType;
  collegeName: string;
  majorCode: string;
  majorName: string;
  degreeType: DegreeType;
  studyMode: StudyMode;
  researchDirection?: string;
  examSubjects: ExamSubjects;
  uses408: boolean;
  plannedEnrollment: number;
  recommendedExemption?: number;
  officialUrl?: string;
  notes?: string;
  updatedAt: string;
  retestLine?: number;
  admittedMinScore?: number;
  admittedAvgScore?: number;
  applicationAdmissionRatio?: string;
  sourceSnapshotUrl?: string;
}

export interface FilterState {
  year: "all" | number;
  province: "all" | string;
  schoolLevel: "all" | SchoolLevel;
  schoolType: "all" | SchoolType;
  uses408: "all" | "yes" | "no";
  degreeType: "all" | DegreeType;
  studyMode: "all" | StudyMode;
  enrollmentMin: number;
  enrollmentMax: number;
  query: string;
}

export type SortKey =
  | "plannedEnrollment"
  | "schoolLevel"
  | "location"
  | "schoolName"
  | "majorCode";

export type SortDirection = "asc" | "desc";

export interface SortState {
  key: SortKey;
  direction: SortDirection;
}

export interface SummaryStats {
  schoolCount: number;
  programCount: number;
  uses408Count: number;
  plannedEnrollmentTotal: number;
}
```

- [ ] **Step 4: Add display option metadata**

Create `src/data/options.ts`:

```ts
import type {
  DegreeType,
  SchoolLevel,
  SchoolType,
  StudyMode,
} from "../types/program";

export const SCHOOL_LEVEL_LABELS: Record<SchoolLevel, string> = {
  "985": "985",
  "211": "211",
  double_first_class: "Double First-Class",
  regular: "Regular",
};

export const SCHOOL_TYPE_LABELS: Record<SchoolType, string> = {
  science_engineering: "Science & Engineering",
  comprehensive: "Comprehensive",
  normal: "Normal",
  finance: "Finance",
};

export const DEGREE_TYPE_LABELS: Record<DegreeType, string> = {
  academic: "Academic",
  professional: "Professional",
};

export const STUDY_MODE_LABELS: Record<StudyMode, string> = {
  full_time: "Full-time",
  part_time: "Part-time",
};

export const SCHOOL_LEVEL_ORDER: Record<SchoolLevel, number> = {
  "985": 0,
  "211": 1,
  double_first_class: 2,
  regular: 3,
};
```

- [ ] **Step 5: Add representative sample data**

Create `src/data/programs.ts`:

```ts
import type { ProgramRecord } from "../types/program";

const UPDATED_AT = "2026-06-15";

export const PROGRAMS: ProgramRecord[] = [
  {
    id: "pku-cs-081200-2026",
    year: 2026,
    schoolName: "Peking University",
    province: "Beijing",
    city: "Beijing",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "School of Computer Science",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Computer systems and intelligence",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 24,
    recommendedExemption: 35,
    officialUrl: "https://example.com/pku/yanzhao",
    notes: "Sample record for interaction testing.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "thu-soft-085405-2026",
    year: 2026,
    schoolName: "Tsinghua University",
    province: "Beijing",
    city: "Beijing",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Software",
    majorCode: "085405",
    majorName: "Software Engineering",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Software systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "912 Software Engineering",
    },
    uses408: false,
    plannedEnrollment: 18,
    recommendedExemption: 28,
    officialUrl: "https://example.com/thu/yanzhao",
    notes: "Non-408 sample for filter coverage.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "buaa-cs-085404-2026",
    year: 2026,
    schoolName: "Beihang University",
    province: "Beijing",
    city: "Beijing",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Engineering",
    majorCode: "085404",
    majorName: "Computer Technology",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Computer application",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 46,
    recommendedExemption: 22,
    officialUrl: "https://example.com/buaa/yanzhao",
    notes: "Enrollment excludes recommended exemption.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "bupt-cs-081200-2026",
    year: 2026,
    schoolName: "Beijing University of Posts and Telecommunications",
    province: "Beijing",
    city: "Beijing",
    schoolLevel: "211",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Network computing",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 45,
    recommendedExemption: 30,
    officialUrl: "https://example.com/bupt/yanzhao",
    notes: "Strong communication and CS profile.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "sjtu-ai-0812j3-2026",
    year: 2026,
    schoolName: "Shanghai Jiao Tong University",
    province: "Shanghai",
    city: "Shanghai",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "Department of Computer Science and Engineering",
    majorCode: "0812J3",
    majorName: "Artificial Intelligence",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "AI systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 16,
    recommendedExemption: 20,
    officialUrl: "https://example.com/sjtu/yanzhao",
    notes: "Interdisciplinary code retained from sample source.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "fdu-cs-081200-2026",
    year: 2026,
    schoolName: "Fudan University",
    province: "Shanghai",
    city: "Shanghai",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "School of Computer Science",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Data intelligence",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "961 Computer Comprehensive",
    },
    uses408: false,
    plannedEnrollment: 20,
    recommendedExemption: 25,
    officialUrl: "https://example.com/fdu/yanzhao",
    notes: "Non-408 Shanghai comparison sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "nju-soft-085405-2026",
    year: 2026,
    schoolName: "Nanjing University",
    province: "Jiangsu",
    city: "Nanjing",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "Software Institute",
    majorCode: "085405",
    majorName: "Software Engineering",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Software engineering",
    examSubjects: {
      politics: "101",
      foreignLanguage: "204 English II",
      math: "302 Math II",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 22,
    recommendedExemption: 12,
    officialUrl: "https://example.com/nju/yanzhao",
    notes: "Professional degree sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "seu-cs-085404-2026",
    year: 2026,
    schoolName: "Southeast University",
    province: "Jiangsu",
    city: "Nanjing",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Engineering",
    majorCode: "085404",
    majorName: "Computer Technology",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Computer technology",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 38,
    recommendedExemption: 18,
    officialUrl: "https://example.com/seu/yanzhao",
    notes: "Jiangsu 408 sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "zju-cs-081200-2026",
    year: 2026,
    schoolName: "Zhejiang University",
    province: "Zhejiang",
    city: "Hangzhou",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "College of Computer Science",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Computing systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 28,
    recommendedExemption: 42,
    officialUrl: "https://example.com/zju/yanzhao",
    notes: "High recommended exemption sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "ustc-cs-081200-2026",
    year: 2026,
    schoolName: "University of Science and Technology of China",
    province: "Anhui",
    city: "Hefei",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Technology",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Theory and systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 30,
    recommendedExemption: 35,
    officialUrl: "https://example.com/ustc/yanzhao",
    notes: "Anhui 985 sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "hust-cs-085404-2026",
    year: 2026,
    schoolName: "Huazhong University of Science and Technology",
    province: "Hubei",
    city: "Wuhan",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Technology",
    majorCode: "085404",
    majorName: "Computer Technology",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Intelligent computing",
    examSubjects: {
      politics: "101",
      foreignLanguage: "204 English II",
      math: "302 Math II",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 55,
    recommendedExemption: 24,
    officialUrl: "https://example.com/hust/yanzhao",
    notes: "Large enrollment sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "whu-cs-081200-2026",
    year: 2026,
    schoolName: "Wuhan University",
    province: "Hubei",
    city: "Wuhan",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "School of Computer Science",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Software and data",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "933 Computer Fundamentals",
    },
    uses408: false,
    plannedEnrollment: 26,
    recommendedExemption: 20,
    officialUrl: "https://example.com/whu/yanzhao",
    notes: "Hubei non-408 sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "sysu-cs-085404-2026",
    year: 2026,
    schoolName: "Sun Yat-sen University",
    province: "Guangdong",
    city: "Guangzhou",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "School of Computer Science and Engineering",
    majorCode: "085404",
    majorName: "Computer Technology",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Computer application",
    examSubjects: {
      politics: "101",
      foreignLanguage: "204 English II",
      math: "302 Math II",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 44,
    recommendedExemption: 16,
    officialUrl: "https://example.com/sysu/yanzhao",
    notes: "Guangdong 408 sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "scut-cs-085404-2026",
    year: 2026,
    schoolName: "South China University of Technology",
    province: "Guangdong",
    city: "Guangzhou",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Engineering",
    majorCode: "085404",
    majorName: "Computer Technology",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Computer systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 38,
    recommendedExemption: 15,
    officialUrl: "https://example.com/scut/yanzhao",
    notes: "South China comparison sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "szu-soft-085405-2026",
    year: 2026,
    schoolName: "Shenzhen University",
    province: "Guangdong",
    city: "Shenzhen",
    schoolLevel: "double_first_class",
    schoolType: "comprehensive",
    collegeName: "College of Computer Science and Software Engineering",
    majorCode: "085405",
    majorName: "Software Engineering",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Software engineering",
    examSubjects: {
      politics: "101",
      foreignLanguage: "204 English II",
      math: "302 Math II",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 62,
    recommendedExemption: 10,
    officialUrl: "https://example.com/szu/yanzhao",
    notes: "Large professional enrollment sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "xjtu-cs-081200-2026",
    year: 2026,
    schoolName: "Xi'an Jiaotong University",
    province: "Shaanxi",
    city: "Xi'an",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "School of Computer Science and Technology",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Computer architecture",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 34,
    recommendedExemption: 18,
    officialUrl: "https://example.com/xjtu/yanzhao",
    notes: "Northwest 985 sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "uestc-cs-085404-2026",
    year: 2026,
    schoolName: "University of Electronic Science and Technology of China",
    province: "Sichuan",
    city: "Chengdu",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Engineering",
    majorCode: "085404",
    majorName: "Computer Technology",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Intelligent systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "204 English II",
      math: "302 Math II",
      professionalCourse: "820 Computer Fundamentals",
    },
    uses408: false,
    plannedEnrollment: 58,
    recommendedExemption: 20,
    officialUrl: "https://example.com/uestc/yanzhao",
    notes: "High-enrollment non-408 sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "scu-soft-085405-2026",
    year: 2026,
    schoolName: "Sichuan University",
    province: "Sichuan",
    city: "Chengdu",
    schoolLevel: "985",
    schoolType: "comprehensive",
    collegeName: "College of Software Engineering",
    majorCode: "085405",
    majorName: "Software Engineering",
    degreeType: "professional",
    studyMode: "full_time",
    researchDirection: "Software systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "204 English II",
      math: "302 Math II",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 40,
    recommendedExemption: 14,
    officialUrl: "https://example.com/scu/yanzhao",
    notes: "Chengdu 408 sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "dlut-cs-081200-2026",
    year: 2026,
    schoolName: "Dalian University of Technology",
    province: "Liaoning",
    city: "Dalian",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Technology",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Computer networks",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "408 Computer Science",
    },
    uses408: true,
    plannedEnrollment: 25,
    recommendedExemption: 12,
    officialUrl: "https://example.com/dlut/yanzhao",
    notes: "Northeast sample.",
    updatedAt: UPDATED_AT,
  },
  {
    id: "hit-cs-081200-2026",
    year: 2026,
    schoolName: "Harbin Institute of Technology",
    province: "Heilongjiang",
    city: "Harbin",
    schoolLevel: "985",
    schoolType: "science_engineering",
    collegeName: "School of Computer Science and Technology",
    majorCode: "081200",
    majorName: "Computer Science and Technology",
    degreeType: "academic",
    studyMode: "full_time",
    researchDirection: "Computer systems",
    examSubjects: {
      politics: "101",
      foreignLanguage: "201 English I",
      math: "301 Math I",
      professionalCourse: "854 Computer Basics",
    },
    uses408: false,
    plannedEnrollment: 32,
    recommendedExemption: 25,
    officialUrl: "https://example.com/hit/yanzhao",
    notes: "Non-408 northeast comparison sample.",
    updatedAt: UPDATED_AT,
  },
];
```

- [ ] **Step 6: Run sample data tests**

Run:

```powershell
npm test -- src/data/programs.test.ts
```

Expected: PASS.

- [ ] **Step 7: Commit data model**

Run:

```powershell
git add src/types/program.ts src/data/options.ts src/data/programs.ts src/data/programs.test.ts
git commit -m "feat: add admissions program sample data"
```

Expected: git creates one commit with types, metadata, and sample records.

## Task 3: Filtering, Sorting, Summary, And Selection Helpers

**Files:**
- Create: `src/lib/dashboard.ts`
- Create: `src/lib/dashboard.test.ts`

- [ ] **Step 1: Write helper tests**

Create `src/lib/dashboard.test.ts`:

```ts
import type { FilterState, ProgramRecord } from "../types/program";
import {
  canSelectProgram,
  compareProgramsBySort,
  DEFAULT_FILTERS,
  DEFAULT_SORT,
  filterPrograms,
  getAvailableFilterOptions,
  getSelectionMessage,
  summarizePrograms,
} from "./dashboard";

const baseProgram: ProgramRecord = {
  id: "base-081200-2026",
  year: 2026,
  schoolName: "Base University",
  province: "Beijing",
  city: "Beijing",
  schoolLevel: "211",
  schoolType: "science_engineering",
  collegeName: "Computer School",
  majorCode: "081200",
  majorName: "Computer Science and Technology",
  degreeType: "academic",
  studyMode: "full_time",
  researchDirection: "Systems",
  examSubjects: {
    politics: "101",
    foreignLanguage: "201 English I",
    math: "301 Math I",
    professionalCourse: "408 Computer Science",
  },
  uses408: true,
  plannedEnrollment: 20,
  recommendedExemption: 5,
  officialUrl: "https://example.com/base",
  notes: "base sample",
  updatedAt: "2026-06-15",
};

function program(overrides: Partial<ProgramRecord>): ProgramRecord {
  return { ...baseProgram, ...overrides };
}

describe("filterPrograms", () => {
  const programs = [
    program({ id: "a", schoolName: "Alpha University", province: "Beijing", uses408: true, plannedEnrollment: 30 }),
    program({ id: "b", schoolName: "Beta University", province: "Shanghai", uses408: false, plannedEnrollment: 8 }),
    program({ id: "c", schoolName: "Gamma Institute", province: "Guangdong", uses408: true, plannedEnrollment: 60, degreeType: "professional" }),
  ];

  it("filters by 408 usage and enrollment range", () => {
    const filters: FilterState = {
      ...DEFAULT_FILTERS,
      uses408: "yes",
      enrollmentMin: 20,
      enrollmentMax: 40,
    };

    expect(filterPrograms(programs, filters).map((item) => item.id)).toEqual(["a"]);
  });

  it("searches across school, province, major, subjects, and notes", () => {
    expect(filterPrograms(programs, { ...DEFAULT_FILTERS, query: "gamma" })).toHaveLength(1);
    expect(filterPrograms(programs, { ...DEFAULT_FILTERS, query: "408" })).toHaveLength(2);
    expect(filterPrograms(programs, { ...DEFAULT_FILTERS, query: "guangdong" })).toHaveLength(1);
  });
});

describe("summarizePrograms", () => {
  it("counts schools, programs, 408 records, and enrollment total", () => {
    const result = summarizePrograms([
      program({ id: "a", schoolName: "Alpha", uses408: true, plannedEnrollment: 10 }),
      program({ id: "b", schoolName: "Alpha", uses408: false, plannedEnrollment: 5 }),
      program({ id: "c", schoolName: "Beta", uses408: true, plannedEnrollment: 7 }),
    ]);

    expect(result).toEqual({
      schoolCount: 2,
      programCount: 3,
      uses408Count: 2,
      plannedEnrollmentTotal: 22,
    });
  });
});

describe("compareProgramsBySort", () => {
  it("sorts by enrollment descending", () => {
    const items = [
      program({ id: "small", plannedEnrollment: 5 }),
      program({ id: "large", plannedEnrollment: 50 }),
    ].sort((a, b) => compareProgramsBySort(a, b, DEFAULT_SORT));

    expect(items.map((item) => item.id)).toEqual(["large", "small"]);
  });
});

describe("selection helpers", () => {
  it("allows selecting up to four records", () => {
    expect(canSelectProgram(["a", "b", "c"], "d")).toBe(true);
    expect(canSelectProgram(["a", "b", "c", "d"], "e")).toBe(false);
    expect(canSelectProgram(["a", "b", "c", "d"], "c")).toBe(true);
  });

  it("explains compare readiness", () => {
    expect(getSelectionMessage(0)).toBe("Select at least 2 programs to compare.");
    expect(getSelectionMessage(1)).toBe("Select 1 more program to compare.");
    expect(getSelectionMessage(2)).toBe("Ready to compare 2 programs.");
    expect(getSelectionMessage(4)).toBe("Ready to compare 4 programs.");
  });
});

describe("getAvailableFilterOptions", () => {
  it("returns sorted option lists derived from programs", () => {
    const options = getAvailableFilterOptions([
      program({ id: "a", year: 2026, province: "Shanghai" }),
      program({ id: "b", year: 2025, province: "Beijing" }),
    ]);

    expect(options.years).toEqual([2026, 2025]);
    expect(options.provinces).toEqual(["Beijing", "Shanghai"]);
  });
});
```

- [ ] **Step 2: Run helper tests to verify they fail**

Run:

```powershell
npm test -- src/lib/dashboard.test.ts
```

Expected: FAIL because `src/lib/dashboard.ts` does not exist.

- [ ] **Step 3: Implement dashboard helpers**

Create `src/lib/dashboard.ts`:

```ts
import { SCHOOL_LEVEL_ORDER } from "../data/options";
import type {
  FilterState,
  ProgramRecord,
  SortState,
  SummaryStats,
} from "../types/program";

export const DEFAULT_FILTERS: FilterState = {
  year: "all",
  province: "all",
  schoolLevel: "all",
  schoolType: "all",
  uses408: "all",
  degreeType: "all",
  studyMode: "all",
  enrollmentMin: 0,
  enrollmentMax: 100,
  query: "",
};

export const DEFAULT_SORT: SortState = {
  key: "plannedEnrollment",
  direction: "desc",
};

export function normalizeSearch(value: string): string {
  return value.trim().toLocaleLowerCase();
}

function programSearchText(program: ProgramRecord): string {
  return [
    program.schoolName,
    program.province,
    program.city,
    program.collegeName,
    program.majorCode,
    program.majorName,
    program.researchDirection,
    program.examSubjects.politics,
    program.examSubjects.foreignLanguage,
    program.examSubjects.math,
    program.examSubjects.professionalCourse,
    program.notes,
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

export function filterPrograms(
  programs: ProgramRecord[],
  filters: FilterState,
): ProgramRecord[] {
  const query = normalizeSearch(filters.query);

  return programs.filter((program) => {
    if (filters.year !== "all" && program.year !== filters.year) return false;
    if (filters.province !== "all" && program.province !== filters.province) return false;
    if (filters.schoolLevel !== "all" && program.schoolLevel !== filters.schoolLevel) return false;
    if (filters.schoolType !== "all" && program.schoolType !== filters.schoolType) return false;
    if (filters.uses408 === "yes" && !program.uses408) return false;
    if (filters.uses408 === "no" && program.uses408) return false;
    if (filters.degreeType !== "all" && program.degreeType !== filters.degreeType) return false;
    if (filters.studyMode !== "all" && program.studyMode !== filters.studyMode) return false;
    if (program.plannedEnrollment < filters.enrollmentMin) return false;
    if (program.plannedEnrollment > filters.enrollmentMax) return false;
    if (query && !programSearchText(program).includes(query)) return false;
    return true;
  });
}

export function summarizePrograms(programs: ProgramRecord[]): SummaryStats {
  return {
    schoolCount: new Set(programs.map((program) => program.schoolName)).size,
    programCount: programs.length,
    uses408Count: programs.filter((program) => program.uses408).length,
    plannedEnrollmentTotal: programs.reduce(
      (total, program) => total + program.plannedEnrollment,
      0,
    ),
  };
}

export function compareProgramsBySort(
  a: ProgramRecord,
  b: ProgramRecord,
  sort: SortState,
): number {
  const direction = sort.direction === "asc" ? 1 : -1;

  switch (sort.key) {
    case "plannedEnrollment":
      return (a.plannedEnrollment - b.plannedEnrollment) * direction;
    case "schoolLevel":
      return (SCHOOL_LEVEL_ORDER[a.schoolLevel] - SCHOOL_LEVEL_ORDER[b.schoolLevel]) * direction;
    case "location":
      return `${a.province}${a.city}`.localeCompare(`${b.province}${b.city}`) * direction;
    case "schoolName":
      return a.schoolName.localeCompare(b.schoolName) * direction;
    case "majorCode":
      return a.majorCode.localeCompare(b.majorCode) * direction;
    default:
      return 0;
  }
}

export function sortPrograms(
  programs: ProgramRecord[],
  sort: SortState,
): ProgramRecord[] {
  return [...programs].sort((a, b) => compareProgramsBySort(a, b, sort));
}

export function canSelectProgram(
  selectedIds: string[],
  programId: string,
): boolean {
  return selectedIds.includes(programId) || selectedIds.length < 4;
}

export function getSelectionMessage(selectedCount: number): string {
  if (selectedCount === 0) return "Select at least 2 programs to compare.";
  if (selectedCount === 1) return "Select 1 more program to compare.";
  if (selectedCount <= 4) return `Ready to compare ${selectedCount} programs.`;
  return "Only 4 programs can be compared at once.";
}

export function getAvailableFilterOptions(programs: ProgramRecord[]) {
  return {
    years: [...new Set(programs.map((program) => program.year))].sort((a, b) => b - a),
    provinces: [...new Set(programs.map((program) => program.province))].sort(),
    schoolLevels: [...new Set(programs.map((program) => program.schoolLevel))],
    schoolTypes: [...new Set(programs.map((program) => program.schoolType))],
    degreeTypes: [...new Set(programs.map((program) => program.degreeType))],
    studyModes: [...new Set(programs.map((program) => program.studyMode))],
  };
}
```

- [ ] **Step 4: Run helper tests**

Run:

```powershell
npm test -- src/lib/dashboard.test.ts
```

Expected: PASS.

- [ ] **Step 5: Run full automated checks**

Run:

```powershell
npm test
npm run build
```

Expected: both commands exit 0.

- [ ] **Step 6: Commit helper logic**

Run:

```powershell
git add src/lib/dashboard.ts src/lib/dashboard.test.ts
git commit -m "feat: add dashboard data helpers"
```

Expected: git creates one commit with helper logic and tests.

## Task 4: Filters, Summary, And App Composition

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/App.test.tsx`
- Create: `src/components/FilterPanel.tsx`
- Create: `src/components/SummaryStats.tsx`
- Create: `src/components/EmptyState.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Replace smoke test with dashboard interaction tests**

Replace `src/App.test.tsx` with:

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App dashboard", () => {
  it("renders summary metrics from sample data", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /408 admissions dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/matched schools/i)).toBeInTheDocument();
    expect(screen.getByText(/matched programs/i)).toBeInTheDocument();
    expect(screen.getByText(/408 programs/i)).toBeInTheDocument();
  });

  it("filters by 408-only toggle", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText(/professional course/i), "yes");

    expect(screen.getByText(/showing 408 programs only/i)).toBeInTheDocument();
  });

  it("shows an empty state for an unmatched search", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/search programs/i), "no-school-has-this-name");

    expect(screen.getByText(/no matching programs/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```powershell
npm test -- src/App.test.tsx
```

Expected: FAIL because dashboard components do not exist yet.

- [ ] **Step 3: Add empty state component**

Create `src/components/EmptyState.tsx`:

```tsx
interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <section className="empty-state" aria-live="polite">
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}
```

- [ ] **Step 4: Add summary stats component**

Create `src/components/SummaryStats.tsx`:

```tsx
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
```

- [ ] **Step 5: Add filter panel component**

Create `src/components/FilterPanel.tsx`:

```tsx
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
```

- [ ] **Step 6: Compose filters and summary in App**

Replace `src/App.tsx` with:

```tsx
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
```

- [ ] **Step 7: Add layout styles**

Append to `src/styles.css`:

```css
.app-layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  min-height: 100vh;
}

.filter-panel {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  border-right: 1px solid #dbe3ef;
  background: #ffffff;
  padding: 24px;
}

.panel-heading,
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.filter-panel h2,
.page-header h1,
.table-shell h2,
.empty-state h2 {
  margin: 0;
}

.filter-panel label {
  display: grid;
  gap: 6px;
  margin-top: 16px;
  color: #334155;
  font-size: 0.9rem;
  font-weight: 650;
}

.filter-panel input,
.filter-panel select {
  width: 100%;
  min-height: 42px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #ffffff;
  color: #172033;
  padding: 8px 10px;
}

.filter-panel input:focus,
.filter-panel select:focus,
button:focus-visible {
  outline: 3px solid #a7f3d0;
  outline-offset: 2px;
}

.range-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.text-button {
  border: 0;
  background: transparent;
  color: #047857;
  font-weight: 700;
}

.dashboard-main {
  min-width: 0;
  padding: 32px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #047857;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 24px 0;
}

.summary-card,
.table-shell,
.empty-state {
  border: 1px solid #dbe3ef;
  border-radius: 8px;
  background: #ffffff;
  padding: 18px;
}

.summary-card {
  display: grid;
  gap: 8px;
}

.summary-card span {
  color: #64748b;
  font-size: 0.88rem;
  font-weight: 650;
}

.summary-card strong {
  color: #0f766e;
  font-size: 2rem;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

@media (max-width: 860px) {
  .app-layout {
    grid-template-columns: 1fr;
  }

  .filter-panel {
    position: static;
    height: auto;
    border-right: 0;
    border-bottom: 1px solid #dbe3ef;
  }

  .dashboard-main {
    padding: 20px;
  }

  .summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .summary-grid,
  .range-row {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 8: Run component checks**

Run:

```powershell
npm test -- src/App.test.tsx
npm run build
```

Expected: both commands exit 0.

- [ ] **Step 9: Commit filter and summary UI**

Run:

```powershell
git add src/App.tsx src/App.test.tsx src/components/EmptyState.tsx src/components/FilterPanel.tsx src/components/SummaryStats.tsx src/styles.css
git commit -m "feat: add filterable dashboard summary"
```

Expected: git creates one commit with the first usable dashboard screen.

## Task 5: Sortable Program Table And Row Selection

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/App.test.tsx`
- Create: `src/components/ProgramTable.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Add table behavior tests**

Add these tests to `src/App.test.tsx`:

```tsx
  it("selects programs from the results table", async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstSelection = screen.getAllByRole("checkbox", { name: /select/i })[0];
    await user.click(firstSelection);

    expect(screen.getByText(/1 selected/i)).toBeInTheDocument();
  });

  it("sorts table rows by school name", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText(/sort results/i), "schoolName:asc");

    expect(screen.getByText(/sorted by school name/i)).toBeInTheDocument();
  });
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```powershell
npm test -- src/App.test.tsx
```

Expected: FAIL because the table and selection UI are not implemented.

- [ ] **Step 3: Add program table component**

Create `src/components/ProgramTable.tsx`:

```tsx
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

const SORT_OPTIONS: Array<{ value: `${SortState["key"]}:${SortState["direction"]}`; label: string; sort: SortState }> = [
  { value: "plannedEnrollment:desc", label: "Enrollment high to low", sort: { key: "plannedEnrollment", direction: "desc" } },
  { value: "plannedEnrollment:asc", label: "Enrollment low to high", sort: { key: "plannedEnrollment", direction: "asc" } },
  { value: "schoolName:asc", label: "School name", sort: { key: "schoolName", direction: "asc" } },
  { value: "majorCode:asc", label: "Major code", sort: { key: "majorCode", direction: "asc" } },
  { value: "location:asc", label: "Location", sort: { key: "location", direction: "asc" } },
  { value: "schoolLevel:asc", label: "School level", sort: { key: "schoolLevel", direction: "asc" } },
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
              const option = SORT_OPTIONS.find((item) => item.value === event.target.value);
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
        Sorted by {SORT_OPTIONS.find((option) => option.value === sortValue(sort))?.label.toLowerCase()}.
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
                  <td>{program.province} / {program.city}</td>
                  <td>{SCHOOL_LEVEL_LABELS[program.schoolLevel]}</td>
                  <td>
                    <strong>{program.collegeName}</strong>
                    <span>{program.majorCode} {program.majorName}</span>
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
                              <a href={program.officialUrl} target="_blank" rel="noreferrer">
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
```

- [ ] **Step 4: Wire table into App**

Replace `src/App.tsx` with:

```tsx
import { useMemo, useState } from "react";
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

  const filterOptions = useMemo(() => getAvailableFilterOptions(PROGRAMS), []);
  const filteredPrograms = useMemo(
    () => sortPrograms(filterPrograms(PROGRAMS, filters), sort),
    [filters, sort],
  );
  const stats = useMemo(() => summarizePrograms(filteredPrograms), [filteredPrograms]);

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

  return (
    <div className="app-layout">
      <FilterPanel
        filters={filters}
        options={filterOptions}
        onChange={setFilters}
        onReset={() => {
          setFilters(DEFAULT_FILTERS);
          setSelectedIds([]);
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

        {filteredPrograms.length === 0 ? (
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
      </main>
    </div>
  );
}
```

- [ ] **Step 5: Add table styles**

Append to `src/styles.css`:

```css
.table-toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 8px;
}

.sort-control {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #334155;
  font-size: 0.9rem;
  font-weight: 700;
}

.sort-control select {
  min-height: 40px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 6px 10px;
}

.sort-status {
  color: #64748b;
  font-size: 0.9rem;
}

.table-scroll {
  overflow-x: auto;
}

table {
  width: 100%;
  min-width: 980px;
  border-collapse: collapse;
}

th,
td {
  border-bottom: 1px solid #e2e8f0;
  padding: 12px 10px;
  text-align: left;
  vertical-align: top;
}

th {
  color: #475569;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
}

td span {
  display: block;
  margin-top: 4px;
  color: #64748b;
  font-size: 0.86rem;
}

.selected-row {
  background: #ecfdf5;
}

.numeric {
  font-variant-numeric: tabular-nums;
  font-weight: 800;
}

.pill {
  display: inline-flex;
  width: fit-content;
  border-radius: 999px;
  padding: 3px 8px;
  font-size: 0.78rem;
  font-weight: 800;
}

.pill-green {
  background: #d1fae5;
  color: #065f46;
}

.pill-gray {
  background: #e2e8f0;
  color: #334155;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  min-width: 360px;
}

.details-grid dt {
  color: #64748b;
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
}

.details-grid dd {
  margin: 3px 0 0;
}

.details-grid a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #0369a1;
  font-weight: 700;
}
```

- [ ] **Step 6: Run checks**

Run:

```powershell
npm test -- src/App.test.tsx
npm run build
```

Expected: both commands exit 0.

- [ ] **Step 7: Commit table UI**

Run:

```powershell
git add src/App.tsx src/App.test.tsx src/components/ProgramTable.tsx src/styles.css
git commit -m "feat: add selectable program table"
```

Expected: git creates one commit with table sorting and row selection.

## Task 6: Compare Bar And Compare View

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/App.test.tsx`
- Create: `src/components/CompareBar.tsx`
- Create: `src/components/CompareView.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Add compare flow tests**

Add these tests to `src/App.test.tsx`:

```tsx
  it("opens comparison after selecting two programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    const checkboxes = screen.getAllByRole("checkbox", { name: /select/i });
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);
    await user.click(screen.getByRole("button", { name: /compare selected programs/i }));

    expect(screen.getByRole("heading", { name: /program comparison/i })).toBeInTheDocument();
    expect(screen.getByText(/school information/i)).toBeInTheDocument();
    expect(screen.getByText(/enrollment/i)).toBeInTheDocument();
  });

  it("prevents comparing fewer than two programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole("checkbox", { name: /select/i })[0]);

    expect(screen.getByRole("button", { name: /compare selected programs/i })).toBeDisabled();
    expect(screen.getByText(/select 1 more program/i)).toBeInTheDocument();
  });
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```powershell
npm test -- src/App.test.tsx
```

Expected: FAIL because compare components are not implemented.

- [ ] **Step 3: Add compare bar**

Create `src/components/CompareBar.tsx`:

```tsx
import { GitCompare, X } from "lucide-react";
import { getSelectionMessage } from "../lib/dashboard";
import type { ProgramRecord } from "../types/program";

interface CompareBarProps {
  selectedPrograms: ProgramRecord[];
  onCompare: () => void;
  onClear: () => void;
  onRemove: (programId: string) => void;
}

export function CompareBar({
  selectedPrograms,
  onCompare,
  onClear,
  onRemove,
}: CompareBarProps) {
  const canCompare = selectedPrograms.length >= 2;

  return (
    <aside className="compare-bar" aria-label="Selected programs">
      <div>
        <strong>{selectedPrograms.length} selected</strong>
        <p>{getSelectionMessage(selectedPrograms.length)}</p>
      </div>

      <div className="selected-chips" aria-label="Selected program list">
        {selectedPrograms.map((program) => (
          <span className="selected-chip" key={program.id}>
            {program.schoolName} / {program.majorCode}
            <button
              aria-label={`Remove ${program.schoolName} ${program.majorName}`}
              type="button"
              onClick={() => onRemove(program.id)}
            >
              <X aria-hidden="true" size={14} />
            </button>
          </span>
        ))}
      </div>

      <div className="compare-actions">
        <button className="text-button" type="button" onClick={onClear}>
          Clear
        </button>
        <button
          className="primary-button"
          disabled={!canCompare}
          type="button"
          onClick={onCompare}
        >
          <GitCompare aria-hidden="true" size={18} />
          Compare selected programs
        </button>
      </div>
    </aside>
  );
}
```

- [ ] **Step 4: Add compare view**

Create `src/components/CompareView.tsx`:

```tsx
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
    row("Recommended exemption", programs.map((program) => String(program.recommendedExemption ?? "Unknown"))),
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
        <button className="icon-button" aria-label="Close comparison" type="button" onClick={onClose}>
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
            <tr className="group-row"><th scope="row" colSpan={programs.length + 1}>School information</th></tr>
            {renderRows(schoolRows, programs)}
            <tr className="group-row"><th scope="row" colSpan={programs.length + 1}>Program information</th></tr>
            {renderRows(programRows, programs)}
            <tr className="group-row"><th scope="row" colSpan={programs.length + 1}>Exam subjects</th></tr>
            {renderRows(examRows, programs)}
            <tr className="group-row"><th scope="row" colSpan={programs.length + 1}>Enrollment</th></tr>
            {renderRows(enrollmentRows, programs)}
            <tr className="group-row"><th scope="row" colSpan={programs.length + 1}>Source</th></tr>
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
```

- [ ] **Step 5: Wire compare flow into App**

Replace `src/App.tsx` with:

```tsx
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
    () => selectedIds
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
```

- [ ] **Step 6: Add compare styles**

Append to `src/styles.css`:

```css
.compare-bar {
  position: sticky;
  bottom: 16px;
  z-index: 20;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 16px;
  align-items: center;
  margin-top: 24px;
  border: 1px solid #99f6e4;
  border-radius: 8px;
  background: #f0fdfa;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.14);
  padding: 14px;
}

.compare-bar p {
  margin: 4px 0 0;
  color: #475569;
}

.selected-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.selected-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #99f6e4;
  border-radius: 999px;
  background: #ffffff;
  padding: 6px 8px;
  font-size: 0.86rem;
  font-weight: 700;
}

.selected-chip button,
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  min-height: 36px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #ffffff;
  color: #334155;
}

.compare-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.primary-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  border: 0;
  border-radius: 8px;
  background: #0f766e;
  color: #ffffff;
  padding: 8px 14px;
  font-weight: 800;
}

.primary-button:disabled {
  cursor: not-allowed;
  background: #94a3b8;
}

.compare-view {
  border: 1px solid #dbe3ef;
  border-radius: 8px;
  background: #ffffff;
  padding: 18px;
}

.compare-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.compare-scroll {
  overflow-x: auto;
}

.compare-table {
  min-width: 760px;
}

.compare-table th span {
  display: block;
  margin-top: 4px;
  color: #64748b;
  font-size: 0.78rem;
}

.group-row th {
  background: #f1f5f9;
  color: #0f766e;
}

.difference-row td,
.difference-row th {
  background: #fffbeb;
}

@media (max-width: 860px) {
  .compare-bar {
    grid-template-columns: 1fr;
  }

  .compare-actions {
    justify-content: space-between;
  }
}
```

- [ ] **Step 7: Run checks**

Run:

```powershell
npm test -- src/App.test.tsx
npm run build
```

Expected: both commands exit 0.

- [ ] **Step 8: Commit compare flow**

Run:

```powershell
git add src/App.tsx src/App.test.tsx src/components/CompareBar.tsx src/components/CompareView.tsx src/styles.css
git commit -m "feat: add program comparison flow"
```

Expected: git creates one commit with compare bar and compare view.

## Task 7: Responsive Polish, Guardrails, And Full Verification

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/CompareBar.tsx`
- Modify: `src/styles.css`
- Create: `docs/superpowers/checks/2026-06-15-408-dashboard-verification.md`

- [ ] **Step 1: Add max-selection guardrail test**

Add this test to `src/App.test.tsx`:

```tsx
  it("keeps the comparison selection capped at four programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    const checkboxes = screen.getAllByRole("checkbox", { name: /select/i });
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);
    await user.click(checkboxes[2]);
    await user.click(checkboxes[3]);
    await user.click(checkboxes[4]);

    expect(screen.getByText(/4 selected/i)).toBeInTheDocument();
    expect(screen.getByText(/ready to compare 4 programs/i)).toBeInTheDocument();
  });
```

- [ ] **Step 2: Run tests**

Run:

```powershell
npm test -- src/App.test.tsx
```

Expected: PASS because `canSelectProgram` already blocks a fifth selected id.

- [ ] **Step 3: Add final responsive refinements**

Append to `src/styles.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 640px) {
  .filter-panel {
    padding: 18px;
  }

  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .summary-card strong {
    font-size: 1.65rem;
  }

  .table-toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .sort-control {
    align-items: flex-start;
    flex-direction: column;
  }

  .sort-control select {
    width: 100%;
  }

  .compare-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .primary-button,
  .text-button {
    justify-content: center;
    min-height: 44px;
  }
}
```

- [ ] **Step 4: Run full automated verification**

Run:

```powershell
npm test
npm run build
```

Expected: all tests pass and the production build succeeds.

- [ ] **Step 5: Start local dev server**

Run:

```powershell
npm run dev
```

Expected: Vite prints a local URL such as `http://127.0.0.1:5173/`. Keep this process running while doing browser checks.

- [ ] **Step 6: Perform manual browser checks**

Use the in-app browser or Playwright to open the Vite URL and verify:

- Desktop layout shows a left filter panel and main dashboard.
- Mobile width around 375px has no horizontal page overflow outside table scroll areas.
- Selecting `408 only` changes visible rows and summary metrics.
- Searching `Shenzhen` leaves the Shenzhen sample visible.
- Selecting two rows shows compare bar and opens the comparison view.
- Selecting five rows still leaves only four selected.
- Search text `no-school-has-this-name` shows the no-result empty state.

- [ ] **Step 7: Save verification notes**

Create `docs/superpowers/checks/2026-06-15-408-dashboard-verification.md`:

```markdown
# 408 Dashboard Verification

Date: 2026-06-15

## Automated

- `npm test`: PASS
- `npm run build`: PASS

## Manual Browser Checks

- Desktop dashboard layout: PASS
- Mobile layout at approximately 375px: PASS
- 408-only filtering: PASS
- Search by Shenzhen: PASS
- Select two rows and open comparison: PASS
- Selection cap at four programs: PASS
- No-result empty state: PASS

## Notes

The first version uses sample records. Official links use sample URLs and should be replaced during the real data collection workflow.
```

- [ ] **Step 8: Commit polish and verification**

Run:

```powershell
git add src/App.test.tsx src/components/CompareBar.tsx src/styles.css docs/superpowers/checks/2026-06-15-408-dashboard-verification.md
git commit -m "test: verify 408 dashboard interactions"
```

Expected: git creates one commit with final tests, polish, and verification notes.

## Final Delivery

- [ ] **Step 1: Confirm repository status**

Run:

```powershell
git status --short
```

Expected: no uncommitted tracked changes. Untracked local runtime files such as `.superpowers/` are ignored.

- [ ] **Step 2: Provide user-facing run instructions**

Report:

```text
Run `npm install` once, then `npm run dev`, and open the Vite URL printed in the terminal.
```

- [ ] **Step 3: Summarize completed scope**

Report:

```text
The first version includes local sample data, filters, summary metrics, sortable program table, 2-4 program comparison, empty states, responsive layout, tests, and verification notes.
```

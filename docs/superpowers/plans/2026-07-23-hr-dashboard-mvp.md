# C-Level 월간 HR 대시보드 MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local, single-page HR dashboard MVP using the approved synthetic SAP HR data.

**Architecture:** Store all mock records and dashboard aggregation helpers in one ESM data module. Render one client-side React page that changes the displayed snapshot when the user selects a month. Keep visual styling in one focused stylesheet.

**Tech Stack:** Next 16, React 19, TypeScript page component, CSS, Node built-in test runner.

## Global Constraints

- Use synthetic record IDs only; never add names, contact details, customer data, or sensitive reasons.
- Support April, May, and June 2026 month-end snapshots.
- Treat SAP data as the source for all counts; derive the adjusted headcount only from the explicit long-leave review result.
- Keep the project local-only.

---

### Task 1: Create deterministic HR data and calculations

**Files:**
- Create: `tests/hr-dashboard-data.test.mjs`
- Create: `app/data/hr-dashboard-data.js`

**Interfaces:**
- Produces: `dashboardSnapshots`, `organizationUnits`, `organizationTree`, `movementEvents`, `reviewItems`, and `getDashboardSnapshot(month)`.

- [ ] **Step 1: Write the failing test**

```js
import test from "node:test";
import assert from "node:assert/strict";
import { getDashboardSnapshot } from "../app/data/hr-dashboard-data.js";

test("June snapshot excludes only reviewed long-leave records", () => {
  const june = getDashboardSnapshot("2026-06-30");
  assert.equal(june.rawHeadcount, 200);
  assert.equal(june.adjustedHeadcount, 196);
  assert.equal(june.totalTo, 210);
  assert.equal(june.headcountGap, -14);
});
```

- [ ] **Step 2: Run the test and verify that it fails**

Run: `node --test tests/hr-dashboard-data.test.mjs`

Expected: `ERR_MODULE_NOT_FOUND` for `app/data/hr-dashboard-data.js`.

- [ ] **Step 3: Implement the data module**

Implement the exported data and `getDashboardSnapshot` function so the June calculation returns 200 raw records, 196 adjusted records, a TO of 210, and a gap of -14.

- [ ] **Step 4: Run the test and verify that it passes**

Run: `node --test tests/hr-dashboard-data.test.mjs`

Expected: one passing test.

### Task 2: Render the monthly dashboard

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `getDashboardSnapshot`, `organizationTree`, `movementEvents`, and `reviewItems` from `app/data/hr-dashboard-data.js`.
- Produces: a responsive page with a month selector, summary metrics, organization table, organization tree, movements, and review items.

- [ ] **Step 1: Replace the loading preview**

Use a client component with `useState("2026-06-30")`. Read the chosen snapshot through `getDashboardSnapshot` and render the approved HR metrics and lists.

- [ ] **Step 2: Apply the dashboard styling**

Create a clear high-information layout with a dark executive header, compact metric cards, responsive data panels, and status badges.

- [ ] **Step 3: Update metadata**

Set the document title to `월간 HR 리포트 | MVP` and remove starter preview metadata.

- [ ] **Step 4: Build the application**

Run: `npm run build`

Expected: successful production build.

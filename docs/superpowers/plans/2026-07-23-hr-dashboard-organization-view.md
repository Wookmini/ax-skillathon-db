# HR Dashboard Organization View Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the static HR dashboard so executive capacity reporting and organization detail are separate views.

**Architecture:** Keep `public/dashboard.html` as a dependency-free local dashboard. Render the overview and organization views from the existing synthetic data, preserving data privacy with synthetic record IDs and storing editable values in browser-local state only.

**Tech Stack:** HTML, CSS, browser JavaScript, Node built-in test runner.

## Global Constraints

- Display synthetic record IDs only; do not display names or sensitive HR reasons.
- Keep long-leave logic in the aggregate headcount calculation, not as a standalone panel.
- Display organization names as of the selected snapshot month.

---

### Task 1: Validate the revised surface

**Files:**
- Create: `tests/dashboard-layout.test.mjs`
- Modify: `public/dashboard.html`

**Interfaces:**
- Produces: tab identifiers, entry/exit/remarks headers, and a member-list class used by the static page.

- [ ] **Step 1: Write the failing test**

```js
assert.match(page, /data-tab="organization"/);
assert.match(page, /입사/);
assert.match(page, /퇴사/);
assert.match(page, /비고/);
assert.match(page, /member-list/);
assert.doesNotMatch(page, /PEOPLE TEAM CHECK/);
```

- [ ] **Step 2: Run the test and verify that it fails**

Run: `node --test tests/dashboard-layout.test.mjs`

Expected: missing organization-tab marker or legacy long-leave panel failure.

- [ ] **Step 3: Implement the tabbed layout**

Render `현황 요약` and `조직 및 역할` tabs. Add entry, exit, and remarks fields to each organization row, and render the organization tree with synthetic member IDs and detailed role descriptions.

- [ ] **Step 4: Run the test and verify that it passes**

Run: `node --test tests/dashboard-layout.test.mjs`

Expected: one passing test.

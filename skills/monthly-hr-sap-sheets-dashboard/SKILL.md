---
name: monthly-hr-sap-sheets-dashboard
description: Use when SAP HR Excel exports must be converted into a month-end Google Sheets ledger and a C-Level HR dashboard, including dummy-data setup, Drive-folder import automation, monthly snapshots, organization history, or People Team review.
---

# Monthly HR SAP Sheets Dashboard

Use SAP as the sole source of truth. Use synthetic IDs in samples; never create or expose personal data, customer data, or confidential company information.

## Workflow

1. Confirm the month-end snapshot and next-month first-day publication.
2. Validate the SAP workbook columns: snapshot date, ID, employment status, leave type, organization, job, and hire date.
3. Preserve historical organization names; apply changes only from the effective month.
4. Convert the validated workbook to native Google Sheets and maintain raw data, organization standards, movements, long-leave review, and monthly organization-status tabs.
5. Calculate `현원 = SAP 재직·휴직 - 검토완료 장기휴직 제외`, `TO 대비 = 현원 - TO`, and `비율 = 현원 / TO`.
6. Keep long-leave review in the controlled ledger; do not expose it on the executive dashboard.
7. Render the dashboard from the Sheets ledger API/export. Show month selection, organization/role tree, synthetic IDs, entry/exit values, and remarks.

## Automation

Set `SOURCE_FOLDER_ID` and `MASTER_SPREADSHEET_ID` in Apps Script Properties. Copy `scripts/Code.gs` to Apps Script, enable Advanced Drive Service, authorize, and run `createMonthlyTrigger()` once.

## Publishing checks

- Reconcile imported rows to the SAP export.
- Confirm each team has TO, headcount, gap, rate, entry, exit, and remarks.
- Do not exclude a long leave until People Team review is recorded.
- Limit viewer access to People Team and C-Level users.

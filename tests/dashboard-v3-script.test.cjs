const test = require("node:test");
const assert = require("node:assert/strict");

test("corrected dashboard page parses and contains the requested organization controls", () => {
  const { dashboardV3Html } = require("../public/dashboard-v3-page.cjs");
  const page = dashboardV3Html();

  assert.doesNotThrow(() => new Function(page.match(/<script>([\s\S]*?)<\/script>/)[1]));
  assert.match(page, /data-tab="organization"/);
  assert.match(page, /member-list/);
  assert.match(page, /입사/);
  assert.match(page, /퇴사/);
  assert.match(page, /비고/);
});

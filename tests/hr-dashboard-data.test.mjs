import test from "node:test";
import assert from "node:assert/strict";
import { getDashboardSnapshot } from "../app/data/hr-dashboard-data.js";

test("June snapshot excludes only reviewed long-leave records", () => {
  const june = getDashboardSnapshot("2026-06-30");

  assert.equal(june.rawHeadcount, 200);
  assert.equal(june.adjustedHeadcount, 196);
  assert.equal(june.totalTo, 210);
  assert.equal(june.headcountGap, -14);
  assert.equal(june.toRate, 93.3);
});

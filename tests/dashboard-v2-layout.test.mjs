import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("revised dashboard provides organization tab, editable capacity columns, and member lists", async () => {
  const page = await readFile(new URL("../public/dashboard-v2.html", import.meta.url), "utf8");

  assert.match(page, /data-tab="organization"/);
  assert.match(page, /입사/);
  assert.match(page, /퇴사/);
  assert.match(page, /비고/);
  assert.match(page, /member-list/);
  assert.doesNotMatch(page, /PEOPLE TEAM CHECK/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("revised dashboard script parses", async () => {
  const page = await readFile(new URL("../public/dashboard-v2.html", import.meta.url), "utf8");
  const script = page.match(/<script>([\s\S]*?)<\/script>/)?.[1];

  assert.ok(script, "dashboard script is present");
  assert.doesNotThrow(() => new Function(script));
});

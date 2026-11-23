import test from "node:test";
import assert from "node:assert/strict";
import { renderJson } from "../src/json.js";

test("preserves commit order in machine-readable output", () => {
  assert.deepEqual(JSON.parse(renderJson(["fix: preserve UTF-8", "feat: add previews"])), [
    { section: "Fixes", title: "preserve UTF-8" },
    { section: "Features", title: "add previews" },
  ]);
});

import test from "node:test";
import assert from "node:assert/strict";
import { markdown } from "../src/format.js";

test("empty releases produce no Markdown", () => {
  assert.equal(markdown([]), "");
});

test("lists each change", () => {
  assert.equal(markdown(["Add preview"]), "- Add preview");
});

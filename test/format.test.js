import test from "node:test";
import assert from "node:assert/strict";
import { markdown } from "../src/format.js";

test("empty releases produce no Markdown", () => {
  assert.equal(markdown([]), "");
});

test("lists each change", () => {
  assert.equal(markdown(["Add preview"]), "## Other changes\n\n- Add preview");
});

test("groups features before scoped fixes", () => {
  assert.equal(markdown(["fix(cli): keep Unicode", "feat: add preview"]),
    "## Features\n\n- add preview\n\n## Fixes\n\n- cli: keep Unicode");
});

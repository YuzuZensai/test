#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { markdown } from "../src/format.js";

import { renderJson } from "../src/json.js";

const args = process.argv.slice(2);
const json = args.includes("--json");
const ranges = args.filter((arg) => arg !== "--json");
const range = ranges[0] ?? "HEAD";
if (range.startsWith("-") || ranges.length > 1) {
  console.error("Usage: branch-notes [--json] [revision-range]");
  process.exit(2);
}
const log = execFileSync("git", ["log", "--no-merges", "--format=%s", range, "--"], { encoding: "utf8" });
const subjects = log.trim().split("\n").filter(Boolean);
const notes = json ? renderJson(subjects) : markdown(subjects);
if (notes) console.log(notes);

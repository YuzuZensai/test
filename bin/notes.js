#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { markdown } from "../src/format.js";

const range = process.argv[2] ?? "HEAD";
if (range.startsWith("-") || process.argv.length > 3) {
  console.error("Usage: branch-notes [revision-range]");
  process.exit(2);
}
const log = execFileSync("git", ["log", "--no-merges", "--format=%s", range, "--"], { encoding: "utf8" });
const subjects = log.trim().split("\n").filter(Boolean);
const notes = markdown(subjects);
if (notes) console.log(notes);

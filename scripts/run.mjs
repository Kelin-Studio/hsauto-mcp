#!/usr/bin/env node
// Run one free tool from the command line: node scripts/run.mjs <tool> '<json arguments>'
import { runTool, TOOLS } from "../src/registry.js";
import { ToolError } from "../src/lib.js";

const [name, json = "{}"] = process.argv.slice(2);
if (!name) {
  console.error(`Usage: node scripts/run.mjs <tool> '<json>'\nTools: ${TOOLS.map((t) => t.name).join(", ")}`);
  process.exit(2);
}
try {
  console.log(JSON.stringify(runTool(name, JSON.parse(json)), null, 2));
} catch (e) {
  console.error(e instanceof ToolError ? e.message : `Error: ${e.message}`);
  process.exit(1);
}

import test from "node:test";
import assert from "node:assert/strict";
import { explain } from "../src/tools/incoterms-explain.js";
import { ToolError } from "../src/lib.js";

test("all eleven rules come back when no code is given", () => {
  assert.equal(explain().rules.length, 11);
});

test("a code is case insensitive", () => {
  assert.equal(explain("fob").code, "FOB");
});

test("an unknown rule is a ToolError that lists the valid ones", () => {
  assert.throws(() => explain("XYZ"), (e) => e instanceof ToolError && /FOB/.test(e.message));
});

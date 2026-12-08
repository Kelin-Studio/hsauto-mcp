import test from "node:test";
import assert from "node:assert/strict";
import { lookup } from "../src/tools/hs-code-helper.js";

test("plain words find the right heading first", () => {
  assert.equal(lookup({ query: "brake pad" }).matches[0].code, "8708.30");
  assert.equal(lookup({ query: "tipper" }).matches[0].code, "8704");
  assert.equal(lookup({ query: "clutch plate" }).matches[0].code, "8708.93");
});

test("a 4 digit code returns the heading and its listed subheadings", () => {
  const codes = lookup({ code: "8708" }).matches.map((m) => m.code);
  assert.ok(codes.includes("8708") && codes.includes("8708.30"));
});

test("a 6 digit code returns its own row and its parent heading", () => {
  const codes = lookup({ code: "8708.30" }).matches.map((m) => m.code);
  assert.deepEqual(codes.sort(), ["8708", "8708.30"]);
});

test("no row carries a duty or tax figure", () => {
  const out = JSON.stringify(lookup({ query: "truck" }));
  assert.ok(!/\d+\s?%/.test(out));
});

test("unknown words and malformed codes are plain errors", () => {
  assert.throws(() => lookup({ query: "banana" }), /Nothing in the table/);
  assert.throws(() => lookup({ code: "87" }), /4 or 6 digit/);
});

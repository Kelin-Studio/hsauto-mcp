import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { handle } from "../src/server.js";
import { TOOLS } from "../src/registry.js";

test("every tool has a title, description, schema and read-only annotations", () => {
  assert.equal(TOOLS.length, 7);
  for (const t of TOOLS) {
    assert.ok(t.title && t.description && t.inputSchema, t.name);
    assert.equal(t.annotations.readOnlyHint, true, t.name);
    assert.equal(t.annotations.destructiveHint, false, t.name);
    assert.ok(!/[\u2013\u2014]/.test(t.description + t.title), `${t.name} has a dash`);
  }
});

test("initialize, list and call over the handler", () => {
  assert.equal(handle({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }).result.protocolVersion, "2025-06-18");
  assert.equal(handle({ jsonrpc: "2.0", id: 2, method: "tools/list" }).result.tools.length, 7);
  const call = handle({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "unit_convert", arguments: { value: 1, from: "t", to: "kg" } } });
  assert.equal(call.result.structuredContent.to.value, 1000);
  assert.equal(handle({ jsonrpc: "2.0", method: "notifications/initialized" }), null);
});

test("bad input comes back as a tool error, not a crash", () => {
  const r = handle({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "landed_cost", arguments: {} } });
  assert.equal(r.result.isError, true);
});

test("the real stdio process answers a list request", async () => {
  const p = spawn(process.execPath, ["bin/hsauto-mcp.js"], { stdio: ["pipe", "pipe", "inherit"] });
  p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) + "\n");
  const line = await new Promise((resolve) => p.stdout.once("data", (d) => resolve(String(d))));
  p.kill();
  assert.equal(JSON.parse(line).result.tools.length, 7);
});

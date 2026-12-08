/**
 * A minimal MCP server over stdio: newline-delimited JSON-RPC 2.0, no dependencies.
 * Handles initialize, ping, tools/list and tools/call, which is all a tools-only server needs.
 */
import { createInterface } from "node:readline";
import { listTools, runTool } from "./registry.js";
import { ToolError } from "./lib.js";

export const SERVER_INFO = { name: "hsauto-mcp", title: "HS Auto free tools", version: "1.0.0" };
const PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];

/** Turn one JSON-RPC request object into a response object, or null for a notification. */
export function handle(msg) {
  const { id, method, params } = msg;
  const reply = (result) => ({ jsonrpc: "2.0", id, result });
  const fail = (code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });
  if (id === undefined) return null; // notifications such as notifications/initialized
  switch (method) {
    case "initialize":
      return reply({
        protocolVersion: PROTOCOLS.includes(params?.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
        instructions: "Local HS Auto freight and truck helpers. Nothing leaves this computer. Results are for orientation, not advice.",
      });
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: listTools() });
    case "tools/call": {
      try {
        const result = runTool(params?.name, params?.arguments ?? {});
        return reply({ content: [{ type: "text", text: JSON.stringify(result, null, 2) }], structuredContent: result });
      } catch (e) {
        if (e instanceof ToolError) return reply({ isError: true, content: [{ type: "text", text: e.message }] });
        if (String(e.message).startsWith("Unknown tool")) return fail(-32602, e.message);
        return reply({ isError: true, content: [{ type: "text", text: "The tool failed unexpectedly." }] });
      }
    }
    default:
      return fail(-32601, `Method not found: ${method}`);
  }
}

export function serve(input = process.stdin, output = process.stdout) {
  const rl = createInterface({ input });
  rl.on("line", (line) => {
    if (!line.trim()) return;
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      output.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
      return;
    }
    const res = handle(msg);
    if (res) output.write(JSON.stringify(res) + "\n");
  });
}

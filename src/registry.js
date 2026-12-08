/** The free tools, in one list. A new tool is one file in src/tools/ plus one line here. */
import vinDecode from "./tools/vin-decode.js";
import incotermsExplain from "./tools/incoterms-explain.js";
import landedCost from "./tools/landed-cost.js";
import axleLoad from "./tools/axle-load.js";
import shippingFit from "./tools/shipping-fit.js";
import unitConvert from "./tools/unit-convert.js";
import hsCodeHelper from "./tools/hs-code-helper.js";

export const TOOLS = [vinDecode, incotermsExplain, landedCost, axleLoad, shippingFit, unitConvert, hsCodeHelper];

const byName = new Map(TOOLS.map((t) => [t.name, t]));

/** Run a tool by name. Returns the plain result object, or throws ToolError for bad input. */
export function runTool(name, args = {}) {
  const tool = byName.get(name);
  if (!tool) throw new Error(`Unknown tool "${name}". Tools: ${TOOLS.map((t) => t.name).join(", ")}`);
  return tool.run(args);
}

/** The listing an MCP client shows: no `run` function. */
export function listTools() {
  return TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({ name, title, description, inputSchema, annotations }));
}

import { INCOTERMS } from "../data/incoterms.js";
import { str, ToolError } from "../lib.js";

const LEGS = ["export_clearance", "main_carriage", "insurance", "import_clearance"];

/** One rule, or all eleven side by side when no code is given. */
export function explain(code) {
  if (!code) {
    return {
      rules: Object.entries(INCOTERMS).map(([c, r]) => ({ code: c, name: r.name, modes: r.modes, ...pick(r) })),
      legs: LEGS,
      note: "A plain summary of Incoterms 2020 for orientation. The contract must name the rule, the place and the edition.",
    };
  }
  const key = code.toUpperCase();
  const r = INCOTERMS[key];
  if (!r) throw new ToolError(`"${code}" is not one of the eleven Incoterms 2020 rules (${Object.keys(INCOTERMS).join(", ")}).`);
  return { code: key, ...r, legs: LEGS, note: "A plain summary of Incoterms 2020 for orientation. The contract must name the rule, the place and the edition." };
}

const pick = (r) => ({ risk_passes: r.risk_passes, export_clearance: r.export_clearance, main_carriage: r.main_carriage, insurance: r.insurance, import_clearance: r.import_clearance });

export default {
  name: "incoterms_explain",
  title: "Explain an Incoterm",
  description:
    "Explain one Incoterms 2020 rule (EXW, FCA, CPT, CIP, DAP, DPU, DDP, FAS, FOB, CFR, CIF): where risk passes and whether the seller or the buyer arranges export clearance, the main carriage, insurance and import clearance. Leave the code out to get all eleven side by side. Runs locally, a plain summary for orientation, not legal advice.",
  inputSchema: {
    type: "object",
    properties: { code: { type: "string", description: "Three letter rule such as FOB or CIF. Omit for all eleven." } },
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  run(args) {
    return explain(str(args, "code", { optional: true }));
  },
};

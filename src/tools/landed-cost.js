import { num, round, ToolError } from "../lib.js";

/**
 * Add up cost lines the user types. This is arithmetic only: no duty, tax or freight rate is built in,
 * and nothing here is customs or tax advice. Percentages are applied to the base the user chooses:
 *   duty_percent  on the customs value (goods + freight + insurance, the usual CIF base, unless the user says otherwise)
 *   tax_percent   on customs value + duty
 */
export function landedCost(a) {
  const goods = num(a, "goods_value", { min: 0 });
  const freight = num(a, "freight", { min: 0, optional: true }) ?? 0;
  const insurance = num(a, "insurance", { min: 0, optional: true }) ?? 0;
  const dutyPct = num(a, "duty_percent", { min: 0, max: 1000, optional: true }) ?? 0;
  const taxPct = num(a, "tax_percent", { min: 0, max: 1000, optional: true }) ?? 0;
  const other = num(a, "other_charges", { min: 0, optional: true }) ?? 0;
  const base = a.duty_base === "goods" ? "goods" : "goods_freight_insurance";

  const customsValue = base === "goods" ? goods : goods + freight + insurance;
  const duty = (customsValue * dutyPct) / 100;
  const tax = ((customsValue + duty) * taxPct) / 100;
  const total = goods + freight + insurance + duty + tax + other;
  return {
    lines: { goods_value: round(goods), freight: round(freight), insurance: round(insurance), customs_value: round(customsValue), duty: round(duty), tax: round(tax), other_charges: round(other) },
    total: round(total),
    inputs_used: { duty_percent: dutyPct, tax_percent: taxPct, duty_base: base },
    note: "Arithmetic on the numbers you typed, in one currency. No rates are built in. Confirm duty, tax and the customs value rule with a customs broker or the importing country's customs authority.",
  };
}

export default {
  name: "landed_cost",
  title: "Add up a landed cost",
  description:
    "Add goods value, freight, insurance, duty, tax and other charges into a landed cost. You type every figure, including any duty and tax percentages: the tool only adds and multiplies, in one currency, and has no rates of its own. Not customs or tax advice. Runs locally.",
  inputSchema: {
    type: "object",
    properties: {
      goods_value: { type: "number", description: "Price of the goods." },
      freight: { type: "number", description: "Freight to the destination, same currency." },
      insurance: { type: "number", description: "Cargo insurance, same currency." },
      duty_percent: { type: "number", description: "Duty rate you were given, in percent. Leave out for 0." },
      tax_percent: { type: "number", description: "Import tax rate you were given, in percent, applied after duty. Leave out for 0." },
      other_charges: { type: "number", description: "Port, handling, inland transport or any other charge." },
      duty_base: { type: "string", enum: ["goods", "goods_freight_insurance"], description: "What duty is charged on. Default goods_freight_insurance (the usual CIF base). Check the rule in your country." },
    },
    required: ["goods_value"],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  run(args) {
    if (!args || typeof args !== "object") throw new ToolError("Arguments are required.");
    return landedCost(args);
  },
};

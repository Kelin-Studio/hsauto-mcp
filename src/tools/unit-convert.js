import { num, round, str, ToolError } from "../lib.js";

/**
 * Unit conversion for the figures that show up in truck and parts enquiries.
 * Every unit is stored as a factor to one base unit per quantity. The factors are the exact or
 * standard definitions: 1 lb = 0.45359237 kg, 1 in = 25.4 mm, 1 lbf ft = 1.3558179483 N m,
 * 1 mechanical hp = 745.699872 W, 1 metric hp (PS) = 735.49875 W, 1 US gal = 3.785411784 L.
 */
const QUANTITIES = {
  torque: { base: "nm", units: { nm: 1, lbft: 1.3558179483314004, kgfm: 9.80665 } },
  power: { base: "kw", units: { kw: 1, hp: 0.74569987158227, ps: 0.73549875, w: 0.001 } },
  mass: { base: "kg", units: { kg: 1, t: 1000, lb: 0.45359237, g: 0.001 } },
  length: { base: "mm", units: { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 } },
  volume: { base: "l", units: { l: 1, m3: 1000, usgal: 3.785411784, impgal: 4.54609 } },
};

const ALIASES = {
  "n m": "nm", "n.m": "nm", newtonmetre: "nm", newtonmeter: "nm", "lb ft": "lbft", "lb-ft": "lbft", "lbf ft": "lbft", "lbf-ft": "lbft", "ft lb": "lbft", "ft-lb": "lbft", "ft lbs": "lbft",
  "kgf m": "kgfm", "kgf-m": "kgfm",
  kilowatt: "kw", kilowatts: "kw", horsepower: "hp", bhp: "hp", cv: "ps", pk: "ps", watt: "w",
  kilogram: "kg", kilograms: "kg", kgs: "kg", tonne: "t", tonnes: "t", ton: "t", tons: "t", lbs: "lb", pound: "lb", pounds: "lb", gram: "g",
  millimetre: "mm", millimeter: "mm", millimetres: "mm", centimetre: "cm", metre: "m", meter: "m", metres: "m", inch: "in", inches: "in", '"': "in", foot: "ft", feet: "ft", "'": "ft",
  litre: "l", liter: "l", litres: "l", liters: "l", "gal": "usgal", "us gal": "usgal", gallon: "usgal", "imp gal": "impgal", "uk gal": "impgal",
};

const canon = (u) => {
  const k = String(u).trim().toLowerCase();
  return ALIASES[k] ?? k;
};

/** Find which quantity a unit belongs to, or throw with the list of units that are known. */
function find(unit) {
  const u = canon(unit);
  for (const [quantity, q] of Object.entries(QUANTITIES)) if (u in q.units) return { quantity, unit: u };
  const all = Object.values(QUANTITIES).flatMap((q) => Object.keys(q.units));
  throw new ToolError(`Unknown unit "${unit}". Known units: ${all.join(", ")}.`);
}

export function convert(value, from, to) {
  const a = find(from);
  const b = find(to);
  if (a.quantity !== b.quantity) throw new ToolError(`Cannot convert ${a.quantity} (${a.unit}) to ${b.quantity} (${b.unit}).`);
  const units = QUANTITIES[a.quantity].units;
  const result = (value * units[a.unit]) / units[b.unit];
  return { quantity: a.quantity, from: { value, unit: a.unit }, to: { value: round(result, 4), unit: b.unit } };
}

export default {
  name: "unit_convert",
  title: "Convert truck units",
  description:
    "Convert torque (N m, lb ft, kgf m), power (kW, hp, PS), mass (kg, t, lb), length (mm, cm, m, in, ft) and volume (litre, m3, US gal, imperial gal). Metric hp (PS, also called CV or PK) and mechanical hp differ by about 1.4 percent, and the tool keeps them apart. Runs locally.",
  inputSchema: {
    type: "object",
    properties: {
      value: { type: "number", description: "The number to convert." },
      from: { type: "string", description: "Unit of the number, e.g. hp, ps, nm, lbft, kg, lb, mm, in, l, usgal." },
      to: { type: "string", description: "Unit to convert to." },
    },
    required: ["value", "from", "to"],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  run(args) {
    return convert(num(args, "value"), str(args, "from"), str(args, "to"));
  },
};

import { WMI, REGIONS, COUNTRIES } from "../data/wmi.js";
import { str, ToolError } from "../lib.js";

/* ISO 3779 layout: WMI 1-3, VDS 4-9 (position 9 = check digit), VIS 10-17 (10 = model year, 11 = plant, 12-17 = serial).
   The check digit method is the one published in 49 CFR 565. It is mandatory in North America only, so a
   mismatch on a Chinese VIN is reported as a note, not as an invalid VIN. */

const TRANSLIT = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9 };
const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
const YEAR_CODES = "ABCDEFGHJKLMNPRSTVWXY123456789";

/** The check digit a VIN should carry at position 9, or undefined if it holds an invalid character. */
export function checkDigit(vin) {
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const c = vin[i];
    const v = /\d/.test(c) ? Number(c) : TRANSLIT[c];
    if (v === undefined) return undefined;
    sum += v * WEIGHTS[i];
  }
  const r = sum % 11;
  return r === 10 ? "X" : String(r);
}

/** The two model years a position-10 code can mean (the code repeats every 30 years), or [] if invalid. */
export function modelYears(code) {
  const i = YEAR_CODES.indexOf(code);
  return i < 0 ? [] : [1980 + i, 2010 + i];
}

const regionOf = (c) => REGIONS.find(([a, b]) => c >= a && c <= b)?.[2];

/** Decode a 17 character VIN into its parts. Pure function, no network. */
export function decode(input) {
  const vin = input.toUpperCase().replace(/[\s-]/g, "");
  const problems = [];
  if (vin.length !== 17) problems.push(`A VIN has 17 characters, this has ${vin.length}.`);
  if (/[IOQ]/.test(vin)) problems.push("A VIN never contains I, O or Q (they are mistaken for 1 and 0).");
  if (/[^A-Z0-9]/.test(vin)) problems.push("A VIN holds only letters and digits.");
  if (problems.length) return { vin, valid_format: false, problems };

  const wmi = vin.slice(0, 3);
  const given = vin[8];
  const expected = checkDigit(vin);
  const years = modelYears(vin[9]);
  const maker = WMI[wmi];
  return {
    vin,
    valid_format: true,
    wmi,
    maker: maker ?? null,
    maker_note: maker ? undefined : `WMI ${wmi} is not in this table. The maker is not guessed.`,
    region: regionOf(vin[0]) ?? null,
    country: COUNTRIES[vin[0]] ?? null,
    vehicle_descriptor: vin.slice(3, 8),
    check_digit: { given, expected, matches: given === expected, note: "The check digit is mandatory in North America only. A mismatch on a VIN from another market is not proof of an error." },
    model_year_code: vin[9],
    model_year_candidates: years,
    plant_code: vin[10],
    serial_number: vin.slice(11),
  };
}

export default {
  name: "vin_decode",
  title: "Decode a VIN",
  description:
    "Split a 17 character VIN into its ISO 3779 parts: maker code (WMI), region, vehicle descriptor, check digit, model year candidates, plant code and serial. Runs locally. The maker name appears only for codes in a small confirmed table; otherwise it says the maker is not in the table. Does not look anything up online.",
  inputSchema: {
    type: "object",
    properties: { vin: { type: "string", description: "The 17 character vehicle identification number." } },
    required: ["vin"],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  run(args) {
    const vin = str(args, "vin");
    if (vin.length > 40) throw new ToolError('"vin" is too long.');
    return decode(vin);
  },
};

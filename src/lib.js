/**
 * Small helpers shared by the free tools: argument checks and rounding.
 * Every tool validates its own input with these and throws `ToolError` with a plain message,
 * so an assistant can read the reason and ask the user for the missing value.
 */

export class ToolError extends Error {}

/** A finite number from `args[key]`, or a ToolError naming the field. */
export function num(args, key, { min = -Infinity, max = Infinity, optional = false } = {}) {
  const v = args?.[key];
  if (v === undefined || v === null || v === "") {
    if (optional) return undefined;
    throw new ToolError(`"${key}" is required (a number).`);
  }
  const n = typeof v === "number" ? v : Number(String(v).replace(/,/g, ""));
  if (!Number.isFinite(n)) throw new ToolError(`"${key}" must be a number, got ${JSON.stringify(v)}.`);
  if (n < min || n > max) throw new ToolError(`"${key}" must be between ${min} and ${max}, got ${n}.`);
  return n;
}

/** A non-empty string from `args[key]`. */
export function str(args, key, { optional = false } = {}) {
  const v = args?.[key];
  if (v === undefined || v === null || String(v).trim() === "") {
    if (optional) return undefined;
    throw new ToolError(`"${key}" is required (text).`);
  }
  return String(v).trim();
}

/** Round to `dp` decimal places without floating point noise (2.675 -> 2.68). */
export function round(n, dp = 2) {
  const f = 10 ** dp;
  return Math.round((n + Number.EPSILON) * f) / f;
}

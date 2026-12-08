import { HS, HS_NOTE } from "../data/hs.js";
import { str, ToolError } from "../lib.js";

const MAX_RESULTS = 8;

/** Lowercase words of two letters or more, so "a" and "of" do not count as hits. */
const tokens = (s) => s.toLowerCase().split(/[^a-z0-9.]+/).filter((w) => w.length > 1);

/** Score one row: a whole search phrase in its words counts most, then single words. */
function score(row, phrase, words) {
  let s = 0;
  for (const w of row.words) if (w === phrase) s += 10;
  const hay = `${row.text.toLowerCase()} ${row.words.join(" ")}`;
  if (hay.includes(phrase)) s += 4;
  for (const w of words) if (hay.includes(w)) s += 1;
  return s;
}

/** Look up by code prefix ("8708" or "8708.30") or by plain words ("brake pad"). */
export function lookup({ code, query }) {
  if (code) {
    const c = code.replace(/\s/g, "");
    if (!/^\d{4}(\.\d{2})?$/.test(c)) throw new ToolError(`"${code}" is not a 4 or 6 digit HS code. Use 8708 or 8708.30.`);
    const hits = HS.filter((r) => r.code === c || r.code.startsWith(`${c}.`) || r.code === c.slice(0, 4));
    if (!hits.length) throw new ToolError(`${c} is not in this table. It lists truck and truck part headings only.`);
    return { code: c, matches: hits.map(({ code: k, text }) => ({ code: k, text })), note: HS_NOTE };
  }
  const phrase = query.toLowerCase().trim();
  const words = tokens(phrase);
  const ranked = HS.map((r) => ({ r, s: score(r, phrase, words) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, MAX_RESULTS);
  if (!ranked.length) throw new ToolError(`Nothing in the table matches "${query}". It covers trucks and truck parts, for example "brake", "axle" or "tipper".`);
  return { query, matches: ranked.map(({ r }) => ({ code: r.code, text: r.text })), note: HS_NOTE };
}

export default {
  name: "hs_code_helper",
  title: "Find HS headings for trucks and parts",
  description:
    "Find the Harmonized System heading (4 or 6 digit) for a truck or a truck part, from plain words such as 'brake pad' or 'tipper', or look a code up. Gives the WCO heading text only. No duty, tax or customs figures. Runs locally, for orientation, confirm the exact tariff line with a customs broker.",
  inputSchema: {
    type: "object",
    properties: {
      query: { type: "string", description: "Plain words for the item, for example 'clutch plate' or 'dump truck'." },
      code: { type: "string", description: "A 4 or 6 digit code to look up, for example 8708 or 8708.30. Use this or query." },
    },
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  run(args) {
    const code = str(args, "code", { optional: true });
    const query = str(args, "query", { optional: true });
    if (!code && !query) throw new ToolError("Give either query (words) or code (4 or 6 digits).");
    return lookup({ code, query });
  },
};

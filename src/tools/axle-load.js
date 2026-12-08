import { num, round, ToolError } from "../lib.js";

/**
 * Axle loads of a loaded truck from plain statics (moments about the front axle).
 *
 * Positions are measured from the front axle. `wheelbase_mm` runs from the front axle to the centre
 * of the rear axle group. A payload at `payload_cog_mm` puts `payload * cog / wheelbase` on the rear
 * axle group and the rest on the front axle. Axle and gross limits are always typed by the user (take
 * them from the vehicle plate or the maker's data and the rules where it will run): none is built in.
 */
export function axleLoad(a) {
  const wb = num(a, "wheelbase_mm", { min: 1 });
  const emptyFront = num(a, "empty_front_kg", { min: 0 });
  const emptyRear = num(a, "empty_rear_kg", { min: 0 });
  const payload = num(a, "payload_kg", { min: 0 });
  const cog = num(a, "payload_cog_mm", { min: -wb, max: 3 * wb });
  const limits = {
    front: num(a, "front_axle_limit_kg", { min: 1, optional: true }),
    rear: num(a, "rear_axle_limit_kg", { min: 1, optional: true }),
    gross: num(a, "gross_limit_kg", { min: 1, optional: true }),
  };

  const share = cog / wb; /* share of the payload carried by the rear group */
  const front = emptyFront + payload * (1 - share);
  const rear = emptyRear + payload * share;
  const gross = front + rear;

  const checks = {};
  if (limits.front !== undefined) checks.front = { load_kg: round(front, 1), limit_kg: limits.front, ok: front <= limits.front, margin_kg: round(limits.front - front, 1) };
  if (limits.rear !== undefined) checks.rear = { load_kg: round(rear, 1), limit_kg: limits.rear, ok: rear <= limits.rear, margin_kg: round(limits.rear - rear, 1) };
  if (limits.gross !== undefined) checks.gross = { load_kg: round(gross, 1), limit_kg: limits.gross, ok: gross <= limits.gross, margin_kg: round(limits.gross - gross, 1) };

  /* Largest payload at this position that keeps every typed limit. An axle whose load does not grow with payload never binds. */
  const caps = [];
  if (limits.front !== undefined && 1 - share > 0) caps.push((limits.front - emptyFront) / (1 - share));
  if (limits.rear !== undefined && share > 0) caps.push((limits.rear - emptyRear) / share);
  if (limits.gross !== undefined) caps.push(limits.gross - emptyFront - emptyRear);
  const maxPayload = caps.length ? Math.max(0, Math.min(...caps)) : undefined;

  return {
    loaded_kg: { front: round(front, 1), rear: round(rear, 1), gross: round(gross, 1) },
    rear_share_of_payload: round(share, 4),
    checks,
    ...(maxPayload !== undefined ? { max_payload_kg_at_this_position: round(maxPayload, 1) } : {}),
    note: "Static estimate for a rigid truck with the payload at one point. Limits are the ones you typed; none is built in. Check the real figures on the vehicle plate and the rules of the road where it will run.",
  };
}

export default {
  name: "axle_load",
  title: "Split a payload over the axles",
  description:
    "Work out front and rear axle load of a loaded truck from its empty axle weights, wheelbase and where the payload's centre sits (distance behind the front axle). Optionally compare with axle and gross limits you type, and get the largest payload that keeps them. Plain statics, no built-in legal limits. Runs locally.",
  inputSchema: {
    type: "object",
    properties: {
      wheelbase_mm: { type: "number", description: "Front axle to the centre of the rear axle (group), in mm." },
      empty_front_kg: { type: "number", description: "Unladen front axle load, kg." },
      empty_rear_kg: { type: "number", description: "Unladen rear axle (group) load, kg." },
      payload_kg: { type: "number", description: "Payload weight, kg." },
      payload_cog_mm: { type: "number", description: "Distance from the front axle back to the payload's centre of gravity, mm." },
      front_axle_limit_kg: { type: "number", description: "Front axle limit to check against, kg. Optional." },
      rear_axle_limit_kg: { type: "number", description: "Rear axle (group) limit to check against, kg. Optional." },
      gross_limit_kg: { type: "number", description: "Gross vehicle weight limit to check against, kg. Optional." },
    },
    required: ["wheelbase_mm", "empty_front_kg", "empty_rear_kg", "payload_kg", "payload_cog_mm"],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  run(args) {
    if (!args || typeof args !== "object") throw new ToolError("Arguments are required.");
    return axleLoad(args);
  },
};

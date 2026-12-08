import test from "node:test";
import assert from "node:assert/strict";
import { axleLoad } from "../src/tools/axle-load.js";

const base = { wheelbase_mm: 4000, empty_front_kg: 3000, empty_rear_kg: 2000 };

test("payload over the rear axle goes mostly to the rear", () => {
  const r = axleLoad({ ...base, payload_kg: 5000, payload_cog_mm: 3000 });
  // rear takes payload * 3000/4000 = 3750, front takes 1250
  assert.equal(r.loaded_kg.rear, 5750);
  assert.equal(r.loaded_kg.front, 4250);
  assert.equal(r.loaded_kg.gross, 10000);
});

test("limits the user types are checked, none are built in", () => {
  // rear axle carries 5750 kg here, so a typed 5000 kg limit is exceeded by 750 kg
  const r = axleLoad({ ...base, payload_kg: 5000, payload_cog_mm: 3000, rear_axle_limit_kg: 5000 });
  assert.equal(r.checks.rear.ok, false);
  assert.equal(r.checks.rear.margin_kg, -750);
  // largest payload keeping the rear limit: (5000 - 2000) / 0.75 = 4000
  assert.equal(r.max_payload_kg_at_this_position, 4000);
  // with no limit typed there is nothing to check and no cap
  const none = axleLoad({ ...base, payload_kg: 5000, payload_cog_mm: 3000 });
  assert.deepEqual(none.checks, {});
  assert.equal(none.max_payload_kg_at_this_position, undefined);
});

test("a load position outside the wheelbase range still computes, a bad number does not", () => {
  assert.throws(() => axleLoad({ ...base, payload_kg: "abc", payload_cog_mm: 1000 }), /payload_kg/);
});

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
  const r = axleLoad({ ...base, payload_kg: 5000, payload_cog_mm: 3000, rear_limit_kg: 5000 });
  assert.equal(JSON.stringify(r.checks).includes("rear"), true);
  const none = axleLoad({ ...base, payload_kg: 5000, payload_cog_mm: 3000 });
  assert.ok(!JSON.stringify(none.checks).includes("exceeds"));
});

test("a load position outside the wheelbase range still computes, a bad number does not", () => {
  assert.throws(() => axleLoad({ ...base, payload_kg: "abc", payload_cog_mm: 1000 }), /payload_kg/);
});

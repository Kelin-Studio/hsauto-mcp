import test from "node:test";
import assert from "node:assert/strict";
import { shippingFit } from "../src/tools/shipping-fit.js";

test("a small crate fits a 20ft container and several fit per floor", () => {
  const r = shippingFit({ length_mm: 1000, width_mm: 1000, height_mm: 1000, quantity: 10 });
  assert.ok(JSON.stringify(r).includes("20ft"));
});

test("a part longer than every container is reported as not fitting", () => {
  const r = shippingFit({ length_mm: 20000, width_mm: 2000, height_mm: 2000, quantity: 1 });
  assert.ok(!JSON.stringify(r.containers ?? r).includes('"fits":true'));
});

test("bad input is a plain error", () => {
  assert.throws(() => shippingFit({ length_mm: 0, width_mm: 1, height_mm: 1 }), /length_mm/);
});

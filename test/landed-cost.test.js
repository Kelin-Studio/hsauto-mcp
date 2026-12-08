import test from "node:test";
import assert from "node:assert/strict";
import { landedCost } from "../src/tools/landed-cost.js";

test("goods only adds up to goods", () => {
  assert.equal(landedCost({ goods_value: 1000 }).total, 1000);
});

test("duty applies on goods + freight + insurance by default, tax on that plus duty", () => {
  const r = landedCost({ goods_value: 1000, freight: 100, insurance: 10, duty_percent: 10, tax_percent: 10, other_charges: 5 });
  assert.equal(r.lines.customs_value, 1110);
  assert.equal(r.lines.duty, 111);
  assert.equal(r.lines.tax, 122.1);
  assert.equal(r.total, 1000 + 100 + 10 + 111 + 122.1 + 5);
});

test("duty_base goods ignores freight and insurance", () => {
  const r = landedCost({ goods_value: 1000, freight: 100, duty_percent: 10, duty_base: "goods" });
  assert.equal(r.lines.duty, 100);
});

test("a missing or negative value is rejected", () => {
  assert.throws(() => landedCost({}), /goods_value/);
  assert.throws(() => landedCost({ goods_value: -1 }), /between/);
});

test("numbers typed with commas are read", () => {
  assert.equal(landedCost({ goods_value: "12,500" }).total, 12500);
});

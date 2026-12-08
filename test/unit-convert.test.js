import test from "node:test";
import assert from "node:assert/strict";
import { convert } from "../src/tools/unit-convert.js";

test("torque, power, mass, length and volume convert", () => {
  assert.equal(convert(1000, "nm", "lbft").to.value, 737.5621);
  assert.equal(convert(100, "kw", "hp").to.value, 134.1022);
  assert.equal(convert(1, "t", "kg").to.value, 1000);
  assert.equal(convert(1, "ft", "mm").to.value, 304.8);
  assert.equal(convert(1, "usgal", "l").to.value, 3.7854);
});

test("aliases are understood", () => {
  assert.equal(convert(100, "bhp", "kW").quantity, "power");
  assert.equal(convert(10, "inches", "mm").to.value, 254);
});

test("mixing quantities or unknown units is a clear error", () => {
  assert.throws(() => convert(1, "kg", "mm"), /torque|power|mass|length|volume|different|cannot/i);
  assert.throws(() => convert(1, "furlong", "mm"), /unknown|not/i);
});

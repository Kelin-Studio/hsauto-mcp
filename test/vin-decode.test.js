import test from "node:test";
import assert from "node:assert/strict";
import { checkDigit, modelYears, decode } from "../src/tools/vin-decode.js";

// 1M8GDM9AXKP042788 is the worked example in 49 CFR 565, check digit X.
test("check digit matches the published example", () => {
  assert.equal(checkDigit("1M8GDM9AXKP042788"), "X");
  assert.equal(decode("1M8GDM9AXKP042788").check_digit.matches, true);
});

test("model year code repeats every 30 years", () => {
  assert.deepEqual(modelYears("K"), [1989, 2019]);
  assert.deepEqual(modelYears("U"), []);
});

test("a known maker code is named, an unknown one is not guessed", () => {
  assert.equal(decode("LFWSRXSJ6K1A12345").maker, "FAW Jiefang");
  const r = decode("LZZZZZZZZZZ123456");
  assert.equal(r.maker, null);
  assert.match(r.maker_note, /not guessed/);
});

test("letters I, O, Q and wrong lengths are rejected with a reason", () => {
  assert.equal(decode("1M8GDM9AXKP04278").valid_format, false);
  assert.match(decode("1M8GDM9AXKP0427OO").problems.join(" "), /I, O or Q/);
});

test("spaces and dashes are ignored, case does not matter", () => {
  assert.equal(decode("1m8gdm9a-xkp 042788").vin, "1M8GDM9AXKP042788");
});

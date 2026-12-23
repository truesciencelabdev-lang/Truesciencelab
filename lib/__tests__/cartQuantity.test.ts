import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { assertValidCartLines } from "../orders/quantity";

const line = (quantity: unknown) => ({ productId: 1, quantity });

test("whole quantities of 1 or more are accepted", () => {
  assert.doesNotThrow(() => assertValidCartLines([line(1), line(2), line(250)]));
});

test("anything else is refused, even next to a valid line", () => {
  for (const bad of [0, -1, -0.5, 0.01, 1.5, NaN, Infinity, 1e300, "2", "", null, undefined, true, [1], {}]) {
    assert.throws(() => assertValidCartLines([line(1), line(bad)]), /invalid quantity/, `quantity ${String(bad)}`);
  }
  assert.throws(() => assertValidCartLines([null]), /invalid quantity/);
});

test("an empty or missing cart is refused", () => {
  for (const bad of [[], undefined, null, "x", {}]) {
    assert.throws(() => assertValidCartLines(bad), /cart is empty/);
  }
});

test("the checkout checks quantities before pricing, stock or saving the order", async () => {
  const src = await readFile("app/(frontend)/checkout/actions.ts", "utf8");
  const impl = src.slice(src.indexOf("async function createPayloadOrderImpl("));
  const check = impl.indexOf("assertValidCartLines(input.items)");
  assert.notEqual(check, -1, "the check must be called");
  for (const later of ["findProductByAnyId", "const subtotal", "reserveStock(", "reserveCouponUsage(", "payload.create("]) {
    assert.ok(check < impl.indexOf(later), `the check must run before ${later}`);
  }
});

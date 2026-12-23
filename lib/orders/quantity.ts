/**
 * Checks the cart lines a browser sent before anything is priced or taken from stock.
 *
 * The cart lives in the customer's browser, so its numbers can be edited. A negative or fractional
 * quantity would otherwise lower the order total, and a negative one would add stock.
 */
export function assertValidCartLines(items: unknown): void {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Your cart is empty.");
  }
  for (const item of items) {
    const quantity = (item as { quantity?: unknown } | null)?.quantity;
    if (!Number.isSafeInteger(quantity) || (quantity as number) < 1) {
      throw new Error("An item in your cart has an invalid quantity. Remove it and add it again.");
    }
  }
}

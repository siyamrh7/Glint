import type { Cart, CartTotals } from "@/types";

/** Pure helpers. Safe to use on both server and client. */

export function getCartTotals(cart: Cart): CartTotals {
  return cart.items.reduce<CartTotals>(
    (totals, item) => ({
      itemCount: totals.itemCount + item.quantity,
      subtotal: totals.subtotal + item.unitPrice * item.quantity,
    }),
    { itemCount: 0, subtotal: 0 },
  );
}

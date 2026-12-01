import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cart" };

// Stub: cart state lives on the client for now (see src/types/cart.ts and src/lib/cart.ts).
export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Cart</h1>
    </div>
  );
}

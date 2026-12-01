import type { Metadata } from "next";
import Link from "next/link";

import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "Shop" };

// Stub: replace with the product listing design.
export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Shop</h1>
      <ul className="mt-8 space-y-2">
        {products.map((product) => (
          <li key={product.id}>
            <Link href={`/products/${product.slug}`} className="underline">
              {product.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

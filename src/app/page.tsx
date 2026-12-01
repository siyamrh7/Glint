import Link from "next/link";

import { getProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";

// Stub: shows the data pattern only. Replace with the real home page design.
export default async function HomePage() {
  const featured = await getProducts({ featured: true });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Home</h1>
      <ul className="mt-8 space-y-2">
        {featured.map((product) => (
          <li key={product.id}>
            <Link href={`/products/${product.slug}`} className="underline">
              {product.name}
            </Link>{" "}
            <span className="text-muted">from {formatPrice(product.variants[0].price)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

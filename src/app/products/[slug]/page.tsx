import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getProductBySlug, getProductSlugs } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return product ? { title: product.name, description: product.shortDescription } : {};
}

// Stub: replace with the product page design (gallery, variant picker, add to cart).
export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const image = product.images[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {image && (
        <Image
          src={image.url}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="w-64"
        />
      )}
      <h1 className="mt-6 text-3xl font-semibold">{product.name}</h1>
      <ul className="mt-4 space-y-1 text-sm">
        {product.variants.map((variant) => (
          <li key={variant.id}>
            {variant.title}: {formatPrice(variant.price)}
            {variant.stock === 0 && " (sold out)"}
          </li>
        ))}
      </ul>
    </div>
  );
}

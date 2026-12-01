import "server-only";

import { categories, products } from "@/mocks/products";
import type { Category, Product } from "@/types";

/**
 * Data access layer. Pages and components call these functions and never import mock data
 * or the database directly. To switch to MongoDB, rewrite the bodies of these functions;
 * keep the signatures and return types the same.
 *
 * They are async on purpose, so callers already `await` them as they will with a database.
 */

export async function getProducts(options?: {
  category?: string;
  featured?: boolean;
}): Promise<Product[]> {
  return products.filter(
    (p) =>
      p.status === "active" &&
      (options?.category === undefined || p.categories.includes(options.category)) &&
      (options?.featured === undefined || p.featured === options.featured),
  );
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug && p.status === "active") ?? null;
}

export async function getProductSlugs(): Promise<string[]> {
  return products.filter((p) => p.status === "active").map((p) => p.slug);
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return categories.find((c) => c.slug === slug) ?? null;
}

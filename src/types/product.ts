/**
 * Product data shapes.
 *
 * Conventions (keep these when moving to MongoDB):
 * - All money values are integers in the smallest currency unit (cents). 2499 = €24.99.
 * - IDs are strings. MongoDB ObjectIds are converted with `_id.toString()` before they reach the UI.
 * - Dates are ISO 8601 strings, so the objects can be passed from Server to Client Components.
 */

export type ProductStatus = "active" | "draft" | "archived";

export interface ProductImage {
  /** Absolute URL or a path under /public, e.g. "/images/products/aurora-ring-1.jpg" */
  url: string;
  alt: string;
  width: number;
  height: number;
}

/** An option a customer chooses, e.g. { name: "Color", values: ["Gold", "Silver"] } */
export interface ProductOption {
  name: string;
  values: string[];
}

/** One purchasable combination of options. Every product has at least one variant. */
export interface ProductVariant {
  id: string;
  sku: string;
  /** Display label built from the option values, e.g. "Gold / 52" */
  title: string;
  /** Selected value per option name, e.g. { Color: "Gold", Size: "52" } */
  options: Record<string, string>;
  /** Price in cents */
  price: number;
  /** Original price in cents, shown struck through when on sale. null = not on sale. */
  compareAtPrice: number | null;
  /** Units in stock. 0 = sold out. */
  stock: number;
  /** Variant-specific image. Falls back to the product's first image when null. */
  image: ProductImage | null;
}

export interface Product {
  id: string;
  /** URL-safe and unique, used in /products/[slug] */
  slug: string;
  name: string;
  /** Short text for product cards */
  shortDescription: string;
  /** Full text for the product page (plain text; paragraphs separated by blank lines) */
  description: string;
  images: ProductImage[];
  /** Empty array for products without choices; they then have exactly one variant. */
  options: ProductOption[];
  variants: ProductVariant[];
  /** Category slugs, e.g. ["rings"] */
  categories: string[];
  tags: string[];
  status: ProductStatus;
  /** Shown in the "featured" section on the home page */
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: ProductImage | null;
}

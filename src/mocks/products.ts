import type { Category, Product, ProductImage } from "@/types";

/**
 * Mock data in exactly the shape of src/types. Replace with real products, or add more.
 * Only src/lib/data/* imports this file; pages and components must not.
 */

const placeholder = (alt: string): ProductImage => ({
  url: "/images/placeholder.svg",
  alt,
  width: 800,
  height: 800,
});

export const categories: Category[] = [
  {
    id: "cat_1",
    slug: "category-one",
    name: "Category One",
    description: "Placeholder category.",
    image: placeholder("Category One"),
  },
  {
    id: "cat_2",
    slug: "category-two",
    name: "Category Two",
    description: "Placeholder category.",
    image: placeholder("Category Two"),
  },
];

export const products: Product[] = [
  {
    id: "prod_1",
    slug: "sample-product-with-variants",
    name: "Sample Product With Variants",
    shortDescription: "A product with two options (Color and Size).",
    description:
      "Longer description for the product page.\n\nA second paragraph to test paragraph spacing.",
    images: [placeholder("Sample product, front"), placeholder("Sample product, side")],
    options: [
      { name: "Color", values: ["Gold", "Silver"] },
      { name: "Size", values: ["S", "M"] },
    ],
    variants: [
      {
        id: "var_1a",
        sku: "SPV-GOLD-S",
        title: "Gold / S",
        options: { Color: "Gold", Size: "S" },
        price: 4900,
        compareAtPrice: 5900,
        stock: 5,
        image: null,
      },
      {
        id: "var_1b",
        sku: "SPV-GOLD-M",
        title: "Gold / M",
        options: { Color: "Gold", Size: "M" },
        price: 4900,
        compareAtPrice: 5900,
        stock: 0,
        image: null,
      },
      {
        id: "var_1c",
        sku: "SPV-SILVER-S",
        title: "Silver / S",
        options: { Color: "Silver", Size: "S" },
        price: 3900,
        compareAtPrice: null,
        stock: 12,
        image: null,
      },
      {
        id: "var_1d",
        sku: "SPV-SILVER-M",
        title: "Silver / M",
        options: { Color: "Silver", Size: "M" },
        price: 3900,
        compareAtPrice: null,
        stock: 3,
        image: null,
      },
    ],
    categories: ["category-one"],
    tags: ["new"],
    status: "active",
    featured: true,
    createdAt: "2026-11-01T10:00:00.000Z",
    updatedAt: "2026-11-15T10:00:00.000Z",
  },
  {
    id: "prod_2",
    slug: "sample-simple-product",
    name: "Sample Simple Product",
    shortDescription: "A product without options: it has exactly one variant.",
    description: "Products without choices still have one variant, so the cart logic is the same.",
    images: [placeholder("Sample simple product")],
    options: [],
    variants: [
      {
        id: "var_2a",
        sku: "SSP-DEFAULT",
        title: "Default",
        options: {},
        price: 2499,
        compareAtPrice: null,
        stock: 20,
        image: null,
      },
    ],
    categories: ["category-two"],
    tags: [],
    status: "active",
    featured: true,
    createdAt: "2026-11-05T10:00:00.000Z",
    updatedAt: "2026-11-05T10:00:00.000Z",
  },
  {
    id: "prod_3",
    slug: "sample-draft-product",
    name: "Sample Draft Product",
    shortDescription: "Draft: must NOT appear in the shop.",
    description: "Used to check that drafts are filtered out.",
    images: [placeholder("Sample draft product")],
    options: [],
    variants: [
      {
        id: "var_3a",
        sku: "SDP-DEFAULT",
        title: "Default",
        options: {},
        price: 1000,
        compareAtPrice: null,
        stock: 1,
        image: null,
      },
    ],
    categories: ["category-one"],
    tags: [],
    status: "draft",
    featured: false,
    createdAt: "2026-11-10T10:00:00.000Z",
    updatedAt: "2026-11-10T10:00:00.000Z",
  },
];

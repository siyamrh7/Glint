import type { ProductImage } from "./product";

/**
 * Cart data shapes.
 *
 * A cart line points at a variant (not a product), because the variant is what is bought.
 * Display fields (name, price, image) are copied in when the item is added so the cart can
 * render without refetching products. Re-check price and stock against the product data at
 * checkout; never trust the cart's copy for payment.
 */

export interface CartItem {
  /** Unique line id (one line per variant) */
  id: string;
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  variantTitle: string;
  /** Unit price in cents at the moment it was added */
  unitPrice: number;
  quantity: number;
  image: ProductImage | null;
  /** Stock when added, used to cap the quantity picker */
  maxQuantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  /** ISO 4217 code */
  currency: string;
  updatedAt: string;
}

/** Values derived from a Cart. Compute them with getCartTotals() instead of storing them. */
export interface CartTotals {
  itemCount: number;
  /** Sum of unitPrice × quantity, in cents */
  subtotal: number;
}

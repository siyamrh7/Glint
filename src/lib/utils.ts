import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { siteConfig } from "@/config/site";

/** Merge Tailwind classes, letting later classes win: cn("p-2", isBig && "p-4") */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format an amount in cents: formatPrice(2499) → "€ 24,99" (depends on locale) */
export function formatPrice(cents: number, currency = siteConfig.currency) {
  return new Intl.NumberFormat(siteConfig.locale, { style: "currency", currency }).format(
    cents / 100,
  );
}

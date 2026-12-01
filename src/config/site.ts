export const siteConfig = {
  name: "Glint",
  description: "",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** BCP 47 locale for number/date formatting */
  locale: "nl-NL",
  /** ISO 4217 currency code */
  currency: "EUR",
  nav: [
    { label: "Shop", href: "/products" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

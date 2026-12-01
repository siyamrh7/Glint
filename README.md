# Glint

Next.js storefront. Build with the mock data for now; MongoDB comes later.

## Quick start

```bash
nvm use          # Node 24 (see .nvmrc); any Node >= 24 works
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
```

Before every push: `npm run check` (typecheck + lint + format check) and `npm run build`.

## Stack

| Topic           | Choice                                                                                         |
| --------------- | ---------------------------------------------------------------------------------------------- |
| Framework       | Next.js 16.4, **App Router** only (no `pages/`), React 19.3                                    |
| Rendering       | Cache Components + Partial Prefetching are on (see `next.config.ts`)                           |
| Language        | **TypeScript**, `strict` mode                                                                  |
| Styling         | **Tailwind CSS v4.3**. Configured in `src/app/globals.css` (`@theme`), no `tailwind.config.js` |
| Class helper    | `cn()` from `@/lib/utils` (clsx + tailwind-merge)                                              |
| Package manager | **npm** (commit `package-lock.json`; don't add pnpm/yarn lockfiles)                            |
| Node            | 24 LTS or newer                                                                                |
| Forms           | **react-hook-form + zod** (`@hookform/resolvers/zod`), submitted to Server Actions             |
| Images          | **`next/image`** everywhere. Local files in `public/images` for now                            |
| Hosting         | **Vercel**                                                                                     |
| Lint / format   | ESLint (`eslint-config-next` + `eslint-config-prettier`), Prettier + Tailwind class sorting    |

## Folder structure

```
src/
  app/                    Routes only: page.tsx, layout.tsx, loading/error/not-found
    products/[slug]/      Product page
    cart/  contact/
  components/
    ui/                   Generic building blocks: Button, Input, Badge, ...
    layout/               Header, Footer, navigation
    product/              ProductCard, ProductGallery, VariantPicker, ...
    cart/                 CartDrawer, CartLine, ...
    forms/                NewsletterForm, ContactForm
  actions/                Server Actions ("use server"), e.g. forms.ts
  lib/
    data/                 Data access layer: the ONLY place that reads data
    validation.ts         zod schemas shared by client and server
    cart.ts               Pure cart helpers (getCartTotals)
    utils.ts              cn(), formatPrice()
  hooks/                  Client hooks (useCart, ...)
  config/site.ts          Site name, nav, locale, currency
  types/                  Product, Variant, Category, Cart types
  mocks/                  Mock data, shaped exactly like src/types
public/
  images/                 Static images (logo, placeholders, product photos for now)
```

Files are kebab-case (`product-card.tsx`), components are named exports in PascalCase
(`export function ProductCard`). Import with the `@/` alias, not `../../`.

## Data rules (important for the MongoDB swap)

- Types live in [`src/types`](src/types). Build against them exactly; ask before changing them.
- Pages and components get data **only** through `src/lib/data/*`
  (`getProducts`, `getProductBySlug`, `getCategories`, ...). Never import `src/mocks` directly.
  Later only the bodies of those functions change.
- Money is an **integer in cents** (`2499` = €24.99). Show it with `formatPrice()`.
- Every product has **at least one variant**. A product without options has one variant
  titled `"Default"`. The cart stores **variant** ids.
- Products with `status !== "active"` must never appear in the shop (the data layer filters them).
- IDs are strings, dates are ISO strings.

## Components

- Server Components by default. Add `"use client"` only to the component that needs
  state or browser APIs (variant picker, cart, forms), and keep it as small as possible.
- Cart state: client-side (React context in `src/hooks` + `localStorage`) using the
  `Cart` / `CartItem` types. It moves server-side when checkout is added.

## Forms

Use the schema from `src/lib/validation.ts` with `zodResolver` on the client, then call the
Server Action in `src/actions/forms.ts`, which validates again with the same schema.

## Images

Use `next/image` with `width`/`height` (or `fill` + `sizes`). Product images come from the
`ProductImage` objects in the data. When images move to a CDN, its host is added to
`images.remotePatterns` in `next.config.ts`.

## Git

Work on a feature branch and open a pull request into `main`. Don't commit `.env.local`.

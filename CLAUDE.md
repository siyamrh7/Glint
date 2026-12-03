# Glint: instructions for Claude Code

Glint's web store, built with Next.js. Read these first; they are the source of truth for how this repo works:

- [README.md](README.md): stack, folder structure, data rules, components, forms, images.
- @AGENTS.md: Next.js 16.4 differs from your training data. Check `node_modules/next/dist/docs/` before writing Next.js code.

Keep this file short. Put history and past decisions in [docs/HISTORY.md](docs/HISTORY.md), not here.

## Two levels of work

Every task is FULL or LIGHT. The prompt says which on its first line. If unsure, treat it as FULL.

**FULL**: anything with money, personal data or the law: checkout, payments, prices, discounts, orders, shipping and tax rules, customer accounts, email sign-up and sending, cookies, analytics and pixels, legal pages, product safety and material claims, deploy setup, domain and DNS. Gets a separate QA audit session before merge, plus a check on a real phone.

**LIGHT**: copy, layout, images, animation, styling, small fixes. The ship checklist and a phone check are enough.

## Ship checklist, every pull request

1. `npm run check` passes (typecheck, lint, format check) with 0 errors and 0 warnings. On a fresh clone, run `npx next typegen` first: the typecheck needs the generated `PageProps` and `LayoutProps` types.
2. `npm run build` passes with 0 errors and 0 warnings.
3. Preview deploy works; checked on a real phone and a desktop browser.
4. Nothing secret staged (`.env.local`, keys); no test data or debug code left in.
5. Accessibility basics: headings, alt text, labels, contrast, keyboard focus.
6. Page speed checked on mobile for any page that changed.
7. The PR description says what changed, the level (FULL or LIGHT), and how it was checked.

## Git

- One branch per piece of work, then a pull request into `main`. Never commit to `main` directly.
- No force push to shared branches. Don't rewrite history someone else pushed.
- Merging into `main` may deploy to production on Vercel, so only merge with Aram's explicit yes.

## Standing rules

- This repository is public. No secrets, keys, customer data or private business details in code, commits, PRs or comments. Keys live in `.env.local` or Vercel's settings.
- Synthetic data only. No real customer names, emails or orders in code, mocks or tests.
- Payments in test mode during the build. Real payments, production deploys and DNS changes only with Aram's explicit yes.
- No claim about materials, safety, certificates or standards on the site without the document behind it. Until the factory's certificates are in, the site makes none.
- No tracking before consent. Any new third-party script is FULL.
- Don't change the types in `src/types` without asking first (README, data rules).
- Check current official documentation before any irreversible, payment or legal step.

## Product facts the site may use

- Product: the Glint Bottle, 180 ml and 240 ml. Colours: Beige, Mocha, Light Beige.
- Shop locale `nl-NL`, currency EUR (`src/config/site.ts`). Site copy is in English.
- Prices are placeholders until confirmed. Don't present mock prices or stock as real.

## Reports

End every task with a short report: what changed (files), the level, results of `npm run check` and `npm run build`, what still needs a phone or browser check, and anything left open.

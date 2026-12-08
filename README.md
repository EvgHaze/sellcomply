# SellComply

EU compliance toolkit for cross-border e-commerce sellers: a free GPSR/EPR **checker** and a **label generator**
in 24 languages, plus country-by-country EPR reference pages and a paid documentation pack.

**Live:** https://evghaze.github.io/sellcomply/

## Why this exists

Since 12 August 2026 marketplaces have to verify a seller's packaging EPR registration before enabling a
listing (PPWR, Regulation (EU) 2025/40, Art. 45), and since 13 December 2024 every online offer has to show the
four GPSR elements (Regulation (EU) 2023/988, Art. 19) — including an EU responsible person when the seller is
outside the EU. Sellers get blocked without knowing which of the 27 registers applies to them. This site answers
that in two minutes, then sells the paperwork.

## What is in the repo

```
src/
  data/          country registers, product categories, schemes, label translations
  scripts/       checker.js and labels.js — both run entirely client-side
  pages/         Astro pages: tools, 12 country guides, 27-country table, 6 guides, pack + checkout
  lib/           site config, payment rails, base-path helper
scripts/
  sitemap.mjs    post-build sitemap + robots
  indexnow.mjs   submit URLs to Bing/Yandex after deploy
  pack/          generators for the paid DOCX/PDF deliverables
```

## Run it

```bash
pnpm install
pnpm dev      # http://localhost:4321/sellcomply
pnpm build    # static output in dist/
```

## Deploy

Push to `main`. GitHub Actions builds and publishes to Pages. For a custom domain set
`SITE_URL=https://your.domain BASE_PATH=/` at build time and configure the domain in the repo settings.

## Payments

All three rails live in `src/lib/payments.ts`: card (Gumroad/Paddle), crypto (NOWPayments/CoinGate or direct
wallets), Russian cards (YooKassa/Boosty). No backend required — every rail is a link or an address.

## Data & accuracy

Country data is compiled from the national registers and the EUR-Lex texts, with the check date shown on every
page. Where a market could not be verified against a primary source it is labelled as a summary and links to the
register instead of inventing a fee.

Not legal advice.

## Licence

Code: MIT. Country data and written content: © SellComply. The paid pack files are licensed for use inside the
purchasing business.

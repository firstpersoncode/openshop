# openshop

Monorepo containing the `open*` component repositories as Git submodules.

## Components

- `openstore` — the main dashboard, product catalogs, CMS, and connector for other dashboards (finance, marketing, customers).
- `openagent` — service that handles the chatbot with business knowledge.
- `openfin` — service that handles all finance-related concerns: billings, orders, invoices, payment gateway, refunds, etc.
- `openid` — service that handles all customer identity and authentication.
- `openmark` — service that handles all marketing-related concerns: campaigns, automated content posting, notifications.
- `openfront` — frontend for the storefront.

## Clone

```bash
git clone --recurse-submodules https://github.com/firstpersoncode/openshop.git
```

## Update submodules

```bash
git submodule update --init --recursive
```
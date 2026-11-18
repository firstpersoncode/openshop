# openshop

Monorepo containing the `open*` component repositories as Git submodules.

## Components

### openstore

The central back-office dashboard and integration hub of the platform. It owns the product catalog and the content management system, and aggregates the operational dashboards for finance, marketing, and customers into a single place. Other services push their domain data here so operators can manage products, content, and cross-functional workflows without switching tools.

Responsibilities:
- Product catalog management (products, variants, collections, inventory).
- Content management (pages, media, storefront content blocks).
- Aggregation of finance, marketing, and customer dashboards.
- Orchestration entry point that connects the other `open*` services.

### openagent

The conversational service that powers the platform chatbot. It answers questions using business knowledge such as product details, policies, orders, and FAQs, and can be embedded in the storefront or the back office. It is designed to stay grounded in the company's own data rather than hallucinating.

Responsibilities:
- Chatbot API for storefront and dashboard clients.
- Retrieval over business knowledge (products, policies, docs).
- Conversation state and session handling.
- Guardrails to keep answers within approved business context.

### openfin

The finance and commerce backend. It handles everything money-related across the order lifecycle, from checkout and payment capture to invoicing, refunds, and reconciliation. It integrates with external payment gateways and exposes financial records to `openstore` for reporting.

Responsibilities:
- Order lifecycle (creation, fulfillment status, cancellation).
- Billing and invoicing.
- Payment gateway integration and transaction capture.
- Refunds, credits, and reconciliation.
- Financial reporting data for the dashboard.

### openid

The identity and authentication service for customers. It centralizes sign-up, login, session management, and profile data so the storefront and other services do not each implement their own auth. It issues and validates tokens consumed by `openfront` and the backend services.

Responsibilities:
- Customer registration and login (email/password, social, SSO).
- Session and token issuance/validation.
- Customer profile and account management.
- Role/permission checks for customer-facing features.

### openmark

The marketing automation service. It manages campaigns and automates content distribution across channels, including scheduled posts and customer notifications. It consumes product and customer data to target the right audience and reports engagement back to `openstore`.

Responsibilities:
- Campaign creation and scheduling.
- Automated content posting to configured channels.
- Customer notifications (email, push, in-app).
- Audience targeting using catalog and customer data.
- Engagement metrics for the dashboard.

### openfront

The customer-facing storefront frontend. It renders the buyer experience: browsing the catalog, product detail pages, cart, checkout, and account area. It consumes APIs from `openstore`, `openid`, `openfin`, and `openagent` rather than owning business logic.

Responsibilities:
- Storefront UI (catalog browsing, product detail, search).
- Cart and checkout flow.
- Customer account area (orders, profile).
- Integration with identity, finance, and chatbot services.

### openworker

The background worker service that handles asynchronous, long-running, and scheduled tasks for the platform. It offloads work that should not block request/response flows, such as order processing, fulfillment, and email notifications, and runs them reliably with retries and observability.

Responsibilities:
- Order processing and fulfillment workflows.
- Email and notification delivery.
- Scheduled/background jobs and retries.
- Event-driven task consumption from other services.
- Job status tracking and observability.

## Clone

```bash
git clone --recurse-submodules https://github.com/firstpersoncode/openshop.git
```

## Update submodules

```bash
git submodule update --init --recursive
```
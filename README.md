# OpenShop

OpenShop is a single-repository modular-monolith application for Indonesian small businesses.

## Architecture

- One Next.js application serves the owner workspace and public customer experiences.
- One Go backend codebase contains the API and background-worker processes.
- Seven logical domains live inside the backend. They are not separately deployed services.
- PostgreSQL is the authoritative transactional store.
- Terraform defines infrastructure. Docker Compose and Nginx define deployment. GitHub Actions will validate and promote reviewed repository revisions.
- Secrets and Terraform state never belong in Git.

## Layout

```text
apps/web/                 Next.js application
services/backend/         Shared Go module
  cmd/api/                HTTP API process
  cmd/worker/             Worker process, added with durable job runtime
  internal/domains/       Logical business domains
  internal/platform/      Shared technical infrastructure
api/openapi/              Versioned API contract
db/migrations/             PostgreSQL migrations
infra/terraform/           Cloud infrastructure definitions
infra/environments/        Non-secret environment configuration
deploy/compose/             Docker Compose definitions
deploy/nginx/               Reverse-proxy configuration
.github/workflows/          CI and deployment automation
packages/                   Shared frontend packages when justified
```

## Toolchain baseline

- Go 1.27.4, current stable patch verified against the official Go release page on 24 November 2026.
- Node.js 26.13.1, an Active LTS release as of 24 November 2026.
- pnpm 12.19.0.
- Next.js 16.4.6 and React 19.3.0, retained from the existing frontend scaffold.
- PostgreSQL 18 remains the MVP baseline, subject to managed-service availability verification.

The Node.js major version and Go patch are pinned in `.nvmrc` and `.go-version`. Package versions are declared in the web package manifest. Review supported patch updates as part of maintenance.

## Local development

Prerequisites: Go 1.27.4, Node.js 26.13.1, pnpm 12.19.0.

```bash
pnpm install
pnpm dev
```

Backend checks:

```bash
cd services/backend
go test ./...
go vet ./...
```

Frontend checks: `pnpm lint`, `pnpm typecheck`, `pnpm build`.

This foundation contains no business workflows, database schema, payment provider, campaign integration, or production worker runtime. Those are implemented in the sequenced engineering backlog.

## Previous component repositories

The former openagent, openfin, openfront, openid, openmark, openstore, and openworker repositories remain available in GitHub as historical source repositories. Their initial contents were framework and service scaffolds, not implemented business capabilities. They are no longer linked as Git submodules or treated as separately deployable MVP services.

# HTTP API contract

The authoritative API contract is `openapi.json`, an OpenAPI 3.1 document.

## Versioning

Business and customer application endpoints are added under `/api/v1`. Operational probes such as `/healthz` and `/readyz` are infrastructure endpoints and remain unversioned.

The OpenAPI `info.version` identifies the contract revision. It is not the HTTP API major version. Breaking changes to published application endpoints require a new API version path and an explicit migration policy.

## Contract ownership

- The Go backend owns runtime behavior and authorization.
- This document defines the externally observable HTTP contract.
- Frontend clients and generated types must derive from this contract rather than independently redefining API shapes.
- A contract change must include corresponding backend behavior and tests.
- The CI workflow runs a dependency-free structural check to prevent malformed JSON or removal of the required operational endpoints. A full OpenAPI schema linter and generated TypeScript client are introduced when application endpoints are added.

## Current endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/healthz` | Process liveness, independent of external dependencies |
| GET | `/readyz` | Traffic readiness, currently a scaffold that returns ready until dependency checks are wired |

The readiness endpoint must be extended to check mandatory local dependencies when the database and other required services are introduced. Liveness must remain independent of third-party availability.

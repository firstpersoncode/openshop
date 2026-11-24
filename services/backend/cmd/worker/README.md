# Worker process

The worker executable is introduced with engineering backlog task D01, together with the PostgreSQL-backed River runtime, durable job lifecycle, retry policy, concurrency limits, and shutdown behavior.

Do not deploy a placeholder or in-memory worker. The API and worker will be separate processes built from this same Go module and immutable backend image.

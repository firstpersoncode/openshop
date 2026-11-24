# Database migrations

Version-controlled PostgreSQL migrations are managed with Goose and added with task C02. Application startup must not apply schema changes. Reviewed migrations run as an explicit release step.

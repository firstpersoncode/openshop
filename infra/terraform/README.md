# Terraform

Terraform is the source of truth for provisioned DigitalOcean and Cloudflare infrastructure.

Keep reusable infrastructure definitions here and environment-specific, non-secret inputs under ../environments. Terraform state and credentials are external protected state and must never be committed.

The initial infrastructure implementation is tracked by backlog task B01.

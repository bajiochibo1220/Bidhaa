# Security Vault ownership

The security infrastructure owns Vault services, secret lifecycle boundaries, and critical-change approval gates.

## Responsibilities

- Secret-bearing values remain outside application source and client bundles.
- Critical security changes require explicit approval and auditable review.
- Access policies are infrastructure concerns and must not expose business-domain secrets.
- Business workflows may request access through approved interfaces but must not manage Vault internals.

No secrets, provider configuration, Vault integration, approval workflow, or runtime credential logic is implemented here.

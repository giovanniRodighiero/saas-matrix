# Architecture and stack

- Node.js v24
- Fastify
- PostgreSQL

## Conventions and rules

- The project uses TS types stripping, every TS file needs to comply with potential limitations of this choice;
- List responses use `{ data: T[], metadata: { total, page, page_size, total_pages } }` structure;
- **Import order**: 1) third-party + workspace (`@acme/*`), 2) `~` aliases, 3) relative paths
  - Separate groups with a blank line
  - `import type` must stay with its source package (no separate `import type` block)
  - Members within an import should be sorted alphabetically

## Deployment

- Docker multi-stage builds with Node.js type stripping
- Dev compose relies on `infra/docker-compose.yml` for Postgres
- Prod compose uses `.env.production` and resource limits

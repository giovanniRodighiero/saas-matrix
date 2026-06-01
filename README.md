# SaaS Template

A full-stack SaaS monorepo template extracted. It uses npm workspaces and shares conventions, tooling, and architecture across all packages.

## What's included

```
root/
├── shared/          # Shared types/schemas (@acme/shared)
├── web/
│   ├── core-api/    # Fastify REST API (@acme/core-api)
│   └── end-user/    # Vite React frontend
├── infra/           # Docker Compose (Postgres)
├── scripts/         # Git/GitHub workflow helpers
└── .github/         # CI/CD (Docker + rsync deploys)
```

**Stack:** Node.js 24 · TypeScript (type stripping) · Fastify 5 · React 19 · Vite 7 · Tailwind CSS v4 · Postgres · TanStack React Query · TypeBox · i18next · MSW · oxlint/oxfmt · husky

## How to use this template

### 1. Create a new project

```bash
cp -r saas-matrix /path/to/your-new-project
cd /path/to/your-new-project
```

### 2. Replace placeholders

Search the entire project and replace:

| Placeholder        | Example replacement |
| ------------------ | ------------------- |
| `__PROJECT_NAME__` | `my-saas`           |
| `@acme/`           | `@my-saas/`         |

Key files that contain placeholders:

- `package.json` — project name, workspace names
- `infra/docker-compose.yml` — postgres user
- `web/core-api/.env.sample` — database URL
- `web/core-api/docker-compose.yml` — network name
- `web/core-api/docker-compose.production.yml` - (check resource limits)
- `web/core-api/Dockerfile` — entrypoint path
- `web/end-user/index.html` — page title + description
- `web/end-user/src/libs/i18n/locales/en.json` — app description
- `.github/workflows/*.yml` — deploy paths
- `.oxfmtrc.json` — internal patterns

### 3. Customize the stack

The template is opinionated but modular. Remove what you don't need:

- **No i18n?** Remove `i18next`, `react-i18next`, delete `src/libs/i18n/`
- **No API mocks?** Remove `msw`, delete `src/libs/api-mocks/`, remove `enableMocking()` from `src/main.tsx`
- **No file uploads?** Add back `@fastify/multipart` and `plugins/multipart.ts` if needed (MinIO was excluded)
- **Different database?** Swap `@fastify/postgres` for your driver
- **No Docker?** Remove `Dockerfile` and `docker-compose*.yml`

### 4. Install and run

```bash
npm install
npm run dev          # runs API + frontend concurrently
npm run dev:mocks    # frontend with MSW mocks (no API needed)
```

### 5. Start coding

- **API routes** go in `web/core-api/routes/` — see `routes/items/` for a full CRUD example
- **Frontend features** go in `web/end-user/src/features/` — see `features/example/` for the api → queries → component pattern
- **Shared types** go in `shared/index.ts`
- **Migrations** go in `web/core-api/migrations/`

## Key conventions

- **Import order**: third-party/workspace → `~` alias → relative, separated by blank lines
- **TypeScript**: type stripping (`--experimental-strip-types`), `.ts` extensions in imports, `erasableSyntaxOnly`
- **Components**: PascalCase files, `type` for props (never `interface`), barrel `index.ts` only for multi-export modules
- **List responses**: `{ data: T[], metadata: { total, page, page_size, total_pages } }`
- **Error responses**: `{ code: string, message: string }`
- **Feature folders**: `api.ts` → `queries.ts` → components
- **Styling**: Tailwind v4 CSS-first (`@theme` in `index.css`)

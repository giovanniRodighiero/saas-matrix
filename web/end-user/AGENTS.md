# Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run dev:mocks` | Start with MSW API mocks |
| `npm run build` | Type-check + Vite build |
| `npm run lint` | Lint with oxlint |
| `npm run preview` | Preview production build |

## Code Conventions

- Use `type` for component props, not `interface`
- Use path aliases: `~components/*`, `~features/*`, `~libs/*`
- Barrel exports (`index.ts`) only for modules that export multiple things
- PascalCase for component files, camelCase for utilities/hooks/configs
- **Import order**: 1) third-party + workspace (`@acme/*`), 2) `~` aliases, 3) relative paths
- Separate groups with a blank line; `import type` stays with its source package
- Prefer standalone components over inline render functions

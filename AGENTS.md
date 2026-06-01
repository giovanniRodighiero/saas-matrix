# **PROJECT_NAME**

## Agent behaviour guidelines

### 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

### 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.
Before implementing:

- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:

- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## Import conventions

Enforce import order in every file:

1. **Third-party / workspace packages** — e.g. `@acme/*`, `react`, `fastify`
2. **Path alias imports** — e.g. `~components/*`, `~features/*`, `~libs/*`
3. **Relative imports** — e.g. `./Component`, `../utils`

Separate each group with a blank line. Keep `import type` grouped with its source (not moved to a separate block).

## Architecture and Project structure

- `web/end-user/`: Vite React.js frontend. Refer to its own `AGENTS.md` at `web/end-user/AGENTS.md`;
- `web/core-api/`: Node.js web server built with Fastify. Exposes REST API. Refer to its own `AGENTS.md` at `web/core-api/AGENTS.md`;
- `shared/`: Shared package with types, utilities and business logic. Refer to its own `AGENTS.md` at `shared/AGENTS.md`;

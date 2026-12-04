# Fastify & TypeScript Starter

A small starter for APIs with Fastify 5 and TypeScript 7. Node.js runs the `.ts` files directly (type stripping), so there is no build step.

## Requirements

- Node.js 24 or higher (`.node-version` pins 26, the current LTS)
- pnpm 12 (`corepack enable` picks the version from `packageManager`)

## Quick start

```bash
git clone https://github.com/matschik/fastify-typescript-starter.git
cd fastify-typescript-starter
pnpm install
cp .env.example .env   # optional
pnpm dev
```

Open http://localhost:3006. Routes: `/`, `/health`, `/api/v1/user`.

## Scripts

| Script           | What it does                                         |
| ---------------- | ---------------------------------------------------- |
| `pnpm dev`       | Run with `node --watch` and reload on change         |
| `pnpm start`     | Run once (production)                                |
| `pnpm test`      | Run tests with Vitest, using Fastify `app.inject`    |
| `pnpm typecheck` | Type check with `tsc` (TypeScript 7, native)         |
| `pnpm lint`      | Lint with Oxlint                                     |
| `pnpm format`    | Format with Oxfmt (`format:check` only verifies)     |
| `pnpm verify`    | Format check, lint, typecheck and tests (same as CI) |

## Environment variables

`PORT` (default 3006), `HOST` (default 0.0.0.0), `LOG_LEVEL` (default info). Node loads `.env` when the file exists.

## Structure

```
src/
  index.ts        # Entry point: listen and graceful shutdown
  app.ts          # buildApp() factory, also used by tests
  router.ts       # Route registration
  controller/     # Route handlers
  app.test.ts     # Route tests
```

## Choices

- **Node `--env-file` and `--watch`** replace `cross-env` and `dotenv`.
- **TypeScript 7** (native compiler) only checks types. Node strips them at run time, so the config uses `erasableSyntaxOnly`.
- **Oxlint and Oxfmt** replace Prettier: one fast toolchain for lint and format.
- **Vitest** with `app.inject` tests routes without opening a port.
- **pnpm** is the single package manager (the repo had two lockfiles).

## License

MIT

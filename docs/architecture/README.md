# Spartus Pet — Architecture Documentation

This folder contains the migration architecture deliverables for the Spartus Pet SaaS platform, aligned with feature **migração cloud/stack** (RF-010 through RF-013).

| Document | RF | Description |
| -------- | -- | ----------- |
| [01-current-architecture.md](./01-current-architecture.md) | RF-010 | Current monolith architecture, dependencies, risks |
| [02-target-architecture.md](./02-target-architecture.md) | RF-011 | Target Next.js + AWS architecture and cost estimate |
| [03-migration-plan.md](./03-migration-plan.md) | RF-012 | Migration phases, go/no-go, data strategy, rollback |
| [04-modularization-backlog.md](./04-modularization-backlog.md) | RF-013 | Initial modularization backlog for future releases |

## Code scaffold

The target frontend architecture is implemented under `app/` in this repository:

- **Frontend:** `app/src/components/landing/` (public marketing), design tokens, CSS animations
- **Backend (BFF):** `app/src/app/api/` (Route Handlers), `app/src/server/` (server-side logic)
- **Shared:** `app/src/types/`, `app/src/lib/`, `app/src/hooks/`

Run quality gates from `app/`:

```bash
yarn lint && yarn prettier:check && yarn test && yarn build && yarn audit:ci
```

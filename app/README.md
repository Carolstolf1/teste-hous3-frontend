# HOUS3 AWS Landing Page

Marketing landing page built with Next.js 16, React 19, and Tailwind CSS v4.

## Development

```bash
cd app
yarn install
yarn dev
```

## Quality gates

```bash
cd app
yarn lint
yarn prettier:check
yarn test
yarn build
yarn audit:ci
```

## Structure

### Frontend

- `src/components/landing/` — public marketing sections
- `src/components/icons/` — custom SVG icons
- `src/components/ui/` — shared UI primitives (Card, Badge)
- `src/app/tokens/` — design tokens
- `src/hooks/` — scroll reveal and animated counters
- `src/lib/` — shared utilities (`cn`, layout helpers)

### Backend (BFF)

- `src/app/api/` — Next.js Route Handlers (REST endpoints)
- `src/server/` — server-only domain logic and HTTP helpers
- `src/types/` — shared TypeScript types (API contracts)

### API endpoints

| Route | Method | Description |
| ----- | ------ | ----------- |
| `/api/health` | GET | Service health check |

## Architecture docs

Migration architecture documentation (RF-010–RF-013) lives in [`../docs/architecture/`](../docs/architecture/).

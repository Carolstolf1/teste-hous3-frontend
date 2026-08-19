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

- `src/components/landing/` — public marketing sections
- `src/components/icons/` — custom SVG icons
- `src/app/tokens/` — design tokens
- `src/hooks/` — scroll reveal and animated counters

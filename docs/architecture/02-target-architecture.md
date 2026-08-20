# RF-011 — Target Architecture (Next.js + AWS)

## Overview

The target architecture migrates Spartus Pet from Vanilla JS + Supabase + Netlify to a **modular Next.js application** on AWS, preserving continuity for ~17 active clients.

This repository (`teste-hous3-frontend`) implements the **frontend scaffold** of that target architecture.

## Target stack

| Layer | Service | Rationale |
| ----- | ------- | --------- |
| Frontend | Next.js 16 (App Router) + React 19 | SSR/RSC, unified front/back in one deploy unit |
| Styling | Tailwind CSS v4 + design tokens | Maintainable theming, no runtime CSS-in-JS |
| API (BFF) | Next.js Route Handlers (`app/api/`) | Colocated with frontend; gradual extraction to microservices later |
| Auth | Amazon Cognito (or Supabase Auth during transition) | Managed MFA, tenant-aware pools |
| Database | Amazon RDS PostgreSQL (Aurora Serverless v2) | Compatible with existing Postgres schema; multi-AZ |
| File storage | Amazon S3 + CloudFront | Pet photos, documents, NF-e artifacts |
| Background jobs | Amazon SQS + Lambda (or EventBridge) | Async finance reconciliation, notifications |
| Hosting | AWS Amplify or ECS Fargate behind ALB | Next.js SSR support, auto-scaling |
| Observability | CloudWatch + X-Ray + Sentry | Latency, error rate, actionable alerts |
| CI/CD | GitHub Actions → AWS | Lint, test, build, deploy per environment |

## Repository layout (this repo)

```
app/
├── src/
│   ├── app/                  # App Router pages + API routes
│   │   ├── api/health/       # Health check endpoint (BFF entry point)
│   │   ├── layout.tsx        # Root layout, fonts, metadata
│   │   ├── page.tsx          # Landing home
│   │   └── tokens/           # Design tokens (@theme)
│   ├── components/
│   │   ├── landing/          # Public marketing sections
│   │   ├── icons/            # Custom SVG icons
│   │   └── ui/               # Shared UI primitives (Card, Badge)
│   ├── server/               # Server-only logic (never imported by client)
│   │   ├── config/           # Environment helpers
│   │   ├── health/           # Health status domain
│   │   └── http/             # Response helpers
│   ├── hooks/                # Client hooks (scroll reveal, counters)
│   ├── lib/                  # Shared utilities (cn, layout helpers)
│   └── types/                # Shared TypeScript types
```

## Multi-tenant model (target)

- **Tenant** = pet establishment (client of Spartus)
- **Unit** = physical location within a tenant (franchise scenario)
- Tenant/unit context resolved server-side via JWT claims — not browser localStorage
- Row-level security enforced in PostgreSQL + application layer

## Qualitative cost / operation estimate (post-migration)

| Item | Current (est.) | Target (est.) | Notes |
| ---- | -------------- | ------------- | ----- |
| Hosting | Netlify free/low tier | $50–150/mo (Amplify/Fargate) | Scales with traffic |
| Database | Supabase Pro ~$25/mo | $80–200/mo (Aurora Serverless) | Better isolation, backups |
| Auth | Included in Supabase | $0–50/mo (Cognito MAU-based) | Depends on user count |
| Observability | Minimal/none | $20–50/mo (CloudWatch + Sentry) | Required for production confidence |
| Operations | Founder firefighting | 2–4h/week planned maintenance | Automated CI/CD reduces manual deploys |

**Net impact:** Moderate cost increase (~$100–300/mo) offset by reduced incident time, ability to scale sales, and isolated staging/production environments.

## Out of scope for this scaffold

- Full Spartus business modules (financeiro, agendamento, etc.)
- Cognito / RDS provisioning
- Data migration scripts
- Production cutover

These belong to subsequent build releases derived from the modularization backlog (RF-013).

# RF-012 — Migration Plan (Phases, Go/No-Go, Rollback)

## Guiding principles

1. **No big-bang cutover** — ~17 active clients must not experience downtime.
2. **Staging isolation** — replica environment must never share production database.
3. **Incremental validation** — each phase has measurable exit criteria before proceeding.
4. **Rollback at every phase** — DNS/feature-flag revert without data loss.

## Phases

### Phase 0 — Foundation (current)

**Goal:** Scaffold target architecture and document current state.

| Deliverable | Status |
| ----------- | ------ |
| Next.js app architecture (this repo) | In progress |
| Architecture documentation (RF-010–013) | In progress |
| Isolated staging replica (legacy system) | Pending |
| CI quality gates | Done (this repo) |

**Exit criteria:** Docs approved, scaffold builds and passes gates, staging replica isolated from prod.

### Phase 1 — Read-only mirror

**Goal:** Deploy Next.js shell that reads from replicated PostgreSQL (read-only).

- Sync prod → staging DB nightly (pg_dump / DMS)
- Next.js pages display dashboard summaries (no writes)
- Legacy system remains write path

**Go/no-go:**

| Criterion | Threshold |
| --------- | --------- |
| Staging DB fully isolated | Zero prod connection strings in staging |
| Read latency p95 | < 500ms for dashboard queries |
| Data freshness | < 24h lag acceptable for read-only views |

**Rollback:** Disable Next.js deployment; legacy system unaffected.

### Phase 2 — Dual-write (selected modules)

**Goal:** Migrate low-risk modules first (e.g., activity log, read-only reports).

- Feature flags per tenant for new write path
- Dual-write to legacy + new API with reconciliation job
- Financeiro **excluded** until Phase 4

**Go/no-go:**

| Criterion | Threshold |
| --------- | --------- |
| Dual-write consistency | 99.9% match over 7-day window |
| Zero data loss incidents | 0 in staging soak test |
| Multi-login bug resolved | Server-side tenant context verified |

**Rollback:** Flip feature flag off; legacy remains source of truth.

### Phase 3 — Auth migration

**Goal:** Move authentication to Cognito (or hardened Supabase) with server-side tenant claims.

- Parallel auth: users can log in via old or new during transition
- Session migration script for active sessions

**Go/no-go:**

| Criterion | Threshold |
| --------- | --------- |
| All test tenants login via new auth | 100% in staging |
| Multi-unit switching | No data loss on refresh (automated test) |

**Rollback:** Revert DNS to legacy auth endpoint.

### Phase 4 — Critical modules (financeiro, agendamento)

**Goal:** Migrate highest-risk modules with extended soak period.

- Financeiro: transactional integrity tests, bank reconciliation validation
- Agendamento: multi-unit calendar with server-side state

**Go/no-go:**

| Criterion | Threshold |
| --------- | --------- |
| Financial reconciliation | 100% match for 30-day pilot tenant |
| Client-reported bugs | 0 P0/P1 for 14 days on pilot |
| Automated test coverage | Critical paths covered |

**Rollback:** Per-tenant feature flag revert; financial data reconciled from legacy audit log.

### Phase 5 — Full cutover

**Goal:** All tenants on new stack; legacy decommissioned.

**Go/no-go:**

| Criterion | Threshold |
| --------- | --------- |
| All active tenants migrated | 100% |
| Legacy error rate | N/A (decommissioned) |
| 30-day stability | 0 P0 incidents |

**Rollback:** Keep legacy read-only archive for 90 days; emergency DNS revert documented.

## Data strategy

1. **Schema migration:** Flyway/Liquibase incremental migrations on Aurora
2. **Historical data:** One-time bulk import + incremental sync during dual-write
3. **Backup:** Automated RDS snapshots (daily) + point-in-time recovery
4. **Validation:** Row-count and checksum comparison scripts after each sync

## Rollback playbook (summary)

| Trigger | Action | RTO |
| ------- | ------ | --- |
| P0 financial bug in new system | Feature flag off per tenant | < 15 min |
| Auth failure affecting all users | DNS revert to legacy | < 30 min |
| Data corruption detected | Restore RDS snapshot, pause writes | < 2h |
| Performance degradation | Scale up / revert to legacy read path | < 1h |

## Client communication

- Notify affected tenants 48h before each phase affecting their module
- Maintain status page during migration weekends
- WhatsApp support channel remains active (current client pattern)

# RF-013 — Modularization Backlog

Initial backlog to decompose the Spartus Pet monolith, aligned with the target architecture (RF-011) and migration phases (RF-012).

Priority legend: **P0** = blocks migration, **P1** = high business value, **P2** = improves maintainability.

## Epic 1 — Platform foundation

| ID | Item | Priority | Release |
| -- | ---- | -------- | ------- |
| M-001 | Next.js app scaffold with CI gates | P0 | R1 (this task) |
| M-002 | Isolated staging DB replica | P0 | R1 |
| M-003 | Environment config + secrets management (AWS SSM) | P0 | R1 |
| M-004 | Structured logging + error tracking (Sentry) | P1 | R1 |
| M-005 | Health check + uptime monitoring | P1 | R1 |

## Epic 2 — Auth & tenant context

| ID | Item | Priority | Release |
| -- | ---- | -------- | ------- |
| M-010 | Server-side tenant/unit resolution (fix multi-login) | P0 | R2 |
| M-011 | Cognito user pool with tenant claims | P0 | R2 |
| M-012 | Permission model (owner, manager, staff) | P1 | R2 |
| M-013 | Financial operation audit log | P1 | R2 |

## Epic 3 — Core modules (extract from monolith)

| ID | Item | Priority | Release |
| -- | ---- | -------- | ------- |
| M-020 | Agendamento module (calendar/kanban) | P0 | R3 |
| M-021 | PDV / vendas module | P1 | R3 |
| M-022 | Estoque module (baixa automática, granel) | P1 | R3 |
| M-023 | Financeiro module (reconciliation, Asaas) | P0 | R4 |
| M-024 | Clínica module (prontuário, vacinas) | P2 | R4 |
| M-025 | Hotel module (ocupação, day care) | P2 | R4 |

## Epic 4 — Data & integration

| ID | Item | Priority | Release |
| -- | ---- | -------- | ------- |
| M-030 | PostgreSQL schema migration tooling | P0 | R2 |
| M-031 | Dual-write reconciliation service | P0 | R3 |
| M-032 | Asaas BaaS integration (hardened) | P1 | R4 |
| M-033 | NF-e emission flow completion | P2 | R5 |

## Epic 5 — Quality & observability

| ID | Item | Priority | Release |
| -- | ---- | -------- | ------- |
| M-040 | Critical business scenario test suite | P0 | R2 |
| M-041 | Financial reconciliation automated tests | P0 | R4 |
| M-042 | Performance baseline + alerting | P1 | R3 |
| M-043 | Multi-unit E2E test (agendamento refresh) | P0 | R2 |

## Suggested release mapping

| Release | Focus | Key items |
| ------- | ----- | --------- |
| R1 (current) | Foundation + docs | M-001, M-002, M-003, M-004, M-005 |
| R2 | Auth + tenant fix | M-010, M-011, M-012, M-030, M-040, M-043 |
| R3 | Operational modules | M-020, M-021, M-022, M-031, M-042 |
| R4 | Financeiro + clinical | M-023, M-024, M-025, M-032, M-041 |
| R5 | Integrations + polish | M-033, remaining P2 items |

## Dependencies

```mermaid
graph TD
    M001[M-001 Scaffold] --> M010[M-010 Tenant context]
    M002[M-002 Staging DB] --> M030[M-030 Schema migration]
    M010 --> M020[M-020 Agendamento]
    M010 --> M023[M-023 Financeiro]
    M030 --> M031[M-031 Dual-write]
    M031 --> M023
    M040[M-040 Test suite] --> M043[M-043 Multi-unit E2E]
    M043 --> M020
```

## Out of scope (future releases)

- BaaS full financial movement automation
- Camera/regulatory compliance module
- CRM differentiation features
- Mobile native apps

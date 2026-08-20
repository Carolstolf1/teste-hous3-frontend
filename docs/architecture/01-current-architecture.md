# RF-010 — Current Architecture (Spartus Pet)

## Overview

Spartus Pet is a multi-module SaaS for the PET vertical (~17 active clients) covering:

- Banho e tosa (grooming)
- Casa de ração (pet store)
- Hotel pet
- Clínica veterinária

The system runs as a **monolith** with tight coupling between modules and shared state.

## Stack (as-is)

| Layer | Technology |
| ----- | ---------- |
| Frontend | Vanilla JavaScript + CSS (no framework) |
| Backend | Netlify Functions (serverless) |
| Database | Supabase / PostgreSQL |
| Auth | Supabase Auth (multi-unit / tenant logic embedded in client) |
| Hosting | Netlify |
| Payments | Asaas BaaS (partial integration) |

## Module structure

All four business modules share:

- A single frontend codebase with module-specific views loaded dynamically
- Shared PostgreSQL schema with tenant/unit scoping via application logic
- Netlify Functions for API endpoints (financeiro, agendamento, estoque, clínica, hotel)
- Client-side session/state for multi-unit switching (source of multi-login bugs)

## Dependencies and coupling points

1. **Shared database schema** — financial, scheduling, inventory, and clinical records reference the same tables with weak boundary enforcement.
2. **Client-side tenant context** — unit/tenant selection lives in browser state; page refresh loses context (multi-login bug).
3. **Financeiro ↔ PDV ↔ Estoque** — sales, stock deductions, and financial entries are triggered in sequence without transactional guarantees across functions.
4. **Auth ↔ Permissions** — coarse module-level access (basic / total / custom); no granular financial permissions or audit trail.
5. **Supabase RLS** — partially relied upon but business rules duplicated in frontend and functions.

## Risks

| Risk | Impact | Likelihood |
| ---- | ------ | ---------- |
| Financial inconsistencies (duplicate charges, bank mismatch) | High — client trust | Observed (2+ clients) |
| Multi-login data loss on refresh | High — blocks multi-unit sales | Observed |
| Staging shares production DB | Critical — any test affects live clients | Confirmed |
| No automated test baseline | Medium — regressions undetected | High |
| Monolith coupling slows isolated fixes | Medium — "fix one, break ten" loop | High |
| No observability / alerting | Medium — incidents discovered by clients | High |

## Technical debt summary

- ~4k lines of dead code removed manually; more likely remains
- No formal permission model for financial operations
- No structured logging or error tracking
- Smoke tests only; no CI quality gates on legacy repo

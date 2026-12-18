# Spendlee — agent.md

> Root source of truth for all human and AI contributors. **Read this file fully before implementing any feature.** If code and this file disagree, stop, flag the conflict, and resolve it explicitly (update this file via an ADR) — never silently diverge.

> **Revision log**
> - **v1.2** — Added §21A.13 *Global Design System Implementation* (mandatory `next/font` setup in `frontend/app/layout.tsx`, central tokens in `frontend/app/globals.css`, Tailwind v4 CSS-first theme mappings, `font-sans`/`font-inter` utilities, typography utilities, development rules, verification checklist). **Recharts mandated for all frontend charts.** Token location consolidated from `styles/tokens.css` + `styles/globals.css` into the single `frontend/app/globals.css` (§5, §21A.4, §21A.12). No architectural, security, ledger, or roadmap-order changes.
> - **v1.1** — Added §21A *Brand Identity & Design System* (official palette, Manrope/Inter typography, semantic design tokens, light/dark themes, component language, financial visualization, motion, accessibility). Cross-references updated in §3.1, §5, §21, §22, §23, §26, §27, §28, §29. No architectural, security, ledger, or roadmap-order changes.
> - **v1.0** — Initial specification.

---

## 0. How to Read This Document

Requirement levels used throughout:

| Tag | Meaning |
|---|---|
| **[MUST]** | Mandatory. Violations block merge. |
| **[SHOULD]** | Recommended practice. Deviate only with a documented reason. |
| **[FUTURE]** | Designed-for, not built in the initial release. |
| **[EXCLUDED]** | Explicitly out of scope for the initial release. |

### 0.1 First-run checklist for any agent (before changing anything)
1. Inspect the repository: does `frontend/`, `backend/`, `infrastructure/`, `docs/` exist? Read existing configs (`package.json`, `tsconfig`, `docker-compose`, CI files, lint configs, existing docs).
2. Preserve working structures and conventions. Do not overwrite useful docs without reviewing them.
3. Identify conflicts with this architecture and report them before acting.
4. Identify which roadmap phase (§22) the work belongs to. Do not build future-phase features early.
5. Read the relevant file(s) under `docs/` (§26).

---

## 1. Product Identity

- **Name:** Spendlee
- **Category:** Personal Finance Management Platform
- **Tagline (proposed):** *Take control of your money.*
- **Initial market:** Nigeria (NGN, Africa/Lagos). **Future:** international users, multi-currency.
- **Positioning:** modern, premium, trustworthy, intelligent, user-friendly fintech.

### 1.1 What Spendlee is
A **financial record-management and planning platform**: users record, organize, understand and plan their personal finances.

### 1.2 What Spendlee is NOT [EXCLUDED]
- Not a bank, payment processor, money-transfer service, or custodian of funds.
- Never imply Spendlee holds deposits or executes real bank transactions. UI copy, emails, docs and API naming must reflect this (e.g. "record a transfer", not "send money").
- No bank credential collection or storage. No bank/open-banking integrations in v1.
- No AI assistant in v1 (architecture must allow it later, §2.12).
- No claims of regulatory approval, licensing, or compliance certification — ever.

---

## 2. Functional Modules

All figures shown to users come from authoritative backend data. The client never computes authoritative balances or totals.

### 2.1 Dashboard (Phase 4)
Total balance, income, expenses, available balance, savings overview, net worth overview, recent transactions, income-vs-expense chart, spending trends, budget performance, upcoming bills, savings-goal progress, activity summary. Filterable by date range and account. **Currency boundaries respected: never sum across currencies without explicit conversion.**

### 2.2 Financial Accounts (Phase 3/4)
Multiple accounts per user: bank, cash wallet, savings, digital wallet, other. Fields: name, type, currency, opening balance, current balance (derived), description, status, created date, transaction history. Create / edit / **archive** / view. **Archiving never deletes history.** Currency is immutable after the first posting.

### 2.3 Income (Phase 3/4)
Amount, currency, category (salary, business, freelance, gifts, investments, other), receiving account, date received, description, notes, optional receipt, created timestamp.

### 2.4 Expenses (Phase 3/4)
Amount, currency, category (food, transport, rent, utilities, healthcare, shopping, education, entertainment, subscriptions, other; plus Nigerian-relevant categories, §20), paying account, date, description, notes, optional receipt. Search, filter, sort, paginate, date-range.

### 2.5 Transfers (Phase 3)
Between the user's own accounts. **Never income or expense.** Two-sided ledger postings, atomic. Cross-currency transfers follow §6.8.

### 2.6 Budgets (Phase 5)
Monthly, weekly, custom range; per-category or overall. Budget amount, spent, remaining, % consumed, start/end, alerts, status, history. "Spent" is computed from ledger-backed expense data.

### 2.7 Savings Goals (Phase 5)
Name, target amount, current saved, target date, linked account(s), contribution history, progress %, status. **Tracking/planning only**: contributions are not income and do not fabricate bank balances.

### 2.8 Debts & Loans (Phase 5)
Borrowed and lent. Counterparty, principal, outstanding balance, interest (where applicable), due dates, repayment schedule, partial/full repayments, history, status. Debt *tracking* only — not lending functionality.

### 2.9 Bills & Subscriptions (Phase 5)
Name, amount, currency, due date, frequency, category, reminder preferences, payment status, recurrence schedule, history. Marking a bill paid must go through the ledger (creates an expense posting) — never a status flip alone.

### 2.10 Reports & Analytics (Phase 6)
Income, expense, by-category, monthly summary, account activity, budget performance, savings progress, net-worth trend, cash flow. Exports (CSV/PDF) where appropriate. Backend data only; per-currency.

### 2.11 Notifications (Phase 5)
Extensible system: upcoming bills, budget warnings, savings milestones, recurring reminders, account activity, security alerts, financial summaries. Channels: in-app + email.

### 2.12 AI Financial Assistant [FUTURE]
Design hooks only (clean read-only reporting services, per-user data scoping, audit events). Constraints when built: accesses only the authenticated user's authorized data; **never** executes financial actions or modifies records without explicit user authorization and confirmation. Not a v1 requirement.

---

## 3. Technology Stack **[MUST]**

Changing any item requires an ADR (`docs/decisions/`) and explicit approval.

### 3.1 Frontend
Next.js (App Router) · TypeScript · Tailwind CSS v4 (CSS-first configuration) · shadcn/ui · **Recharts (the only charting library)** · Motion for React · GSAP.

**Responsibilities:** UI, interactions, client navigation, form handling, UX-level client validation, rendering backend data, temporary UI state, calling the backend REST API.

**Prohibitions:**
- No direct PostgreSQL or Redis access. No Prisma in frontend code.
- **No Next.js Server Actions or Route Handlers as a replacement for the backend REST API.** (Route handlers may exist only for non-business concerns, e.g. health/BFF-free static needs, and must be documented.)
- No duplicated authoritative financial logic; no client-computed authoritative balances.
- No backend secrets in the client bundle (`NEXT_PUBLIC_*` only for non-secret config).
- No bypassing API authorization.

**Animation policy:** Motion for React for standard transitions/micro-interactions; GSAP only for complex sequences where genuinely needed; never overlapping libraries for the same job; **respect `prefers-reduced-motion`** everywhere.

**Brand & design system:** all UI must follow the official identity in **§21A** (palette, Manrope/Inter, semantic tokens, light/dark themes) and the global implementation standard in **§21A.13**. No raw colors in components.

**Charts [MUST]:** every chart in the frontend is built with **Recharts** (via shadcn/ui `chart` primitives), styled only with design tokens (§21A.8). Do not add or mix other charting libraries (Chart.js, ApexCharts, Nivo, Victory, ECharts, D3-rendered charts, etc.) without an ADR.

**Every feature needs:** loading, empty, error, success, disabled states and validation messages.

### 3.2 Backend
Node.js · Express.js · TypeScript · PostgreSQL · Prisma · REST · JWT · Zod · Redis · BullMQ · Cloudflare R2 · Resend · Sentry · Pino · Vitest · Supertest · Docker.

**Mandatory security packages (must be in backend dependencies):**
`cookie-parser`, `csrf-csrf`, `express-rate-limit`, `helmet`, `zod`, `argon2`.
Additional libraries allowed for JWT (e.g. `jose` or `jsonwebtoken`), secure random tokens (Node `crypto`), Redis (`ioredis`), rate-limit Redis store, OpenAPI, S3 client, TOTP, etc. Do not replace mandatory packages with alternatives.

### 3.3 Infrastructure
Docker · VPS · PostgreSQL · Redis · GitHub Actions · Cloudflare R2 · TLS/HTTPS · Sentry.
Frontend, backend API, background worker and infrastructure are **independently deployable**.

---

## 4. Frontend / Backend Separation **[MUST — non-negotiable]**

- Communication is **REST only**, versioned under `/api/v1/`, via documented contracts (OpenAPI).
- The backend is the **sole authority** for: authentication, authorization, financial calculations, ledger operations, business logic, DB access, validation, background processing, audit logging, security enforcement, file authorization.
- No shared runtime code that embeds business logic. A shared *types/contract* package generated from OpenAPI/Zod is acceptable **[SHOULD]** if it contains no authoritative logic.
- Frontend code must never import backend DB models, Prisma client, or server-only modules.

---

## 5. Repository Structure **[MUST: separation | SHOULD: exact names]**

```
spendlee/
├── agent.md
├── README.md
├── .gitignore
├── frontend/
│   ├── app/                # Next.js App Router routes/layouts
│   ├── components/         # shared UI (shadcn/ui wrappers, primitives)
│   ├── features/           # feature-sliced: accounts/, budgets/, ...
│   ├── hooks/
│   ├── lib/                # utils, formatters (Money/date display only)
│   ├── services/           # typed REST API client, auth/CSRF handling
│   ├── providers/          # theme, auth, query providers
│   ├── types/
│   ├── styles/             # optional; NO color/token files here — palette & tokens live only in app/globals.css (§21A.4, §21A.13)
│   └── config/
├── backend/
│   ├── prisma/             # schema.prisma, migrations/, SQL for triggers/constraints
│   ├── src/
│   │   ├── config/         # env validation (Zod), constants
│   │   ├── modules/
│   │   │   ├── auth/ users/ accounts/ transactions/ ledger/
│   │   │   ├── budgets/ savings/ debts/ bills/ reports/
│   │   │   ├── notifications/ settings/ audit/ files/
│   │   ├── common/         # errors/ constants/ types/ utils/
│   │   ├── middleware/     # auth, csrf, rate-limit, error, correlation-id, validate
│   │   ├── database/       # prisma client, tx helpers, locking helpers
│   │   ├── queues/         # BullMQ queue definitions
│   │   ├── jobs/           # processors (idempotent)
│   │   ├── services/       # cross-module infra services (email, storage, redis)
│   │   ├── utils/
│   │   ├── types/
│   │   ├── app.ts          # Express app factory (no listen)
│   │   ├── server.ts       # HTTP bootstrap
│   │   └── worker.ts       # BullMQ worker bootstrap (separate process)
│   └── tests/              # unit/, integration/, security/, financial/
├── infrastructure/
│   ├── docker/             # Dockerfiles, compose (dev/staging/prod)
│   ├── nginx/              # reverse proxy + TLS config
│   ├── scripts/            # backup/restore, migrate, healthcheck
│   └── deployment/
└── docs/
    ├── architecture.md  database.md  financial-ledger.md  authentication.md
    ├── security.md  api.md  deployment.md  testing.md  design-system.md
    └── decisions/          # ADRs: NNNN-title.md
```

Each backend module: `*.routes.ts`, `*.controller.ts`, `*.service.ts`, `*.repository.ts`, `*.schemas.ts` (Zod), `*.types.ts`, `*.test.ts`.

---

## 6. Backend Architecture **[MUST]**

- **Routes** → declare paths + middleware chain only.
- **Controllers** → HTTP concerns only (parse validated input, call service, shape response). No business logic.
- **Services** → business rules, orchestration, transactions.
- **Repositories / data-access** → all Prisma/SQL access. Controllers never touch Prisma.
- **Middleware** → cross-cutting (auth, CSRF, rate limits, validation, errors).
- **Jobs** → thin; call the same services; never bypass ledger rules.
- Avoid giant route files and mixed-concern controllers. Keep functions small and focused.
- `app.ts` exports an app factory so Supertest can run without binding a port.

### 6.1 Middleware order (canonical)
1. Trust-proxy config (set explicitly, see §10.3)
2. Correlation ID + Pino request logger
3. `helmet`
4. CORS (strict allowlist)
5. Body parsers with size limits
6. `cookie-parser` (**before** csrf and any cookie-reading auth)
7. Global rate limiter
8. CSRF protection (`csrf-csrf`) on cookie-authenticated state-changing routes
9. Route-specific rate limiters
10. Authentication → authorization → Zod validation
11. Controller
12. 404 handler → centralized error handler → Sentry error handler

---

## 7. Financial Ledger Architecture **[MUST — highest priority]**

Spendlee is built on a **double-entry ledger**. Never implement balances by incrementing/decrementing a column. Balances are *derived from* postings; any stored balance is a reconcilable snapshot/cache.

### 7.1 Core models
- **LedgerAccount** — every posting target. Two kinds: *user-linked* (maps 1:1 to a user `FinancialAccount`, an **asset** — or liability for credit-type accounts) and *system/category* ledger accounts per user (e.g. `Income:Salary`, `Expense:Food`, `Equity:Opening-Balance`, `Clearing:FX`, `Clearing:Fees`).
- **Transaction** — the user-facing record (type: INCOME, EXPENSE, TRANSFER, OPENING_BALANCE, ADJUSTMENT, REVERSAL, REPAYMENT, BILL_PAYMENT…), with description, notes, category, date, attachments, metadata.
- **JournalEntry** — accounting unit belonging to a transaction; status `DRAFT|POSTED|REVERSED`; `postedAt`; `reversesEntryId` / `replacedByEntryId`.
- **LedgerPosting** — lines of a journal entry: `ledgerAccountId`, `direction (DEBIT|CREDIT)`, `amountMinor` (positive bigint), `currency`.
- **BalanceSnapshot** — per ledger account/currency, `balanceMinor`, `asOfPostingId/asOfTime`; reconcilable.
- **ReconciliationRecord** — result of comparing snapshots/derived balances (and, optionally, user-declared statement balances).
- **IdempotencyKey** — `(userId, key, route/operation)` unique, request fingerprint hash, stored response/transaction reference, status, expiry.
- **TransactionReference** — human/external reference numbers.

A user-facing transaction ≠ journal entry ≠ postings. Keep them distinct in code and API.

### 7.2 Debit/credit conventions (document in `docs/financial-ledger.md`)
- **Asset accounts** (bank, cash, wallet, savings): DEBIT increases, CREDIT decreases. Normal balance = debit.
- **Liability accounts** (credit cards, loans borrowed): CREDIT increases, DEBIT decreases.
- **Income accounts**: CREDIT increases. **Expense accounts**: DEBIT increases. **Equity** (opening balances): CREDIT increases.
- Examples (NGN):
  - Income ₦100,000 salary → DR `Asset:Bank` 10,000,000 kobo / CR `Income:Salary` 10,000,000.
  - Expense ₦5,000 food → DR `Expense:Food` / CR `Asset:Cash`.
  - Transfer ₦20,000 bank→cash → DR `Asset:Cash` / CR `Asset:Bank`. **Not** income/expense; income/expense totals unchanged.
  - Opening balance → DR `Asset:X` / CR `Equity:Opening-Balance`.
- Displayed balance sign handling lives in one backend function, not scattered.

### 7.3 Invariants **[MUST]**
1. A POSTED journal entry balances **per currency**: Σ debits = Σ credits.
2. Unbalanced entries can never reach POSTED (enforce in service **and** DB).
3. Posted entries and their postings are **immutable** — no UPDATE/DELETE via application paths.
4. Corrections = **reversal entry** (mirror postings) + optional **replacement entry**. Link them. Original stays.
5. Account balances are reproducible from postings alone.
6. Postings always carry an explicit currency, and a posting's currency must equal its ledger account's currency.
7. Postings have `amountMinor > 0`; direction expresses sign.
8. A journal entry has ≥ 2 postings.
9. Redis is never an authority for balances.

### 7.4 Database-level enforcement **[MUST where justified — it is justified here]**
Prisma alone does not enforce these. Add via raw SQL migrations (kept in `backend/prisma/migrations`):
- `CHECK (amount_minor > 0)`, `CHECK (direction IN ('DEBIT','CREDIT'))`, currency format check (`^[A-Z]{3}$`).
- **Deferred constraint trigger** on `ledger_postings`/`journal_entries` that validates, at transaction commit, that every POSTED entry balances per currency.
- **Immutability triggers**: reject `UPDATE`/`DELETE` on postings and on POSTED journal entries (permit only the controlled status transition `POSTED → REVERSED` flag if modeled; otherwise store reversal linkage on the reversal row).
- Unique constraints: `(userId, idempotencyKey, operation)`; one reversal per entry; unique recurring-instance keys (e.g. `(recurringId, occurrenceDate)`).
- FKs with `ON DELETE RESTRICT` for anything financial. **No cascading deletes that can destroy financial history.**
- Restrict the application DB role: no `TRUNCATE`; no DELETE on ledger/audit tables.

### 7.5 Money precision **[MUST]**
- **Integer minor units** (`BIGINT` in Postgres; `bigint` in TS) — decision recorded in ADR-0001. NGN: ₦1 = 100 kobo.
- Never use JS `number` floats for authoritative money. Use `bigint` (or a vetted decimal library for non-authoritative display/percentages).
- API transports money as `{ "amountMinor": "1250000", "currency": "NGN" }` — **string** minor units to avoid JSON number precision loss.
- Currency minor-unit exponent table lives in one module (NGN=2, USD=2, JPY=0, …).
- No silent rounding. Where rounding is unavoidable (interest, FX, percentage/budget calculations), use an explicit documented rule (default: **round half to even**, banker's rounding, applied once, at the last step), unit-tested, and recorded in `docs/financial-ledger.md`.
- Display formatting (₦, grouping, 2dp) happens only at the presentation edge.

### 7.6 Transaction safety **[MUST]**
- Every financial write runs in a **PostgreSQL transaction**.
- Concurrency: lock the affected ledger accounts (`SELECT … FOR UPDATE` in a deterministic order, e.g. by id, to avoid deadlocks) and/or use `SERIALIZABLE` with bounded retry on serialization failure. Choose per operation; document it.
- Overdraft/insufficient-funds policy is a **product decision** (see §28 assumptions); the check, if any, is done under the account lock.
- **Idempotency keys** are required on all financial write endpoints (`Idempotency-Key` header). Same key + same payload fingerprint → return the original result; same key + different payload → `409/422`; never double-post. Keys expire after a documented window (e.g. 24–72h) but the unique-posting guard for recurring/scheduled records is permanent.
- **Transfers** are atomic: both sides in one DB transaction in one journal entry.

### 7.7 Reversals & corrections
- "Edit" of a posted transaction's financial fields (amount, account, currency, date affecting period) = reverse + replace, atomically, with audit events.
- Non-financial edits (notes, description, category *metadata* that doesn't alter postings) may update the user-facing Transaction row **only if** it doesn't alter ledger meaning; category changes that reclassify income/expense accounts require reversal+replace.
- "Delete" of a transaction = reversal (status shown as voided/reversed). Never hard-delete.

### 7.8 Multi-currency readiness **[MUST design; FUTURE feature]**
- NGN is default; schema/code are currency-generic from day one.
- Never add amounts across currencies without explicit conversion.
- FX transfer: record source currency/amount, destination currency/amount, exchange rate (stored as exact decimal/rational with documented precision), conversion timestamp, fees. Treatment: per-currency balanced entries using `Clearing:FX` ledger accounts — e.g. DR `Asset:USD-Wallet` / CR `Clearing:FX(USD)` and DR `Clearing:FX(NGN)` / CR `Asset:NGN-Bank`; fees to `Expense:Fees`. Each currency leg balances on its own.
- Reports/dashboards aggregate **per currency**; any "total across currencies" requires explicit user-selected reporting currency + rate source (FUTURE).

### 7.9 Balance computation & reconciliation
- `derivedBalance = Σ(normal-side postings) − Σ(opposite-side postings)` per ledger account/currency.
- Snapshots are updated in the same DB transaction as postings (or rebuilt by job) and a scheduled reconciliation job compares snapshot vs derived; mismatches create a `ReconciliationRecord` + Sentry alert. Derived value wins.
- Provide a backend "rebuild balances from ledger" utility (admin/CLI, audited).

---

## 8. Database Architecture **[MUST]**

- PostgreSQL + Prisma, Prisma Migrations for schema evolution; hand-written SQL migrations for triggers/constraints/functions (reviewed like code).
- Primary keys: UUIDv7 or CUID2 **[SHOULD]** (non-guessable; decide in ADR). Never expose sequential ids.
- All timestamps `timestamptz`, stored in **UTC**. Presentation in `Africa/Lagos`. "Date" semantics for transactions (a user's local calendar day) must be modeled deliberately: store `occurredAt` (UTC instant) and derive the Lagos-local date for period bucketing; document edge cases (month boundaries).
- Every user-owned row has `userId` (directly or via a verified parent) and every query filters by it.
- Explicit types, FKs, unique constraints, indexes (e.g. `(userId, occurredAt DESC)`, `(ledgerAccountId, postedAt)`), soft-archive instead of delete for financial entities.
- Safe deletion: user account deletion/ data-erasure flow is a deliberate process (retention vs. NDPA erasure) — see §28; not a cascade.
- Never log or return raw DB errors to clients.
- Test DB is isolated; no production data in non-prod.

---

## 9. Authentication & Sessions **[MUST]**

Custom JWT auth; secure by default.

### 9.1 Access tokens
- Short-lived (e.g. 10–15 min). Validate `iss`, `aud`, `exp`, `nbf`; **pin allowed algorithms** (no `none`, no alg confusion). Prefer asymmetric (EdDSA/RS256/ES256) or a strong HS256 secret with rotation (`kid`) — decide in ADR.
- Minimal claims: `sub`, `sid` (session id), `iat`, `exp`, `iss`, `aud`, `jti`, role/version only if needed. No PII, no balances.
- Held **in memory** on the frontend. **Never in localStorage/sessionStorage.** Sent as `Authorization: Bearer`.
- On each request, validate the session (`sid`) is not revoked (cache check in Redis OK; PostgreSQL is authoritative).

### 9.2 Refresh tokens
- Cryptographically random (≥256-bit, `crypto.randomBytes`), opaque, **stored hashed** (SHA-256/HMAC) server-side.
- Belong to a **session / token family**; rotate on every use; expiry (absolute + optionally idle); revocable.
- **Reuse detection:** presenting an already-rotated token ⇒ treat as compromise ⇒ revoke the entire family/session, write audit + security-alert event, notify user.
- Rotation must be race-safe (single-use enforced by DB transaction/unique constraint; short grace window only if documented for multi-tab races).
- Track sessions: device/user-agent summary, coarse IP, created/last-used, revoked state.

### 9.3 Cookies
- Refresh token delivered in cookie: `HttpOnly; Secure; SameSite=Strict` (or `Lax` if cross-site flows require it — document), scoped `Path=/api/v1/auth` (refresh/logout only), explicit `Max-Age`, `__Host-`/`__Secure-` prefix where feasible (note `__Host-` requires `Path=/`; choose and document).
- `cookie-parser` registered **before** CSRF and cookie-dependent middleware. Parsing ≠ authentication ≠ security.
- Prefer same-site deployment (e.g. `app.spendlee.com` + `api.spendlee.com` under one registrable domain) so SameSite cookies work; document the domain topology.

### 9.4 CSRF (`csrf-csrf`) **[MUST]**
- Applies to **cookie-authenticated state-changing requests** (refresh, logout, and any route that relies on automatically attached cookies). Bearer-header-only routes have a different threat profile but we still apply CSRF to anything touching cookies.
- Flow: `GET /api/v1/auth/csrf` issues a token (and sets the csrf cookie); frontend stores the token in memory and sends it in the configured header (e.g. `x-csrf-token`) on protected requests; backend validates; token tied to session identifier (`getSessionIdentifier`); renew on expiry/login/refresh.
- Configure the csrf cookie consistently with §9.3 (`Secure`, `SameSite`, `HttpOnly` as the library pattern allows).
- Standard error: `403` with code `CSRF_TOKEN_INVALID`.
- Exemptions only for explicitly justified routes (e.g. signature-verified external webhooks), listed in `docs/security.md` with the reason.
- **Never disable CSRF globally to fix frontend integration. CORS is not CSRF protection.**

### 9.5 Passwords & account flows
- **Argon2id** (`argon2` package) with documented parameters (memory/time/parallelism) tuned on target VPS; optional pepper via secret; rehash-on-login when params change.
- Implement: register, login, logout, email verification, forgot/reset password, change password, session list/revoke, logout-all.
- Reset/verification tokens: random, single-use, **hashed at rest**, short expiry, invalidated on use/password change; responses don't reveal whether an email exists.
- Password change/reset ⇒ revoke other sessions, send security email, audit.
- Enforce password policy (length-first, breached-password check **[SHOULD]**).
- Login: uniform error messages, timing-safe, lockout/backoff via rate limit + per-account throttling.

### 9.6 2FA (TOTP) **[MUST design; may ship after Phase 2 core]**
Optional TOTP: enroll (secret encrypted at rest), verify, recovery codes (hashed, single-use), disable (requires re-auth), step-up for sensitive actions **[SHOULD]**. Rate-limit aggressively.

---

## 10. Rate Limiting & Security Middleware **[MUST]**

### 10.1 `express-rate-limit`
- **Global** limiter for the whole API.
- **Strict route-specific** limiters: register, login, forgot/reset password, email verification (and resend), 2FA verify, refresh, CSRF-token issuance, other security-sensitive routes. Key by IP and, for auth routes, also by normalized identifier (email) where useful.
- **Redis-backed shared store in production** (multi-instance safe). In-memory only for local dev/tests.
- Consistent `429` JSON body (standard error shape) + `Retry-After` / `RateLimit-*` headers.
- Rate-limit events monitored (Pino + metrics).

### 10.2 Helmet / CORS / input safety
- `helmet` with a reviewed config (HSTS, no sniff, frameguard, referrer policy, CSP appropriate for an API + docs UI).
- **Strict CORS allowlist** from env; `credentials: true` only with explicit origins; **never `*` with credentials**.
- Zod validates body, query, params, headers where relevant. Parameterized queries only (Prisma; `$queryRaw` tagged templates only, never string-concat SQL).
- Body size limits; request timeouts.

### 10.3 Trust proxy
Set `app.set('trust proxy', …)` to the **actual** reverse-proxy topology (e.g. `1` for a single Nginx hop, or specific subnets). **Never `true` blindly.** Document the topology in `docs/deployment.md`; verify `req.ip` in tests/staging, since rate limiting and audit IPs depend on it.

---

## 11. Authorization & Access Control **[MUST]**

- AuthN is not enough. Every protected endpoint checks: valid session → role/permission → **resource ownership**.
- Derive identity **only** from the verified token/session — never from a client-supplied `userId`.
- Ownership enforced **in the query** (`where: { id, userId }`) and in services; return `404` (not `403`) for other users' resources to avoid enumeration.
- Prevent IDOR/BOLA across: accounts, transactions, ledger data, budgets, goals, debts, bills, reports, attachments, settings, notifications, sessions.
- RBAC: `USER`, plus `ADMIN`/`SUPPORT` roles **[SHOULD, minimal]** with restricted, audited access; admins don't get blanket read of financial data by default.
- Related-resource checks: e.g. a transaction referencing `accountId` must verify that account belongs to the same user.
- Dedicated cross-user tests for every resource module (§17).

---

## 12. Audit Logging **[MUST]**

- Append-only `AuditLog` table: `id, actorUserId?, actorType, action, resourceType, resourceId, occurredAt, correlationId, ip (coarse/hashed per policy), userAgent summary, metadata (JSONB, allow-listed fields)`.
- Events: login success/failure, logout, password/email change, 2FA changes, session revocation, token-reuse detection, account create/update/archive, transaction create/reverse, important settings, admin actions, data export, file access grants.
- No secrets, tokens, passwords, full card/account numbers, or unnecessary PII in logs.
- DB-level: no UPDATE/DELETE grants or triggers blocking them; retention policy documented (§28).

---

## 13. Redis & Background Jobs **[MUST]**

- Redis + BullMQ for: emails, notifications, scheduled reminders, recurring transaction processing, report generation, reconciliation, cleanup.
- Retries with exponential backoff, failed-job handling, dead-letter/failed-set management, job monitoring (e.g. Bull Board behind admin auth or metrics export).
- **Jobs are idempotent** and keyed (`jobId` deterministic) — e.g. `recurring:{recurringId}:{occurrenceDate}`; plus DB unique constraints as the real guard.
- **PostgreSQL is the source of truth.** Redis holds queues, rate-limit counters, short-lived caches only. A Redis flush must lose nothing financial.
- Jobs call the same services as HTTP paths and obey all ledger/idempotency rules. No job writes postings directly.
- Worker runs as its own process/container (`worker.ts`).

---

## 14. File Storage (Cloudflare R2) **[MUST]**

- S3-compatible API. **Private buckets**; no public objects for user documents.
- Upload flow **[SHOULD]**: client requests an upload intent from the API (auth + ownership checked, size/type declared) → short-lived presigned PUT (or API-proxied upload) → server verifies actual content (magic-byte/MIME sniffing, not extension) and size → marks attachment active.
- Downloads via **short-lived signed URLs** issued only after authorization (attachment → transaction → owner check).
- Safe object keys (server-generated: `users/{userId}/attachments/{uuid}`), never user-supplied names; store original filename as metadata only (sanitized).
- Size limits, allowed types (e.g. JPEG, PNG, WebP, PDF), optional AV scanning **[FUTURE/SHOULD]**.
- Credentials only server-side; never exposed to the frontend.

---

## 15. Email (Resend) **[MUST]**

- Via BullMQ jobs, not inline in request handlers.
- Emails: welcome, verification, password reset, login/security alerts, password-change notice, bill reminders, budget alerts, savings notifications, summaries.
- Reusable branded templates (React Email or equivalent **[SHOULD]**), plain-text fallbacks.
- Retries/backoff, bounce/failure handling, delivery logging (no sensitive content).
- **Never** put passwords, access/refresh tokens, or sensitive account data in emails. Verification/reset emails carry only single-use, expiring, hashed-at-rest tokens in links.

---

## 16. API Design & Documentation **[MUST]**

- Prefix `/api/v1/`. Resource-oriented REST; consistent JSON envelope:
  ```json
  { "success": true, "data": { }, "meta": { "page": 1, "pageSize": 20, "total": 134 } }
  { "success": false, "error": { "code": "VALIDATION_ERROR", "message": "…", "details": [ ], "correlationId": "…" } }
  ```
- Proper status codes (200/201/204/400/401/403/404/409/422/429/5xx).
- Pagination (cursor preferred for ledgers/transactions; offset acceptable for small lists), filtering, sorting on collections with allow-listed fields.
- `Idempotency-Key` required on financial writes.
- Money as `{amountMinor: string, currency}`; timestamps ISO-8601 UTC.
- No stack traces or internals in responses; don't return unnecessary sensitive fields (never password hashes, token hashes, secrets).
- **OpenAPI 3.x** spec generated from/alongside Zod schemas (e.g. `zod-to-openapi`) served via Swagger UI (disabled or protected in production **[SHOULD]**). Spec is the frontend contract; keep it in sync in the same PR as the endpoint change.

### 16.1 Error taxonomy (centralized handler)
`ValidationError (400/422)` · `AuthenticationError (401)` · `AuthorizationError (403)` · `NotFound (404)` · `BusinessRuleError (409/422)` · `RateLimit (429)` · `DatabaseError (mapped, sanitized)` · `ExternalServiceError (502/503)` · `InternalError (500)`. Unknown errors → Sentry + generic message with correlation ID.

---

## 17. Testing Strategy **[MUST]**

Vitest + Supertest. **Tests ship with the feature**, not after. Isolated test database (separate container/schema; hard guard that refuses to run against non-test DB URLs).

| Layer | Must cover |
|---|---|
| Unit | money utils, ledger posting builders, balance math, budget/savings calc, recurrence schedules, Zod schemas, auth utils (hashing, token gen) |
| Integration | repositories + DB, API endpoints, auth flows, authorization, sessions, BullMQ jobs, file access, email processing |
| **Critical financial** | balanced entries; unbalanced rejection (service **and** DB trigger); transfer atomicity (inject failure mid-way); duplicate idempotency requests; **concurrent** operations; reversal behavior; balance reconstruction from postings; snapshot reconciliation; per-currency accounting; precision/rounding; immutability triggers |
| **Security** | unauthenticated access; cross-user access on every module; expired/invalid/wrong-alg/wrong-aud JWT; refresh rotation & **reuse detection**; CSRF missing/invalid/expired; rate limiting (429 + headers); reset-token reuse/expiry; session revocation; file authorization |

Coverage targets **[SHOULD]**: ≥90% on ledger/money/auth modules. Never claim a feature complete without passing tests.

---

## 18. Monitoring & Observability **[MUST]**

- **Sentry** (backend, worker, frontend) with a scrubbing `beforeSend` (passwords, tokens, cookies, auth headers, amounts/PII per policy).
- **Pino** structured JSON logs with redaction paths, correlation IDs; no secrets/tokens/sensitive financial data.
- Track: API errors, latency, DB performance, job failures, auth failures, rate-limit activity, Redis health, storage failures, availability. `/health` (liveness) and `/ready` (DB+Redis checks).
- **OpenTelemetry** [FUTURE-compatible]: keep instrumentation seams (request context, DB spans) so it can be added without refactoring.

---

## 19. Deployment & DevOps **[MUST]**

- Docker images for frontend, backend API, worker; Postgres and Redis containers (or managed) on a private network; Nginx (or Caddy/Traefik — decide in ADR) reverse proxy terminating TLS; only 80/443 (and SSH, restricted) public.
- Separate **dev / staging / production** environments with separate secrets, DBs, buckets, Sentry projects.
- Secrets via environment/secret manager; **never commit `.env`**; provide `.env.example`; validate env at boot with Zod (fail fast).
- Health checks, restart policies, resource limits, log rotation.
- PostgreSQL: automated **encrypted** backups, off-host copies, PITR if feasible, **periodic restore tests**. Redis persistence (AOF) where queues matter.
- Controlled migrations: `prisma migrate deploy` in the release pipeline, backup before migration, documented rollback/forward-fix procedure; destructive migrations require expand/contract.
- **GitHub Actions:** lint, typecheck, unit+integration tests (with service containers), build, dependency/security audit (`npm audit`/Dependabot, secret scanning), image build, deploy (staging auto, production gated/manual approval).

---

## 20. Nigerian Market Requirements **[MUST]**

- Default currency NGN (₦), kobo minor unit, `en-NG` locale formatting, `Africa/Lagos` presentation timezone.
- Nigerian-relevant categories (e.g. Data/Airtime, Transport (Bolt/Uber/Okada/BRT), Generator/Fuel (petrol/diesel), Electricity (prepaid meter tokens), Church/Mosque/Giving, Family Support/Remittances, Ajo/Esusu/Thrift contributions, School Fees, Rent (annual), DSTV/Showmax/Netflix) — seeded as editable defaults.
- Nigerian account metadata where appropriate (bank name from a maintained list; **no account credentials**; if account numbers are stored, store at most masked/last-4 unless a justified need is documented).
- Design for **future** licensed bank-data/open-banking providers behind an adapter interface **[FUTURE]**; no credential collection now.
- Regulatory awareness: assess **Nigeria Data Protection Act (NDPA) 2023** obligations (lawful basis, consent, privacy notice, data-subject rights, breach notification, DPO/registration thresholds, cross-border transfer) and any financial-sector rules **before launch**. Obtain qualified legal/compliance review before adding regulated services or third-party financial integrations. Make **no** unsupported compliance/licensing claims in product copy.

---

## 21. Frontend Standards **[MUST]**

- Premium, clean, minimal, accessible (WCAG 2.2 AA target), responsive (mobile-first; many Nigerian users are on mid-range Android and variable networks → performance budget, skeletons, optimistic UI only where ledger-safe).
- **Brand identity & design tokens: governed by §21A (mandatory).** Official palette, Manrope/Inter, semantic tokens, deliberate light and dark themes, component and chart rules all live there; this section does not restate them.
- **Do not rely on color alone**: pair with icons, signs (+/−), labels.
- Tabular numerals for money; clear hierarchy for balances; consistent formatting via a single `formatMoney` presentation helper (formatting only — no arithmetic on authoritative values).
- Charts: **Recharts only** (§3.1, §21A.8); accessible labels, text alternatives/data tables, meaningful empty states.
- Forms: accessible labels/errors, Zod (or equivalent) client validation for UX only — the server is authoritative.
- API access through `frontend/services` with a typed client: attaches bearer token from memory, handles CSRF token fetch/renew, single-flight refresh on 401, retries idempotent GETs only, sends `Idempotency-Key` on financial writes (generate per user intent, reuse on retry).
- Auth state in memory; on reload, silently call refresh (cookie) to restore session.
- Avoid: excess gradients, gratuitous animation, crowded dashboards, inconsistent spacing, jargon.
- XSS hygiene: no `dangerouslySetInnerHTML` with user content; strict CSP on frontend **[SHOULD]**.

---

## 21A. Brand Identity & Design System **[MUST — mandatory for all UI]**

This section is the official, approved visual identity of Spendlee. It extends §21 and §3.1; it does not change any architectural, security, or ledger rule. **Do not change the palette, fonts, or token architecture without explicit approval and an ADR.**

### 21A.1 Brand direction
Spendlee must communicate **trust, financial confidence, simplicity, professionalism, security, clarity, and modern fintech innovation**. The interface is premium, elegant, clean, minimal and approachable.
**Avoid:** generic fintech templates, excessive gradients, decorative elements without function, oversaturated colors, crowded layouts, mint-green flooding, glassmorphism/blur effects, heavy shadows.

### 21A.2 Official brand palette **[MUST — six approved colors]**

| Name | HEX | Role |
|---|---|---|
| Deep Forest Green | `#123C32` | Primary brand color |
| Mint Green | `#35C99A` | Accent; positive actions |
| Soft Off-White | `#F7FAF8` | Light-mode app background |
| Charcoal | `#202923` | Primary text; dark surfaces |
| Pale Mint | `#E7F4EE` | Subtle backgrounds; supporting surfaces |
| Pure White | `#FFFFFF` | Cards, forms, modals, popovers |

No other **brand** colors may be introduced. Functional/semantic colors (warning, destructive, info, chart series) and neutral shades derived from this palette are allowed **only** as tokens defined in §21A.5, never as ad-hoc values.

**Usage rules**
- **Deep Forest** — dominant brand color: logo/wordmark, primary navigation emphasis and selected states, primary buttons, key brand moments.
- **Mint** — *selective*: positive actions, success, active states, growth indicators, progress, selected highlights. Never large section backgrounds.
- **Off-White** — main light-mode page background. **Charcoal** — body text, strong headings, dark surfaces. **Pale Mint** — subtle card backgrounds, financial summary blocks, low-emphasis groupings. **White** — cards, form surfaces, dialogs, popovers.

**Contrast findings that bind implementation (WCAG 2.2, computed):**

| Pair | Ratio | Consequence |
|---|---|---|
| Charcoal on Off-White / White | 14.3 / 15.0 | Body text ✔ |
| Forest on White / Off-White / Pale Mint | 12.2 / 11.6 / 10.8 | Brand text, primary buttons (white on forest 12.2) ✔ |
| Forest on Mint · Charcoal on Mint | 5.8 · 7.1 | Text **on** mint fills ✔ |
| Mint on Forest | 5.8 | Mint indicators/icons on forest surfaces ✔ |
| **Mint on White / Off-White / Pale Mint** | **2.1 / 2.0 / 1.9** | ❌ **Mint must NEVER be used as text, icon-only status, or the sole boundary of a graphic on light surfaces.** |

Therefore on light surfaces mint is used as a **fill** (with forest/charcoal text on top), as a decorative/active indicator accompanied by another cue, or as a graphic carrying a forest outline/label. For success *text/icons* on light surfaces use `--success` (§21A.5), a derived darker green. On dark surfaces mint is highly legible (8.2:1 on card, 8.8:1 on background).

### 21A.3 Typography **[MUST]**
- **Primary: Manrope** — headings, page/section titles, navigation, dashboard labels, buttons, forms, general UI text. Must remain dominant.
- **Secondary (optional): Inter** — selectively for dense financial tables, supporting data, detailed transaction rows, data-heavy analytics. Must not create inconsistency: never mix Manrope and Inter within the same text block; one font per component.
- **Weights:** 400 regular, 500 medium, 600 semibold, 700 bold, 800 extra-bold **only** for display/brand moments (hero figure, wordmark). Limit a screen to ~3 distinct weights.
- **Loading:** `next/font/google` (self-hosted at build, no runtime Google request), variable fonts, `display: "swap"`, subsets `latin` + `latin-ext`, exposed as CSS variables `--font-manrope` and `--font-inter`; apply on `<html>`. Only load Inter if/where it is used. Verify that Yoruba/Igbo/Hausa diacritics render (ẹ ọ ṣ ń ụ ɓ ƙ); add the `vietnamese` subset if the dot-below characters are missing.
- **Font stack:** `var(--font-manrope), var(--font-inter), ui-sans-serif, system-ui, sans-serif`.
- **⚠ Verification required in Phase 1:** (a) confirm the **₦ (U+20A6)** glyph renders in Manrope — if not, the fallback to Inter keeps it consistent, and the stack above must not fall through to a system font for ₦; (b) confirm Manrope's `tnum` feature in the loaded build — if unavailable, **financial tables and amount columns use Inter with `tnum`**. Record the outcome in `docs/design-system.md`.

**Typography tokens** (define as CSS variables + Tailwind utilities/`@utility` classes; sizes are `mobile → ≥md`):

| Token | Size / line-height | Weight | Use |
|---|---|---|---|
| `text-display` | 32/40 → 44/52 | 700 (800 sparingly) | Marketing/auth hero only |
| `text-page-heading` | 24/32 → 30/38 | 700 | Page titles |
| `text-section-heading` | 18/26 → 20/28 | 600 | Section headings |
| `text-card-heading` | 16/24 | 600 | Card titles |
| `text-body` | 16/24 | 400 | Default text |
| `text-body-sm` | 14/20 | 400 | Dense UI, table cells |
| `text-supporting` | 14/20 | 400 | Secondary text (`muted-foreground`) |
| `text-label` | 14/20 | 500 | Form labels, nav items |
| `text-caption` | 12/16 | 500 | Captions, meta, chart axes |
| `text-button` | 14/20 | 600 | Buttons |
| `text-figure-hero` | 32/40 → 40/48 | 700 | Total balance, net worth |
| `text-figure-lg` | 24/32 | 600 | Summary-card figures |
| `text-figure-md` | 16/24 | 600 | In-list/table amounts |

Body text is never below 14px; minimum interactive text 14px.

**Financial number typography [MUST]**
- All monetary values, balances, statistics, percentages and numeric table columns use `font-variant-numeric: tabular-nums lining-nums` (utility class `.num`/`tabular-nums`) and are **right-aligned in columns**.
- Single presentation helper `formatMoney` (+ `formatPercent`, `formatDate`) in `frontend/lib/format` — **formatting only, never arithmetic on authoritative values**. It consumes the API's string minor units and formats with string/`BigInt` logic (no float division).
- Conventions: currency via `en-NG` → `₦1,250,000.00` (symbol before amount, comma grouping, **always the currency's minor-unit decimals**); other currencies use their ISO symbol/code, never mixed in one total. **Negative** values use a true minus sign `−₦5,000.00` (U+2212), never parentheses; income/credit rows may show explicit `+`. **Percentages** max 1 decimal (`12.5%`). **Dates** day-month-year, e.g. `15 Dec 2026`, rendered in `Africa/Lagos`. Compact notation (`₦1.2M`) only on chart axes/tiles with the exact value available via tooltip/`aria-label`.
- Financial status is never conveyed by color alone: pair with sign, arrow/icon and/or text label.

### 21A.4 Token architecture **[MUST]**
Three layers; components consume **only the semantic layer**:
1. **Primitives** — the six brand HEX values and derived neutral/semantic shades, defined **once**, centrally, in `frontend/app/globals.css` (`--brand-forest`, `--brand-mint`, `--brand-offwhite`, `--brand-charcoal`, `--brand-pale-mint`, `--brand-white`, …). **This is the only file allowed to contain raw HEX/RGB/HSL/OKLCH color values.** (If the project's actual global stylesheet lives elsewhere, e.g. `src/app/globals.css`, use that existing file — never create a duplicate global stylesheet. A separate `tokens.css` is not used.)
2. **Semantic tokens** — shadcn-compatible names (§21A.5), mapped differently under `:root` (light) and `.dark`.
3. **Component tokens** — optional (`--sidebar-*`, `--chart-*`, radius, shadow, motion).

Rules:
- **Tailwind CSS v4 is the project standard — use its CSS-first approach.** Map semantic variables with `@theme inline` in `globals.css` and **reset the default palette** (`--color-*: initial;`) so only Spendlee tokens exist as utilities (`bg-primary`, `text-muted-foreground`, …). Do not introduce a Tailwind v3-style `tailwind.config.js` `theme.extend.colors` pattern. Still verify the installed version in `package.json` before implementing; if it is unexpectedly v3, stop and flag the conflict rather than upgrading/downgrading as part of this work.
- shadcn/ui is initialized with CSS variables enabled and its generated variables are **replaced by (not duplicated alongside)** the Spendlee tokens. Components copied from shadcn are edited to match §21A.7.
- **Forbidden in app code:** raw HEX/RGB values, Tailwind arbitrary color values (`bg-[#123C32]`), default Tailwind palette classes (`bg-green-500`), inline color styles, per-page CSS color systems. Enforce with an ESLint/Stylelint rule or CI grep, plus a code-review checklist item.
- Charts, SVGs and canvas read colors from CSS variables (`var(--chart-1)`), never hard-coded.
- Theme switching: `next-themes` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`), `color-scheme` set per theme, no flash of wrong theme.

### 21A.5 Semantic token mapping **[MUST]**

**Light theme (`:root`)**

| Token | Value | Notes |
|---|---|---|
| `--background` | `#F7FAF8` | Soft Off-White |
| `--foreground` | `#202923` | Charcoal |
| `--card` / `--popover` | `#FFFFFF` | Pure White |
| `--card-foreground` / `--popover-foreground` | `#202923` | |
| `--primary` | `#123C32` | Deep Forest |
| `--primary-foreground` | `#FFFFFF` | 12.2:1 |
| `--secondary` | `#E7F4EE` | Pale Mint |
| `--secondary-foreground` | `#123C32` | 10.8:1 |
| `--accent` | `#35C99A` | Mint — emphasis only |
| `--accent-foreground` | `#202923` | 7.1:1 |
| `--muted` | `#E7F4EE` | |
| `--muted-foreground` | `#5B6B63` | ≥5.0:1 on background, card and muted |
| `--border` | `#DCE8E2` | Decorative dividers/card borders (non-essential) |
| `--input` | `#7F9088` | Form-control boundary, ≥3:1 on white/off-white |
| `--ring` | `#123C32` | Focus ring (mint fails 3:1 on light) |
| `--success` / `--success-foreground` | `#0F7B5A` / `#FFFFFF` | Derived green; 5.3:1 on white, 4.6:1 on pale mint |
| `--warning` / `--warning-foreground` | `#9A5B00` / `#FFFFFF` | 5.4:1 |
| `--destructive` / `--destructive-foreground` | `#B42318` / `#FFFFFF` | 6.6:1 |
| `--info` / `--info-foreground` | `#1D5FA8` / `#FFFFFF` | 6.4:1 |
| `--sidebar` / `--sidebar-foreground` | `#123C32` / `#F7FAF8` | Forest nav surface, 11.6:1 |
| `--sidebar-accent` / `--sidebar-accent-foreground` | `#1F4A3E` / `#E8F1EC` | Hover/selected row, 8.7:1; selected item also gets a mint indicator bar (5.8:1 on forest) |
| `--sidebar-border` / `--sidebar-ring` | `#1F4A3E` / `#35C99A` | |

**Dark theme (`.dark`)** — a deliberate complementary theme, **not** an inversion. Forest-tinted near-black neutrals; mint is promoted to the primary action color because it is legible on dark.

| Token | Value | Notes |
|---|---|---|
| `--background` | `#0D1512` | Forest-tinted near-black |
| `--foreground` | `#E8F1EC` | 16.1:1 |
| `--card` | `#131D19` | Elevated surface |
| `--popover` | `#1B2823` | Higher elevation |
| `--card-foreground` / `--popover-foreground` | `#E8F1EC` | ≥13:1 |
| `--primary` / `--primary-foreground` | `#35C99A` / `#0D1512` | 8.8:1 |
| `--secondary` / `--secondary-foreground` | `#1B2823` / `#E8F1EC` | 13.3:1 |
| `--accent` / `--accent-foreground` | `#1F4A3E` / `#E8F1EC` | Lifted forest for hover/selection, 8.7:1 |
| `--muted` / `--muted-foreground` | `#1B2823` / `#93A89E` | 6.1:1 |
| `--border` | `#25332D` | Decorative |
| `--input` | `#6F8A7E` | ≥4.0:1 on card/muted |
| `--ring` | `#35C99A` | 8.2:1 |
| `--success` / `--success-foreground` | `#35C99A` / `#0D1512` | |
| `--warning` / `--warning-foreground` | `#F2B544` / `#0D1512` | 9.4:1 on card |
| `--destructive` / `--destructive-foreground` | `#FF8A7A` / `#0D1512` | 7.5:1 on card |
| `--info` / `--info-foreground` | `#7DB4F0` / `#0D1512` | 7.9:1 on card |
| `--sidebar` / `--sidebar-foreground` | `#101A16` / `#E8F1EC` | |
| `--sidebar-accent` / `--sidebar-accent-foreground` | `#1F4A3E` / `#E8F1EC` | Mint indicator bar on selected item |

**Chart & financial-meaning tokens** (series are distinguished by more than hue — see §21A.8):

| Token | Light | Dark | Meaning |
|---|---|---|---|
| `--chart-income` | `#123C32` | `#35C99A` | Income |
| `--chart-expense` | `#B4532A` | `#E58E6C` | Expenses (warm clay — deliberately not "error red") |
| `--chart-transfer` | `#6B7D74` | `#93A89E` | Transfers (neutral) |
| `--chart-savings` | `#35C99A` (+ `#123C32` 1.5px outline) | `#6EE0BC` | Savings |
| `--chart-budget` | `#123C32` on track `#E7F4EE` | `#35C99A` on `#1B2823` | Budget progress fill/track |
| `--chart-obligation` | `#9A5B00` | `#F2B544` | Outstanding debts/bills |
| `--chart-1…5` | income, expense, transfer, savings, obligation (in that order) | same | Generic ordered series; **max 5 series per chart** |

**Contrast governance:** every foreground/background token pair above must be verified ≥4.5:1 (text) or ≥3:1 (UI boundaries, focus rings, graphical objects) by an **automated token-contrast test** (Vitest) that parses `frontend/app/globals.css`; CI fails on regression. Any value not already listed must be verified before it is added. `--border` is decorative only — any control whose boundary is needed to perceive it uses `--input`.

**Reference implementation (Tailwind v4, single central file — adapt to the existing stylesheet, do not duplicate it):**
```css
/* frontend/app/globals.css — ONLY file with raw color values */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  /* 1. Brand primitives */
  --brand-forest:#123C32; --brand-mint:#35C99A; --brand-offwhite:#F7FAF8;
  --brand-charcoal:#202923; --brand-pale-mint:#E7F4EE; --brand-white:#FFFFFF;

  /* 2. Semantic tokens (light) */
  --background:var(--brand-offwhite);  --foreground:var(--brand-charcoal);
  --card:var(--brand-white);           --card-foreground:var(--brand-charcoal);
  --popover:var(--brand-white);        --popover-foreground:var(--brand-charcoal);
  --primary:var(--brand-forest);       --primary-foreground:var(--brand-white);
  --secondary:var(--brand-pale-mint);  --secondary-foreground:var(--brand-forest);
  --accent:var(--brand-mint);          --accent-foreground:var(--brand-charcoal);
  --muted:var(--brand-pale-mint);      --muted-foreground:#5B6B63;
  --border:#DCE8E2; --input:#7F9088;   --ring:var(--brand-forest);
  --success:#0F7B5A; --warning:#9A5B00; --destructive:#B42318; --info:#1D5FA8;
  /* …-foreground, sidebar-*, chart-* per tables above */
  --radius:0.625rem;
  color-scheme: light;
}
.dark { /* dark values per table above */ color-scheme: dark; }

/* 3. Tailwind v4 theme mapping (utilities) */
@theme inline {
  --color-*: initial;                       /* drop default palette */
  --color-background: var(--background);  --color-foreground: var(--foreground);
  --color-primary: var(--primary);        --color-primary-foreground: var(--primary-foreground);
  /* … one line per semantic token (incl. card, popover, secondary, accent, muted,
       border, input, ring, success, warning, destructive, info, sidebar-*, chart-*) … */
  --font-sans:  var(--font-manrope), var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-inter: var(--font-inter), var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  --radius-sm: calc(var(--radius) - 4px); --radius-md: var(--radius);
  --radius-lg: calc(var(--radius) + 6px); --radius-xl: calc(var(--radius) + 10px);
}

/* 4. Base layer + typography utilities */
@layer base { body { @apply bg-background text-foreground font-sans antialiased; } }
@utility num { font-variant-numeric: tabular-nums lining-nums; }
/* text-display, text-page-heading, … text-figure-* defined with @utility per §21A.3 */
```
> `@theme inline` is **required** (not plain `@theme`) so that `--font-inter` (theme) resolving to `var(--font-inter)` (set by `next/font` on `<html>`) is inlined instead of becoming a circular reference. The earlier `--font-data` alias is superseded by `font-inter`.

### 21A.6 Light & dark strategy **[MUST]**
- Both themes ship in v1, follow the system preference by default, and the user's choice persists (preference stored via the settings API **[SHOULD]**, with `next-themes` local persistence as a fallback; theme preference is not sensitive).
- Elevation in light mode = white card + 1px border + restrained shadow on off-white; in dark mode = lighter surface steps (`background` → `card` → `popover`) + border, **no reliance on shadows**.
- Dark mint is evaluated per use: text/icons ≥4.5:1, graphics ≥3:1 on the actual surface.
- Every new component/screen is reviewed in both themes (and at 360px, 768px, 1280px widths) before merge.

### 21A.7 Component design language **[MUST]**
All shared components live in `frontend/components` (shadcn primitives restyled once) and are reused — **no page-level restyling of shared components, no isolated styling systems per page.**

- **Radii:** controls (buttons, inputs, selects) `--radius` = 10px; cards/panels 16px (`rounded-lg`); dialogs/sheets 20px (`rounded-xl`); badges/avatars/progress full. One radius family only.
- **Spacing:** 4px base grid; page gutters 16px (mobile) / 24px / 32px; card padding 16–24px; section gaps 24–32px; consistent form field gap 16px.
- **Borders & shadows:** prefer 1px `border` over shadow. Shadows are subtle and forest-tinted (`0 1px 2px rgb(18 60 50 / 0.06)` xs; `0 4px 12px rgb(18 60 50 / 0.08)` md for popovers/dialogs). No glow, no inner-shadow effects.
- **States (every interactive element):** *hover* (small surface shift to `secondary`, never mint flooding), *focus-visible* (2px `ring` + 2px offset, never removed), *active/pressed* (slightly deeper surface; selected nav = forest/`sidebar-accent` + mint indicator), *disabled* (reduced emphasis, `cursor-not-allowed`, `aria-disabled`, still legible, never the only explanation), *loading* (inline spinner/skeleton, control stays dimensionally stable), *error* (`destructive` border + icon + message text).
- **shadcn mapping note:** shadcn uses `accent` for hover/focus backgrounds of menu items and ghost buttons. In Spendlee `accent` is mint — too loud for hover. Restyle those states to use `secondary` (pale mint) and reserve `accent` for deliberate emphasis (selected highlight, positive CTA, active indicators).

| Component | Rules |
|---|---|
| **Button** | `default` = forest bg + white text (the single primary action per view). `accent` = mint fill + charcoal text, reserved for positive confirmations (e.g. record income, add contribution), used sparingly. `secondary` = pale mint + forest text. `outline` (`input` border), `ghost`, `link`. `destructive` only behind a confirmation. Heights 40px desktop / 44px mobile (min 44px touch target). Weight 600. |
| **Card** | White, 1px `border`, 16px radius, xs shadow. `summary` variant = Pale Mint background for financial summaries/low-emphasis groups. No nested cards deeper than one level. |
| **Input / Select / Textarea** | White (dark: `card`), `input` border, 10px radius, 40/44px height, visible label (never placeholder-only), helper + error text, `aria-invalid`/`aria-describedby`. Monetary inputs: `inputmode="decimal"`, `.num`, locale-aware parsing to **string minor units** (no float parsing). |
| **Dropdown / Popover / Tooltip** | Popover surface + `border` + md shadow; tooltips on charcoal (light) / `popover` (dark) with ≥4.5:1 text; never the only carrier of essential info. |
| **Dialog / Sheet** | Popover surface, 20px radius, charcoal/50 overlay (no blur), focus trap, Esc to close, return focus; destructive confirmations name the consequence. |
| **Navigation / Sidebar** | Forest sidebar on desktop, off-white/forest-accent bottom bar or sheet on mobile; selected = `sidebar-accent` + mint indicator bar + `aria-current="page"`; collapsible. |
| **Tabs** | Underline (forest) or pill (`secondary` bg, forest text) — one style app-wide. |
| **Table** | Sticky header, caption-style header text, rows 48px (40px dense), hover `secondary`, no zebra; numeric columns right-aligned `.num` (`font-inter` allowed per §21A.3); responsive: stacked card rows on mobile; sortable headers expose `aria-sort`. |
| **Badge / Status** | Pill; tinted semantic surface + icon + text label (never color-only): paid, overdue, on track, over budget, archived, reversed. |
| **Notification / Toast** | shadcn Sonner mapped to tokens; success/warning/error/info each with icon + text; `aria-live` polite (assertive for errors/security alerts). |
| **Progress bar** | Track `muted`/pale mint, fill forest (dark: mint), visible numeric % label; thresholds per §21A.8; `role="progressbar"` with values. |
| **Skeleton** | `muted` blocks matching final layout; shimmer disabled under reduced motion. |
| **Empty state** | Simple icon (lucide), heading, one-line explanation, one primary CTA; no illustrations required. |
| **Charts** | §21A.8. |

Iconography: `lucide-react`, 1.5–2px stroke, 16/20/24px sizes, `currentColor`; icons conveying status always have text or `aria-label`.

### 21A.8 Financial visualization **[MUST]**
Use the palette to distinguish concepts, always with a **non-color cue** (sign, icon, label, pattern, or position):

| Concept | Color token | Required non-color cue |
|---|---|---|
| Income | `--chart-income` (forest) | `+` prefix, ↑ icon, "Income" label |
| Expenses | `--chart-expense` (clay) | `−` prefix, ↓ icon, "Expense" label |
| Transfers | `--chart-transfer` (neutral) | ⇄ icon, "Transfer"; **excluded** from income/expense totals and charts |
| Savings | `--chart-savings` (mint + forest outline) | target/piggy icon, "Saved" |
| Budget progress | `--chart-budget` (forest fill on pale-mint track) | % text; ≥80% `warning` + "Nearing limit"; ≥100% `destructive` + "Over budget" |
| Financial growth | `--success` text/▲ (light), mint (dark) | ▲/▼ + signed % |
| Outstanding obligations | `--chart-obligation` (amber) | clock/alert icon, "Due in N days", "I owe" vs "Owed to me" labels |

Chart rules: **Recharts is the mandatory charting library [MUST]**, used through shadcn/ui `chart` primitives (`ChartContainer`, `ChartTooltip`, `ChartLegend`) as client components (`"use client"`); colors from tokens only (`var(--chart-*)`, never raw HEX); ≤5 series; light gridlines (`border`), no 3D, no gradient fills (flat or subtle forest-to-transparent area at most), direct labels/legends, axis text `text-caption` with `muted-foreground`; mint fills on light surfaces carry a forest outline; accessible name + summary text + optional "view as table"; keyboard-focusable tooltips; meaningful empty and loading states; **one currency per chart**; values come from the backend API (no client-side recomputation of authoritative totals). Donut/pie only for ≤5 slices with labels.

### 21A.9 Animation & interaction **[MUST]**
- **Motion for React** is the default for page transitions, dialogs, dropdowns, navigation, card interactions, list enter/exit and loading transitions. **GSAP** only for complex sequenced animation where Motion is inadequate (e.g. a one-time dashboard intro) — documented at the point of use; never both libraries animating the same element.
- Tokens: durations `--motion-fast` 120–150ms (hover/press), `--motion-base` 200–250ms (dialogs, dropdowns, page), `--motion-slow` ≤400ms (rare sequences); easing `cubic-bezier(0.2, 0, 0, 1)` (enter) / `cubic-bezier(0.4, 0, 1, 1)` (exit). Animate `opacity` and `transform` only; avoid layout-thrashing properties.
- **`prefers-reduced-motion`:** use `MotionConfig reducedMotion="user"`; GSAP timelines are skipped/collapsed via `gsap.matchMedia()`; skeleton shimmer, parallax and count-ups are disabled; state changes remain perceivable without motion.
- **Financial-data safety:** a figure's animated transition must end on the exact backend value, must never be mistaken for a real intermediate balance, and must not make screen readers announce every tick (use `aria-live="off"` during animation, announce the final value once). Do not animate data that is loading/stale as if it were final.
- Subtle and purposeful only; no looping/ambient animation on financial screens.

### 21A.10 Accessibility floor **[MUST]**
WCAG 2.2 AA: text ≥4.5:1 (large ≥3:1); UI boundaries, focus indicators and graphics ≥3:1; visible focus on everything interactive; full keyboard operation; 44×44px minimum touch targets on mobile; semantic HTML/landmarks; labels for all inputs; no color-only meaning; respects reduced motion and 200% zoom/text resize; lint with `eslint-plugin-jsx-a11y` and automated axe checks (Playwright/Vitest) on core screens **[SHOULD]**.

### 21A.11 Brand consistency rules **[MUST — mandatory for every contributor/agent]**
1. Manrope is the primary font; Inter is the optional secondary font (data-dense contexts only).
2. The six approved HEX colors are the official brand palette; no other brand colors.
3. Every frontend page uses the shared design-token system.
4. shadcn/ui components follow Spendlee's visual identity (§21A.7).
5. No unrelated brand colors; no raw HEX/arbitrary colors in components.
6. No random font changes between pages; no additional font families.
7. One consistent typography hierarchy (§21A.3 tokens).
8. Accessibility and contrast requirements are never traded for aesthetics.
9. New components reuse existing tokens and primitives; extend tokens via PR + `docs/design-system.md` update, not ad-hoc values.
10. No isolated styling systems per page or feature.
11. Light and dark themes stay visually consistent with the brand.
12. Mint is used selectively; it is never text on light surfaces.
13. No logo or wordmark is to be invented or substituted — until official assets are supplied (§28), use a plain text wordmark "Spendlee" in Manrope 800, Deep Forest.

### 21A.12 Implementation conventions for the frontend phase
Where the frontend does not yet exist, implement in **Phase 1** exactly as follows. Where it already exists, inspect first (`package.json` → Tailwind/shadcn/next/recharts versions, `components.json`, `frontend/app/layout.tsx`, `frontend/app/globals.css`, any `tailwind.config.*`, existing component styles), then apply this as a **non-breaking migration**: introduce tokens beside existing styles, remap shadcn variables, migrate components incrementally, remove superseded color definitions only once nothing references them. Do not redesign pages or touch unrelated features as part of the migration.

Checklist:
1. `frontend/app/globals.css` — **single central file**: Tailwind import, brand primitives, semantic tokens (light + `.dark`), chart/sidebar/motion/shadow/radius tokens, `@theme inline` mapping, base layer, typography utilities (`text-page-heading`, `text-figure-hero`, `num`, …). Full requirements in §21A.13.
2. *(merged into item 1 — no separate `tokens.css`)*
3. `frontend/app/layout.tsx` — `next/font/google` Manrope + Inter, CSS variables on `<html>`, `suppressHydrationWarning`, `ThemeProvider` (`next-themes`) in `frontend/providers` (§21A.13).
4. `components.json` — `cssVariables: true`; regenerate/restyle shadcn primitives against tokens; apply the `accent` → `secondary` hover remap (§21A.7).
5. `frontend/lib/format` — `formatMoney`, `formatPercent`, `formatDate` (string/BigInt-safe, `en-NG`, `Africa/Lagos`).
6. Token-contrast Vitest test (parses `globals.css`) + lint rule banning raw colors (§21A.4–5).
7. A `/design-system` route (non-production or admin-only) or Storybook **[SHOULD]** showing tokens, type scale, components in both themes.
8. `docs/design-system.md` — token tables, font verification results (₦ glyph, `tnum`), component rules, chart guidance, change process.
9. `recharts` installed and the shadcn `chart` primitive added, restyled to tokens (§21A.8).
10. ADR-0008: "Brand palette, Manrope/Inter, token architecture."

### 21A.13 Global design system implementation **[MUST — permanent project standard]**
Extends §21A.1–21A.12; preserves every brand decision above. Applies to all current and future frontend work.

**Required files** (inspect both before changing anything; if the real location differs, e.g. `src/app/`, edit the existing files — never create duplicate layouts or global stylesheets):
- `frontend/app/globals.css` — complete brand palette, semantic tokens (light + dark), Tailwind v4 theme mappings, typography-related global styles.
- `frontend/app/layout.tsx` — font imports, font variables, root font application. **Adapt the existing layout; do not replace existing providers, metadata, or application structure.**

**A. Fonts — `layout.tsx` [MUST]**
1. Import `Manrope` and `Inter` from `next/font/google` (self-hosted at build; no runtime request to Google).
2. Configure subsets (`latin`, `latin-ext` per §21A.3) and `display: "swap"`; use the variable-font configuration (omit `weight` — both are variable fonts).
3. Expose CSS variables `--font-manrope` and `--font-inter`.
4. Apply both variables on the root `<html>` element; Manrope is the default via `font-sans` on `<body>` (base layer). Inter is available for selective use only.
```tsx
import { Manrope, Inter } from "next/font/google";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });
const inter   = Inter({   subsets: ["latin", "latin-ext"], variable: "--font-inter",   display: "swap" });

// <html lang="en" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
//   <body className="font-sans antialiased">…existing providers/children…</body>
// </html>
```
Fonts are never imported or configured in individual components, pages, or additional stylesheets.

**B. Colors & tokens — `globals.css` [MUST]**
- All six brand colors are defined centrally as CSS variables (palette in §21A.2) and semantic tokens exist for: background, foreground, primary(+foreground), secondary(+foreground), accent(+foreground), card(+foreground), muted(+foreground), border, input, ring, success, warning, destructive, information (`info`) — in **both** light (`:root`) and dark (`.dark`), values per §21A.5. The dark theme keeps the forest-green/mint identity with accessible contrast and is not an inversion.
- Tailwind v4 **CSS-first**: map tokens via `@theme inline` (no v3 config file pattern). Resulting utilities must include at least: `bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `bg-accent`, `text-accent-foreground`, `bg-card`, `text-card-foreground`, `border-border`, `text-muted-foreground`, `font-sans` (= Manrope, default), `font-inter` (= Inter, selective).

**C. Intended usage [MUST — normal components never use inline HEX]**
```tsx
<h1 className="font-sans text-foreground">Welcome to Spendlee</h1>
<p className="font-inter text-muted-foreground">Your financial overview</p>
<button className="bg-primary text-primary-foreground">Add transaction</button>
<div className="bg-card text-card-foreground border border-border">Financial summary</div>
```

**D. Typography utilities [MUST]**
Implement the §21A.3 scale as reusable Tailwind v4 `@utility` classes/theme tokens in `globals.css` (display, page heading, section heading, card heading, body, supporting, label, caption, button, financial figures) with the specified sizes, line-heights and weights, responsive across mobile/tablet/desktop. Financial data uses a reusable tabular-numerals utility (`num` = `font-variant-numeric: tabular-nums lining-nums`, equivalent to Tailwind's `tabular-nums lining-nums`).

**E. Charts [MUST]** — Recharts only (§3.1, §21A.8); chart colors come from `--chart-*` tokens.

**F. Development rules [MUST — mandatory for all future frontend development]**
1. Do not import/configure brand fonts independently inside components.
2. Do not redefine brand colors inside page-level stylesheets.
3. Do not use arbitrary HEX values when a semantic token fits.
4. Do not create separate or inconsistent typography systems.
5. Do not bypass the global theme system.
6. Style components with Tailwind classes.
7. Reuse the global design tokens on every page.
8. Support light and dark themes.
9. Maintain accessible contrast (§21A.10).
10. Preserve existing layout providers, metadata and global styles when updating the root layout.
11. Use Recharts for every chart; no other chart libraries.

**G. Verification after implementation [MUST]**
- Manrope loads as the default font; Inter is available via `font-inter`; both font variables are present on `<html>`.
- All brand colors are defined centrally in `globals.css` and nowhere else; semantic colors work as Tailwind utilities.
- Dark-mode mappings work (class toggle via `next-themes`); no flash of wrong theme.
- Tailwind CSS v4 compatibility confirmed (no v3 config pattern introduced).
- Existing application layout, providers and metadata remain functional.
- Recharts renders with token colors in both themes.
- Run the project's lint, type-check and build commands; all must pass.

---

---

## 22. Development Roadmap

Do not build modules simultaneously. Each phase has an exit gate: tests green, docs updated.

| Phase | Scope | Exit gate |
|---|---|---|
| **1 Foundation** | monorepo, frontend/backend init, TS configs, Tailwind+shadcn themed to §21A (tokens, fonts, light/dark, format helpers), Postgres+Prisma, Redis, Docker (dev compose), env validation, Express skeleton (middleware order §6.1), Pino, error handling, correlation IDs, OpenAPI scaffold, CI skeleton, initial docs & ADR-0001 (money representation) | `docker compose up` runs everything; health endpoints; CI green |
| **2 Auth & Security** | register/login, JWT access, refresh rotation + reuse detection, cookies, CSRF, rate limits, email verify, reset, sessions, authz middleware, audit log, TOTP design (+impl if scoped), security tests | all §17 security tests pass |
| **3 Financial Foundation** | accounts, ledger models + DB triggers, opening balances, income, expense, transfer, idempotency, reversals, balance reconstruction, reconciliation | **Must be complete and fully tested before Phase 4+ analytics** |
| **4 Core Finance** | dashboard, account mgmt UI, income/expense UI, history, categories, search/filter | UI states complete; cross-user tests; design-system compliance (§21A) |
| **5 Planning** | budgets, goals, debts/loans, bills/subscriptions, recurring, reminders, notifications | idempotent recurring jobs proven |
| **6 Analytics** | reports, charts, trends, cash flow, net worth, exports | per-currency correctness tests |
| **7 Production Readiness** | security review, perf, monitoring, backup/restore drills, CI/CD, staging → production | restore test passed; threat-model review signed off |
| **Future** | AI assistant, bank-data/open-banking, advanced insights, more currencies/i18n | separate ADRs |

---

## 23. Non-Negotiable Engineering Rules **[MUST]**

1. Read `agent.md` (and relevant `docs/`) before implementing anything. Inspect the repo first.
2. Follow the approved stack; no arbitrary library swaps; no unnecessary dependencies (justify each new one).
3. Preserve working code; no duplicate logic.
4. Proper TypeScript (`strict: true`); **no `any`** without a documented justification comment; no unchecked `as` casts on external data.
5. Controllers thin; business logic in services; DB access in repositories.
6. Validate **all** external input with Zod.
7. Enforce authN/authZ on the backend; derive identity server-side.
8. Never trust frontend calculations. **Never bypass the ledger.** Never silently edit posted records.
9. Idempotency + concurrency protection on every financial write.
10. Tests alongside features; don't claim completion without running them.
11. Keep OpenAPI and `docs/` updated in the same change.
12. Never expose/commit secrets; never commit `.env`; never log sensitive data.
13. No mock data presented as real financial data; seed/dev data clearly labeled and never loaded into production.
14. Background jobs obey all financial consistency rules.
15. Keep frontend/backend/infrastructure strictly separate.
16. Record significant decisions as ADRs; **explain breaking changes before implementing them.**
17. Small, reviewable commits; conventional commit messages **[SHOULD]**.
18. **All UI follows the Brand Identity & Design System (§21A):** semantic tokens only, approved palette and fonts, no raw/arbitrary colors, accessible contrast, no isolated per-page styling.

---

## 24. Security Threat Model (summary — expand in `docs/security.md`)

| Threat | Primary mitigations |
|---|---|
| Account takeover / credential stuffing / brute force | Argon2id, strict rate limits, per-account throttling, breached-password check, security alerts, 2FA |
| Broken authN / JWT theft | short-lived tokens, alg pinning, iss/aud checks, in-memory storage, session revocation |
| Refresh-token theft/replay | hashed storage, rotation, reuse detection → family revocation, HttpOnly cookie |
| Session fixation | new session/family on login, rotate on privilege change |
| CSRF | `csrf-csrf`, SameSite, header token, no global disable |
| XSS | React escaping, CSP, no raw HTML, tokens not in JS-readable storage |
| SQLi | Prisma/parameterized queries, Zod |
| IDOR/BOLA | ownership in queries, 404 on foreign ids, cross-user tests |
| Duplicate ops / race conditions | idempotency keys, locks/serializable, DB unique constraints |
| Unbalanced/ tampered ledger | DB deferred balance trigger, immutability triggers, restricted DB role, reconciliation |
| Malicious uploads / file access | content sniffing, size/type limits, private bucket, signed URLs, authz |
| Data leakage (logs/Sentry/errors) | redaction, scrubbing, sanitized errors |
| Insider threat | RBAC, audit log, least privilege, restricted admin access |
| DB / Redis compromise | network isolation, auth, encrypted backups, hashed tokens, secret rotation; Redis non-authoritative |
| Misconfigured proxy/deploy | explicit trust proxy, TLS, header tests, IaC review |

Use an OWASP-informed (ASVS / Top 10 / API Top 10) approach. Libraries don't make the app secure — configure, test and document each control.

---

## 25. Features Matrix

**Mandatory in v1:** modules 2.1–2.11, ledger, auth/sessions/CSRF/rate-limits, audit log, jobs, R2 receipts, Resend email, OpenAPI docs, tests, monitoring, Docker/CI.
**Recommended (SHOULD):** TOTP shipped in v1, breached-password checks, CSV export, Bull Board, React Email templates, cursor pagination, shared generated API types.
**Future:** AI assistant, bank-data/open-banking, multi-currency UI & reporting-currency conversion, OpenTelemetry, AV scanning, native mobile app.
**Excluded from v1:** holding funds, payments/transfers to third parties, bank credentials, lending, investment execution, regulated-service claims.

---

## 26. Documentation Required

`README.md` · `docs/architecture.md` · `docs/database.md` · `docs/financial-ledger.md` · `docs/authentication.md` · `docs/security.md` · `docs/api.md` · `docs/deployment.md` · `docs/testing.md` · `docs/design-system.md` · `docs/decisions/` (ADR template: Context, Decision, Alternatives, Consequences, Status).
Docs must match implementation; a PR that changes behavior updates the relevant doc.

**Initial ADRs to write in Phase 1:** 0001 money as integer minor units (bigint) · 0002 ID strategy · 0003 JWT algorithm & key management · 0004 cookie/CSRF topology (domains, SameSite) · 0005 concurrency strategy (row locks vs serializable) · 0006 reverse proxy choice · 0007 overdraft policy · 0008 brand palette, Manrope/Inter & design-token architecture (§21A).

---

## 27. Definition of Done (per change)

- [ ] Within the correct roadmap phase; conflicts with this file resolved
- [ ] Types strict, no unjustified `any`; lint + typecheck pass
- [ ] Zod validation on all inputs; authN/authZ + ownership enforced
- [ ] Ledger/idempotency/concurrency rules honored (financial changes)
- [ ] Unit + integration (+ security/financial where applicable) tests written and passing
- [ ] OpenAPI + docs updated; ADR if architectural
- [ ] Loading/empty/error/success/disabled states (UI changes)
- [ ] UI uses only design tokens/shared components (§21A); no raw colors; verified in light **and** dark, at mobile/tablet/desktop; contrast + keyboard checked
- [ ] No secrets, no sensitive logs, no unnecessary deps
- [ ] Audit events emitted for security/financial actions

---

## 28. Open Assumptions & Decisions Needed (resolve via ADR before the dependent phase)

1. **Overdraft policy:** allow negative balances on asset accounts, warn, or block? (Phase 3)
2. **Credit-card/liability accounts** in v1 scope? (affects account types, Phase 3)
3. **ID scheme:** UUIDv7 vs CUID2. (Phase 1)
4. **JWT signing:** asymmetric (EdDSA/RS256) vs HS256 + rotation. (Phase 2)
5. **Domain topology** for SameSite cookies (same registrable domain assumed). (Phase 1–2)
6. **Reverse proxy:** Nginx assumed (per repo structure); confirm. (Phase 1)
7. **Transaction date semantics:** user-local date vs instant; backdating limits and closed-period rules. (Phase 3)
8. **Debt/loan accounting:** are debts ledger-posted (liability/receivable accounts) or tracking-only with optional posting? Recommended: tracked in dedicated tables **and** posted when linked to a real account movement. (Phase 5)
9. **Savings goals** remain tracking-only with allocation records (no postings) unless linked to a dedicated savings account. (Phase 5)
10. **Data retention & erasure** under NDPA vs. ledger immutability (e.g. anonymize PII while retaining ledger records). Needs legal review. (Before launch)
11. **Interest calculation** conventions (simple vs compound, day-count) and rounding. (Phase 5)
12. **Receipt storage** presigned-PUT vs API-proxied upload. (Phase 3/4)
13. **Hosting provider/VPS sizing** and managed vs self-hosted Postgres/Redis. (Phase 7)
14. **Email-verification gating:** which features require a verified email. (Phase 2)
15. **Logo / wordmark / favicon / app-icon assets** are not yet supplied; a text wordmark is the interim (§21A.11). Official assets and clear-space rules needed. (Phase 1)
16. **Font verification:** confirm ₦ glyph and `tnum` support in the loaded Manrope build; otherwise Inter handles amounts/tables (§21A.3). (Phase 1)
17. **Derived semantic/chart colors** (success, warning, destructive, info, clay expense, neutral transfer, dark-theme set) are proposed extensions to the six brand colors and need design sign-off. (Phase 1)
18. **Theme preference persistence** (settings API vs local-only). (Phase 4)

---

## 29. Immediate Next Tasks

1. Inspect the repo; reconcile with §5; commit this `agent.md`.
2. Write ADR-0001 → 0007 drafts (§26).
3. Scaffold monorepo + `docs/` stubs + `.env.example` + root `.gitignore`.
4. Initialize backend (strict TS, ESLint, Vitest, Express app factory, env validation, Pino, error handler, health routes).
5. Initialize frontend (Next.js, Tailwind + design tokens per §21A, Manrope/Inter via `next/font`, shadcn/ui themed, `next-themes` provider, `formatMoney` helpers, API client skeleton).
6. Docker Compose for dev (Postgres, Redis, backend, worker, frontend) + CI skeleton.
7. Prisma baseline + test-DB harness; then begin Phase 2.

*Do not begin full application implementation until this file has been reviewed and approved.*

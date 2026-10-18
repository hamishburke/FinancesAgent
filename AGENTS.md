# FinanceAgent

Turns daily Akahu bank transactions into an opinionated finance dashboard.
pnpm monorepo (`pnpm@10.15.1`) plus a native iOS client.

## Layout

| Path | What |
|---|---|
| `apps/api` | Fastify + Prisma (Postgres) |
| `apps/web` | Next.js App Router, NextAuth (GitHub), demo data when signed out |
| `apps/ios` | SwiftPM package + Xcode app (`FinanceAgentPhone`) |
| `packages/shared` | types shared between api and web |

## Commands

```bash
pnpm install
pnpm db:up                 # docker compose: postgres:16 on :5432
pnpm db:migrate            # prisma migrate dev
pnpm dev                   # all workspaces in parallel
pnpm typecheck             # tsc --noEmit across the repo
pnpm --filter @finance-agent/api smoke
```

Web dev runs on `:3000`. `apps/web` has a `prebuild` that deploys migrations and
generates the Prisma client — do not skip it when building web standalone.

## The inbox state machine

Every transaction has exactly one inbox state. This is the core domain model; keep it exact:

- `auto_classified` — model confidence ≥ threshold (default 0.85, source = model)
- `needs_review` — model suggested a category below threshold; user must confirm or change
- `unclassified` — suggestion fell back to `Uncategorised`
- `cleared` — user has confirmed or set the category

A transaction is never in two states. Changing the threshold changes the split between
`auto_classified` and `needs_review`, so treat it as a product decision, not a tuning knob.

## iOS

Swift 6.3 via `/usr/bin/swift`. **This machine has Command Line Tools only — no full Xcode**,
so `xcodebuild` and simulator runs are unavailable here. `swift build` / `swift test` against
`apps/ios/Package.swift` work; anything needing an `.xcodeproj` must happen on a machine with
Xcode installed. See `apps/ios/XCODE_BUILD_AND_DISTRIBUTE.md`.

## Conventions

- pnpm, never npm.
- Prisma is the schema source of truth; change the schema then migrate, never hand-edit SQL.
- `docker compose` is required for local development — there is no local Postgres on this Mac.
- Deployment is Google Cloud (`cloudbuild-api.yaml`, `.gcloudignore`, Cloud Scheduler hits
  `/api/pipeline/run`), despite AWS being used elsewhere on this machine.

## State as of 2026-09-05

13 uncommitted files, all in `apps/ios` (Liquid Glass styling work plus new
`FinanceAgentPhone/` and `scripts/` directories). Last commit is from 2026-02-09 — this is
the least recently active repo here, so confirm intent before building on that work.

# social-lms

A social **community** platform for learners (Bangladesh-focused), not a course-delivery LMS. Feed, groups, pages, follow/notifications, marketplace with admin approval, study-abroad offers, wallet + bKash, ads manager, jobs & career, teacher profiles.

Repo: `github.com/applandsys/social-lms` — default branch `master`.

## Three apps

| Path | What | Port | Notes |
|---|---|---|---|
| `backend/` | Express 5 + TypeScript REST API | 8000 | Drizzle + PostgreSQL, Better Auth, socket.io, BullMQ, S3, sharp, pino |
| `frontend/web/` | Next.js 16 App Router + Tailwind 4 | 3000 | **No `src/`** — `app/` and `lib/` are at the package root |
| `frontend/admin/` | Next.js 16 admin panel | 3001 | **Does** use `src/` |

## Commands

```bash
cd backend && npm run dev          # tsx watch src/server.ts
```

```bash
cd frontend/web && npm run dev
```

```bash
cd frontend/admin && npm run dev   # -p 3001
```

Database (from `backend/`): `npm run db:generate` (emit SQL), `npm run db:push` (apply schema directly), `npm run db:seed:geocode` (Bangladesh geocode data). There is no test suite — `npm test` is a placeholder that exits 1.

## Backend conventions

- API base path is **`/api`** — there is *no* `/api/v1` version segment in this project, whatever the root spec docs say.
- A module is a flat pair: `src/modules/<name>/<name>.routes.ts` + `<name>.controller.ts`. **No service layer.** `src/config/` and `src/shared/` exist but are empty — don't assume anything lives there.
- The whole Drizzle schema is one file: `src/db/schema.ts`.
- Routers are imported and mounted **by hand** in `src/app.ts`. A new module is not reachable until you add it there.
- Better Auth is mounted ahead of `express.json()` via `toNodeHandler` and owns everything under `/api/auth`.

## Known rough edges

- `src/app.ts` contains two defensive rewrite middlewares — one collapsing `/api/api/` and one injecting a missing `/auth` prefix. They exist only to absorb inconsistent frontend base URLs. Fix the caller, don't extend the hack.
- The frontend uses **two competing env vars**: `NEXT_PUBLIC_PATH` (value *includes* `/api`) and `NEXT_PUBLIC_API_URL` (value *excludes* it). Roughly 39 inline URL expressions across 19 files each carry their own `|| 'http://localhost:8000'` fallback, so a missing env var silently targets localhost instead of failing fast.
- `frontend/web/app/marketplace/page.tsx` is over 4,000 lines and contains template-literal-escaped fetch calls — treat it carefully.
- Root `*.md` spec docs (`TECH_STACK.md`, `ARCHITECTURE.md`, `API_GUIDELINES.md`, `DATABASE_GUIDELINES.md`, …) are marked LOCKED but are **stale boilerplate**: they are branded *MomentFlix* and describe a video/live-streaming product. Their stack and coding-standard sections are broadly authoritative; their product and feature descriptions are not. Where they disagree with the code — e.g. they specify `/api/v1` — **the code in this repo wins**.
- `frontend/web/CLAUDE.md` and `frontend/admin/CLAUDE.md` are **not** project guidance — `next dev` generates and rewrites them.

## Standing rules

- **No hardcoded API endpoints.** Base URL from an env var; every path from one central registry module that callers import. Don't add new `${process.env.NEXT_PUBLIC_PATH || 'http://localhost:8000/api'}/…` literals.
- **No backend work inside the frontends.** No route handlers, no direct DB access, no server-side data layer — the Next.js apps only consume the REST API.

## Scope

This project stands alone. Other repos that may be open in the same session (e.g. `C:\vtech`) are **unrelated products with their own conventions** — don't carry their patterns, paths or API shapes into this codebase, and don't treat their docs as applying here.

## Deployment

Coolify. Backend: base directory `/backend`, Docker build pack, `Dockerfile` included, expose port 8000, set `DATABASE_URL` and `PORT`. Frontend: base directory `/frontend/web`, Nixpacks. See `README.md` and `backend/DEPLOY.md`.

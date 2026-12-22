# Deployment Guide

## Production services

| Service | Platform | Purpose |
| --- | --- | --- |
| Web | Vercel | Next.js UI, authentication, application APIs, Judge0 proxy |
| API | Render | FastAPI health, AI generation, and RAG |
| Database | Supabase | Better Auth and application PostgreSQL data |
| Executor | Judge0 with optional Wandbox backup | Isolated Python, Java, and C++ execution |

Use `.env.production.example`, `apps/web/.env.example`, and `apps/api/.env.example` as the authoritative variable inventories. Store real values in platform secret managers, never in Git.

## Required setup

1. Create the Supabase/PostgreSQL database and use its transaction/session pooler where appropriate.
2. Apply Better Auth migrations from `apps/web` with `npx auth@latest migrate`.
3. Apply every SQL file in `db/migrations` in numeric order.
4. Configure Google OAuth authorized origins and callback URLs for the production domain.
5. Configure matching `INTERNAL_API_SECRET` values in Vercel and Render. If omitted, both services must share the same server-only `DATABASE_URL` used by the fallback credential derivation.
6. Configure one or more Gemini keys while keeping `GEMINI_MODEL=gemini-2.5-flash-lite`.
7. Configure Judge0 provider, language IDs, CPU, wall-time, memory, and request limits.

## Build and release checks

```powershell
npm ci
npm run validate:content
npm run validate:production
npm run lint:web
npm run build:web
$env:PYTHONPATH = "apps/api"
python -m unittest discover -s apps/api/tests -v
npm audit --audit-level=high
```

Pull requests must pass the `web`, `api`, and Vercel preview checks before merge.

## Post-deployment verification

```powershell
Invoke-RestMethod https://dsa-mentor-ai-api-l97r.onrender.com/health/live
Invoke-RestMethod https://dsa-mentor-ai-api-l97r.onrender.com/health
Invoke-WebRequest https://dsamentor-ai.vercel.app
```

Expect `status: ok` and `database: connected`. After startup, the internally authenticated RAG status should settle at 138 indexed lessons and 912 chunks with the default settings.

Also verify:

- Google social sign-in returns a Google authorization URL and redirects to `/dashboard` after callback.
- `/learn/searching/introduction` and `/marathon` load for an authenticated user.
- one AI response, one RAG query, and one sample execution succeed.
- the landing page remains theme-independent after sign-out.

## Rollback

1. Roll back Vercel to the last successful deployment for web-only regressions.
2. Roll back Render to the last healthy API commit for AI/RAG regressions.
3. Do not reverse database migrations destructively during an incident. Deploy a forward-compatible corrective migration.
4. Re-run readiness, OAuth, AI, RAG, and execution smoke tests.

## Operational recommendations

- Use a self-hosted or paid Judge0 service for predictable production capacity.
- Configure external uptime/error monitoring for both health endpoints and the web origin.
- Enable Supabase backups and test restoration regularly.
- Rotate Google, Gemini, database, and internal credentials if exposure is suspected.

## Practice catalog and compiler availability

The web application loads the current collection from `content/practice.json`. Its stable UUIDs allow progress to survive changes to titles or ordering. On the first recorded attempt the app registers the question in PostgreSQL before writing the attempt. The original difficulty constraint stores Professional as Hard with the exact difficulty in judge metadata. Older questions remain accessible under Previous problems. Optional `npm run practice:seed` registers missing rows without removing previous questions or attempts.

Use `npm run test:practice` with Node 22.19+, Python, a JDK and g++ for the driver and outage checks. CI requires all three compilers. Only repository fixtures run locally in this test suite.

Each submission compiles once and runs the visible samples in order with fresh arguments. Write functions without persistent state. A failed compile or a wrong output stays a test result. Service failures, malformed responses and upstream HTML are handled separately.

The default public Judge0 endpoint can retry a failed service request on [Wandbox](https://github.com/melpon/wandbox) with permalink creation disabled. Both services receive source and sample inputs. Avoid private data in submissions. Set `COMPILER_FALLBACK=off` to disable this behavior. Custom endpoints and credentialed Judge0 configurations never use the public fallback. A compiler outage returns HTTP 503 if no service can run the program. Generation can still serve a clearly labeled pretested library challenge. Running a new solution still requires a working compiler.

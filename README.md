# DSA Mentor AI

[![CI](https://github.com/nemairoy/dsa-mentor-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/nemairoy/dsa-mentor-ai/actions/workflows/ci.yml)
[![Live App](https://img.shields.io/badge/live-Vercel-000000?logo=vercel)](https://dsamentor-ai.vercel.app)
[![API Health](https://img.shields.io/badge/API-Render-46E3B7?logo=render&logoColor=111827)](https://dsa-mentor-ai-api-l97r.onrender.com/health)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/license-Proprietary-b91c1c)](LICENSE)

An end-to-end DSA learning platform that combines a structured 138-lesson roadmap, visual explanations, personalized progress, AI tutoring, interview practice, and sandboxed Python/Java/C++ execution.

**Live application:** [dsamentor-ai.vercel.app](https://dsamentor-ai.vercel.app)

**API readiness:** [dsa-mentor-ai-api-l97r.onrender.com/health](https://dsa-mentor-ai-api-l97r.onrender.com/health)

> Google OAuth is required for the private learning workspace. No password credentials are collected by this application.

## Product highlights

- **Structured curriculum:** 6 parts, 27 chapters and 138 lessons with theory, diagrams, guided examples, code, complexity analysis, quizzes, revision, and related practice.
- **Public learning library:** crawlable topic and lesson pages with unique metadata, canonical URLs, structured data, and a generated sitemap.
- **Coding Marathon** verifies AI-generated solutions against the samples and offers 16 tested library rounds for Python, Java and C++.
- **AI tutor:** lesson-aware explanations, follow-up help, code review, complete fenced solutions, and retrieval from the indexed knowledge base.
- **Practice** covers all 138 lessons with 180 distinct problems and 540 sample cases. Search by topic, level or progress, then use hints, a Python reference and three language starters. Older problems remain in the archive.
- **Interactive 3D walkthroughs** cover 138 lessons in 938 explained steps. [Try binary search](https://dsamentor-ai.vercel.app/topics/searching/binary-search#visualization) or [learn how to author a scene](docs/VISUALIZATIONS.md).
- **Personal workspace:** Google sign-in, profile, notes, bookmarks, progress, achievements, analytics, and idle-session protection.
- **Production hardening:** health/readiness endpoints, pooled PostgreSQL connections, distributed rate limiting, internal API authentication, low-memory RAG indexing, CI, and responsive error/loading states.

## Screenshots

| Desktop sign-in | Mobile sign-in |
| --- | --- |
| ![DSA Mentor AI desktop sign-in](docs/screenshots/sign-in-desktop.png) | ![DSA Mentor AI mobile sign-in](docs/screenshots/sign-in-mobile.png) |

Authenticated product screens contain personal data, so screenshots are limited to the sign-in experience. The public learning library can be reviewed without an account; use Google OAuth to review the private workspace.

## Architecture

```mermaid
flowchart LR
  Browser[Next.js web client] --> Web[Next.js server and route handlers]
  Web --> Auth[Better Auth and Google OAuth]
  Web --> DB[(Supabase PostgreSQL)]
  Web --> API[FastAPI service on Render]
  Web --> Judge[Judge0 or Wandbox]
  API --> Gemini[Gemini API]
  API --> RAG[Low-memory hashing RAG index]
  API --> DB
  RAG --> Content[138 Markdown lessons]
```

- `apps/web` — Next.js 16 App Router application, Better Auth, UI, server routes, repositories, and Judge0 proxy.
- `apps/api` — FastAPI AI/RAG service with health checks, internal authentication, and a shared Gemini client.
- `content` — versioned curriculum, lesson metadata, animation maps, and generated search index.
- `db/migrations` — application schema and distributed rate-limit migrations.
- `docs` — architecture, API, database, security, testing, deployment, backup, AI, RAG, and CMS documentation.

See [Architecture](docs/ARCHITECTURE.md) and [API documentation](docs/API_DOCUMENTATION.md) for more detail.

## Technology stack

| Layer | Technology |
| --- | --- |
| Web | Next.js 16, React 19, TypeScript, Tailwind CSS |
| Authentication | Better Auth, Google OAuth |
| API | FastAPI, Pydantic, HTTPX |
| Database | PostgreSQL / Supabase, `pg`, `asyncpg` |
| AI | Gemini `gemini-2.5-flash-lite` with key rotation and bounded retries |
| Retrieval | ChromaDB-compatible collection with deterministic low-memory hashing embeddings |
| Code execution | Judge0 with a Wandbox fallback for Python, Java, and C++ |
| Hosting | Vercel (web), Render (API), Supabase (database) |
| Quality | GitHub Actions, ESLint, TypeScript build, Python unit tests, content and production validators |

## Local development

### Prerequisites

- Node.js 22+
- npm 10+
- Python 3.12+
- PostgreSQL/Supabase project
- Google OAuth client
- Gemini API key
- Judge0-compatible endpoint

### 1. Install dependencies

```powershell
npm ci
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r apps/api/requirements.txt
```

On macOS/Linux, activate Python with `source .venv/bin/activate`.

### 2. Configure environment variables

Copy the reviewed templates and replace every placeholder with your own development credentials:

```powershell
Copy-Item apps/web/.env.example apps/web/.env.local
Copy-Item apps/api/.env.example apps/api/.env
```

Never commit `.env` files, OAuth client-secret downloads, database passwords, or API keys. The optional `npm run env:bootstrap` command is only for the repository owner's legacy local credential file; new contributors should use the templates above.

### 3. Prepare the database

```powershell
Set-Location apps/web
npx auth@latest migrate
Set-Location ../..
```

Then apply the SQL files in `db/migrations` in numeric order to the same PostgreSQL database used by both services.

### 4. Start both services

Terminal 1:

```powershell
npm run dev:api
```

Terminal 2:

```powershell
npm run dev:web
```

- Web: `http://localhost:3000`
- API: `http://127.0.0.1:8000`
- API readiness: `http://127.0.0.1:8000/health`
- API liveness: `http://127.0.0.1:8000/health/live`

## Validation

Run the same checks used by CI:

```powershell
npm run validate:content
npm run validate:production
npm run lint:web
npm run build:web
$env:PYTHONPATH = "apps/api"
python -m unittest discover -s apps/api/tests -v
npm audit --audit-level=high
```

CI runs on every pull request and every push to `main`.

## Deployment

- Vercel builds `apps/web` from `main`.
- Render builds `apps/api` using `render.yaml`.
- Both services share the PostgreSQL database and internal API credential.
- RAG indexing starts automatically and uses a low-memory embedding backend suitable for the deployed API instance.
- Production submissions run on remote compilers. See the deployment guide for the public Judge0 fallback and the option to turn it off.
- The web app publishes `/robots.txt`, `/sitemap.xml`, and public `/topics/...` lesson URLs. Set the optional `GOOGLE_SITE_VERIFICATION` Vercel environment variable when using Google Search Console HTML-tag verification, then submit `/sitemap.xml` in Search Console.

Follow the [Deployment Guide](docs/DEPLOYMENT_GUIDE.md) for environment variables, migrations, health checks, and rollback verification.

## Security notes

- Secrets are server-only and ignored by Git.
- Protected routes validate Better Auth sessions.
- Web-to-API calls use an internal credential.
- AI, visualization, and other expensive routes are rate-limited through PostgreSQL.
- The public Judge0 configuration can retry unavailable requests on Wandbox. The two services enforce their own resource limits.
- Production readiness checks cover security files, content integrity, and build configuration.

See [Security Review](docs/SECURITY_REVIEW.md) for threat boundaries and remaining operational recommendations.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Deployment](docs/DEPLOYMENT_GUIDE.md)
- [API](docs/API_DOCUMENTATION.md)
- [Database schema](docs/DATABASE_SCHEMA.md)
- [AI pipeline](docs/AI_PIPELINE.md)
- [RAG](docs/RAG_DOCUMENTATION.md)
- [Testing strategy](docs/TESTING_STRATEGY.md)
- [Security review](docs/SECURITY_REVIEW.md)
- [Security policy](.github/SECURITY.md)
- [Backup and recovery](docs/BACKUP_RECOVERY.md)
- [Contributing](docs/CONTRIBUTING.md)

## Repository status

The current curriculum produces 912 retrieval chunks from 138 lessons with the default settings. After deployment, check API readiness and index status, then smoke-test Google sign-in and AI generation. See [Production Readiness](docs/PRODUCTION_READINESS_REPORT.md) for operational limitations.

## Ownership and license

Copyright © 2026 **Nemai Roy**. All rights reserved.

Nemai Roy is the sole owner and maintainer of DSA Mentor AI. The repository is publicly visible for portfolio and evaluation purposes, but it is not open-source software. No permission is granted to copy, modify, redistribute, sublicense, sell, or deploy this project without prior written authorization. See [LICENSE](LICENSE).

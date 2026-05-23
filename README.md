# AI Customer Operations Dashboard

A commercially polished **AI employee for businesses** — unified inbox, lead qualification, workflow automation, and analytics. Built to demonstrate real workflow automation for clinics, agencies, startups, and online businesses.

## Screenshots

Captured from a local run with seeded demo data (`admin@opsai.demo` / `password`).

| | |
|---|---|
| **Login** | **Dashboard overview** |
| ![Login](docs/screenshots/login.png) | ![Dashboard overview](docs/screenshots/dashboard-overview.png) |
| **AI Inbox** | **Lead qualification** |
| ![AI Inbox](docs/screenshots/ai-inbox.png) | ![Leads](docs/screenshots/leads.png) |
| **Workflow automation** | **Customer profiles** |
| ![Workflows](docs/screenshots/workflows.png) | ![Customers](docs/screenshots/customers.png) |
| **Knowledge base** | **Integrations** |
| ![Knowledge base](docs/screenshots/knowledge.png) | ![Integrations](docs/screenshots/integrations.png) |

## Stack

| Layer | Technology |
|-------|------------|
| Backend | Laravel 10, Sanctum, PostgreSQL-ready |
| Frontend | Next.js 16, Tailwind CSS 4, shadcn-style UI |
| Realtime | Pusher + Laravel Echo |
| AI | OpenAI API (simulated fallback when no key) |

## Quick start

### Backend (API)

```bash
cd backend
cp .env.example .env   # if needed
php artisan migrate
php artisan db:seed
php artisan serve
```

#### PostgreSQL (optional)

```bash
docker compose up -d postgres
```

In `backend/.env`:

```
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=opsai
DB_USERNAME=opsai
DB_PASSWORD=opsai
```

Then `php artisan migrate:fresh --seed`.

API base: `http://localhost:8000/api`

### Frontend

```bash
cd frontend
cp .env.example .env.local   # optional
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Copy `frontend/.env.example` to `frontend/.env.local` if you need a custom API URL. When Laravel is running, the dashboard shows a **Laravel API** badge; otherwise it uses built-in mock data.

### Authentication (Sanctum)

Demo logins (password for all: `password`):

| Email | Role |
|-------|------|
| `admin@opsai.demo` | Admin — full access |
| `support@opsai.demo` | Support — inbox, customers, knowledge |
| `sales@opsai.demo` | Sales — inbox, leads, customers |

```bash
cd backend && php artisan migrate && php artisan db:seed
```

API routes require `Authorization: Bearer {token}` except `POST /api/v1/auth/login`.

### OpenAI draft replies

Set in `backend/.env`:

```
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

Without a key, the inbox uses **simulated** drafts (still works for demos). Generate/regenerate from **AI Inbox** → `POST /api/v1/conversations/{id}/draft`.

### Live inbox (Pusher)

1. Create a free app at [pusher.com](https://pusher.com)
2. Add keys to `backend/.env` and `frontend/.env.local`:

```
BROADCAST_DRIVER=pusher
PUSHER_APP_ID=...
PUSHER_APP_KEY=...
PUSHER_APP_SECRET=...
PUSHER_APP_CLUSTER=mt1

NEXT_PUBLIC_PUSHER_APP_KEY=...   # same as PUSHER_APP_KEY
NEXT_PUBLIC_PUSHER_CLUSTER=mt1
```

3. In **AI Inbox**, use **Simulate incoming** to push a live update to all connected dashboards.

Events broadcast on private channel `opsai.inbox` when drafts are generated or messages arrive.

## Features

- **AI Chat Inbox** — Website, Telegram, WhatsApp, email (simulated channels)
- **Lead qualification** — Intent, score, routing (high value, urgent, support, sales)
- **Workflow automation** — Rule-based triggers (pricing PDF, Telegram alerts, escalation)
- **Analytics** — Response times, volume, AI-handled rate, sentiment
- **CRM profiles** — History, tags, notes, AI summaries
- **Knowledge base** — Document upload UI (RAG-ready)
- **Integrations** — Stripe, Telegram, OpenAI (simulated status)

## Project structure

```
backend/     Laravel API + mock/demo endpoints
frontend/    Next.js dashboard (primary demo surface)
```

## Testing

### Backend (PHPUnit)

```bash
cd backend
php artisan test
```

Uses in-memory SQLite, seeded demo data, and faked HTTP for OpenAI.

### Frontend (Vitest)

```bash
cd frontend
npm test
npm run test:coverage   # optional coverage report
```

## License

Portfolio / demo project.

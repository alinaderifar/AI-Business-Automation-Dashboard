# AI Customer Operations Dashboard

A commercially polished **AI employee for businesses** — unified inbox, lead qualification, workflow automation, and analytics. Built to demonstrate real workflow automation for clinics, agencies, startups, and online businesses.

## Stack

| Layer | Technology |
|-------|------------|
| Backend | Laravel 10, Sanctum, PostgreSQL-ready |
| Frontend | Next.js 16, Tailwind CSS 4, shadcn-style UI |
| Realtime | Pusher / Laravel WebSockets (planned) |
| AI | OpenAI API (integrate via backend) |

## Quick start

### Backend (API)

```bash
cd backend
cp .env.example .env   # if needed
php artisan serve
```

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

### Demo roles

Use the role switcher in the sidebar:

- **Admin** — all sections
- **Support Agent** — inbox, customers, knowledge base
- **Sales Agent** — inbox, leads, customers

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

## License

Portfolio / demo project.

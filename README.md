# REGOLA MVP

> AI-powered food & beverage marketing compliance platform for Italian SMEs.

## Project Structure

```
regola/
├── backend/          # Express.js + TypeScript API
├── frontend/         # Next.js 15 + React 19 web app
├── shared/           # Shared types, constants, and utilities
├── docs/             # Architecture and API documentation
└── docker-compose.yml
```

## Quick Start

### Prerequisites
- Node.js >= 20
- Docker & Docker Compose
- MongoDB (or use Docker)
- Redis (or use Docker)

### 1. Start infrastructure
```bash
docker-compose up -d mongodb redis
```

### 2. Backend
```bash
cd backend
cp .env.example .env   # fill in your values
npm install
npm run dev
```

### 3. Frontend
```bash
cd frontend
cp .env.example .env.local  # fill in your values
npm install
npm run dev
```

## Key Environment Variables

| Variable | Where | Purpose |
|---|---|---|
| `MONGODB_URI` | backend | MongoDB connection string |
| `OPENAI_API_KEY` | backend | OpenAI API key for AI analysis |
| `JWT_SECRET` | backend | JWT signing secret (min 32 chars) |
| `STRIPE_SECRET_KEY` | backend | Stripe billing |
| `NEXT_PUBLIC_API_URL` | frontend | Backend API base URL |

## Delivery Priority

1. **Core** – account/workspaces, claim checks, rule-based verdicts, citations, audit trail
2. **Document & Label** – uploads, OCR/parsing, label checks, marketing-asset review
3. **Operational Platform** – roles, approvals, billing, administration
4. **Connected Platform** – integrations, regulatory-change monitoring

## Tech Stack

- **Backend**: Express.js, TypeScript, MongoDB/Mongoose, Bull (queues), OpenAI
- **Frontend**: Next.js 15, React 19, Tailwind CSS, TanStack Query, Zustand
- **AI**: OpenAI GPT-4o (extraction, explanation, alternatives)
- **Billing**: Stripe
- **Storage**: AWS S3 (or compatible)
- **Auth**: JWT with refresh tokens

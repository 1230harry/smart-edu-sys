# Smart Education Platform (Modular Monolith)

A full-stack starter architecture for:
- Smart Education Platform
- Admission CRM flow
- ERP-integrated Lab ecosystem
- End-to-end task tracking

## Stack
- Frontend: Next.js + Tailwind CSS
- Backend: NestJS + TypeScript
- DB: MySQL + Prisma
- Cache/Queue: Redis + BullMQ-ready
- Auth: JWT + refresh token contract + RBAC-ready
- Docs: Swagger
- Infra: Docker Compose

## Project Structure
- `backend/` NestJS modular monolith
- `frontend/` Next.js portals (admin/student/teacher/parent)
- `TASK_TRACKER.md` phase-by-phase execution and roadmap

## Run with Docker
```bash
docker compose up --build
```

Then open:
- Frontend: http://localhost:3000
- Backend: http://localhost:4000/api/v1/health
- Swagger: http://localhost:4000/docs

## Local Dev
### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run start:dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

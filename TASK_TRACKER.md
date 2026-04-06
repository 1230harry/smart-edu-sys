# Smart Education Platform Task Tracker

## Phase 1 - Foundation
- [x] Set up modular-monolith repository layout
- [x] Add Dockerized MySQL + Redis + backend + frontend
- [x] Add NestJS backend skeleton and Swagger bootstrapping
- [x] Add Next.js + Tailwind multi-portal frontend shell

## Phase 2 - Core Backend Domains
- [x] Implement Auth module (JWT + refresh token shape)
- [x] Implement Users module
- [x] Implement Admission CRM module (lead capture/list)
- [x] Implement ERP-integrated lab module (session scheduling)
- [x] Implement project task tracking module
- [x] Add Prisma schema for all core entities

## Phase 3 - Next Steps (Planned)
- [ ] Add Passport JWT guard + RBAC decorators/guards
- [ ] Add BullMQ queues (admission follow-up, notification fan-out)
- [ ] Add Redis cache manager and query-level caching
- [ ] Add refresh-token persistence and rotation
- [ ] Add frontend API integration with role-based dashboards
- [ ] Add observability (structured logs, metrics, tracing)
- [ ] Add CI pipeline and deployment environments

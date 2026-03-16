# Contributing Guide

This guide describes how to work on the Interior Designer Platform codebase safely and consistently.

## Development Setup and Workflow

### Prerequisites
- Node.js 20+
- npm 10+
- PostgreSQL 14+

### Initial setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment:
   ```bash
   cp .env.example .env.local
   ```
3. Run Prisma generate and migrations:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate:dev
   ```
4. Seed local data using bootstrap guidance in `SETUP_DB.md`.
5. Start dev server:
   ```bash
   npm run dev
   ```

### Suggested workflow
1. Create a feature branch from the latest main branch.
2. Make small, scoped commits.
3. Run lint and verify API/dashboard flows locally.
4. Update architecture and README docs when behavior or contracts change.
5. Open PR with a concise summary, screenshots for UI changes, and test notes.

## Code Style and Conventions

### TypeScript and app conventions
- Use strict TypeScript patterns and avoid `any`.
- Prefer clear DTO schemas with Zod for API writes.
- Keep route handlers in `src/app/api/*/route.ts` aligned with existing patterns.
- Keep authorization checks server-side using shared helpers in `src/app/api/_utils.ts`.

### Naming conventions
- Role names: `CONTRACTOR`, `LABOR`, `USER` (Phase 2 roadmap includes `VENDOR`).
- Domain naming uses `Labor`, `WorkOrder`, `ProgressUpdate`, `ImprovementRequest`.
- Keep Prisma model and status enum naming explicit and lifecycle-oriented.

### UI conventions
- Continue using shadcn/ui and Tailwind utility-first styling.
- Prefer reusable UI primitives under `src/components/ui`.
- Keep dashboard pages role-scoped under `src/app/(dashboard)/{role}`.

## Testing Approach

Current MVP emphasizes API and role-flow validation. Contribute with the following baseline checks:

### Required local checks before PR
- `npm run lint`
- Manual verification of impacted API endpoints
- Manual verification of role access behavior (Contractor/Labor/User)

### API validation checklist
- Zod input validation rejects invalid payloads
- Unauthorized users receive 401
- Forbidden role access receives 403
- Project/resource scoping remains enforced

### Data and migration checks
- Prisma schema changes include migration files
- Migrations run cleanly on local database
- Seed/bootstrap steps stay aligned with `SETUP_DB.md`

## Deployment Considerations

### Environment and secrets
- Configure `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL` per environment.
- Never commit secrets to source control.

### Migration and rollout safety
- Apply migrations in staging before production.
- Validate role guard behavior after schema/enum changes.
- Confirm dashboard route access by role before release.

### Observability and error handling
- Preserve structured API error responses from shared utility helpers.
- Keep error states actionable for dashboard users.

## Documentation Expectations

When submitting changes, keep these files synchronized with implementation intent:
- `ARCHITECTURE.md` for architecture decisions and roadmap sections
- `README.md` for developer onboarding and API summary
- `SETUP_DB.md` for environment/bootstrap database steps

For Phase 2 vendor management, documentation updates are expected before implementation code is introduced.

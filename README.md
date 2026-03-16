# Interior Designer Platform

Interior Designer Platform is a multi-role project execution system for contractors, labor teams, and end users. The current implementation focuses on Phase 1 execution workflows, with Phase 2 vendor management documented as roadmap-only.

## Project Overview

### Implemented scope (Phase 1)
- Project creation and lifecycle tracking
- Estimate creation and decision workflow
- Invoice creation and status tracking
- Work orders, labor assignments, attendance, and progress updates
- Improvement requests and role-based dashboards

### Architecture summary
- **Framework**: Next.js App Router + TypeScript
- **Auth**: NextAuth credentials + JWT session
- **Database**: PostgreSQL with Prisma ORM
- **Validation**: Zod in API route handlers
- **UI**: Tailwind + shadcn/ui component system
- **Authorization model**: server-side role guards (`CONTRACTOR`, `LABOR`, `USER`)

See full architecture details in [ARCHITECTURE.md](ARCHITECTURE.md).

## Quick Start

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment

```bash
cp .env.example .env.local
```

Set required values in `.env.local`:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`

Optional local bootstrap values for API testing:
- `ALLOW_MOCK_SESSION=true`
- `MOCK_USER_ID`
- `MOCK_USER_NAME`
- `MOCK_USER_EMAIL`
- `MOCK_USER_ROLE=CONTRACTOR`

Reference: [SETUP_DB.md](SETUP_DB.md)

### 3) Generate Prisma client and run migrations

```bash
npm run prisma:generate
npm run prisma:migrate:dev -- --name init
```

### 4) Seed initial contractor user

Use the bootstrap SQL flow documented in [SETUP_DB.md](SETUP_DB.md).

### 5) Start development server

```bash
npm run dev
```

App runs at `http://localhost:3000`.

## Role-Based Usage Guide

### Contractor
- Primary landing: `/contractor/projects`
- Manages projects, estimates, invoices, work orders, labor assignments, attendance visibility, and improvement requests
- Has create/update authority on core execution entities

### Labor
- Primary landing: `/labor/attendance`
- Views assigned work, updates attendance, and posts progress updates

### User (Client)
- Primary landing: `/user/projects`
- Reviews project progress, estimates, invoices, and submits improvement requests

## API Reference Summary

The backend uses Next.js route handlers under `/api/*`.

### Core resources
- `GET/POST /api/projects`
- `PATCH /api/projects/:projectId`
- `GET/POST /api/estimates`
- `PATCH /api/estimates/:estimateId`
- `GET/POST /api/invoices`
- `PATCH /api/invoices/:invoiceId`
- `GET/POST /api/work-orders`
- `GET/POST /api/labor-assignments`
- `GET/POST /api/attendance`
- `GET/POST /api/progress-updates`
- `GET/POST /api/improvement-requests`
- `PATCH /api/improvement-requests/:requestId`

### Auth
- `GET/POST /api/auth/[...nextauth]`

## Phase 2 Vendor Management Roadmap (Documentation Only)

Planned MVP additions:
- Vendor role onboarding and profile management
- Vendor-to-project assignment management
- Vendor invoice submission and contractor approval workflow
- Contractor and vendor dashboard flows for procurement operations

Planned data model extensions:
- New role support for `VENDOR`
- `VendorProfile`, `VendorAssignment`, and `VendorInvoice` models
- Assignment and invoice status enums and transitions

Detailed roadmap, dependencies, and timeline are defined in [ARCHITECTURE.md](ARCHITECTURE.md).

## Useful Commands

- `npm run dev` - start development server
- `npm run build` - production build
- `npm run start` - start production server
- `npm run lint` - run ESLint
- `npm run prisma:generate` - regenerate Prisma client
- `npm run prisma:migrate:dev` - apply dev migrations
- `npm run prisma:studio` - open Prisma Studio

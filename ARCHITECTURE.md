# Interior Designer Platform - Phase 1 Architecture

## 1) Recommended Technical Stack

### Application
- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript (strict mode)
- **UI**: React Server Components for data-heavy pages, Client Components only where interactivity is required
- **Component library**: shadcn/ui on top of Radix UI primitives with Tailwind CSS design tokens
- **API style**: Next.js Route Handlers under `app/api/*` for first-party backend endpoints

### Data and Persistence
- **Database**: PostgreSQL (managed, production-ready)
- **ORM**: Prisma
- **Migrations**: Prisma Migrate
- **Caching (optional in MVP)**: Redis for short-lived dashboard aggregates

### Authentication and Authorization
- **Auth**: NextAuth Auth.js with credentials and OAuth-ready provider abstraction
- **Session**: JWT session strategy for stateless edge-friendly checks
- **RBAC**: Role claims in session token plus server-side permission guard middleware

### File and Media
- **Object storage**: S3-compatible bucket (AWS S3 or Cloudflare R2)
- **Upload pattern**: Backend-issued presigned URLs, client direct upload, metadata commit API

### Deployment
- **Web/API hosting**: Vercel (or equivalent Node platform)
- **Database hosting**: Managed Postgres (Neon, Supabase, RDS)
- **Observability**: Structured logs + error tracking (Sentry)

---

## 2) Role Model and Permission Matrix

Phase 1 active roles: **Contractor**, **Labor**, **User**.  
Phase 2 placeholder: **Vendor** only as future extension.

### Role intent
- **Contractor**: Owns project execution, estimates, work assignment, billing generation
- **Labor**: Executes assigned work, submits attendance and progress
- **User**: Client/customer, reviews estimates, invoices, progress, and raises feedback
- **Vendor (Phase 2)**: Supplies materials/services, receives purchase orders

### Permissions matrix (Phase 1)

| Capability | Contractor | Labor | User | Vendor Phase 2 |
|---|---|---|---|---|
| Create project | ✅ | ❌ | ❌ | ❌ |
| View assigned project | ✅ | ✅ | ✅ (own) | 🔜 |
| Create/update estimate | ✅ | ❌ | ❌ | 🔜 |
| Approve/reject estimate | ✅ | ❌ | ✅ | 🔜 |
| Create invoice | ✅ | ❌ | ❌ | 🔜 |
| View/pay invoice status | ✅ | ❌ | ✅ | 🔜 |
| Create work order | ✅ | ❌ | ❌ | 🔜 |
| Record voice memo | ✅ | ✅ (assigned) | ❌ | 🔜 |
| Labor allocation assignment | ✅ | ❌ | ❌ | 🔜 |
| Mark attendance | ✅ (override) | ✅ (self) | ❌ | 🔜 |
| Post progress update | ✅ | ✅ (assigned) | ❌ | 🔜 |
| Upload project media | ✅ | ✅ (assigned) | ✅ (feedback media) | 🔜 |
| Submit feedback/improvement request | ✅ | ❌ | ✅ | 🔜 |
| Administer user roles in org | ✅ (org owner/admin only) | ❌ | ❌ | 🔜 |

Authorization enforcement is server-side for all mutating APIs.

---

## 3) Core Domain Model and Relationships

Spelling ambiguities normalized: use **Labor** consistently, **Voice Memo**, **Work Order**, **Progress Update**, **Improvement Request**.

### Core entities
- `Organization` - business tenant boundary
- `User` - identity profile
- `Membership` - user-to-organization with role
- `Project` - customer project record
- `Estimate` and `EstimateLineItem` - proposed work and pricing
- `Invoice` and `InvoiceLineItem` - billing documents
- `WorkOrder` - actionable unit of work
- `VoiceMemo` - audio note linked to project/work order
- `LaborAllocation` - labor assignment to work order/project/date window
- `AttendanceEntry` - daily check-in/out and status
- `ProgressUpdate` - status note, percent complete, blockers
- `MediaAsset` - uploaded image/video/document/audio metadata
- `FeedbackRequest` - customer or contractor improvement suggestion
- `AuditLog` - immutable activity trace

### Relationship summary
- One `Organization` has many `Membership`, `Project`, `User` (through memberships)
- One `Project` has many `Estimate`, `Invoice`, `WorkOrder`, `ProgressUpdate`, `MediaAsset`, `FeedbackRequest`
- One `WorkOrder` has many `VoiceMemo`, `LaborAllocation`, `ProgressUpdate`, `MediaAsset`
- One `LaborAllocation` belongs to one `User` with role `Labor`, and one `WorkOrder` or `Project`
- One `AttendanceEntry` belongs to one `User` and one `Project`
- One `Invoice` optionally references accepted `Estimate`
- `AuditLog` references actor `User`, resource type/id, and action

### Mermaid ER sketch
```mermaid
erDiagram
  ORGANIZATION ||--o{ MEMBERSHIP : has
  USER ||--o{ MEMBERSHIP : joins
  ORGANIZATION ||--o{ PROJECT : owns
  PROJECT ||--o{ ESTIMATE : contains
  PROJECT ||--o{ INVOICE : bills
  PROJECT ||--o{ WORK_ORDER : runs
  WORK_ORDER ||--o{ LABOR_ALLOCATION : assigns
  USER ||--o{ LABOR_ALLOCATION : receives
  USER ||--o{ ATTENDANCE_ENTRY : marks
  PROJECT ||--o{ ATTENDANCE_ENTRY : tracks
  PROJECT ||--o{ PROGRESS_UPDATE : updates
  WORK_ORDER ||--o{ VOICE_MEMO : records
  PROJECT ||--o{ MEDIA_ASSET : stores
  PROJECT ||--o{ FEEDBACK_REQUEST : gets
```

---

## 4) High-Level API Surface (Phase 1)

Base namespace: `/api/v1`

### Auth and session
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/session`

### Projects
- `GET /projects`
- `POST /projects`
- `GET /projects/:projectId`
- `PATCH /projects/:projectId`

### Estimates
- `GET /projects/:projectId/estimates`
- `POST /projects/:projectId/estimates`
- `PATCH /estimates/:estimateId`
- `POST /estimates/:estimateId/submit`
- `POST /estimates/:estimateId/decision` (user approve/reject)

### Billing and invoices
- `GET /projects/:projectId/invoices`
- `POST /projects/:projectId/invoices`
- `GET /invoices/:invoiceId`
- `POST /invoices/:invoiceId/mark-status`

### Work execution
- `GET /projects/:projectId/work-orders`
- `POST /projects/:projectId/work-orders`
- `PATCH /work-orders/:workOrderId`

### Voice memos
- `POST /work-orders/:workOrderId/voice-memos`
- `GET /work-orders/:workOrderId/voice-memos`

### Labor and attendance
- `POST /work-orders/:workOrderId/labor-allocations`
- `GET /work-orders/:workOrderId/labor-allocations`
- `POST /projects/:projectId/attendance`
- `GET /projects/:projectId/attendance`

### Progress and media
- `POST /projects/:projectId/progress-updates`
- `GET /projects/:projectId/progress-updates`
- `POST /uploads/presign`
- `POST /media-assets`

### Feedback
- `POST /projects/:projectId/feedback-requests`
- `GET /projects/:projectId/feedback-requests`

### Cross-cutting behavior
- Input schema validation on every write route (Zod)
- Role guard middleware before handler logic
- Audit log entry on every create/update/status change

---

## 5) Suggested UI Route Map and Role Dashboards

### Shared routes
- `/login`
- `/select-organization`
- `/settings/profile`

### Contractor routes
- `/contractor/dashboard`
- `/contractor/projects`
- `/contractor/projects/[projectId]`
- `/contractor/projects/[projectId]/estimates`
- `/contractor/projects/[projectId]/invoices`
- `/contractor/projects/[projectId]/work-orders`
- `/contractor/projects/[projectId]/labor`
- `/contractor/projects/[projectId]/attendance`
- `/contractor/projects/[projectId]/progress`

### Labor routes
- `/labor/dashboard`
- `/labor/assignments`
- `/labor/attendance`
- `/labor/work-orders/[workOrderId]`

### User routes
- `/user/dashboard`
- `/user/projects`
- `/user/projects/[projectId]`
- `/user/projects/[projectId]/estimates`
- `/user/projects/[projectId]/invoices`
- `/user/projects/[projectId]/progress`
- `/user/projects/[projectId]/feedback`

### Dashboard widgets by role
- **Contractor**: active projects, pending estimate approvals, unpaid invoices, labor utilization, delayed work orders
- **Labor**: todays assignments, check-in status, pending updates, overdue tasks
- **User**: estimate decisions pending, invoice/payment status, latest progress media, open feedback items

---

## 6) Non-Functional Baseline

### Validation
- Zod schemas shared between route handlers and form layer
- Reject unknown fields, enforce strict DTO shapes

### File upload handling
- Presigned upload flow with max size/type checks
- Store only file metadata in DB, files in object storage
- Virus scanning hook as post-upload async step (optional MVP hardening)

### Auditability
- `AuditLog` for auth events, state transitions, approvals, billing changes
- Include actor, role, timestamp, entity, old/new state snapshot hash

### Security and compliance basics
- Row-level scoping by organization in every query
- Server-side permission checks regardless of UI gating
- Signed URL expiry and private buckets for sensitive media

### Deployment assumptions
- Single Next.js deployment for web + API route handlers
- Managed Postgres with automated backups
- Environment-separated configs: dev, staging, production

---

## 7) Rapid MVP Implementation Milestones

1. **Foundation setup**
   - Next.js App Router scaffold, TypeScript strict, Prisma/Postgres wiring, Auth.js integration, baseline RBAC middleware
2. **Core project lifecycle**
   - Project CRUD, memberships, role-scoped project listing, contractor and user dashboards
3. **Estimates and approval loop**
   - Estimate builder, submit flow, user approve/reject action with audit logs
4. **Billing and invoice tracking**
   - Invoice generation from accepted estimate, invoice status transitions, customer visibility
5. **Execution operations**
   - Work orders, labor allocation, attendance entry, progress updates
6. **Media and voice memo support**
   - Presigned uploads, media gallery, voice memo capture and attachment
7. **Feedback and stabilization**
   - Improvement requests, validation hardening, permission audit sweep, production readiness checklist

---

## 8) Phase 2 Placeholder - Vendor

Future addition only:
- Vendor onboarding and role-specific authentication context
- Purchase orders, material catalog, delivery tracking
- Vendor invoice reconciliation against project procurement

# Interior Designer Platform - Architecture (Phase 1 + Phase 2 Roadmap)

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

Base namespace: `/api`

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

### Implemented route handlers (current codebase)
- `GET /api/projects`
- `POST /api/projects`
- `PATCH /api/projects/:projectId`
- `GET /api/estimates`
- `POST /api/estimates`
- `PATCH /api/estimates/:estimateId`
- `GET /api/invoices`
- `POST /api/invoices`
- `PATCH /api/invoices/:invoiceId`
- `GET /api/work-orders`
- `POST /api/work-orders`
- `GET /api/labor-assignments`
- `POST /api/labor-assignments`
- `GET /api/attendance`
- `POST /api/attendance`
- `GET /api/progress-updates`
- `POST /api/progress-updates`
- `GET /api/improvement-requests`
- `POST /api/improvement-requests`
- `PATCH /api/improvement-requests/:requestId`
- `GET /api/auth/[...nextauth]`
- `POST /api/auth/[...nextauth]`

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

---

## 9) Phase 2 Vendor Management Scope and Features (Roadmap Only)

This section documents the planned vendor management MVP for Phase 2. It is a design and rollout plan only; these capabilities are **not implemented yet**.

### In-scope MVP capabilities
- Vendor master management (create, update, archive vendors)
- Vendor assignment to projects
- Vendor invoice intake, status tracking, and reconciliation metadata
- Contractor-facing procurement dashboard views
- Vendor-facing dashboard views for assignments and invoice submission state

### Out-of-scope for Phase 2 MVP
- Full purchase-order lifecycle automation
- Inventory and warehouse management
- Automated accounting export integrations
- Advanced payment rails or bank settlement orchestration

### Functional features
- Vendor profile with contact details, service category, and tax metadata
- Assignment lifecycle: `INVITED -> ACTIVE -> PAUSED -> COMPLETED`
- Invoice lifecycle: `DRAFT -> SUBMITTED -> APPROVED -> REJECTED -> PAID`
- Project-level vendor cost summaries and pending approval queues
- Audit logging for assignment and invoice status transitions

## 10) Data Model Extensions for Vendor Management

Planned Prisma additions (Phase 2):

### Enum extensions
- Add `VENDOR` to `UserRole`
- Add `VENDOR` to `ProjectRole`
- Add new enums:
  - `VendorAssignmentStatus` (`INVITED`, `ACTIVE`, `PAUSED`, `COMPLETED`, `CANCELLED`)
  - `VendorInvoiceStatus` (`DRAFT`, `SUBMITTED`, `APPROVED`, `REJECTED`, `PAID`, `CANCELLED`)

### New entities
- `VendorProfile`
  - `id`, `userId`, `organizationName`, `contactName`, `phone`, `email`, `address`, `taxId`, `serviceCategory`, `isActive`, timestamps
  - 1:1 with `User` where role is `VENDOR`
- `VendorAssignment`
  - `id`, `projectId`, `vendorId`, `assignedById`, `scopeOfWork`, `startsOn`, `endsOn`, `status`, `notes`, timestamps
  - Links vendor to project with lifecycle status
- `VendorInvoice`
  - `id`, `projectId`, `vendorAssignmentId`, `vendorId`, `invoiceNumber`, `amount`, `currency`, `status`, `submittedAt`, `approvedAt`, `paidAt`, `attachmentUrl`, `notes`, timestamps
  - Tracks vendor billing and review status

### Relationship map updates
- `User (VENDOR)` 1:1 `VendorProfile`
- `Project` 1:N `VendorAssignment`
- `VendorProfile` 1:N `VendorAssignment`
- `VendorAssignment` 1:N `VendorInvoice`
- `Project` 1:N `VendorInvoice`

### Indexing and integrity guidance
- Unique: `VendorInvoice(invoiceNumber, vendorId)`
- Index: `VendorAssignment(projectId, status)`
- Index: `VendorInvoice(projectId, status)`
- Index: `VendorInvoice(vendorId, createdAt)`
- Guard: invoices must reference an assignment under the same project

## 11) Phase 2 Vendor API Endpoints and UI Flows

All routes below are planned for `/api/*` style alignment with current implementation conventions.

### Planned API endpoints

#### Vendor master
- `GET /api/vendors` (Contractor)
- `POST /api/vendors` (Contractor)
- `PATCH /api/vendors/:vendorId` (Contractor)
- `GET /api/vendors/:vendorId` (Contractor, Vendor self)

#### Project vendor assignments
- `GET /api/vendor-assignments?projectId=:projectId` (Contractor, Vendor scoped)
- `POST /api/vendor-assignments` (Contractor)
- `PATCH /api/vendor-assignments/:assignmentId` (Contractor)

#### Vendor invoices
- `GET /api/vendor-invoices?projectId=:projectId` (Contractor)
- `GET /api/vendor-invoices?vendorId=:vendorId` (Vendor self, Contractor)
- `POST /api/vendor-invoices` (Vendor)
- `PATCH /api/vendor-invoices/:vendorInvoiceId` (Vendor draft edit, Contractor status decision)
- `POST /api/vendor-invoices/:vendorInvoiceId/decision` (Contractor approve/reject)

### Planned UI flows

#### Contractor flow
1. Navigate to vendor directory and create vendor profile.
2. Assign vendor to project with scope and dates.
3. Review submitted vendor invoices in project procurement queue.
4. Approve/reject invoice and mark payment progression.

#### Vendor flow
1. Sign in and open vendor dashboard.
2. Review active assignments and expected deliverables.
3. Submit invoice with attachment for specific assignment.
4. Track invoice state transitions and remarks.

### Authorization model alignment
- Continue using server-side guards from the existing API utility pattern.
- Contractor remains owner/approver for project procurement decisions.
- Vendor access is constrained to own profile, own assignments, own invoices.

## 12) Phase 2 Implementation Timeline and Dependencies

### Milestone plan (MVP)
1. **Schema and role groundwork (Week 1)**
   - Add `VENDOR` role and new vendor tables
   - Create migrations and baseline indexes
2. **Core vendor APIs (Week 2)**
   - Vendor CRUD + assignment CRUD
   - Validation and permission checks
3. **Vendor invoice APIs (Week 3)**
   - Invoice submit/list/update + decision endpoint
   - Audit trail for invoice state transitions
4. **Dashboard UI integration (Week 4)**
   - Contractor vendor screens
   - Vendor dashboard screens
5. **Stabilization and rollout (Week 5)**
   - QA, seed updates, docs refresh, release checklist

### Dependencies
- Existing authentication/session pipeline in `src/lib/auth.ts`
- Existing role-gated dashboard routing conventions
- Existing API utility helpers for authz + pagination + error handling
- Prisma migration workflow and seeded bootstrap users
- shadcn/ui component library and current dashboard layout primitives

### Risks and mitigations
- **Risk**: Role expansion impacts existing guards
  - **Mitigation**: Centralize role constants and guard tests before rollout
- **Risk**: Cross-project vendor data leakage
  - **Mitigation**: Enforce project/org scoping in every query path
- **Risk**: Invoice workflow ambiguity
  - **Mitigation**: Keep explicit enum-driven status transitions and audit logs

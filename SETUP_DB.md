# Database Setup (Prisma + NextAuth)

## 1) Environment contract (`.env.local`)

Create local env file:

```bash
cp .env.example .env.local
```

### Required auth + database variables

- `DATABASE_URL` – PostgreSQL connection string.
- `NEXTAUTH_SECRET` – long random secret used to sign session/JWT.
- `NEXTAUTH_URL` – base app URL (local: `http://localhost:3000`).

### Optional bootstrap/mock session variables

These are only for local/dev fallback when no NextAuth session is present:

- `ALLOW_MOCK_SESSION=true|false` (default: disabled)
- `MOCK_USER_ID` (default fallback: `bootstrap-contractor`)
- `MOCK_USER_NAME` (default fallback: `Bootstrap User`)
- `MOCK_USER_EMAIL` (default fallback: `bootstrap@local.dev`)
- `MOCK_USER_ROLE=CONTRACTOR|LABOR|USER` (invalid/missing falls back to `CONTRACTOR`)

When `ALLOW_MOCK_SESSION=true`, server auth helpers can return a synthetic user from the above env contract.

## 2) Prisma generate + migrate

Run from repository root:

```bash
npm run prisma:generate
npm run prisma:migrate:dev -- --name init
```

If migrations already exist in your branch, use:

```bash
npx prisma migrate dev
```

## 3) Seed deterministic role users

Use the project seed script to create/update three deterministic users (upsert by email):

```bash
npm run prisma:seed
```

Seeded users:

1. Contractor
   - `contractor@local.dev`
   - Password: `Contractor123!`
2. Labor
   - `labor@local.dev`
   - Password: `Labor123!`
3. User
   - `user@local.dev`
   - Password: `User123!`

The seed stores deterministic bcrypt hashes in `passwordHash` and can be run repeatedly.

## 4) Session diagnostics endpoint

For identity verification in local testing:

- `GET /api/auth/session` → raw NextAuth session payload
- `GET /api/auth/session-diagnostics` → auth source (`nextauth|mock|none`), effective user, and bootstrap env visibility

## 5) Local run sequence

1. Start PostgreSQL and ensure `DATABASE_URL` works.
2. Generate Prisma client:
   ```bash
   npm run prisma:generate
   ```
3. Apply migrations:
   ```bash
   npm run prisma:migrate:dev
   ```
4. Seed role users:
   ```bash
   npm run prisma:seed
   ```
5. Run app:
   ```bash
   npm run dev
   ```
6. (Optional) inspect DB:
   ```bash
   npm run prisma:studio
   ```

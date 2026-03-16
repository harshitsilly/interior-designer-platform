# Database Setup (Prisma + NextAuth)

## 1) Required environment variables

Create a local env file:

```bash
cp .env.example .env.local
```

Set at least:

- `DATABASE_URL` – PostgreSQL connection string
- `NEXTAUTH_SECRET` – long random secret string
- `NEXTAUTH_URL` – app base URL (local: `http://localhost:3000`)

Optional local bootstrap variables (for initial API testing without login UI):

- `ALLOW_MOCK_SESSION=true`
- `MOCK_USER_ID=<existing-user-id>`
- `MOCK_USER_NAME=<name>`
- `MOCK_USER_EMAIL=<email>`
- `MOCK_USER_ROLE=CONTRACTOR`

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

## 3) Seed the first contractor user

Passwords are validated against `passwordHash` using bcrypt. Generate a hash first:

```bash
npx node -e "const b=require('bcryptjs'); b.hash('ChangeMe123!',10).then(h=>console.log(h));"
```

Use the output hash in SQL:

```sql
INSERT INTO "User" ("id", "name", "email", "passwordHash", "role", "createdAt", "updatedAt")
VALUES (
  'bootstrap-contractor',
  'Bootstrap Contractor',
  'contractor@local.dev',
  '$2a$10$REPLACE_WITH_GENERATED_HASH',
  'CONTRACTOR',
  NOW(),
  NOW()
)
ON CONFLICT ("email") DO NOTHING;
```

You can run this SQL via `psql` or Prisma Studio-connected database client.

## 4) Local run sequence

1. Start PostgreSQL and ensure `DATABASE_URL` works.
2. Generate Prisma client:
   ```bash
   npm run prisma:generate
   ```
3. Apply migrations:
   ```bash
   npm run prisma:migrate:dev
   ```
4. Seed first contractor user (SQL above).
5. Run app:
   ```bash
   npm run dev
   ```
6. (Optional) inspect DB:
   ```bash
   npm run prisma:studio
   ```

